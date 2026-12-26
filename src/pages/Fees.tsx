import { useState } from 'react';
import { Wallet, IdCard, Receipt, CheckCircle2, CreditCard, Loader2, Clock, MapPin } from 'lucide-react';
import SectionCard from '@/components/SectionCard';
import Card from '@/components/Card';
import StatusBadge from '@/components/StatusBadge';
import Modal from '@/components/Modal';
import Button from '@/components/Button';
import { useToast } from '@/components/Toast';
import { paymentHistory, inr } from '@/mock-data/mockData';
import { feePlans, gymInfo } from '@/mock-data/gymInfo';

const details = [
  ['Current plan', 'With Cardio · 1 Month'],
  ['Monthly fee', '₹1,500'],
  ['Start date', '01 Dec 2026'],
  ['Expiry date', '31 Dec 2026'],
  ['Renewal date', '01 Jan 2027'],
];

function FeePlans() {
  return (
    <Card className="p-5 animate-fade-up">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-[11px] font-extrabold tracking-widest text-lime">SK FITNESS MEMBERSHIP PLANS</p>
          <h2 className="text-lg sm:text-xl font-extrabold mt-1">Choose your training plan</h2>
        </div>
        <span className="hidden sm:flex w-10 h-10 rounded-xl bg-lime/10 text-lime items-center justify-center"><Wallet size={18} /></span>
      </div>
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-5 items-start">
        <img src="/sk_fitness_fees.png" alt="SK Fitness membership fee chart" className="w-full rounded-2xl border border-white/10 object-cover" />
        <div className="grid sm:grid-cols-2 gap-3">
          {feePlans.map(({ label, accent, plans }) => (
            <div key={label} className={`rounded-2xl border p-4 ${accent === 'yellow' ? 'border-yellow-400/40 bg-yellow-400/[0.06]' : 'border-red-500/35 bg-red-500/[0.05]'}`}>
              <p className={`text-sm font-extrabold ${accent === 'yellow' ? 'text-yellow-300' : 'text-red-300'}`}>{label}</p>
              <div className="mt-3 space-y-2">
                {plans.map((plan) => (
                  <div key={plan.duration} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-gray-400 font-semibold">{plan.duration}</span>
                    <span className="font-extrabold">{inr(plan.amount)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 pt-4 border-t border-white/[0.06] text-xs font-bold text-gray-400">
        <span className="flex items-center gap-1.5"><Clock size={14} className="text-lime" /> 6:00 AM – 12:00 PM</span>
        <span className="flex items-center gap-1.5"><Clock size={14} className="text-lime" /> 3:00 PM – 10:00 PM</span>
        <span className="flex items-center gap-1.5"><MapPin size={14} className="text-lime" /> {gymInfo.address}</span>
      </div>
    </Card>
  );
}

export default function Fees() {
  const { toast } = useToast();
  const [modal, setModal] = useState<'renew' | 'done' | null>(null);
  const [paying, setPaying] = useState(false);

  const pay = () => {
    setPaying(true);
    window.setTimeout(() => {
      setPaying(false);
      setModal('done');
    }, 1600);
  };

  return (
    <div className="space-y-5">
      <header className="animate-fade-up">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Membership &amp; Fees</h1>
        <p className="text-sm text-gray-400 font-semibold mt-1">Manage your gym membership.</p>
      </header>

      <FeePlans />

      <div className="grid md:grid-cols-2 gap-5">
        <SectionCard icon={<IdCard size={18} />} title="Membership Details" delay={40} action={<StatusBadge status="active" />}>
          <div className="rounded-2xl bg-gradient-to-br from-ink-800 to-ink-900 border border-white/[0.06] p-5">
            <p className="text-[11px] font-bold tracking-widest text-gray-500">CURRENT PLAN</p>
            <p className="text-xl font-extrabold mt-1">With Cardio · 1 Month</p>
            <p className="text-sm font-extrabold text-lime mt-0.5">Member GYM-1024</p>
          </div>
          <dl className="mt-4 space-y-3">
            {details.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between text-sm">
                <dt className="text-gray-400 font-semibold">{k}</dt>
                <dd className="font-extrabold">{v}</dd>
              </div>
            ))}
          </dl>
        </SectionCard>

        <SectionCard icon={<Wallet size={18} />} title="Payment Status" delay={80} action={<StatusBadge status="paid" />}>
          <div className="text-center rounded-2xl bg-ink-800 border border-white/[0.06] p-6">
            <p className="text-[11px] font-bold tracking-widest text-gray-500">CURRENT STATUS</p>
            <p className="text-3xl font-extrabold text-emerald-400 mt-1">Paid</p>
            <p className="text-xs text-gray-500 font-semibold mt-1">No dues pending. You're all set.</p>
          </div>
          <dl className="mt-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <dt className="text-gray-400 font-semibold">Last payment</dt>
              <dd className="font-extrabold">{inr(1500)}</dd>
            </div>
            <div className="flex items-center justify-between text-sm">
              <dt className="text-gray-400 font-semibold">Payment date</dt>
              <dd className="font-extrabold">01 Dec 2026</dd>
            </div>
            <div className="flex items-center justify-between text-sm">
              <dt className="text-gray-400 font-semibold">Next payment due</dt>
              <dd className="font-extrabold">01 Jan 2027</dd>
            </div>
          </dl>
          <Button label="Renew Membership" className="w-full mt-5" onClick={() => setModal('renew')} />
        </SectionCard>
      </div>

      <Card className="animate-fade-up" >
        <div className="px-5 pt-5 pb-3 flex items-center gap-2.5" style={{ animationDelay: '120ms' }}>
          <span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center shrink-0"><Receipt size={18} /></span>
          <h2 className="font-bold text-[15px] sm:text-base">Payment History</h2>
        </div>
        <div className="px-3 pb-5">
          <div className="hidden sm:grid grid-cols-[1fr_100px_110px_110px_44px] px-2 pb-2 text-[11px] font-extrabold tracking-widest text-gray-500">
            <span>MONTH</span><span>AMOUNT</span><span>PAID ON</span><span>STATUS</span><span />
          </div>
          <div className="space-y-2">
            {paymentHistory.map((p) => (
              <div
                key={p.month}
                className="grid sm:grid-cols-[1fr_100px_110px_110px_44px] grid-cols-[1fr_auto] items-center gap-2 sm:gap-0 sm:px-2 px-3 py-3 rounded-2xl bg-ink-800/60 sm:bg-transparent border border-white/[0.04] sm:border-0 hover:bg-ink-800 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-extrabold truncate">{p.month}</p>
                  <p className="text-[11px] text-gray-500 font-semibold sm:hidden">{inr(p.amount)} · {p.date}</p>
                </div>
                <span className="hidden sm:block text-sm font-bold">{inr(p.amount)}</span>
                <span className="hidden sm:block text-sm font-semibold text-gray-400">{p.date}</span>
                <span className="sm:pl-3 justify-self-end sm:justify-self-start"><StatusBadge status={p.status} /></span>
                <button
                  onClick={() => toast(`Receipt for ${p.month} opened`, 'info')}
                  className="hidden sm:flex w-9 h-9 rounded-full bg-ink-800 border border-white/10 items-center justify-center text-gray-400 hover:text-lime hover:border-lime/40 transition-colors justify-self-end"
                  aria-label={`Receipt for ${p.month}`}
                >
                  <Receipt size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Modal open={modal === 'renew'} onClose={() => setModal(null)} title="Renew Membership">
        <div className="rounded-2xl bg-ink-800 border border-white/[0.06] p-4 space-y-3">
          <div className="flex justify-between text-sm"><span className="text-gray-400 font-semibold">With Cardio · 1 Month</span><span className="font-extrabold">{inr(1500)}</span></div>
          <div className="flex justify-between text-sm"><span className="text-gray-400 font-semibold">New period</span><span className="font-extrabold">Jan 2027</span></div>
          <div className="border-t border-white/[0.06] pt-3 flex justify-between"><span className="text-gray-400 font-semibold text-sm">Total</span><span className="font-extrabold text-lime text-lg">{inr(1500)}</span></div>
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-ink-900 border border-white/[0.06] p-4">
          <CreditCard size={20} className="text-lime shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold">•••• 4242</p>
            <p className="text-[11px] text-gray-500 font-semibold">Demo payment method</p>
          </div>
        </div>
        <p className="text-[11px] text-gray-500 font-semibold mt-3 text-center">This is a demo — no real payment will be made.</p>
        <Button label={paying ? 'Processing…' : `Pay ${inr(1500)}`} className="w-full mt-4" onClick={pay} loading={paying} disabled={paying} />
      </Modal>

      <Modal open={modal === 'done'} onClose={() => setModal(null)} title="Payment Successful">
        <div className="flex flex-col items-center text-center py-4">
          <span className="w-20 h-20 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center animate-check-pop">
            <CheckCircle2 size={48} />
          </span>
          <p className="mt-5 font-extrabold text-xl">{inr(1500)} paid</p>
          <p className="text-sm text-gray-400 mt-1 font-semibold">With Cardio · 1 Month renewed for January 2027.<br />Next due: 01 Feb 2027.</p>
          <Button label="Done" className="w-full mt-6" onClick={() => setModal(null)} />
        </div>
      </Modal>

      {paying && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <Loader2 size={44} className="text-lime animate-spin" />
        </div>
      )}
    </div>
  );
}
