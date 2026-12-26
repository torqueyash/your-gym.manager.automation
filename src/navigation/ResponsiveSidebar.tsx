import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { PanelLeftClose, PanelLeftOpen, UserCog, User, LogOut } from 'lucide-react';
import { memberNav, ownerNav } from './MobileBottomNavigation';
import { useApp } from '@/hooks/useApp';
import { gymInfo } from '@/mock-data/gymInfo';

export default function ResponsiveSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { role, setRole, logout } = useApp();
  const navigate = useNavigate();
  const items = role === 'owner' ? ownerNav : memberNav;

  const switchRole = () => {
    setRole(role === 'member' ? 'owner' : 'member');
    navigate(role === 'member' ? '/owner' : '/home');
  };

  return (
    <aside
      className={`hidden lg:flex flex-col fixed inset-y-0 left-0 z-50 bg-ink-900 border-r border-white/[0.06] transition-[width] duration-300 ${collapsed ? 'w-[76px]' : 'w-64'}`}
    >
      <div className="flex items-center gap-3 h-16 px-5 shrink-0">
        <img src="/sk_fitness_logo.jpg" alt="SK Fitness logo" className="w-9 h-9 rounded-xl object-cover shrink-0" />
        {!collapsed && (
          <div className="min-w-0">
            <p className="font-extrabold text-sm leading-tight truncate">{gymInfo.name.toUpperCase()}</p>
            <p className="text-[10px] font-bold tracking-[0.2em] text-lime">GOVANDI EAST</p>
          </div>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto no-scrollbar">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 h-11 px-3 rounded-xl text-sm font-bold transition-all duration-150 ${
                isActive ? 'bg-lime/10 text-lime' : 'text-gray-400 hover:text-white hover:bg-ink-800'
              } ${collapsed ? 'justify-center' : ''}`
            }
            title={label}
          >
            <Icon size={20} className="shrink-0" />
            {!collapsed && label}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 pb-4 space-y-1 shrink-0">
        <button
          onClick={switchRole}
          className={`w-full flex items-center gap-3 h-11 px-3 rounded-xl text-sm font-bold text-gray-400 hover:text-white hover:bg-ink-800 transition-colors ${collapsed ? 'justify-center' : ''}`}
          title={role === 'member' ? 'Switch to Owner' : 'Switch to Member'}
        >
          {role === 'member' ? <UserCog size={20} className="shrink-0" /> : <User size={20} className="shrink-0" />}
          {!collapsed && (role === 'member' ? 'Owner Panel' : 'Member View')}
        </button>
        <button
          onClick={logout}
          className={`w-full flex items-center gap-3 h-11 px-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-colors ${collapsed ? 'justify-center' : ''}`}
          title="Log out"
        >
          <LogOut size={20} className="shrink-0" />
          {!collapsed && 'Log Out'}
        </button>
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="w-full flex items-center gap-3 h-11 px-3 rounded-xl text-sm font-bold text-gray-500 hover:text-white hover:bg-ink-800 transition-colors"
        >
          {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
          {!collapsed && 'Collapse'}
        </button>
      </div>
    </aside>
  );
}
