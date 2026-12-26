import { Link } from 'react-router-dom';
import { Crown, Flame, Wallet, CalendarCheck, IdCard, ChevronRight, Dumbbell, Clock, ListChecks, PhoneCall, BadgeCheck, TrendingUp } from 'lucide-react';
import Card from '@/components/Card';
import SectionCard from '@/components/SectionCard';
import StatusBadge from '@/components/StatusBadge';
import Button from '@/components/Button';
import { ProfileMenu, NotificationsMenu } from '@/components/HeaderMenus';
import { useApp } from '@/hooks/useApp';
import { inr } from '@/mock-data/mockData';

const quickActions = [
  { label: 'Mark Attendance', icon: CalendarCheck, to: '/attendance', desc: 'Check in for today' },
  { label: 'View Fees', icon: Wallet, to: '/fees', desc: 'Payments & history' },
  { label: 'Membership', icon: IdCard, to: '/fees', desc: 'Plan details' },
  { label: 'Contact Gym', icon: PhoneCall, to: '/profile', desc: 'Reach the front desk' },
];

export default function Home() {
  const { memberName, attendanceMarked } = useApp();

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between gap-3 animate-fade-up">
        <div className="flex items-center gap-3 min-w-0">
          <div className="lg:hidden w-11 h-11 rounded-full bg-lime text-ink-950 flex items-center justify-center font-extrabold text-lg shrink-0">
            {memberName[0]}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-gray-500 tracking-wide">GOOD MORNING</p>
            <h1 className="text-xl sm:text-2xl font-extrabold truncate">{memberName}!</h1>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <NotificationsMenu />
          <div className="hidden lg:block"><ProfileMenu /></div>
        </div>
      </header>

      <div className="flex items-center gap-2 animate-fade-up" style={{ animationDelay: '40ms' }}>
        <StatusBadge status="active" label="Membership Active" />
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-lime/25 bg-lime/10 text-lime text-[11px] font-bold">
          <Flame size={12} strokeWidth={2.5} /> 5-day streak
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <SectionCard icon={<Crown size={18} />} title="Membership" delay={60} action={<StatusBadge status="active" />}>
          <div className="rounded-2xl bg-gradient-to-br from-ink-800 to-ink-900 border border-white/[0.06] p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold tracking-widest text-gray-500">WITH CARDIO · 1 MONTH</p>
                <p className="text-2xl font-extrabold mt-1 tracking-tight">GYM-1024</p>
              </div>
              <BadgeCheck size={30} className="text-lime shrink-0" />
            </div>
            <div className="grid grid-cols-2 gap-3 mt-5">
              <div>
                <p className="text-[11px] font-bold text-gray-500">VALID UNTIL</p>
                <p className="text-sm font-extrabold mt-0.5">31 Dec 2026</p>
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-500">DAYS REMAINING</p>
                <p className="text-sm font-extrabold mt-0.5 text-lime">21 days</p>
              </div>
            </div>
          </div>
          <Link to="/fees" className="mt-4 w-full h-11 rounded-btn bg-ink-800 border border-white/10 text-sm font-extrabold flex items-center justify-center gap-1.5 hover:bg-ink-700 transition-colors">
            View Membership <ChevronRight size={16} />
          </Link>
        </SectionCard>

        <SectionCard icon={<TrendingUp size={18} />} title="Attendance Summary" delay={100} action={
          <Link to="/attendance" className="text-lime text-xs font-extrabold flex items-center gap-0.5 hover:underline">View <ChevronRight size={14} /></Link>
        }>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-4xl font-extrabold tracking-tight">18<span className="text-lg text-gray-500 font-bold">/22</span></p>
              <p className="text-xs font-semibold text-gray-500 mt-1">visits this month · goal 22 days</p>
            </div>
            <div className="flex items-center gap-1.5 bg-lime/10 border border-lime/25 rounded-full px-3 py-1.5 text-lime">
              <Flame size={14} strokeWidth={2.5} />
              <span className="text-xs font-extrabold">5-day streak</span>
            </div>
          </div>
          <div className="mt-4 h-3 rounded-full bg-ink-800 overflow-hidden">
            <div className="h-full rounded-full bg-lime transition-all duration-700" style={{ width: '82%' }} />
          </div>
          <p className="text-[11px] font-bold text-gray-500 mt-2">82% of monthly goal · 4 visits to go</p>
        </SectionCard>

        <SectionCard icon={<Wallet size={18} />} title="Fees Summary" delay={140} action={<StatusBadge status="paid" />}>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-bold tracking-widest text-gray-500">SK FITNESS · DECEMBER 2026</p>
              <p className="text-3xl font-extrabold tracking-tight mt-1">{inr(1500)}</p>
            </div>
            <Link to="/fees" className="w-11 h-11 rounded-full bg-ink-800 border border-white/10 flex items-center justify-center text-lime hover:bg-ink-700 transition-colors" aria-label="View fees">
              <ChevronRight size={20} />
            </Link>
          </div>
          <div className="flex items-center justify-between mt-4 text-sm">
            <span className="text-gray-400 font-semibold">Next due date</span>
            <span className="font-extrabold">01 Jan 2027</span>
          </div>
        </SectionCard>

        <SectionCard icon={<Dumbbell size={18} />} title="Today's Workout" delay={180}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-2xl font-extrabold tracking-tight">Push Day</p>
              <div className="flex items-center gap-4 mt-2 text-[13px] font-semibold text-gray-400">
                <span className="flex items-center gap-1.5"><Clock size={14} className="text-lime" /> 60 min</span>
                <span className="flex items-center gap-1.5"><ListChecks size={14} className="text-lime" /> 6 exercises</span>
              </div>
            </div>
            <span className="w-14 h-14 rounded-2xl bg-lime/10 border border-lime/25 text-lime flex items-center justify-center shrink-0">
              <Dumbbell size={26} />
            </span>
          </div>
          <Button label="Start Workout" className="w-full mt-4" />
        </SectionCard>
      </div>

      <Card className="p-5 animate-fade-up" >
        <h2 className="font-extrabold text-[15px] sm:text-base mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map(({ label, icon: Icon, to, desc }) => (
            <Link
              key={label}
              to={to}
              className="group flex flex-col gap-2.5 p-4 rounded-2xl bg-ink-800 border border-white/[0.06] hover:border-lime/40 transition-all duration-200 active:scale-[0.98] min-h-[104px]"
            >
              <span className="w-10 h-10 rounded-xl bg-lime/10 text-lime flex items-center justify-center group-hover:bg-lime group-hover:text-ink-950 transition-colors">
                <Icon size={19} />
              </span>
              <div>
                <p className="text-sm font-extrabold">{label}</p>
                <p className="text-[11px] text-gray-500 font-semibold mt-0.5">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </Card>

      {!attendanceMarked && (
        <Card className="p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-lime/20 animate-fade-up">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-lime/10 text-lime flex items-center justify-center shrink-0"><CalendarCheck size={19} /></span>
            <div>
              <p className="font-extrabold text-sm">Haven't checked in today</p>
              <p className="text-xs text-gray-500 font-semibold mt-0.5">Mark your attendance to keep your streak alive.</p>
            </div>
          </div>
          <Link to="/attendance" className="w-full sm:w-auto shrink-0">
            <Button label="Mark Attendance" className="w-full" />
          </Link>
        </Card>
      )}
    </div>
  );
}
