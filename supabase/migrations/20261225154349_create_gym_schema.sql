/*
# Create gym management schema

1. New Tables
- `members`: gym members with plan, fee status and active flag.
  - `id` (uuid, primary key) — also used as the human member code (e.g. GYM-1024)
  - `name` (text, not null)
  - `mobile` (text, not null)
  - `plan` (text, not null)
  - `join_date` (date, not null)
  - `expiry_date` (date, not null)
  - `fee_status` (text, not null, check: paid/pending/overdue)
  - `active` (boolean, not null, default true)
  - `visits_this_month` (integer, not null, default 0)
  - `created_at` (timestamptz, default now())
- `payments`: payment history rows belonging to a member.
  - `id` (uuid, primary key)
  - `member_id` (uuid, not null, foreign key to members, cascade delete)
  - `month_label` (text, not null, e.g. 'December 2026')
  - `amount` (numeric, not null)
  - `paid_on` (date, null when pending)
  - `status` (text, not null, check: paid/pending/overdue)
  - `created_at` (timestamptz, default now())
- `attendance`: one row per member per day checked in.
  - `id` (uuid, primary key)
  - `member_id` (uuid, not null, foreign key to members, cascade delete)
  - `check_date` (date, not null)
  - `check_in_time` (text, e.g. '6:30 AM')
  - `session` (text, e.g. 'Morning Session')
  - `created_at` (timestamptz, default now())
  - unique constraint on (member_id, check_date) so a member checks in once per day
  - index on check_date for today's check-in listings
- `owner_stats`: single-row aggregated stats shown on the owner dashboard.
  - `id` (integer, primary key, always 1)
  - `total_members`, `active_members`, `inactive_members`, `todays_attendance` (integers)
  - `fees_collected`, `pending_fees` (numeric)
  - `updated_at` (timestamptz)

2. Security
- This is a no-sign-in demo prototype: all data is intentionally shared demo data.
- RLS enabled on every table.
- Policies allow anon + authenticated CRUD (the app runs on the anon key).
- GRANTs match exactly the operations the app performs.
*/

CREATE TABLE IF NOT EXISTS members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  mobile text NOT NULL,
  plan text NOT NULL,
  join_date date NOT NULL,
  expiry_date date NOT NULL,
  fee_status text NOT NULL DEFAULT 'pending' CHECK (fee_status IN ('paid','pending','overdue')),
  active boolean NOT NULL DEFAULT true,
  visits_this_month integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  month_label text NOT NULL,
  amount numeric(10,2) NOT NULL,
  paid_on date,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('paid','pending','overdue')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS attendance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  check_date date NOT NULL,
  check_in_time text,
  session text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (member_id, check_date)
);

CREATE TABLE IF NOT EXISTS owner_stats (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  total_members integer NOT NULL DEFAULT 0,
  active_members integer NOT NULL DEFAULT 0,
  inactive_members integer NOT NULL DEFAULT 0,
  todays_attendance integer NOT NULL DEFAULT 0,
  fees_collected numeric(12,2) NOT NULL DEFAULT 0,
  pending_fees numeric(12,2) NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS attendance_check_date_idx ON attendance (check_date);
CREATE INDEX IF NOT EXISTS attendance_member_date_idx ON attendance (member_id, check_date);
CREATE INDEX IF NOT EXISTS payments_member_idx ON payments (member_id);

ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE owner_stats ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON members TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON payments TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON attendance TO anon, authenticated;
GRANT SELECT, UPDATE ON owner_stats TO anon, authenticated;

DROP POLICY IF EXISTS "demo_read_members" ON members;
CREATE POLICY "demo_read_members" ON members FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "demo_insert_members" ON members;
CREATE POLICY "demo_insert_members" ON members FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "demo_update_members" ON members;
CREATE POLICY "demo_update_members" ON members FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "demo_delete_members" ON members;
CREATE POLICY "demo_delete_members" ON members FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "demo_read_payments" ON payments;
CREATE POLICY "demo_read_payments" ON payments FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "demo_insert_payments" ON payments;
CREATE POLICY "demo_insert_payments" ON payments FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "demo_update_payments" ON payments;
CREATE POLICY "demo_update_payments" ON payments FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "demo_delete_payments" ON payments;
CREATE POLICY "demo_delete_payments" ON payments FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "demo_read_attendance" ON attendance;
CREATE POLICY "demo_read_attendance" ON attendance FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "demo_insert_attendance" ON attendance;
CREATE POLICY "demo_insert_attendance" ON attendance FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "demo_update_attendance" ON attendance;
CREATE POLICY "demo_update_attendance" ON attendance FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "demo_delete_attendance" ON attendance;
CREATE POLICY "demo_delete_attendance" ON attendance FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "demo_read_owner_stats" ON owner_stats;
CREATE POLICY "demo_read_owner_stats" ON owner_stats FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "demo_update_owner_stats" ON owner_stats;
CREATE POLICY "demo_update_owner_stats" ON owner_stats FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);