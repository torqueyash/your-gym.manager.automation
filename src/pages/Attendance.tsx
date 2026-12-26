import { useState } from 'react';
import { CalendarCheck, Flame, Target, Percent, ChevronLeft, ChevronRight, CheckCircle2, XCircle, Loader2, Clock } from 'lucide-react';
import SectionCard from '@/components/SectionCard';
import Card from '@/components/Card';
import StatusBadge from '@/components/StatusBadge';
import Button from '@/components/Button';
import { useToast } from '@/components/Toast';
import { useApp } from '@/hooks/useApp';
import { presentDays, attendanceHistory } from '@/mock-data/mockData';
import { gymInfo } from '@/mock-data/gymInfo';
const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const TODAY = { year: 2026, month: 11, day: 10 }; // 10 Dec 2026

function getMonthGrid(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(first).fill(null);
  for (let d = 1; d <= days; d++) cells.push(d);
  return cells;
}

function Stat({ icon, value, label, delay }: { icon: React.ReactNode; value: string; label: string; delay: number }) {
  return (
    <Card className="p-4 animate-fade-up" >
      <div style={{ animationDelay: `${delay}ms` }}>
        <span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center">{icon}</span>
        <p className="text-2xl font-extrabold tracking-tight mt-3">{value}</p>
        <p className="text-[11px] font-bold text-gray-500 mt-0.5">{label}</p>
      </div>
    </Card>
  );
}

function SessionHours() {
  return (
    <Card className="p-4 border-lime/15 animate-fade-up">
      <div className="flex items-center gap-2 mb-3">
        <Clock size={16} className="text-lime" />
        <p className="text-xs font-extrabold tracking-widest text-gray-400">GYM HOURS</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {gymInfo.hours.map((item) => (
          <div key={item.label} className={`rounded-xl px-3 py-2.5 ${item.label === 'Sunday' ? 'bg-red-500/10 border border-red-500/20' : item.label === 'Break' ? 'bg-ink-800 border border-white/[0.05]' : 'bg-lime/10 border border-lime/15'}`}>
            <p className="text-[11px] font-extrabold">{item.label}</p>
            <p className={`text-[11px] font-bold mt-1 ${item.label === 'Sunday' ? 'text-red-300' : 'text-gray-400'}`}>{item.time}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default function Attendance() {
  const { attendanceMarked, markAttendance: recordCheckIn } = useApp();
  const { toast } = useToast();
  const [view, setView] = useState({ year: TODAY.year, month: TODAY.month });
  const [checkingIn, setCheckingIn] = useState(false);
  const [justMarked, setJustMarked] = useState(false);
  const [extraDays, setExtraDays] = useState<number[]>([]);

  const checked = attendanceMarked || justMarked;
  const allPresent = new Set([...presentDays, ...extraDays]);
  const isCurrentMonth = view.year === TODAY.year && view.month === TODAY.month;
  const monthLabel = `${MONTHS[view.month]} ${view.year}`;

  const shift = (dir: 1 | -1) => {
    const m = view.month + dir;
    setView(m < 0 ? { year: view.year - 1, month: 11 } : m > 11 ? { year: view.year + 1, month: 0 } : { ...view, month: m });
  };

  const checkIn = () => {
    setCheckingIn(true);
    window.setTimeout(() => {
      setCheckingIn(false);
      setJustMarked(true);
      recordCheckIn();
      setExtraDays([TODAY.day]);
      toast('Attendance marked. See you tomorrow!', 'success');
    }, 1400);
  };

  const cells = getMonthGrid(view.year, view.month);

  return (
    <div className="space-y-5">
      <header className="animate-fade-up">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">My Attendance</h1>
        <p className="text-sm text-gray-400 font-semibold mt-1">Stay consistent. Keep progressing.</p>
      </header>

      <SessionHours />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        <Stat icon={<CalendarCheck size={18} />} value="18" label="Visits this month" delay={0} />
        <Stat icon={<Percent size={18} />} value="82%" label="Attendance rate" delay={40} />
        <Stat icon={<Flame size={18} />} value="5 days" label="Current streak" delay={80} />
        <Stat icon={<Target size={18} />} value="22" label="Monthly goal" delay={120} />
      </div>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-5">
        <SectionCard icon={<CalendarCheck size={18} />} title="Attendance Calendar" delay={140}
          action={
            <div className="flex items-center gap-1">
              <button onClick={() => shift(-1)} className="w-8 h-8 rounded-lg bg-ink-800 border border-white/10 flex items-center justify-center text-gray-400 hover:text-lime hover:border-lime/40 transition-colors" aria-label="Previous month"><ChevronLeft size={16} /></button>
              <span className="text-xs font-extrabold px-2 min-w-[110px] text-center">{monthLabel}</span>
              <button onClick={() => shift(1)} className="w-8 h-8 rounded-lg bg-ink-800 border border-white/10 flex items-center justify-center text-gray-400 hover:text-lime hover:border-lime/40 transition-colors" aria-label="Next month"><ChevronRight size={16} /></button>
            </div>
          }
        >
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center">
            {WEEKDAYS.map((d) => (
              <span key={d} className="text-[10px] font-extrabold tracking-widest text-gray-500 pb-1">{d.toUpperCase()}</span>
            ))}
            {cells.map((d, i) => {
              if (d === null) return <span key={`e${i}`} />;
              const isToday = isCurrentMonth && d === TODAY.day;
              const present = allPresent.has(d);
              const future = !isCurrentMonth || d > TODAY.day;
              let cls = 'bg-ink-800 text-gray-300 border border-white/[0.06]'; // absent / unmarked
              if (future) cls = 'bg-ink-900/60 text-gray-600 border border-white/[0.03]';
              if (present) cls = 'bg-lime text-ink-950 font-extrabold border border-lime shadow-glow';
              return (
                <div
                  key={d}
                  className={`aspect-square rounded-xl flex items-center justify-center text-[13px] font-bold border transition-all ${cls} ${isToday ? 'ring-2 ring-white ring-offset-2 ring-offset-ink-850' : ''}`}
                >
                  {d}
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-4 pt-4 border-t border-white/[0.06]">
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400"><span className="w-3 h-3 rounded bg-lime" /> Present</span>
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400"><span className="w-3 h-3 rounded bg-ink-700" /> Absent</span>
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400"><span className="w-3 h-3 rounded bg-ink-900 border border-white/10" /> Upcoming</span>
          </div>
        </SectionCard>

        <div className="space-y-5">
          {checked ? (
            <Card className="p-5 border-emerald-500/25 animate-fade-up">
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center animate-check-pop shrink-0">
                  <CheckCircle2 size={28} />
                </span>
                <div>
                  <p className="font-extrabold">You're checked in!</p>
                  <p className="text-xs text-gray-500 font-semibold mt-0.5">10 Dec 2026 · 6:30 AM · Morning Session</p>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="p-5 border-lime/20 animate-fade-up" >
              <div style={{ animationDelay: '160ms' }}>
                <p className="font-extrabold">Today's check-in</p>
                <p className="text-xs text-gray-500 font-semibold mt-1">Morning 6:00 AM – 12:00 PM · Evening 3:00 PM – 10:00 PM</p>
                <Button label="Mark Today's Attendance" className="w-full mt-4" onClick={checkIn} loading={checkingIn} disabled={checkingIn} />
              </div>
            </Card>
          )}

          <SectionCard icon={<CalendarCheck size={18} />} title="Recent History" delay={180}>
            <div className="space-y-2">
              {attendanceHistory.map((a) => (
                <div key={a.date} className="flex items-center gap-3 p-3 rounded-2xl bg-ink-800/60 border border-white/[0.04]">
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${a.status === 'present' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-orange-500/15 text-orange-400'}`}>
                    {a.status === 'present' ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-extrabold">{a.date}</p>
                    <p className="text-[11px] text-gray-500 font-semibold">{a.checkIn} · {a.session}</p>
                  </div>
                  <StatusBadge status={a.status} />
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      {checkingIn && (
        <div className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-4 bg-black/70 backdrop-blur-sm">
          <Loader2 size={44} className="text-lime animate-spin" />
          <p className="font-extrabold">Checking you in…</p>
        </div>
      )}

    </div>
  );
}
