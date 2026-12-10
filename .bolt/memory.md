# Project memory

## Product intent & audience

- **FitPulse-style gym management prototype** (working title inferred) with two user roles: gym member and gym owner.
- Five screens: Login, Member Home Dashboard, Fees Management, Attendance, Owner Panel.
- Frontend-only prototype; all data in mock state/local objects. Structured so a real backend/DB can be swapped in later (centralized mock-data module).
- Audience: gym members tracking membership/fees/attendance and gym owners managing members, revenue, and check-ins. Must look polished enough to demo to a gym owner.
- Currency is INR (₹); dates follow Indian conventions (e.g., ₹2,45,000 lakh formatting).

## Brand personality & voice

- Premium fitness brand: energetic, motivating, professional.
- Member-facing copy is encouraging ("Stay consistent. Keep progressing."); owner-facing copy is businesslike ("Your gym at a glance").
- Greeting-style headers ("Good Morning, Alex!") for personalization.

## Visual design & UX direction

- **Dark theme throughout** with **lime green as the primary accent** (present days, highlights, active charts).
- Status badge color semantics: green = paid/present, orange = upcoming/pending soon, red = overdue.
- Attendance calendar: present = lime green, absent = dark grey, future = muted, today ring/highlight, month switcher, legend.
- Large bold headings, big metric cards, progress bars, visually distinct quick-action tiles.
- Mobile-first: no horizontal overflow at 360–430px; 44–48px touch targets; stacked cards; bottom navigation on member screens; sidebar on desktop/tablet; two-column tablet layouts; max content width on desktop.
- Responsive transforms: owner tables → member cards on mobile.
- Mock interaction patterns established: payment/renewal modals with processing spinner + success confirmation, check-in animation, toasts, dropdowns (profile, notifications), loading/empty/error states, disabled button after attendance marked.
- Charts: Recharts with lime-green accents on dark backgrounds (revenue, attendance trends, membership growth, active-vs-inactive donut).
- Login uses a dark-overlay stock fitness photo background (AI image gen unavailable on plan).

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript, Tailwind, lucide-react, React Router, Recharts (added as a justified extra per `.bolt/prompt` rules).
- `@/` path alias for imports; folder structure: components/, pages/, layouts/, navigation/, mock-data/, hooks/.
- Reusable component set: DashboardCard, StatCard, MembershipCard, PaymentStatusBadge, AttendanceCalendar, MemberTable, ResponsiveSidebar, MobileBottomNavigation, Modal, ToastNotification.
- Role switching (member ↔ owner) via profile dropdown on mobile and sidebar on desktop; Owner accessible from bottom nav area via profile menu.
- No persistence across refresh required; no GPS/QR/biometrics for attendance.
- No state management library — React context for app state; single mock-data source of truth for future backend swap.

## Open questions & assumptions

- Attendance goal (22 days/month), fees (₹1,500/mo Premium), and stats are dummy values; real numbers TBD when backend lands.
- Login credentials are demo-only; real auth provider/flow not yet chosen.
- Whether member dashboard should show notifications content beyond the dropdown placeholder.
- Currency formatting should presumably localize if product expands beyond India.
- Renewal "payment flow" is fully mocked; integration point for a real payment gateway later.