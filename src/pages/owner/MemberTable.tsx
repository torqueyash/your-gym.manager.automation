import { useMemo, useState } from 'react';
import { Search, Users, Eye, Filter } from 'lucide-react';
import Card from '@/components/Card';
import StatusBadge from '@/components/StatusBadge';
import Modal from '@/components/Modal';
import Button from '@/components/Button';
import { useToast } from '@/components/Toast';
import { members, type Member } from '@/mock-data/mockData';

type FilterKey = 'all' | 'active' | 'inactive' | 'pending';

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'inactive', label: 'Inactive' },
  { key: 'pending', label: 'Pending Fees' },
];

export default function MemberTable() {
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selected, setSelected] = useState<Member | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((m) => {
      if (filter === 'active' && !m.active) return false;
      if (filter === 'inactive' && m.active) return false;
      if (filter === 'pending' && m.feeStatus === 'paid') return false;
      if (!q) return true;
      return m.name.toLowerCase().includes(q) || m.id.toLowerCase().includes(q) || m.mobile.includes(q);
    });
  }, [query, filter]);

  const resetFilters = () => {
    setQuery('');
    setFilter('all');
  };

  return (
    <Card className="animate-fade-up">
      <div className="p-5 pb-4">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center shrink-0"><Users size={18} /></span>
            <h2 className="font-bold text-[15px] sm:text-base">Members</h2>
          </div>
          <Button label="Add Member" className="!h-10 !px-4 !text-sm shrink-0" onClick={() => setAddOpen(true)} />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, ID or mobile…"
              className="w-full h-11 bg-ink-900 border border-white/10 rounded-btn pl-11 pr-4 text-sm font-semibold placeholder:text-gray-600 placeholder:font-normal focus:outline-none focus:border-lime focus:ring-1 focus:ring-lime/40 transition-colors"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 sm:mx-0 sm:px-0">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`h-11 px-4 rounded-btn text-xs font-extrabold whitespace-nowrap border transition-colors shrink-0 ${
                  filter === f.key ? 'bg-lime text-ink-950 border-lime' : 'bg-ink-900 text-gray-400 border-white/10 hover:text-white hover:border-lime/40'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mx-5 mb-5 rounded-2xl border border-dashed border-white/10 py-12 flex flex-col items-center text-center px-4">
          <span className="w-12 h-12 rounded-full bg-ink-800 flex items-center justify-center text-gray-500"><Filter size={22} /></span>
          <p className="mt-3 font-extrabold text-sm">No members found</p>
          <p className="text-xs text-gray-500 font-semibold mt-1">Try a different search or clear the filters.</p>
          <button onClick={resetFilters} className="mt-4 text-xs font-extrabold text-lime hover:underline">Clear filters</button>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block px-5 pb-5">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[11px] font-extrabold tracking-widest text-gray-500 border-b border-white/[0.06]">
                  <th className="text-left py-2.5 px-2">MEMBER</th>
                  <th className="text-left py-2.5 px-2">MOBILE</th>
                  <th className="text-left py-2.5 px-2">PLAN</th>
                  <th className="text-left py-2.5 px-2">JOIN DATE</th>
                  <th className="text-left py-2.5 px-2">EXPIRY</th>
                  <th className="text-left py-2.5 px-2">FEES</th>
                  <th className="text-left py-2.5 px-2">STATUS</th>
                  <th className="py-2.5 px-2" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((m) => (
                  <tr key={m.id} className="border-b border-white/[0.04] last:border-0 hover:bg-ink-800/50 transition-colors">
                    <td className="py-3 px-2">
                      <p className="font-extrabold">{m.name}</p>
                      <p className="text-[11px] text-gray-500 font-semibold">{m.id}</p>
                    </td>
                    <td className="py-3 px-2 text-gray-400 font-semibold">{m.mobile}</td>
                    <td className="py-3 px-2 font-semibold">{m.plan}</td>
                    <td className="py-3 px-2 text-gray-400 font-semibold">{m.joinDate}</td>
                    <td className="py-3 px-2 text-gray-400 font-semibold">{m.expiry}</td>
                    <td className="py-3 px-2"><StatusBadge status={m.feeStatus} /></td>
                    <td className="py-3 px-2"><StatusBadge status={m.active ? 'active' : 'inactive'} /></td>
                    <td className="py-3 px-2 text-right">
                      <button onClick={() => setSelected(m)} className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-ink-800 border border-white/10 text-xs font-extrabold text-lime hover:border-lime/40 transition-colors">
                        <Eye size={14} /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden px-5 pb-5 space-y-2.5">
            {filtered.map((m) => (
              <button key={m.id} onClick={() => setSelected(m)} className="w-full text-left p-4 rounded-2xl bg-ink-800/60 border border-white/[0.05] hover:border-lime/40 active:scale-[0.99] transition-all">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-extrabold text-sm truncate">{m.name}</p>
                    <p className="text-[11px] text-gray-500 font-semibold">{m.id} · {m.mobile}</p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-ink-700 flex items-center justify-center text-lime shrink-0"><Eye size={15} /></span>
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  <StatusBadge status={m.feeStatus} />
                  <StatusBadge status={m.active ? 'active' : 'inactive'} />
                  <span className="text-[11px] font-bold text-gray-500 ml-auto">{m.plan}</span>
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Member Details">
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="w-14 h-14 rounded-full bg-lime text-ink-950 flex items-center justify-center font-extrabold text-xl">
                {selected.name.split(' ').map((n) => n[0]).join('')}
              </span>
              <div>
                <p className="font-extrabold text-lg">{selected.name}</p>
                <p className="text-xs text-gray-500 font-bold">{selected.id}</p>
              </div>
              <div className="ml-auto flex flex-col items-end gap-1.5">
                <StatusBadge status={selected.active ? 'active' : 'inactive'} />
                <StatusBadge status={selected.feeStatus} />
              </div>
            </div>
            <dl className="rounded-2xl bg-ink-800 border border-white/[0.06] p-4 divide-y divide-white/[0.05]">
              {[['Mobile', selected.mobile], ['Plan', selected.plan], ['Joined', selected.joinDate], ['Expires', selected.expiry], ['Visits this month', String(selected.visitsThisMonth)]].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2.5 text-sm first:pt-0 last:pb-0">
                  <dt className="text-gray-400 font-semibold">{k}</dt>
                  <dd className="font-extrabold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="grid grid-cols-2 gap-3">
              <Button label="Record Payment" variant="secondary" className="!px-2" onClick={() => { toast(`Payment recorded for ${selected.name}`, 'success'); setSelected(null); }} />
              <Button label="Send Reminder" variant="secondary" className="!px-2" onClick={() => { toast(`Payment reminder sent to ${selected.name}`, 'info'); setSelected(null); }} />
            </div>
          </div>
        )}
      </Modal>

      <AddMemberModal open={addOpen} onClose={() => setAddOpen(false)} onAdded={(name) => toast(`${name} added to members`, 'success')} />
    </Card>
  );
}

function AddMemberModal({ open, onClose, onAdded }: { open: boolean; onClose: () => void; onAdded: (name: string) => void }) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [plan, setPlan] = useState('With Cardio · 1 Month');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const save = () => {
    if (!name.trim() || !mobile.trim()) {
      setError('Name and mobile number are required.');
      return;
    }
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setName(''); setMobile(''); setError('');
      onAdded(name.trim());
      onClose();
    }, 900);
  };

  const inputCls = 'w-full h-12 bg-ink-900 border border-white/10 rounded-btn px-4 text-[15px] font-semibold placeholder:text-gray-600 placeholder:font-normal focus:outline-none focus:border-lime focus:ring-1 focus:ring-lime/40 transition-colors';

  return (
    <Modal open={open} onClose={onClose} title="Add New Member">
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-400 mb-1.5">Full name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Jordan Lee" className={inputCls} />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-400 mb-1.5">Mobile number</label>
          <input value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="+91 …" className={inputCls} />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-400 mb-1.5">Membership plan</label>
          <select value={plan} onChange={(e) => setPlan(e.target.value)} className={inputCls + ' [color-scheme:dark]'}>
            <option>With Cardio · 1 Month</option>
            <option>With Cardio · 3 Months</option>
            <option>With Cardio · 1 Year</option>
            <option>Without Cardio · 1 Month</option>
            <option>Without Cardio · 3 Months</option>
          </select>
        </div>
        {error && <p className="text-xs text-red-400 font-semibold">{error}</p>}
        <Button label={saving ? 'Adding…' : 'Add Member'} className="w-full" onClick={save} loading={saving} disabled={saving} />
      </div>
    </Modal>
  );
}
