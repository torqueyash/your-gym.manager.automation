import { Users, UserCheck, UserX, CalendarCheck, IndianRupee, Wallet } from 'lucide-react';

interface Props {
  delay?: number;
}

const stats = [
  { icon: Users, value: '250', label: 'Total Members', delay: 0 },
  { icon: UserCheck, value: '218', label: 'Active Members', delay: 40 },
  { icon: UserX, value: '32', label: 'Inactive Members', delay: 80 },
  { icon: CalendarCheck, value: '86', label: "Today's Attendance", delay: 120 },
  { icon: IndianRupee, value: '₹2,45,000', label: 'Fees Collected', delay: 160 },
  { icon: Wallet, value: '₹28,500', label: 'Pending Fees', delay: 200 },
];

export default function OwnerStats({ delay = 0 }: Props) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-5">
      {stats.map(({ icon: Icon, value, label, delay: d }) => (
        <div
          key={label}
          style={{ animationDelay: `${delay + d}ms` }}
          className="bg-ink-850 border border-white/[0.06] rounded-card shadow-card p-4 animate-fade-up"
        >
          <span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center">
            <Icon size={18} />
          </span>
          <p className="text-xl sm:text-2xl font-extrabold tracking-tight mt-3">{value}</p>
          <p className="text-[11px] font-bold text-gray-500 mt-0.5">{label}</p>
        </div>
      ))}
    </div>
  );
}
