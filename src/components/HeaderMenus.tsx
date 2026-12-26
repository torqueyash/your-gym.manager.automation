import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, LogOut, UserCog, User, Settings } from 'lucide-react';
import { useApp } from '@/hooks/useApp';
import { useToast } from '@/components/Toast';

const notifications = [
  { title: 'Membership renewed', body: 'With Cardio plan active until 31 Dec 2026.', time: '2h ago' },
  { title: 'Fee payment received', body: '₹1,500 received for December 2026.', time: '1d ago' },
  { title: 'Streak milestone', body: '5-day streak. Keep it going!', time: '2d ago' },
];

export function useCloseOnClickOutside() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((o) => !o);
  const close = () => setOpen(false);
  const handleBlur = (e: React.FocusEvent) => {
    if (!ref.current?.contains(e.relatedTarget as Node)) close();
  };
  return { ref, open, toggle, close, handleBlur };
}

export function NotificationsMenu() {
  const { ref, open, toggle, close, handleBlur } = useCloseOnClickOutside();
  return (
    <div className="relative" ref={ref} onBlur={handleBlur}>
      <button
        onClick={toggle}
        className="relative w-10 h-10 rounded-full bg-ink-850 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-lime/40 transition-colors"
        aria-label="Notifications"
      >
        <Bell size={18} />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-lime" />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-[calc(100vw-32px)] sm:w-80 bg-ink-850 border border-white/10 rounded-2xl shadow-card animate-scale-in overflow-hidden z-50">
          <p className="px-4 py-3 text-xs font-extrabold tracking-widest text-gray-500 border-b border-white/[0.06]">NOTIFICATIONS</p>
          <div className="max-h-72 overflow-y-auto no-scrollbar">
            {notifications.map((n) => (
              <button key={n.title} onClick={close} className="w-full text-left px-4 py-3 hover:bg-ink-800 transition-colors border-b border-white/[0.04] last:border-0">
                <p className="text-sm font-bold">{n.title}</p>
                <p className="text-[13px] text-gray-400">{n.body}</p>
                <p className="text-[11px] text-gray-600 mt-0.5">{n.time}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function ProfileMenu() {
  const { ref, open, toggle, close, handleBlur } = useCloseOnClickOutside();
  const { role, setRole, logout, memberName } = useApp();
  const navigate = useNavigate();

  const switchRole = () => {
    setRole(role === 'member' ? 'owner' : 'member');
    navigate(role === 'member' ? '/owner' : '/home');
    close();
  };

  return (
    <div className="relative" ref={ref} onBlur={handleBlur}>
      <button
        onClick={toggle}
        className="flex items-center gap-2.5 pl-1 pr-2 py-1.5 rounded-full bg-ink-850 border border-white/10 hover:border-lime/40 transition-colors"
      >
        <span className="w-8 h-8 rounded-full bg-lime text-ink-950 flex items-center justify-center font-extrabold text-sm">
          {memberName[0]}
        </span>
        <ChevronDown size={16} className={`text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-60 bg-ink-850 border border-white/10 rounded-2xl shadow-card animate-scale-in overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-white/[0.06]">
            <p className="font-bold text-sm">{memberName} Mercer</p>
            <p className="text-xs text-gray-500">GYM-1024 · With Cardio · 1 Month</p>
          </div>
          <div className="p-1.5">
            <button onClick={() => { navigate('/profile'); close(); }} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-bold text-gray-300 hover:bg-ink-800 hover:text-white transition-colors">
              <User size={16} /> My Profile
            </button>
            <button onClick={switchRole} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-bold text-gray-300 hover:bg-ink-800 hover:text-white transition-colors">
              {role === 'member' ? <UserCog size={16} /> : <User size={16} />}
              {role === 'member' ? 'Switch to Owner' : 'Switch to Member'}
            </button>
            <button onClick={close} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-bold text-gray-300 hover:bg-ink-800 hover:text-white transition-colors">
              <Settings size={16} /> Settings
            </button>
            <button onClick={() => { logout(); close(); }} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-colors">
              <LogOut size={16} /> Log Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function OwnerHeaderExtras() {
  const { toast } = useToast();
  const [date, setDate] = useState('2026-12-10');
  return (
    <div className="flex items-center gap-2.5">
      <input
        type="date"
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          toast('Report data updated for selected date', 'info');
        }}
        className="h-10 bg-ink-850 border border-white/10 rounded-xl px-3 text-sm font-semibold text-gray-300 hover:border-lime/40 focus:border-lime focus:outline-none transition-colors [color-scheme:dark]"
      />
      <NotificationsMenu />
    </div>
  );
}
