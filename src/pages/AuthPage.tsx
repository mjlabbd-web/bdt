import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, Lock, Phone, Ticket } from 'lucide-react';
import { BrandLogo } from '../components/BrandIllustrations';
import { usePlatform } from '../context/PlatformContext';

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { registerUser, loginUser, enterAsDemo } = usePlatform();

  const [tab, setTab] = useState<'register' | 'login'>('register');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [inviteCode, setInviteCode] = useState(searchParams.get('invite') || 'A914831303616');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (tab === 'register') {
      const res = registerUser({ phone, password, confirmPassword, inviteCode });
      if (!res.ok) {
        setError(res.error || 'Registration failed');
        return;
      }
      navigate('/');
      return;
    }

    const res = loginUser({ phone, password });
    if (!res.ok) {
      setError(res.error || 'Login failed');
      return;
    }
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F2F6FC] flex flex-col">
      {/* Top Sky-Navy Brand Header */}
      <div className="coral-gradient pt-8 pb-12 px-4 flex flex-col items-center text-center text-white rounded-b-[32px] shadow-sm">
        <BrandLogo variant="white" size="lg" />
        <p className="text-xs font-medium text-white/90 mt-2">
          Colour Prediction · Demo Account Access
        </p>
      </div>

      {/* Form Card */}
      <div className="w-full max-w-md mx-auto px-4 -mt-7 pb-10">
        <div className="rounded-3xl bg-white p-5 shadow-md border border-slate-100 space-y-5">
          {/* Register / Login Segmented Switch */}
          <div className="grid grid-cols-2 p-1 rounded-full bg-[#EEF4FB]">
            <button
              type="button"
              onClick={() => {
                setTab('register');
                setError(null);
              }}
              className={`py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                tab === 'register' ? 'coral-gradient text-white shadow-sm' : 'text-slate-600'
              }`}
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('login');
                setError(null);
              }}
              className={`py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                tab === 'login' ? 'coral-gradient text-white shadow-sm' : 'text-slate-600'
              }`}
            >
              Login
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Phone Number */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Phone Number</label>
              <div className="flex items-center gap-2 rounded-xl bg-[#EEF4FB] px-3 py-2.5 border border-slate-200 focus-within:border-[#0284C7]">
                <Phone className="w-4 h-4 text-[#0284C7] shrink-0" />
                <span className="text-xs font-bold text-slate-600 border-r border-slate-300 pr-2">
                  +880
                </span>
                <input
                  type="tel"
                  required
                  placeholder="019XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Password</label>
              <div className="flex items-center gap-2 rounded-xl bg-[#EEF4FB] px-3 py-2.5 border border-slate-200 focus-within:border-[#0284C7]">
                <Lock className="w-4 h-4 text-[#0284C7] shrink-0" />
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  placeholder="Enter password (min 6 chars)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password (Registration) */}
            {tab === 'register' && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Confirm Password</label>
                  <div className="flex items-center gap-2 rounded-xl bg-[#EEF4FB] px-3 py-2.5 border border-slate-200 focus-within:border-[#0284C7]">
                    <Lock className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <input
                      type={showPass ? 'text' : 'password'}
                      required
                      placeholder="Re-enter password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-transparent text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Invitation Code</label>
                  <div className="flex items-center gap-2 rounded-xl bg-[#EEF4FB] px-3 py-2.5 border border-slate-200">
                    <Ticket className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <input
                      type="text"
                      value={inviteCode}
                      onChange={(e) => setInviteCode(e.target.value)}
                      className="w-full bg-transparent text-sm font-mono-num font-semibold text-slate-700 focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-full coral-gradient text-white text-sm font-extrabold shadow-md shadow-[#0284C7]/25 active:scale-[0.99] transition-transform cursor-pointer"
            >
              {tab === 'register' ? 'Register Now' : 'Login'}
            </button>
          </form>

          <button
            type="button"
            onClick={() => {
              enterAsDemo();
              navigate('/');
            }}
            className="w-full py-2.5 rounded-full border border-sky-200 text-[#0284C7] text-xs font-bold hover:bg-sky-50 transition-colors cursor-pointer"
          >
            Continue with Demo Account
          </button>
        </div>
      </div>
    </div>
  );
};
