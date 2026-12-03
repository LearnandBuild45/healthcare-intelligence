-- Demo-only patient directory seed.
-- All names and observations are fictional. Never use this table for real patient data.

CREATE TABLE IF NOT EXISTS demo_patients (
    patient_id TEXT PRIMARY KEY NOT NULL,
    display_name TEXT NOT NULL,
    age INTEGER NOT NULL CHECK (age >= 0 AND age <= 120),
    sex TEXT NOT NULL CHECK (sex IN ('Female', 'Male', 'Other', 'Unknown')),
    city TEXT NOT NULL,
    last_visit TEXT NOT NULL,
    visit_count INTEGER NOT NULL DEFAULT 0 CHECK (visit_count >= 0),
    blood_pressure TEXT NOT NULL,
    heart_rate INTEGER NOT NULL CHECK (heart_rate > 0),
    bmi REAL NOT NULL CHECK (bmi > 0),
    timeline_json TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_demo_patients_display_name
    ON demo_patients(display_name);

INSERT OR IGNORE INTO demo_patients (
    patient_id, display_name, age, sex, city, last_visit,
    visit_count, blood_pressure, heart_rate, bmi, timeline_json
) VALUES
(
    'HCI-DEMO-0001', 'Ananya Rao', 29, 'Female', 'Sample City',
    '21 Nov 2026', 3, '118/76', 72, 22.4,
    '[{"date":"21 Nov 2026","title":"Routine health review","note":"Synthetic demonstration entry. No clinical advice generated."},{"date":"18 Aug 2026","title":"Vitals recorded","note":"Sample measurements for interface testing only."},{"date":"12 Mar 2026","title":"Profile created","note":"Fictional onboarding event."}]'
),
(
    'HCI-DEMO-0002', 'Rohan Das', 46, 'Male', 'Sample City',
    '16 Nov 2026', 2, '126/82', 78, 26.1,
    '[{"date":"16 Nov 2026","title":"Routine health review","note":"Synthetic demonstration entry. No clinical advice generated."},{"date":"04 Jun 2026","title":"Profile created","note":"Fictional onboarding event."}]'
),
(
    'HCI-DEMO-0003', 'Meera Iyer', 38, 'Female', 'Sample City',
    '08 Nov 2026', 4, '116/74', 70, 23.2,
    '[{"date":"08 Nov 2026","title":"Routine health review","note":"Synthetic demonstration entry. No clinical advice generated."},{"date":"19 Jul 2026","title":"Vitals recorded","note":"Sample measurements for interface testing only."},{"date":"11 Apr 2026","title":"Follow-up entry","note":"Fictional timeline item."},{"date":"09 Jan 2026","title":"Profile created","note":"Fictional onboarding event."}]'
),
(
    'HCI-DEMO-0004', 'Kabir Nair', 54, 'Male', 'Sample City',
    '02 Nov 2026', 2, '130/84', 80, 27.3,
    '[{"date":"02 Nov 2026","title":"Routine health review","note":"Synthetic demonstration entry. No clinical advice generated."},{"date":"17 May 2026","title":"Profile created","note":"Fictional onboarding event."}]'
);
