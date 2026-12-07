interface D1Statement {
  bind(...values: Array<string | number | null>): D1Statement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{
    results: T[];
    success: boolean;
  }>;
}

interface D1Database {
  prepare(query: string): D1Statement;
}

interface StaticAssets {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  DB: D1Database;
  ASSETS: StaticAssets;
  BETTER_AUTH_SECRET: string;
  BETTER_AUTH_URL: string;
  RESEND_API_KEY: string;
  AUTH_EMAIL_FROM: string;
}

interface ExecutionContextLike {
  waitUntil(promise: Promise<unknown>): void;
}

interface DemoPatientRow {
  id: string;
  name: string;
  age: number;
  sex: string;
  city: string;
  lastVisit: string;
  visitCount: number;
  bloodPressure: string;
  heartRate: number;
  bmi: number;
  timelineJson: string;
}

interface DemoVisit {
  date: string;
  title: string;
  note: string;
}

interface DemoPatient {
  id: string;
  name: string;
  age: number;
  sex: string;
  city: string;
  lastVisit: string;
  visitCount: number;
  bloodPressure: string;
  heartRate: number;
  bmi: number;
  timeline: DemoVisit[];
}

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff"
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: JSON_HEADERS
  });
}

function toDemoPatient(row: DemoPatientRow): DemoPatient {
  let timeline: DemoVisit[] = [];

  try {
    const parsed: unknown = JSON.parse(row.timelineJson);
    if (Array.isArray(parsed)) {
      timeline = parsed as DemoVisit[];
    }
  } catch {
    // A malformed demo timeline is returned as an empty timeline.
  }

  return {
    id: row.id,
    name: row.name,
    age: row.age,
    sex: row.sex,
    city: row.city,
    lastVisit: row.lastVisit,
    visitCount: row.visitCount,
    bloodPressure: row.bloodPressure,
    heartRate: row.heartRate,
    bmi: row.bmi,
    timeline
  };
}

async function handleApi(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);

  if (request.method !== "GET") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  if (url.pathname === "/api/v1/health") {
    const check = await env.DB.prepare("SELECT 1 AS available").first<{ available: number }>();

    if (!check || check.available !== 1) {
      return jsonResponse({ status: "DEGRADED", database: "D1" }, 503);
    }

    return jsonResponse({
      status: "UP",
      service: "healthcare-intelligence-edge-api",
      database: "D1"
    });
  }

  if (url.pathname === "/api/v1/demo-patients") {
    const query = (url.searchParams.get("q") ?? "").trim().slice(0, 80);
    const limitRaw = Number.parseInt(url.searchParams.get("limit") ?? "50", 10);
    const limit = Number.isFinite(limitRaw)
      ? Math.min(Math.max(limitRaw, 1), 50)
      : 50;

    const baseQuery = `
      SELECT
        patient_id AS id,
        display_name AS name,
        age,
        sex,
        city,
        last_visit AS lastVisit,
        visit_count AS visitCount,
        blood_pressure AS bloodPressure,
        heart_rate AS heartRate,
        bmi,
        timeline_json AS timelineJson
      FROM demo_patients
    `;

    const statement = query
      ? env.DB.prepare(`
          ${baseQuery}
          WHERE patient_id LIKE ? OR display_name LIKE ?
          ORDER BY display_name
          LIMIT ?
        `).bind(`%${query}%`, `%${query}%`, limit)
      : env.DB.prepare(`
          ${baseQuery}
          ORDER BY display_name
          LIMIT ?
        `).bind(limit);

    const result = await statement.all<DemoPatientRow>();

    return jsonResponse({
      source: "synthetic-demo",
      patients: result.results.map(toDemoPatient)
    });
  }

  const patientMatch = url.pathname.match(/^\/api\/v1\/demo-patients\/([A-Za-z0-9_-]+)$/);
  if (patientMatch) {
    const patientId = patientMatch[1];
    const row = await env.DB.prepare(`
      SELECT
        patient_id AS id,
        display_name AS name,
        age,
        sex,
        city,
        last_visit AS lastVisit,
        visit_count AS visitCount,
        blood_pressure AS bloodPressure,
        heart_rate AS heartRate,
        bmi,
        timeline_json AS timelineJson
      FROM demo_patients
      WHERE patient_id = ?
      LIMIT 1
    `).bind(patientId).first<DemoPatientRow>();

    if (!row) {
      return jsonResponse({ error: "Demo profile not found" }, 404);
    }

    return jsonResponse({
      source: "synthetic-demo",
      patient: toDemoPatient(row)
    });
  }

  return jsonResponse({ error: "API route not found" }, 404);
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContextLike): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/auth")) {
      try {
        const { createAuth } = await import("./auth");
        return await createAuth(env, ctx).handler(request);
      } catch {
        return jsonResponse({ error: "Authentication is not configured or temporarily unavailable" }, 503);
      }
    }

    if (url.pathname.startsWith("/api/")) {
      try {
        return await handleApi(request, env);
      } catch {
        // Do not expose SQL, database identifiers, or internal errors in API responses.
        return jsonResponse({ error: "The API is temporarily unavailable" }, 503);
      }
    }

    return env.ASSETS.fetch(request);
  }
};
