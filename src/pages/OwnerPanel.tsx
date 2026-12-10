import { useNavigate } from 'react-router-dom';
import { UserPlus, CalendarCheck, Wallet, BarChart3 } from 'lucide-react';
import { NotificationsMenu, ProfileMenu, OwnerHeaderExtras } from '@/components/HeaderMenus';
import OwnerStats from './owner/OwnerStats';
import OwnerCharts from './owner/OwnerCharts';
import MemberTable from './owner/MemberTable';
import OwnerFees from './owner/OwnerFees';
import OwnerAttendance from './owner/OwnerAttendance';
import { useToast } from '@/components/Toast';

const quickActions = [
  { icon: UserPlus, label: 'Add New Member', action: 'add' },
  { icon: CalendarCheck, label: 'Mark Attendance', action: 'attendance' },
  { icon: Wallet, label: 'Manage Fees', action: 'fees' },
  { icon: BarChart3, label: 'View Reports', action: 'reports' },
] as const;

export default function OwnerPanel() {
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleAction = (action: (typeof quickActions)[number]['action']) => {
    if (action === 'add') {
      navigate('/owner#members');
      toast('Use the Add Member button in the Members section', 'info');
    } else if (action === 'attendance') {
      toast("Today's attendance is open for check-ins below", 'info');
    } else if (action === 'fees') {
      toast('Use Record Payment in the Fees section', 'info');
    } else {
      toast('Monthly report generated (demo)', 'success');
    }
  };

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between gap-3 animate-fade-up">
        <div className="flex items-center gap-3 min-w-0">
          <div className="lg:hidden w-11 h-11 rounded-full bg-lime text-ink-950 flex items-center justify-center font-extrabold text-lg shrink-0">R</div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-gray-500 tracking-wide flex items-center gap-2">
              OWNER PANEL
              <span className="px-2 py-0.5 rounded-full bg-lime/10 border border-lime/25 text-lime text-[10px] font-extrabold tracking-normal">DEMO</span>
            </p>
            <h1 className="text-xl sm:text-2xl font-extrabold truncate">Gym Overview</h1>
            <p className="text-xs text-gray-500 font-semibold hidden sm:block">Your gym at a glance.</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block"><OwnerHeaderExtras /></div>
          <div className="sm:hidden"><NotificationsMenu /></div>
          <div className="hidden lg:block"><ProfileMenu /></div>
        </div>
      </header>

      <OwnerStats />

      <OwnerCharts />

      <div id="members">
        <MemberTable />
      </div>

      <OwnerFees />

      <OwnerAttendance />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {quickActions.map(({ icon: Icon, label, action }, i) => (
          <button
            key={label}
            onClick={() => handleAction(action)}
            style={{ animationDelay: `${i * 40}ms` }}
            className="flex items-center gap-3 p-4 rounded-card bg-ink-850 border border-white/[0.06] shadow-card hover:border-lime/40 active:scale-[0.98] transition-all animate-fade-up min-h-[64px]"
          >
            <span className="w-10 h-10 rounded-xl bg-lime/10 text-lime flex items-center justify-center shrink-0"><Icon size={19} /></span>
            <span className="text-sm font-extrabold text-left">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
