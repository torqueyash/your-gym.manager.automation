import { CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

type Status = 'paid' | 'pending' | 'overdue' | 'active' | 'inactive' | 'present' | 'absent' | 'expiring';

const config: Record<Status, { label: string; cls: string; icon?: typeof CheckCircle2 }> = {
  paid: { label: 'Paid', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25', icon: CheckCircle2 },
  present: { label: 'Present', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25', icon: CheckCircle2 },
  active: { label: 'Active', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25', icon: CheckCircle2 },
  pending: { label: 'Pending', cls: 'bg-orange-500/15 text-orange-400 border-orange-500/25', icon: Clock },
  expiring: { label: 'Expiring soon', cls: 'bg-orange-500/15 text-orange-400 border-orange-500/25', icon: Clock },
  absent: { label: 'Absent', cls: 'bg-orange-500/15 text-orange-400 border-orange-500/25', icon: Clock },
  overdue: { label: 'Overdue', cls: 'bg-red-500/15 text-red-400 border-red-500/25', icon: AlertTriangle },
  inactive: { label: 'Inactive', cls: 'bg-red-500/15 text-red-400 border-red-500/25', icon: AlertTriangle },
};

export default function StatusBadge({ status, label }: { status: Status; label?: string }) {
  const c = config[status];
  const Icon = c.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold whitespace-nowrap ${c.cls}`}>
      {Icon && <Icon size={12} strokeWidth={2.5} />}
      {label ?? c.label}
    </span>
  );
}
