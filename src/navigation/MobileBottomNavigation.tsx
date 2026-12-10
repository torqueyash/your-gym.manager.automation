import { NavLink } from 'react-router-dom';
import { Home, Wallet, CalendarCheck, User, LayoutDashboard } from 'lucide-react';
import { useApp } from '@/hooks/useApp';

export const memberNav = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/fees', label: 'Fees', icon: Wallet },
  { to: '/attendance', label: 'Attendance', icon: CalendarCheck },
  { to: '/profile', label: 'Profile', icon: User },
];

export const ownerNav = [
  { to: '/owner', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/home', label: 'Home', icon: Home },
  { to: '/fees', label: 'Fees', icon: Wallet },
  { to: '/attendance', label: 'Attendance', icon: CalendarCheck },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function MobileBottomNavigation() {
  const { role } = useApp();
  const items = role === 'owner' ? ownerNav : memberNav;

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 lg:hidden bg-ink-900/95 backdrop-blur border-t border-white/[0.06] pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-4 max-w-lg mx-auto">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-3 min-h-[56px] text-[11px] font-bold transition-colors duration-150 ${
                isActive ? 'text-lime' : 'text-gray-500 hover:text-gray-300'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`rounded-lg px-3 py-0.5 transition-colors ${isActive ? 'bg-lime/10' : ''}`}>
                  <Icon size={21} strokeWidth={isActive ? 2.4 : 2} />
                </span>
                {label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
