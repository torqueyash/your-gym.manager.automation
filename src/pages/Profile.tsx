import { Link } from 'react-router-dom';
import { Dumbbell, Crown, CalendarCheck, Wallet, Settings, LogOut, PhoneCall, MapPin, ChevronRight, ShieldCheck, Clock, Instagram, BadgeCheck, CheckCircle2, Star } from 'lucide-react';
import Card from '@/components/Card';
import StatusBadge from '@/components/StatusBadge';
import { ProfileMenu, NotificationsMenu } from '@/components/HeaderMenus';
import { useApp } from '@/hooks/useApp';
import { gymInfo } from '@/mock-data/gymInfo';

const links = [
  { icon: Crown, label: 'Membership Details', desc: 'With Cardio · 1 Month · GYM-1024', to: '/fees' },
  { icon: Wallet, label: 'Fees & Payments', desc: 'December paid · next due 01 Jan', to: '/fees' },
  { icon: CalendarCheck, label: 'Attendance', desc: '18 visits · 5-day streak', to: '/attendance' },
  { icon: Settings, label: 'Settings', desc: 'Notifications & preferences', to: '/profile' },
];

export default function Profile() {
  const { logout, role } = useApp();

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between gap-3 animate-fade-up lg:hidden">
        <h1 className="text-2xl font-extrabold tracking-tight">Profile</h1>
        <div className="flex items-center gap-2.5">
          <NotificationsMenu />
          <ProfileMenu />
        </div>
      </header>

      <Card className="p-6 animate-fade-up">
        <div style={{ animationDelay: '40ms' }} className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <span className="w-20 h-20 rounded-full bg-lime text-ink-950 flex items-center justify-center font-extrabold text-3xl shrink-0">AM</span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
              <h2 className="text-xl font-extrabold">Alex Mercer</h2>
              <StatusBadge status="active" />
              {role === 'owner' && <span className="px-2 py-0.5 rounded-full bg-lime/10 border border-lime/25 text-lime text-[10px] font-extrabold">OWNER DEMO</span>}
            </div>
            <p className="text-sm text-gray-500 font-semibold mt-1">GYM-1024 · With Cardio · 1 Month · Member since Jan 2025</p>
            <p className="text-sm text-gray-400 font-semibold mt-0.5">alex@skfitness.fit · +91 98450 11223</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-6">
          {[['18', 'Visits'], ['82%', 'Rate'], ['5', 'Streak']].map(([v, l]) => (
            <div key={l} className="rounded-2xl bg-ink-800 border border-white/[0.05] p-3 text-center">
              <p className="text-lg font-extrabold text-lime">{v}</p>
              <p className="text-[10px] font-bold text-gray-500 mt-0.5 uppercase tracking-wider">{l}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="space-y-2.5 animate-fade-up" style={{ animationDelay: '80ms' }}>
        {links.map(({ icon: Icon, label, desc, to }) => (
          <Link key={label} to={to} className="flex items-center gap-3.5 p-4 rounded-card bg-ink-850 border border-white/[0.06] shadow-card hover:border-lime/40 active:scale-[0.99] transition-all">
            <span className="w-10 h-10 rounded-xl bg-lime/10 text-lime flex items-center justify-center shrink-0"><Icon size={18} /></span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-extrabold">{label}</p>
              <p className="text-[11px] text-gray-500 font-semibold mt-0.5">{desc}</p>
            </div>
            <ChevronRight size={18} className="text-gray-600 shrink-0" />
          </Link>
        ))}
      </div>

      <Card className="overflow-hidden animate-fade-up">
        <img src="/sk_fitness_logo.jpg" alt="SK Fitness logo" className="w-full h-40 sm:h-52 object-cover object-center" />
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-extrabold tracking-widest text-lime">ABOUT THE GYM</p>
              <h2 className="text-xl font-extrabold mt-1">{gymInfo.name}</h2>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-lime/10 border border-lime/25 text-lime text-[11px] font-extrabold">{gymInfo.gender}</span>
          </div>
          <p className="text-sm text-gray-400 font-semibold leading-6 mt-3">SK Fitness in Govandi East, Mumbai is a welcoming training space with modern equipment, certified guidance, and personalised support for every fitness level.</p>
          <div className="flex items-center gap-2 mt-4 text-sm font-extrabold"><span className="text-yellow-300 tracking-wide">★★★★★</span><span>{gymInfo.rating}</span><span className="text-gray-500 font-semibold">({gymInfo.ratingCount} ratings)</span></div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-5">
        <Card className="p-5 animate-fade-up">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center"><Clock size={18} /></span>
            <h2 className="font-extrabold text-[15px]">Gym Timings</h2>
          </div>
          <div className="space-y-2.5">
            {gymInfo.hours.map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-3 text-sm">
                <span className="text-gray-400 font-semibold">{item.label}</span>
                <span className={`font-extrabold ${item.label === 'Sunday' ? 'text-red-300' : item.label === 'Break' ? 'text-gray-500' : 'text-white'}`}>{item.time}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5 animate-fade-up">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center"><Dumbbell size={18} /></span>
            <h2 className="font-extrabold text-[15px]">What We Offer</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {gymInfo.fitnessOptions.map((item) => <span key={item} className="px-3 py-2 rounded-xl bg-lime/10 border border-lime/15 text-lime text-xs font-extrabold">{item}</span>)}
            {gymInfo.services.map((item) => <span key={item} className="px-3 py-2 rounded-xl bg-ink-800 border border-white/[0.06] text-gray-300 text-xs font-bold">{item}</span>)}
          </div>
          <div className="flex items-center gap-2 mt-4 text-xs text-gray-400 font-semibold"><ShieldCheck size={15} className="text-lime" /> {gymInfo.amenities[0]}</div>
        </Card>
      </div>

      <Card className="p-5 animate-fade-up">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center"><BadgeCheck size={18} /></span>
          <h2 className="font-extrabold text-[15px]">Why Members Choose SK Fitness</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {gymInfo.keyInsights.map((insight) => (
            <div key={insight} className="flex items-center gap-2.5 text-sm font-semibold text-gray-300"><CheckCircle2 size={16} className="text-lime shrink-0" />{insight}</div>
          ))}
        </div>
      </Card>

      <Card className="p-5 animate-fade-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <p className="text-[11px] font-extrabold tracking-widest text-lime">THE COACH BEHIND THE COMMUNITY</p>
            <h2 className="text-xl font-extrabold mt-1">{gymInfo.owner.name}</h2>
            <p className="text-xs text-gray-500 font-bold mt-1">{gymInfo.owner.role}</p>
          </div>
          <img src={gymInfo.owner.image} alt={gymInfo.owner.name} className="w-20 h-20 rounded-2xl object-cover object-top border border-lime/25" />
        </div>
        <p className="text-sm text-gray-400 font-semibold leading-6">{gymInfo.owner.bio}</p>
      </Card>

      <Card className="p-5 animate-fade-up">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <p className="text-[11px] font-extrabold tracking-widest text-lime">REVIEWS &amp; RATINGS</p>
            <h2 className="text-xl font-extrabold mt-1">What members say</h2>
          </div>
          <div className="text-right">
            <p className="text-2xl font-extrabold">{gymInfo.rating}</p>
            <p className="text-yellow-300 text-sm tracking-wide">★★★★★</p>
            <p className="text-[10px] text-gray-500 font-bold">{gymInfo.ratingCount} ratings</p>
          </div>
        </div>
        <div className="space-y-3">
          {gymInfo.reviews.map((review) => (
            <article key={review.name} className="rounded-2xl bg-ink-800 border border-white/[0.05] p-4">
              <div className="flex items-center gap-2 mb-2"><Star size={14} className="text-yellow-300 fill-yellow-300" /><p className="text-sm font-extrabold">{review.name}</p></div>
              <p className="text-sm leading-6 text-gray-400 font-semibold">{review.text}</p>
            </article>
          ))}
        </div>
        <p className="text-[11px] text-gray-500 font-semibold mt-4">Rating index based on 188 ratings across the web.</p>
      </Card>

      <Card className="p-5 animate-fade-up">
        <div className="flex items-center gap-2.5 mb-4"><span className="w-9 h-9 rounded-xl bg-lime/10 text-lime flex items-center justify-center"><ShieldCheck size={18} /></span><h2 className="font-extrabold text-[15px]">Frequently Asked Questions</h2></div>
        <div className="space-y-2">
          {gymInfo.faqs.map((faq) => (
            <details key={faq.question} className="group rounded-2xl bg-ink-800 border border-white/[0.05] px-4 py-3">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-3 text-sm font-extrabold"><span>{faq.question}</span><ChevronRight size={17} className="text-gray-500 transition-transform group-open:rotate-90 shrink-0" /></summary>
              <p className="text-sm text-gray-400 font-semibold leading-6 mt-3 pr-5">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Card>

      <Card className="p-5 animate-fade-up">
        <div className="space-y-3.5">
          <h2 className="font-extrabold text-[15px]">Visit or Contact SK Fitness</h2>
          <a href={`tel:${gymInfo.phone}`} className="flex items-center gap-3 text-sm font-semibold text-gray-400 hover:text-lime transition-colors"><PhoneCall size={16} className="text-lime shrink-0" /> {gymInfo.phoneDisplay}</a>
          <p className="flex items-center gap-3 text-sm font-semibold text-gray-400"><MapPin size={16} className="text-lime shrink-0" /> {gymInfo.address}</p>
          <p className="flex items-center gap-3 text-sm font-semibold text-gray-400"><ShieldCheck size={16} className="text-lime shrink-0" /> Wheelchair accessible entrance and exit</p>
          <a href={gymInfo.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-extrabold text-lime hover:underline"><Instagram size={16} /> Follow Sachin Bhoir on Instagram</a>
        </div>
      </Card>

      <button onClick={logout} className="w-full flex items-center justify-center gap-2 h-[52px] rounded-card bg-ink-850 border border-red-500/25 text-red-400 font-extrabold text-[15px] hover:bg-red-500/10 active:scale-[0.99] transition-all animate-fade-up"><LogOut size={18} /> Log Out</button>

      <div className="flex flex-col items-center gap-1.5 pb-2 pt-1 opacity-60">
        <img src="/sk_fitness_logo.jpg" alt="SK Fitness logo" className="w-11 h-11 rounded-xl object-cover" />
        <p className="text-[11px] font-extrabold tracking-[0.25em]">{gymInfo.name.toUpperCase()}</p>
        <p className="text-[10px] text-gray-600">© 2026 · Prototype</p>
      </div>
    </div>
  );
}
