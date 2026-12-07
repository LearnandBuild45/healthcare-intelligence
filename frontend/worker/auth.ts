import { betterAuth } from "better-auth";

interface AuthEnv {
  DB: unknown;
  BETTER_AUTH_SECRET: string;
  BETTER_AUTH_URL: string;
  RESEND_API_KEY: string;
  AUTH_EMAIL_FROM: string;
}

interface AuthExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}

async function sendEmail(env: AuthEnv, to: string, subject: string, text: string): Promise<void> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({ from: env.AUTH_EMAIL_FROM, to: [to], subject, text })
  });

  if (!response.ok) {
    throw new Error(`Transactional email delivery failed with status ${response.status}`);
  }
}

export function createAuth(env: AuthEnv, ctx: AuthExecutionContext) {
  if (!env.BETTER_AUTH_SECRET || env.BETTER_AUTH_SECRET.length < 32) {
    throw new Error("BETTER_AUTH_SECRET must contain at least 32 characters");
  }
  if (!env.BETTER_AUTH_URL || !env.RESEND_API_KEY || !env.AUTH_EMAIL_FROM) {
    throw new Error("Authentication URL and transactional email settings are required");
  }

  return betterAuth({
    database: env.DB as never,
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    basePath: "/api/auth",
    trustedOrigins: [env.BETTER_AUTH_URL],
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      minPasswordLength: 12,
      maxPasswordLength: 128,
      sendResetPassword: async ({ user, url }) => {
        ctx.waitUntil(sendEmail(
          env, user.email, "Reset your Healthcare Intelligence password",
          `Use this secure link to reset your password: ${url}\n\nIf you did not request this, ignore this email.`
        ));
      }
    },
    emailVerification: {
      sendOnSignUp: true,
      expiresIn: 60 * 60,
      sendVerificationEmail: async ({ user, url }) => {
        ctx.waitUntil(sendEmail(
          env, user.email, "Verify your Healthcare Intelligence email",
          `Verify your email address using this link: ${url}\n\nThis link expires in one hour. If you did not create this account, ignore this email.`
        ));
      }
    },
    user: {
      additionalFields: {
        role: {
          type: ["ADMIN", "DOCTOR", "STAFF"],
          required: false,
          defaultValue: "STAFF",
          input: false
        }
      }
    },
    session: { expiresIn: 60 * 60 * 24 * 7, updateAge: 60 * 60 * 24 },
    rateLimit: { enabled: true, window: 60, max: 10 }
  });
}
