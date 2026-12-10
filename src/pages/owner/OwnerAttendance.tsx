import { useMemo, useState } from 'react';
import { CalendarCheck, Search, Clock, LogIn } from 'lucide-react';
import Card from '@/components/Card';
import StatusBadge from '@/components/StatusBadge';
import { todayCheckins, attendanceHistory } from '@/mock-data/mockData';

export default function OwnerAttendance() {
  const [query, setQuery] = useState('');

  const checkins = useMemo(
    () => todayCheckins.filter((c) => (query ? c.name.toLowerCase().includes(query.toLowerCase()) || c.id.toLowerCase().includes(query.toLowerCase()) : true)),
    [query]
  );

  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <Card className="p-5 animate-fade-up">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center shrink-0"><LogIn size={18} /></span>
          <div className="min-w-0">
            <h2 className="font-bold text-[15px] sm:text-base">Today's Check-ins</h2>
            <p className="text-[11px] font-bold text-gray-500">86 checked in so far</p>
          </div>
        </div>
        <div className="relative mb-3">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search check-ins…"
            className="w-full h-11 bg-ink-900 border border-white/10 rounded-btn pl-10 pr-4 text-sm font-semibold placeholder:text-gray-600 placeholder:font-normal focus:outline-none focus:border-lime focus:ring-1 focus:ring-lime/40 transition-colors"
          />
        </div>
        <div className="space-y-2 max-h-72 overflow-y-auto no-scrollbar">
          {checkins.length === 0 && (
            <p className="text-sm text-gray-500 font-semibold text-center py-8">No matching check-ins today.</p>
          )}
          {checkins.map((c) => (
            <div key={c.id + c.time} className="flex items-center gap-3 p-3 rounded-2xl bg-ink-800/60 border border-white/[0.04]">
              <span className="w-9 h-9 rounded-full bg-lime/10 text-lime flex items-center justify-center font-extrabold text-xs shrink-0">
                {c.name.split(' ').map((n) => n[0]).join('')}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-extrabold truncate">{c.name}</p>
                <p className="text-[11px] text-gray-500 font-semibold">{c.id} · {c.session}</p>
              </div>
              <span className="flex items-center gap-1 text-xs font-extrabold text-lime shrink-0"><Clock size={12} /> {c.time}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5 animate-fade-up" >
        <div style={{ animationDelay: '60ms' }}>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center shrink-0"><CalendarCheck size={18} /></span>
            <div className="min-w-0">
              <h2 className="font-bold text-[15px] sm:text-base">Attendance Activity</h2>
              <p className="text-[11px] font-bold text-gray-500">Sample member · GYM-1024</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[['86', 'Today'], ['82%', 'This month'], ['2,190', 'This year']].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-ink-800 border border-white/[0.05] p-3 text-center">
                <p className="text-lg font-extrabold text-lime">{v}</p>
                <p className="text-[10px] font-bold text-gray-500 mt-0.5">{l}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {attendanceHistory.slice(0, 5).map((a) => (
              <div key={a.date} className="flex items-center gap-3 p-3 rounded-2xl bg-ink-800/60 border border-white/[0.04]">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-extrabold">{a.date}</p>
                  <p className="text-[11px] text-gray-500 font-semibold">{a.checkIn} · {a.session}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
