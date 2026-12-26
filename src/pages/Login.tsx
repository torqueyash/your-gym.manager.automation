import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, Eye, EyeOff, Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import Button from '@/components/Button';
import { useApp } from '@/hooks/useApp';

export default function Login() {
  const { login, memberName } = useApp();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [contact, setContact] = useState('alex@ironhouse.fit');
  const [password, setPassword] = useState('ironhouse');
  const [errors, setErrors] = useState<{ contact?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e: typeof errors = {};
    if (!contact.trim()) e.contact = 'Enter your mobile number or email.';
    else if (contact.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) e.contact = 'Enter a valid email address.';
    if (!password) e.password = 'Enter your password.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (demo = false) => {
    if (!demo && !validate()) return;
    setErrors({});
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      window.setTimeout(() => {
        login();
        navigate('/home');
      }, 900);
    }, 1300);
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1400)' }}
      />
      <div className="absolute inset-0 bg-ink-950/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/40" />

      <div className="relative flex-1 flex flex-col items-center justify-center px-5 py-10">
        <div className="w-full max-w-sm animate-fade-up">
          <div className="flex flex-col items-center text-center mb-8">
            <span className="w-16 h-16 rounded-2xl bg-lime text-ink-950 flex items-center justify-center shadow-glow">
              <Dumbbell size={32} strokeWidth={2.6} />
            </span>
            <h1 className="mt-4 text-xl font-extrabold tracking-wide">IRON HOUSE FITNESS</h1>
            <p className="text-[11px] font-bold tracking-[0.3em] text-lime mt-1">TRAIN STRONG. LIVE STRONG.</p>
          </div>

          <div className="bg-ink-850/90 backdrop-blur border border-white/10 rounded-card shadow-card p-6 sm:p-7">
            {success ? (
              <div className="flex flex-col items-center text-center py-8">
                <span className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center animate-check-pop">
                  <CheckCircle2 size={40} />
                </span>
                <p className="mt-4 font-extrabold text-lg">Welcome back, {memberName}!</p>
                <p className="text-sm text-gray-400 mt-1">Signing you in…</p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-extrabold">Welcome Back.</h2>
                <p className="text-sm text-gray-400 mt-1">Your fitness journey continues here.</p>

                <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); submit(false); }} noValidate>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1.5" htmlFor="contact">Mobile number or email</label>
                    <div className="relative">
                      <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                      <input
                        id="contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="you@example.com"
                        className={`w-full h-12 bg-ink-900 border rounded-btn pl-11 pr-4 text-[15px] font-semibold placeholder:text-gray-600 placeholder:font-normal focus:outline-none focus:ring-1 transition-colors ${errors.contact ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/40' : 'border-white/10 focus:border-lime focus:ring-lime/40'}`}
                      />
                    </div>
                    {errors.contact && <p className="text-xs text-red-400 mt-1.5 font-semibold">{errors.contact}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1.5" htmlFor="password">Password</label>
                    <div className="relative">
                      <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Your password"
                        className={`w-full h-12 bg-ink-900 border rounded-btn pl-11 pr-12 text-[15px] font-semibold placeholder:text-gray-600 placeholder:font-normal focus:outline-none focus:ring-1 transition-colors ${errors.password ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/40' : 'border-white/10 focus:border-lime focus:ring-lime/40'}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors w-8 h-8 flex items-center justify-center"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.password && <p className="text-xs text-red-400 mt-1.5 font-semibold">{errors.password}</p>}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                        className="w-4.5 h-4.5 w-[18px] h-[18px] rounded accent-[#C6FF00] bg-ink-900"
                      />
                      <span className="text-[13px] font-semibold text-gray-400">Remember me</span>
                    </label>
                    <button type="button" className="text-[13px] font-bold text-lime hover:underline">Forgot password?</button>
                  </div>

                  <Button label="Login" loading={loading} className="w-full mt-2" />
                </form>

                <div className="flex items-center gap-3 my-5">
                  <span className="flex-1 h-px bg-white/10" />
                  <span className="text-[11px] font-bold tracking-widest text-gray-500">OR</span>
                  <span className="flex-1 h-px bg-white/10" />
                </div>

                <button
                  onClick={() => submit(true)}
                  disabled={loading}
                  className="w-full h-12 rounded-btn bg-ink-800 border border-lime/30 text-lime font-extrabold text-[15px] flex items-center justify-center gap-2 hover:bg-ink-700 hover:border-lime/60 transition-all active:scale-[0.98] disabled:opacity-50"
                >
                  Demo Login <ArrowRight size={17} />
                </button>

                <p className="text-center text-[13px] text-gray-400 mt-6">
                  New here?{' '}
                  <button className="font-bold text-lime hover:underline">Create account</button>
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      <p className="relative text-center text-[11px] text-gray-600 pb-6">© 2026 Iron House Fitness · Prototype</p>
    </div>
  );
}
