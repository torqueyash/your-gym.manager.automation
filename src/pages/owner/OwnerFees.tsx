import { useState } from 'react';
import { Wallet, CheckCircle2, Clock, AlertTriangle, Eye, Plus, BellRing, IndianRupee } from 'lucide-react';
import Card from '@/components/Card';
import StatusBadge from '@/components/StatusBadge';
import Modal from '@/components/Modal';
import Button from '@/components/Button';
import { useToast } from '@/components/Toast';
import { members, inr } from '@/mock-data/mockData';

export default function OwnerFees() {
  const { toast } = useToast();
  const [modal, setModal] = useState<'record' | 'pending' | null>(null);
  const [member, setMember] = useState(members[2].name);
  const [saving, setSaving] = useState(false);

  const cards = [
    { icon: CheckCircle2, label: 'Paid Members', value: '186', cls: 'text-emerald-400 bg-emerald-500/15' },
    { icon: Clock, label: 'Pending Payments', value: '41', cls: 'text-orange-400 bg-orange-500/15' },
    { icon: AlertTriangle, label: 'Overdue Payments', value: '23', cls: 'text-red-400 bg-red-500/15' },
    { icon: IndianRupee, label: 'Monthly Revenue', value: inr(245000), cls: 'text-lime bg-lime/10' },
  ];

  const record = () => {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setModal(null);
      toast(`Payment of ${inr(1500)} recorded for ${member}`, 'success');
    }, 1100);
  };

  return (
    <>
      <Card className="p-5 animate-fade-up">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center shrink-0"><Wallet size={18} /></span>
          <h2 className="font-bold text-[15px] sm:text-base">Fees Management</h2>
        </div>

        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
          {cards.map(({ icon: Icon, label, value, cls }) => (
            <div key={label} className="rounded-2xl bg-ink-800 border border-white/[0.05] p-4">
              <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${cls}`}><Icon size={17} /></span>
              <p className="text-xl font-extrabold tracking-tight mt-3">{value}</p>
              <p className="text-[11px] font-bold text-gray-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mt-4">
          <Button label="View Pending Fees" variant="secondary" className="w-full" onClick={() => setModal('pending')} />
          <Button label="Record Payment" variant="secondary" className="w-full" onClick={() => setModal('record')} />
          <Button label="Send Reminder" variant="secondary" className="w-full" onClick={() => toast('Payment reminder sent to 64 members', 'info')} />
        </div>
      </Card>

      <Modal open={modal === 'record'} onClose={() => setModal(null)} title="Record Payment">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 mb-1.5">Member</label>
            <select value={member} onChange={(e) => setMember(e.target.value)} className="w-full h-12 bg-ink-900 border border-white/10 rounded-btn px-4 text-[15px] font-semibold focus:outline-none focus:border-lime transition-colors [color-scheme:dark]">
              {members.slice(0, 6).map((m) => <option key={m.id}>{m.name}</option>)}
            </select>
          </div>
          <div className="flex justify-between items-center rounded-2xl bg-ink-800 border border-white/[0.06] p-4">
            <span className="text-sm text-gray-400 font-semibold">Amount (Premium Monthly)</span>
            <span className="font-extrabold text-lime text-lg">{inr(1500)}</span>
          </div>
          <Button label={saving ? 'Saving…' : 'Record Payment'} className="w-full" onClick={record} loading={saving} disabled={saving} />
        </div>
      </Modal>

      <Modal open={modal === 'pending'} onClose={() => setModal(null)} title="Pending & Overdue Fees">
        <div className="space-y-2">
          {members.filter((m) => m.feeStatus !== 'paid').map((m) => (
            <div key={m.id} className="flex items-center gap-3 p-3 rounded-2xl bg-ink-800 border border-white/[0.05]">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-extrabold truncate">{m.name}</p>
                <p className="text-[11px] text-gray-500 font-semibold">{m.id} · {m.plan}</p>
              </div>
              <StatusBadge status={m.feeStatus} />
              <button
                onClick={() => toast(`Reminder sent to ${m.name}`, 'info')}
                className="w-9 h-9 rounded-full bg-ink-700 flex items-center justify-center text-orange-400 hover:text-white transition-colors shrink-0"
                aria-label={`Remind ${m.name}`}
              >
                <BellRing size={15} />
              </button>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/[0.06]">
          <span className="text-sm text-gray-400 font-semibold">Total outstanding</span>
          <span className="font-extrabold text-red-400 text-lg">{inr(28500)}</span>
        </div>
          <Button label="View Full Report" variant="secondary" className="w-full mt-4" onClick={() => { setModal(null); toast('Full fee report opened', 'info'); }} />
      </Modal>
    </>
  );
}
