# Project memory

## Product intent & audience

- **FitPulse-style gym management prototype** with two user roles: gym member and gym owner.
- Five screens: Login, Member Home Dashboard, Fees Management, Attendance, Owner Panel.
- Originally frontend-only with centralized mock-data module; now backed by a real **Supabase database** (single-tenant schema with open demo RLS policies since there is no auth yet).
- Audience: gym members tracking membership/fees/attendance and gym owners managing members, revenue, and check-ins. Must look polished enough to demo to a gym owner.
- Currency is INR (₹); Indian number/date conventions (e.g., ₹2,45,000).

## Brand personality & voice

- Premium fitness brand: energetic, motivating, professional.
- Member-facing copy encouraging ("Stay consistent. Keep progressing."); owner-facing businesslike ("Your gym at a glance").
- Greeting-style headers ("Good Morning, Alex!").

## Visual design & UX direction

- **Dark theme** with **lime green primary accent** (present days, highlights, active charts).
- Badge semantics: green = paid/present, orange = upcoming/pending soon, red = overdue.
- Attendance calendar: present = lime, absent = dark grey, future = muted, today ring, month switcher, legend.
- Large bold headings, metric cards, progress bars, distinct quick-action tiles.
- Mobile-first: no horizontal overflow at 360–430px; 44–48px touch targets; bottom nav on member screens; sidebar on desktop/tablet; owner tables → member cards on mobile; max content width on desktop.
- Established interaction patterns: payment/renewal modals (processing spinner + success), check-in animation, toasts, dropdowns, loading/empty/error states, disabled button after attendance marked.
- Recharts with lime accents on dark backgrounds (revenue, attendance, growth, donut).
- Login uses dark-overlay stock fitness photo background.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript, Tailwind, lucide-react, React Router, Recharts, **Supabase** (DB added; Recharts justified extra per `.bolt/prompt` rules).
- `@/` path alias; folders: components/, pages/, layouts/, navigation/, mock-data/, hooks/.
- **Database schema** (seeded with prior mock data, idempotent seed):
  - `members` — 12 demo members (plan, mobile, join/expiry dates, fee status, active flag).
  - `payments` — 17 records matching Fees screen history, incl. pending/overdue rows.
  - `attendance` — 22 December check-ins matching calendar; unique constraint: one check-in per member per day.
  - `owner_stats` — single row dashboard metrics (250 members, 218 active, ₹2,45,000 collected, ₹28,500 pending).
- RLS enabled on all tables with open read/write (shared demo data, no auth yet); rules must be tightened to owner-scoped access when real sign-in lands.
- **App still reads from the built-in mock-data module, not the DB yet** — wiring screens to Supabase is the agreed next step (members list, payments, attendance, owner stats).
- Reusable components: DashboardCard, StatCard, MembershipCard, PaymentStatusBadge, AttendanceCalendar, MemberTable, ResponsiveSidebar, MobileBottomNavigation, Modal, ToastNotification.
- Role switching via profile dropdown (mobile) / sidebar (desktop); no persistence across refresh required; no GPS/QR/biometrics.

## Open questions & assumptions

- Wire app screens to Supabase (replacing mock-data reads) — offered, awaiting go-ahead.
- Real auth provider not chosen; RLS must be tightened (owner-scoped) once sign-in exists.
- Attendance goal (22 days/mo), fees (₹1,500/mo Premium), and owner stats are demo values; real numbers TBD.
- Real payment gateway integration point (renewal flow currently mocked/UI-only).
- Notification content beyond dropdown placeholder TBD.
- Localize currency/number formatting if product expands beyond India.