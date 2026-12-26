import { Link } from 'react-router-dom';
import { Dumbbell, Crown, CalendarCheck, Wallet, Settings, LogOut, PhoneCall, MapPin, ChevronRight, ShieldCheck } from 'lucide-react';
import Card from '@/components/Card';
import StatusBadge from '@/components/StatusBadge';
import { ProfileMenu, NotificationsMenu } from '@/components/HeaderMenus';
import { useApp } from '@/hooks/useApp';

export default function Profile() {
  const { logout, role } = useApp();

  const links = [
    { icon: Crown, label: 'Membership Details', desc: 'Premium Monthly · GYM-1024', to: '/fees' },
    { icon: Wallet, label: 'Fees & Payments', desc: 'December paid · next due 01 Jan', to: '/fees' },
    { icon: CalendarCheck, label: 'Attendance', desc: '18 visits · 5-day streak', to: '/attendance' },
    { icon: Settings, label: 'Settings', desc: 'Notifications & preferences', to: '/profile' },
  ];

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between gap-3 animate-fade-up lg:hidden">
        <h1 className="text-2xl font-extrabold tracking-tight">Profile</h1>
        <div className="flex items-center gap-2.5">
          <NotificationsMenu />
          <ProfileMenu />
        </div>
      </header>

      <Card className="p-6 animate-fade-up" >
        <div style={{ animationDelay: '40ms' }} className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <span className="w-20 h-20 rounded-full bg-lime text-ink-950 flex items-center justify-center font-extrabold text-3xl shrink-0">AM</span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
              <h2 className="text-xl font-extrabold">Alex Mercer</h2>
              <StatusBadge status="active" />
              {role === 'owner' && <span className="px-2 py-0.5 rounded-full bg-lime/10 border border-lime/25 text-lime text-[10px] font-extrabold">OWNER DEMO</span>}
            </div>
            <p className="text-sm text-gray-500 font-semibold mt-1">GYM-1024 · Premium Monthly · Member since Jan 2025</p>
            <p className="text-sm text-gray-400 font-semibold mt-0.5">alex@ironhouse.fit · +91 98450 11223</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-6">
          {[['18', 'Visits'], ['82%', 'Rate'], ['5', 'Streak']].map(([v, l]) => (
            <div key={l} className="rounded-2xl bg-ink-800 border border-white/[0.05] p-3 text-center">
              <p className="text-lg font-extrabold text-lime">{v}</p>
              <p className="text-[10px] font-bold text-gray-500 mt-0.5 uppercase tracking-wider">{l}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="space-y-2.5 animate-fade-up" style={{ animationDelay: '80ms' }}>
        {links.map(({ icon: Icon, label, desc, to }) => (
          <Link key={label} to={to} className="flex items-center gap-3.5 p-4 rounded-card bg-ink-850 border border-white/[0.06] shadow-card hover:border-lime/40 active:scale-[0.99] transition-all">
            <span className="w-10 h-10 rounded-xl bg-lime/10 text-lime flex items-center justify-center shrink-0"><Icon size={18} /></span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-extrabold">{label}</p>
              <p className="text-[11px] text-gray-500 font-semibold mt-0.5">{desc}</p>
            </div>
            <ChevronRight size={18} className="text-gray-600 shrink-0" />
          </Link>
        ))}
      </div>

      <Card className="p-5 animate-fade-up" >
        <div style={{ animationDelay: '120ms' }} className="space-y-3.5">
          <h2 className="font-extrabold text-[15px]">Gym Contact</h2>
          <p className="flex items-center gap-3 text-sm font-semibold text-gray-400"><PhoneCall size={16} className="text-lime shrink-0" /> +91 80 4567 8900</p>
          <p className="flex items-center gap-3 text-sm font-semibold text-gray-400"><MapPin size={16} className="text-lime shrink-0" /> 12 MG Road, Bengaluru 560001</p>
          <p className="flex items-center gap-3 text-sm font-semibold text-gray-400"><ShieldCheck size={16} className="text-lime shrink-0" /> Front desk: 5:30 AM – 10:30 PM daily</p>
        </div>
      </Card>

      <button
        onClick={logout}
        className="w-full flex items-center justify-center gap-2 h-13 h-[52px] rounded-card bg-ink-850 border border-red-500/25 text-red-400 font-extrabold text-[15px] hover:bg-red-500/10 active:scale-[0.99] transition-all animate-fade-up"
      >
        <LogOut size={18} /> Log Out
      </button>

      <div className="flex flex-col items-center gap-1.5 pb-2 pt-1 opacity-40">
        <span className="w-9 h-9 rounded-xl bg-lime text-ink-950 flex items-center justify-center"><Dumbbell size={18} strokeWidth={2.6} /></span>
        <p className="text-[11px] font-extrabold tracking-[0.25em]">IRON HOUSE FITNESS</p>
        <p className="text-[10px] text-gray-600">© 2026 · Prototype</p>
      </div>
    </div>
  );
}
