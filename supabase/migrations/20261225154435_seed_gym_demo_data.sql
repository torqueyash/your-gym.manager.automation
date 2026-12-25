/*
# Seed demo gym data

1. Changes
- Inserts the 12 demo members currently shown in the prototype, with stable
  member uuids matching their member codes (GYM-1024 … GYM-1035) so re-seeding
  is idempotent and rebuilds reproduce the same data.
- Inserts payment history matching the Fees screen (July–December 2026 for the
  primary member; December rows for the other paid members; pending/overdue rows
  for the unpaid members).
- Inserts December 2026 attendance for the primary member (GYM-1024) on the
  present days shown in the Attendance calendar, including today's 6:30 AM
  check-in.
- Inserts the owner dashboard aggregate stats row (id = 1).

2. Security
- Data-only migration; no policy or grant changes.
- Idempotent: fixed uuids + NOT EXISTS guards, so re-running never duplicates.
*/

INSERT INTO members (id, name, mobile, plan, join_date, expiry_date, fee_status, active, visits_this_month) VALUES
  ('11111111-0000-4000-8000-000000001024', 'Alex Mercer',     '+91 98450 11223', 'Premium Monthly',    '2025-01-12', '2026-12-31', 'paid',    true,  18),
  ('11111111-0000-4000-8000-000000001025', 'Priya Sharma',    '+91 98111 45678', 'Premium Monthly',    '2025-02-03', '2027-01-28', 'paid',    true,  22),
  ('11111111-0000-4000-8000-000000001026', 'Rahul Verma',     '+91 99001 23456', 'Standard Quarterly', '2025-03-18', '2027-03-18', 'pending', true,  11),
  ('11111111-0000-4000-8000-000000001027', 'Sana Iqbal',      '+91 97654 98765', 'Premium Yearly',     '2025-04-27', '2027-04-27', 'paid',    true,  25),
  ('11111111-0000-4000-8000-000000001028', 'Vikram Singh',    '+91 98222 33445', 'Standard Monthly',   '2025-05-09', '2026-12-09', 'overdue', false, 2),
  ('11111111-0000-4000-8000-000000001029', 'Meera Nair',      '+91 97400 55667', 'Premium Monthly',    '2025-06-15', '2027-01-15', 'paid',    true,  19),
  ('11111111-0000-4000-8000-000000001030', 'Arjun Patel',     '+91 96321 77889', 'Standard Monthly',   '2025-07-02', '2027-01-02', 'pending', true,  14),
  ('11111111-0000-4000-8000-000000001031', 'Divya Rao',       '+91 95507 88990', 'Premium Quarterly',  '2025-08-21', '2027-02-21', 'paid',    true,  20),
  ('11111111-0000-4000-8000-000000001032', 'Karan Malhotra',  '+91 94455 66778', 'Standard Monthly',   '2025-09-30', '2026-12-30', 'overdue', false, 4),
  ('11111111-0000-4000-8000-000000001033', 'Ananya Das',      '+91 93330 12309', 'Premium Yearly',     '2025-10-14', '2027-10-14', 'paid',    true,  23),
  ('11111111-0000-4000-8000-000000001034', 'Rohit Kulkarni',  '+91 92224 45671', 'Standard Quarterly', '2025-11-05', '2027-03-05', 'pending', true,  9),
  ('11111111-0000-4000-8000-000000001035', 'Nisha Fernandes', '+91 91117 33458', 'Premium Monthly',    '2025-11-22', '2027-01-22', 'paid',    true,  17)
ON CONFLICT (id) DO NOTHING;

INSERT INTO payments (member_id, month_label, amount, paid_on, status)
SELECT m.id, p.month_label, p.amount, p.paid_on::date, p.status
FROM members m
JOIN (VALUES
  ('11111111-0000-4000-8000-000000001024'::uuid, 'December 2026',  1500.00, '2026-12-01', 'paid'),
  ('11111111-0000-4000-8000-000000001024'::uuid, 'November 2026',  1500.00, '2026-11-01', 'paid'),
  ('11111111-0000-4000-8000-000000001024'::uuid, 'October 2026',   1500.00, '2026-10-02', 'paid'),
  ('11111111-0000-4000-8000-000000001024'::uuid, 'September 2026', 1500.00, NULL,         'pending'),
  ('11111111-0000-4000-8000-000000001024'::uuid, 'August 2026',    1500.00, '2026-08-01', 'paid'),
  ('11111111-0000-4000-8000-000000001024'::uuid, 'July 2026',      1500.00, '2026-07-31', 'paid'),
  ('11111111-0000-4000-8000-000000001025'::uuid, 'December 2026',  1500.00, '2026-12-01', 'paid'),
  ('11111111-0000-4000-8000-000000001027'::uuid, 'December 2026',  1500.00, '2026-12-03', 'paid'),
  ('11111111-0000-4000-8000-000000001029'::uuid, 'December 2026',  1500.00, '2026-12-05', 'paid'),
  ('11111111-0000-4000-8000-000000001031'::uuid, 'December 2026',  1500.00, '2026-12-07', 'paid'),
  ('11111111-0000-4000-8000-000000001033'::uuid, 'December 2026',  1500.00, '2026-12-09', 'paid'),
  ('11111111-0000-4000-8000-000000001035'::uuid, 'December 2026',  1500.00, '2026-12-10', 'paid'),
  ('11111111-0000-4000-8000-000000001026'::uuid, 'December 2026',  1200.00, NULL,         'pending'),
  ('11111111-0000-4000-8000-000000001030'::uuid, 'December 2026',  1200.00, NULL,         'pending'),
  ('11111111-0000-4000-8000-000000001034'::uuid, 'December 2026',  1200.00, NULL,         'pending'),
  ('11111111-0000-4000-8000-000000001028'::uuid, 'November 2026',  1200.00, NULL,         'overdue'),
  ('11111111-0000-4000-8000-000000001032'::uuid, 'November 2026',  1200.00, NULL,         'overdue')
) AS p(member_id, month_label, amount, paid_on, status) ON m.id = p.member_id
WHERE NOT EXISTS (
  SELECT 1 FROM payments existing
  WHERE existing.member_id = p.member_id AND existing.month_label = p.month_label
);

-- December 2026 attendance for the primary demo member (GYM-1024)
INSERT INTO attendance (member_id, check_date, check_in_time, session)
SELECT '11111111-0000-4000-8000-000000001024'::uuid,
       ('2026-12-' || d)::date,
       '6:30 AM',
       'Morning Session'
FROM unnest(ARRAY[1,2,4,5,6,7,8,9,10,11,12,14,15,16,17,18,19,21,22,23,24,26]) AS d
WHERE NOT EXISTS (
  SELECT 1 FROM attendance a
  WHERE a.member_id = '11111111-0000-4000-8000-000000001024'::uuid
    AND a.check_date = ('2026-12-' || d)::date
);

UPDATE attendance
SET check_in_time = '6:30 AM', session = 'Morning Session'
WHERE member_id = '11111111-0000-4000-8000-000000001024'::uuid
  AND check_date = '2026-12-10';

INSERT INTO owner_stats (
  id, total_members, active_members, inactive_members,
  todays_attendance, fees_collected, pending_fees
) VALUES (1, 250, 218, 32, 86, 245000.00, 28500.00)
ON CONFLICT (id) DO NOTHING;