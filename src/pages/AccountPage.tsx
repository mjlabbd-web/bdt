import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Copy, RefreshCw } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { AnimeAvatar } from '../components/BrandIllustrations';
import { ModalSheet } from '../components/ModalSheet';
import { usePlatform } from '../context/PlatformContext';

const formatLoginTimestamp = () => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
};

type AccountSheet =
  | null
  | 'notification'
  | 'gifts'
  | 'coupons'
  | 'statistics'
  | 'language'
  | 'settings'
  | 'feedback'
  | 'announcement'
  | 'support'
  | 'guide'
  | 'about'
  | 'security'
  | 'payment';

export const AccountPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    user,
    balance,
    bets,
    transactions,
    boundBkash,
    setBoundBkash,
    language,
    setLanguage,
    claimDemoBonus,
    logoutUser,
    showToast,
  } = usePlatform();

  const [sheet, setSheet] = useState<AccountSheet>(null);
  const [bkashInput, setBkashInput] = useState(boundBkash);
  const [giftCode, setGiftCode] = useState('');
  const [feedbackText, setFeedbackText] = useState('');
  const [notifCount, setNotifCount] = useState(12);
  const [spinning, setSpinning] = useState(false);
  const lastLogin = useMemo(() => formatLoginTimestamp(), []);

  const handleLogout = () => {
    logoutUser();
    navigate('/auth');
  };

  const copyId = () => {
    const idText = user?.id || '123456';
    navigator.clipboard?.writeText(idText).catch(() => {});
    showToast(`Copied User ID: ${idText}`, 'success');
  };

  const handleRefreshBalance = () => {
    setSpinning(true);
    setTimeout(() => setSpinning(false), 600);
    showToast('Balance synced', 'success');
  };

  if (!user) {
    return (
      <AppShell>
        <div className="px-4 py-12 text-center space-y-4">
          <div className="mx-auto flex justify-center">
            <AnimeAvatar size="lg" />
          </div>
          <h2 className="text-lg font-extrabold text-slate-900">Sign in to your account</h2>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Register with your phone number and password or enter the demo account.
          </p>
          <button
            type="button"
            onClick={() => navigate('/auth')}
            className="px-8 py-3 rounded-full coral-gradient text-white text-sm font-bold cursor-pointer"
          >
            Login / Register
          </button>
        </div>
      </AppShell>
    );
  }

  const formattedBalance = balance.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const totalBetCount = bets.length;
  const totalBetAmount = bets.reduce((acc, b) => acc + b.amount, 0);
  const totalWinAmount = bets.reduce((acc, b) => acc + b.payout, 0);

  return (
    <AppShell>
      <div className="pb-8">
        {/* Premium Sky Blue & Navy Blue Hero Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#38BDF8] via-[#0284C7] to-[#1E3A8A] px-4 pt-5 pb-16 rounded-b-[28px] text-white shadow-sm">
          <div
            className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/15 blur-xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-12 left-6 w-32 h-32 rounded-full bg-sky-300/20 blur-lg"
            aria-hidden="true"
          />

          <div className="relative flex items-center gap-3.5">
            <div className="rounded-full p-[2px] bg-white/45 shadow-md shrink-0">
              <AnimeAvatar size="lg" />
            </div>

            <div className="flex-1 min-w-0 space-y-1.5">
              {/* Row 1: Username + VIP Shield Star Badge */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[17px] font-extrabold tracking-wide uppercase truncate drop-shadow-xs">
                  {user.username}
                </span>
                <button
                  type="button"
                  onClick={() => navigate('/vip')}
                  className="inline-flex items-center cursor-pointer active:scale-95 transition-transform"
                  aria-label={`VIP Level ${user.vipLevel}`}
                >
                  <span className="relative z-10 w-6 h-6 rounded-full bg-gradient-to-b from-[#D9F99D] via-[#4ADE80] to-[#16A34A] border-2 border-white shadow-xs flex items-center justify-center">
                    <svg viewBox="0 0 20 20" className="w-3.5 h-3.5" aria-hidden="true">
                      <polygon
                        points="10,2 12.4,7 18,7.7 13.8,11.5 14.9,17 10,14.2 5.1,17 6.2,11.5 2,7.7 7.6,7"
                        fill="#FDE047"
                        stroke="#CA8A04"
                        strokeWidth="0.9"
                      />
                    </svg>
                  </span>
                  <span className="-ml-2 pl-2.5 pr-2 py-0.5 rounded-r-full bg-gradient-to-r from-[#22C55E] to-[#10B981] text-white text-[10px] font-black italic tracking-wide shadow-xs border border-white/40">
                    VIP{user.vipLevel}
                  </span>
                </button>
              </div>

              {/* Row 2: UID Pill with Copy Icon */}
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-xs px-3 py-0.5 text-[12px] font-bold font-mono-num border border-white/20 shadow-2xs">
                  <span>UID</span>
                  <span className="opacity-60">|</span>
                  <span>{user.id}</span>
                  <button
                    type="button"
                    onClick={copyId}
                    aria-label="Copy User ID"
                    className="p-0.5 rounded hover:bg-white/20 active:scale-90 transition-transform cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
              </div>

              {/* Row 3: Last login timestamp */}
              <p className="text-[11.5px] font-medium text-white/90 font-mono-num tracking-tight">
                Last login: {lastLogin}
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 px-3 -mt-11 space-y-3">
          {/* Overlapping White Total Balance & 4 Quick Action Card */}
          <div className="rounded-2xl bg-white px-4 pt-4 pb-4 shadow-[0_8px_24px_rgba(2,132,199,0.10)] border border-sky-100/80">
            <div className="space-y-1">
              <div className="text-[13px] font-medium text-slate-500">Total balance</div>
              <div className="flex items-center gap-2.5">
                <span className="text-[24px] font-extrabold text-slate-900 font-mono-num tracking-tight leading-none">
                  ৳{formattedBalance}
                </span>
                <button
                  type="button"
                  onClick={handleRefreshBalance}
                  aria-label="Refresh balance"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-slate-400 hover:text-[#0284C7] hover:bg-sky-50 transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${spinning ? 'animate-spin text-[#0284C7]' : ''}`} />
                </button>
              </div>
            </div>

            <div className="border-t border-slate-100 my-3.5" />

            {/* 4 Quick Action Icons harmonized with Sky Blue & Navy Blue theme */}
            <div className="grid grid-cols-4 gap-2 text-center">
              <button
                type="button"
                onClick={() => navigate('/wallet')}
                className="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-sky-50/70 active:scale-95 transition-all cursor-pointer"
              >
                <span className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
                    <rect x="4" y="8" width="26" height="20" rx="5" fill="#BAE6FD" />
                    <path d="M4 13C4 10.2 6.2 8 9 8H24C26.2 8 28 9.8 28 12V14H4V13Z" fill="#0EA5E9" />
                    <rect x="21" y="16" width="11" height="7" rx="3.5" fill="#1E3A8A" />
                    <circle cx="25" cy="19.5" r="1.5" fill="#FFFFFF" />
                  </svg>
                </span>
                <span className="text-[12px] font-semibold text-slate-700">Wallet</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/deposit')}
                className="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-sky-50/70 active:scale-95 transition-all cursor-pointer"
              >
                <span className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
                    <path d="M12 10L15 6H21L24 10H12Z" fill="#1E3A8A" />
                    <rect x="6" y="10" width="24" height="20" rx="7" fill="#7DD3FC" />
                    <path d="M6 15C6 12.2 8.2 10 11 10H25C27.8 10 30 12.2 30 15V17H6V15Z" fill="#0284C7" />
                    <circle cx="18" cy="22" r="4" fill="#F0F9FF" opacity="0.85" />
                  </svg>
                </span>
                <span className="text-[12px] font-semibold text-slate-700">Deposit</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/withdraw')}
                className="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-sky-50/70 active:scale-95 transition-all cursor-pointer"
              >
                <span className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
                    <rect x="4" y="8" width="28" height="20" rx="4.5" fill="#BFDBFE" />
                    <rect x="4" y="12" width="28" height="4.5" fill="#1D4ED8" />
                    <rect x="8" y="21" width="9" height="2.5" rx="1.2" fill="#0284C7" />
                    <circle cx="26" cy="22.5" r="2.2" fill="#1E3A8A" />
                  </svg>
                </span>
                <span className="text-[12px] font-semibold text-slate-700">Withdraw</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/vip')}
                className="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-sky-50/70 active:scale-95 transition-all cursor-pointer"
              >
                <span className="w-10 h-10 flex items-center justify-center">
                  <svg viewBox="0 0 36 36" className="w-9 h-9" aria-hidden="true">
                    <polygon points="10,7 26,7 32,16 18,31 4,16" fill="#67E8F9" />
                    <polygon points="10,7 26,7 22,16 14,16" fill="#CFFAFE" />
                    <path
                      d="M14.5 13.5L18 22L21.5 13.5"
                      fill="none"
                      stroke="#1E3A8A"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-[12px] font-semibold text-slate-700">VIP</span>
              </button>
            </div>
          </div>

          {/* 5-Row Menu Card matching uploaded screenshot in Sky Blue & Navy Blue */}
          <div className="rounded-2xl bg-white shadow-xs border border-sky-100/70 divide-y divide-slate-100 overflow-hidden">
            {/* 1. Notification */}
            <button
              type="button"
              onClick={() => setSheet('notification')}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-sky-50/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <rect x="3" y="6" width="22" height="16" rx="3.5" fill="#BAE6FD" />
                  <path
                    d="M4.5 8L14 15.2L23.5 8"
                    fill="none"
                    stroke="#1E3A8A"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[14px] font-medium text-slate-800">Notification</span>
              </div>
              <div className="flex items-center gap-2">
                {notifCount > 0 && (
                  <span className="inline-flex items-center justify-center rounded-full bg-[#0284C7] text-white text-[11px] font-bold px-2.5 py-0.5 leading-none">
                    {notifCount}
                  </span>
                )}
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </button>

            {/* 2. Gifts */}
            <button
              type="button"
              onClick={() => setSheet('gifts')}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-sky-50/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <rect x="4.5" y="12.5" width="19" height="11.5" rx="2.5" fill="#BAE6FD" />
                  <rect x="3" y="8.5" width="22" height="4.5" rx="2" fill="#38BDF8" />
                  <rect x="12.5" y="8.5" width="3" height="15.5" fill="#1E3A8A" />
                  <path
                    d="M14 8.5C11.5 8.5 9.5 6.8 9.8 5.2C10.1 3.8 12.5 4.2 14 7.2C15.5 4.2 17.9 3.8 18.2 5.2C18.5 6.8 16.5 8.5 14 8.5Z"
                    fill="#0284C7"
                  />
                </svg>
                <span className="text-[14px] font-medium text-slate-800">Gifts</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            {/* 3. My Top-Up Coupons */}
            <button
              type="button"
              onClick={() => setSheet('coupons')}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-sky-50/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <path
                    d="M3 8C3 6.9 3.9 6 5 6H23C24.1 6 25 6.9 25 8V11.2C23.5 11.5 22.5 12.6 22.5 14C22.5 15.4 23.5 16.5 25 16.8V20C25 21.1 24.1 22 23 22H5C3.9 22 3 21.1 3 20V16.8C4.5 16.5 5.5 15.4 5.5 14C5.5 12.6 4.5 11.5 3 11.2V8Z"
                    fill="#0EA5E9"
                  />
                  <line
                    x1="9.5"
                    y1="8.5"
                    x2="9.5"
                    y2="19.5"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    strokeDasharray="2 2"
                  />
                  <rect x="13" y="10.5" width="7" height="7" rx="1.5" fill="#1E3A8A" opacity="0.9" />
                </svg>
                <span className="text-[14px] font-medium text-slate-800">My Top-Up Coupons</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            {/* 4. Game statistics */}
            <button
              type="button"
              onClick={() => setSheet('statistics')}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-sky-50/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <rect x="4" y="15" width="4.5" height="8.5" rx="2" fill="#7DD3FC" />
                  <rect x="11.75" y="10" width="4.5" height="13.5" rx="2" fill="#0284C7" />
                  <rect x="19.5" y="5" width="4.5" height="18.5" rx="2" fill="#1E3A8A" />
                </svg>
                <span className="text-[14px] font-medium text-slate-800">Game statistics</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            {/* 5. Language */}
            <button
              type="button"
              onClick={() => setSheet('language')}
              className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-sky-50/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <circle cx="14" cy="14" r="10" fill="#BAE6FD" />
                  <ellipse cx="14" cy="14" rx="4.5" ry="10" fill="#0284C7" opacity="0.9" />
                  <line x1="4" y1="10.5" x2="24" y2="10.5" stroke="#FFFFFF" strokeWidth="1.6" />
                  <line x1="4" y1="17.5" x2="24" y2="17.5" stroke="#FFFFFF" strokeWidth="1.6" />
                  <line x1="14" y1="4" x2="14" y2="24" stroke="#FFFFFF" strokeWidth="1.4" />
                </svg>
                <span className="text-[14px] font-medium text-slate-800">Language</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-medium text-slate-600">
                  {language === 'bn' ? 'বাংলা' : 'English'}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </button>
          </div>

          {/* Service center Card (3x2 grid in Sky Blue & Navy Blue) */}
          <div className="rounded-2xl bg-white p-4 shadow-xs border border-sky-100/70">
            <h2 className="text-[15px] font-bold text-slate-800 mb-4">Service center</h2>

            <div className="grid grid-cols-3 gap-y-5 gap-x-2 text-center">
              {/* 1. Settings */}
              <button
                type="button"
                onClick={() => setSheet('settings')}
                className="flex flex-col items-center gap-2 py-1 rounded-xl hover:bg-sky-50/60 active:scale-95 transition-all cursor-pointer"
              >
                <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
                  <path
                    d="M15.4 5.2C16.2 3.8 19.8 3.8 20.6 5.2L21.5 6.8C22 7.6 23 8 23.9 7.8L25.7 7.4C27.3 7 29.1 8.8 28.7 10.4L28.3 12.2C28.1 13.1 28.5 14.1 29.3 14.6L30.9 15.5C32.3 16.3 32.3 19.9 30.9 20.7L29.3 21.6C28.5 22.1 28.1 23.1 28.3 24L28.7 25.8C29.1 27.4 27.3 29.2 25.7 28.8L23.9 28.4C23 28.2 22 28.6 21.5 29.4L20.6 31C19.8 32.4 16.2 32.4 15.4 31L14.5 29.4C14 28.6 13 28.2 12.1 28.4L10.3 28.8C8.7 29.2 6.9 27.4 7.3 25.8L7.7 24C7.9 23.1 7.5 22.1 6.7 21.6L5.1 20.7C3.7 19.9 3.7 16.3 5.1 15.5L6.7 14.6C7.5 14.1 7.9 13.1 7.7 12.2L7.3 10.4C6.9 8.8 8.7 7 10.3 7.4L12.1 7.8C13 8 14 7.6 14.5 6.8L15.4 5.2Z"
                    fill="#BAE6FD"
                  />
                  <circle cx="18" cy="18" r="5" fill="#1E3A8A" />
                </svg>
                <span className="text-[12px] font-medium text-slate-600 leading-tight">Settings</span>
              </button>

              {/* 2. Feedback */}
              <button
                type="button"
                onClick={() => setSheet('feedback')}
                className="flex flex-col items-center gap-2 py-1 rounded-xl hover:bg-sky-50/60 active:scale-95 transition-all cursor-pointer"
              >
                <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
                  <rect x="8" y="6" width="20" height="24" rx="4" fill="#BAE6FD" />
                  <rect x="13" y="4" width="10" height="5" rx="2" fill="#1E3A8A" />
                  <rect x="12.5" y="14" width="11" height="2.4" rx="1.2" fill="#0284C7" />
                  <rect x="12.5" y="19.5" width="7.5" height="2.4" rx="1.2" fill="#1E3A8A" />
                </svg>
                <span className="text-[12px] font-medium text-slate-600 leading-tight">Feedback</span>
              </button>

              {/* 3. Announcement */}
              <button
                type="button"
                onClick={() => setSheet('announcement')}
                className="flex flex-col items-center gap-2 py-1 rounded-xl hover:bg-sky-50/60 active:scale-95 transition-all cursor-pointer"
              >
                <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
                  <path d="M8 14.5H13.5L23.5 8.5V25.5L13.5 19.5H8C6.9 19.5 6 18.6 6 17.5V16.5C6 15.4 6.9 14.5 8 14.5Z" fill="#0284C7" />
                  <path d="M23.5 12.5C26 13.5 27.5 15.2 27.5 17C27.5 18.8 26 20.5 23.5 21.5V12.5Z" fill="#7DD3FC" />
                  <rect x="10.5" y="19.5" width="4" height="8" rx="1.8" fill="#1E3A8A" />
                </svg>
                <span className="text-[12px] font-medium text-slate-600 leading-tight">
                  Announcement
                </span>
              </button>

              {/* 4. Customer Service */}
              <button
                type="button"
                onClick={() => setSheet('support')}
                className="flex flex-col items-center gap-2 py-1 rounded-xl hover:bg-sky-50/60 active:scale-95 transition-all cursor-pointer"
              >
                <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
                  <path
                    d="M18 5C10.8 5 5 10.4 5 17C5 23.6 10.8 29 18 29H27.5C28.8 29 29.8 27.9 29.5 26.6L28.7 23.1C30.1 21.3 31 19.2 31 17C31 10.4 25.2 5 18 5Z"
                    fill="#1E3A8A"
                  />
                  <circle cx="18" cy="17.2" r="8.2" fill="#E0F2FE" />
                  <circle cx="15" cy="16.5" r="1.4" fill="#0284C7" />
                  <circle cx="21" cy="16.5" r="1.4" fill="#0284C7" />
                </svg>
                <span className="text-[12px] font-medium text-slate-600 leading-tight">
                  Customer Service
                </span>
              </button>

              {/* 5. Beginner's Guide */}
              <button
                type="button"
                onClick={() => setSheet('guide')}
                className="flex flex-col items-center gap-2 py-1 rounded-xl hover:bg-sky-50/60 active:scale-95 transition-all cursor-pointer"
              >
                <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
                  <path d="M5 10C5 8.9 5.9 8 7 8H17.5V27H7C5.9 27 5 26.1 5 25V10Z" fill="#BAE6FD" />
                  <path d="M18.5 8H29C30.1 8 31 8.9 31 10V25C31 26.1 30.1 27 29 27H18.5V8Z" fill="#0EA5E9" />
                  <rect x="8.5" y="13" width="5.5" height="2" rx="1" fill="#1E3A8A" />
                  <rect x="8.5" y="17.5" width="5.5" height="2" rx="1" fill="#1E3A8A" />
                </svg>
                <span className="text-[12px] font-medium text-slate-600 leading-tight">
                  Beginner&apos;s Guide
                </span>
              </button>

              {/* 6. About us */}
              <button
                type="button"
                onClick={() => setSheet('about')}
                className="flex flex-col items-center gap-2 py-1 rounded-xl hover:bg-sky-50/60 active:scale-95 transition-all cursor-pointer"
              >
                <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
                  <polygon points="18,5 30,11.5 18,18 6,11.5" fill="#E0F2FE" />
                  <polygon points="6,12.5 17.5,18.8 17.5,31 6,24.5" fill="#38BDF8" />
                  <polygon points="30,12.5 18.5,18.8 18.5,31 30,24.5" fill="#1E3A8A" />
                  <polygon points="18,9.5 22,11.5 18,13.5 14,11.5" fill="#0284C7" />
                </svg>
                <span className="text-[12px] font-medium text-slate-600 leading-tight">About us</span>
              </button>
            </div>
          </div>

          {/* Log out Outlined Sky-Navy Pill */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full py-2.5 rounded-full border border-[#0284C7]/75 bg-white text-[#0284C7] text-[15px] font-medium inline-flex items-center justify-center gap-2.5 hover:bg-sky-50/70 active:scale-[0.99] transition-all cursor-pointer shadow-2xs"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
                <path
                  d="M12 4V11.5"
                  stroke="#0284C7"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M7.5 6.8C5.4 8.3 4 10.7 4 13.5C4 17.9 7.6 21.5 12 21.5C16.4 21.5 20 17.9 20 13.5C20 10.7 18.6 8.3 16.5 6.8"
                  stroke="#0284C7"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <span>{language === 'bn' ? 'লগআউট' : 'Log out'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Notification Sheet */}
      <ModalSheet
        open={sheet === 'notification'}
        onClose={() => setSheet(null)}
        title="Notifications"
      >
        <div className="space-y-3 text-xs">
          <div className="rounded-xl bg-sky-50 p-3 border border-sky-100">
            <div className="font-bold text-[#0284C7]">Welcome Bonus Credited</div>
            <p className="text-slate-600 mt-1">
              Your LOTTERY7 account is active. Enjoy WinGo, K3, 5D Win &amp; TRX Win lottery rounds.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 border border-slate-100">
            <div className="font-bold text-slate-800">Deposit Channel Upgrade</div>
            <p className="text-slate-600 mt-1">
              Nagad, bKash and USDT channels are operating normally with fast demo settlement.
            </p>
          </div>
          {notifCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setNotifCount(0);
                showToast('All notifications marked as read', 'success');
                setSheet(null);
              }}
              className="w-full py-2.5 rounded-full coral-gradient text-white font-bold cursor-pointer"
            >
              Mark All as Read
            </button>
          )}
        </div>
      </ModalSheet>

      {/* Gifts Sheet */}
      <ModalSheet open={sheet === 'gifts'} onClose={() => setSheet(null)} title="Gift Redemption">
        <div className="space-y-3 text-xs">
          <p className="text-slate-600">
            Enter a demo gift code below (try <span className="font-bold text-[#0284C7]">L7GIFT</span>) or
            open the Activity page to claim daily attendance bonuses.
          </p>
          <input
            type="text"
            value={giftCode}
            onChange={(e) => setGiftCode(e.target.value)}
            placeholder="Enter gift code (e.g. L7GIFT)"
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-mono-num"
          />
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                if (!giftCode.trim()) {
                  showToast('Enter code L7GIFT first', 'error');
                  return;
                }
                claimDemoBonus(50, 'Gift Code Bonus');
                setGiftCode('');
                setSheet(null);
              }}
              className="py-2.5 rounded-full coral-gradient text-white font-bold cursor-pointer"
            >
              Redeem Gift
            </button>
            <button
              type="button"
              onClick={() => {
                setSheet(null);
                navigate('/activity');
              }}
              className="py-2.5 rounded-full border border-sky-200 text-[#0284C7] font-bold cursor-pointer"
            >
              Activity Bonuses
            </button>
          </div>
        </div>
      </ModalSheet>

      {/* Top-Up Coupons Sheet */}
      <ModalSheet
        open={sheet === 'coupons'}
        onClose={() => setSheet(null)}
        title="My Top-Up Coupons"
      >
        <div className="space-y-3 text-xs">
          <div className="rounded-xl bg-sky-50 border border-sky-200 p-3.5 flex items-center justify-between">
            <div>
              <div className="text-sm font-extrabold text-[#0284C7]">+5% Deposit Boost</div>
              <div className="text-slate-500 mt-0.5">Valid for Nagad &amp; bKash demo deposits</div>
            </div>
            <button
              type="button"
              onClick={() => {
                setSheet(null);
                navigate('/deposit');
              }}
              className="px-3.5 py-1.5 rounded-full coral-gradient text-white font-bold cursor-pointer"
            >
              Use
            </button>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-center justify-between">
            <div>
              <div className="text-sm font-extrabold text-slate-800">+3% USDT Bonus</div>
              <div className="text-slate-500 mt-0.5">Valid for TRC20 demo deposits</div>
            </div>
            <button
              type="button"
              onClick={() => {
                setSheet(null);
                navigate('/deposit');
              }}
              className="px-3.5 py-1.5 rounded-full bg-[#1E3A8A] text-white font-bold cursor-pointer"
            >
              Use
            </button>
          </div>
        </div>
      </ModalSheet>

      {/* Game Statistics Sheet */}
      <ModalSheet
        open={sheet === 'statistics'}
        onClose={() => setSheet(null)}
        title="Game Statistics (Demo)"
      >
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-sky-50 p-3">
              <div className="text-slate-500">Total Bets</div>
              <div className="text-base font-extrabold text-slate-900 font-mono-num mt-0.5">
                {totalBetCount}
              </div>
            </div>
            <div className="rounded-xl bg-sky-50 p-3">
              <div className="text-slate-500">Bet Amount</div>
              <div className="text-base font-extrabold text-[#0284C7] font-mono-num mt-0.5">
                ৳{totalBetAmount.toFixed(0)}
              </div>
            </div>
            <div className="rounded-xl bg-[#ECFDF5] p-3">
              <div className="text-slate-500">Won Payout</div>
              <div className="text-base font-extrabold text-[#16B964] font-mono-num mt-0.5">
                ৳{totalWinAmount.toFixed(0)}
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-100 max-h-52 overflow-y-auto">
            {transactions.slice(0, 6).map((tx) => (
              <div key={tx.id} className="py-2 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-800">
                    {tx.type} · {tx.method}
                  </div>
                  <div className="text-[11px] text-slate-400">{tx.timestamp}</div>
                </div>
                <div className="font-mono-num font-bold text-slate-900">৳{tx.amount.toFixed(2)}</div>
              </div>
            ))}
          </div>
        </div>
      </ModalSheet>

      {/* Language Sheet */}
      <ModalSheet
        open={sheet === 'language'}
        onClose={() => setSheet(null)}
        title="Select Language"
      >
        <div className="space-y-2">
          {[
            { code: 'en' as const, label: 'English' },
            { code: 'bn' as const, label: 'বাংলা (Bengali)' },
          ].map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => {
                setLanguage(lang.code);
                setSheet(null);
                showToast(`Language switched to ${lang.label}`, 'success');
              }}
              className={`w-full px-4 py-3 rounded-xl text-left text-sm font-bold flex items-center justify-between cursor-pointer ${
                language === lang.code
                  ? 'coral-gradient text-white'
                  : 'bg-[#EEF4FB] text-slate-700'
              }`}
            >
              <span>{lang.label}</span>
              {language === lang.code && <span>✓</span>}
            </button>
          ))}
        </div>
      </ModalSheet>

      {/* Settings Sheet */}
      <ModalSheet open={sheet === 'settings'} onClose={() => setSheet(null)} title="Settings">
        <div className="space-y-2.5 text-xs text-slate-600">
          <button
            type="button"
            onClick={() => setSheet('security')}
            className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl bg-slate-50 cursor-pointer"
          >
            <span className="font-bold text-slate-800">Account Security</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
          <button
            type="button"
            onClick={() => setSheet('payment')}
            className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl bg-slate-50 cursor-pointer"
          >
            <span className="font-bold text-slate-800">Payment Methods (bKash Demo)</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
          <div className="flex items-center justify-between py-2 px-3">
            <span>Demo Sound &amp; Haptics</span>
            <span className="font-bold text-[#16B964]">Enabled</span>
          </div>
        </div>
      </ModalSheet>

      {/* Security Sheet */}
      <ModalSheet
        open={sheet === 'security'}
        onClose={() => setSheet(null)}
        title="Account Security"
      >
        <div className="space-y-3 text-xs">
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Registered Phone</span>
            <span className="font-bold text-slate-900 font-mono-num">{user.phone}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-500">Password Protection</span>
            <span className="font-bold text-[#16B964]">Active (Demo)</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setSheet(null);
              navigate('/auth');
            }}
            className="w-full py-2.5 rounded-full coral-gradient text-white font-bold cursor-pointer"
          >
            Register New Demo Account
          </button>
        </div>
      </ModalSheet>

      {/* Payment Methods Sheet */}
      <ModalSheet
        open={sheet === 'payment'}
        onClose={() => setSheet(null)}
        title="Payment Methods (Demo)"
      >
        <div className="space-y-3">
          <label className="block text-xs font-semibold text-slate-600">
            Bound bKash Number (Demo)
          </label>
          <input
            type="text"
            value={bkashInput}
            onChange={(e) => setBkashInput(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono-num"
          />
          <button
            type="button"
            onClick={() => {
              setBoundBkash(bkashInput);
              setSheet(null);
              showToast('Demo bKash account updated.', 'success');
            }}
            className="w-full py-2.5 rounded-full coral-gradient text-white text-sm font-bold cursor-pointer"
          >
            Save Demo Method
          </button>
        </div>
      </ModalSheet>

      {/* Feedback Sheet */}
      <ModalSheet open={sheet === 'feedback'} onClose={() => setSheet(null)} title="Feedback">
        <div className="space-y-3 text-xs">
          <textarea
            rows={4}
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            placeholder="Share your feedback or suggestions..."
            className="w-full rounded-xl border border-slate-200 p-3 text-sm"
          />
          <button
            type="button"
            onClick={() => {
              setFeedbackText('');
              setSheet(null);
              showToast('Thank you! Feedback submitted (Demo).', 'success');
            }}
            className="w-full py-2.5 rounded-full coral-gradient text-white text-sm font-bold cursor-pointer"
          >
            Submit Feedback
          </button>
        </div>
      </ModalSheet>

      {/* Announcement Sheet */}
      <ModalSheet
        open={sheet === 'announcement'}
        onClose={() => setSheet(null)}
        title="Platform Announcement"
      >
        <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
          <p className="font-bold text-slate-900">LOTTERY7 Service Notice</p>
          <p>
            WinGo 30Sec, 1Min, 3Min, 5Min, K3, 5D Win and TRX Win rounds run continuously with RNG
            randomized outcomes in demo mode.
          </p>
          <button
            type="button"
            onClick={() => setSheet(null)}
            className="w-full py-2.5 rounded-full coral-gradient text-white text-sm font-bold cursor-pointer"
          >
            Got it
          </button>
        </div>
      </ModalSheet>

      {/* Customer Service Sheet */}
      <ModalSheet
        open={sheet === 'support'}
        onClose={() => setSheet(null)}
        title="24/7 Customer Service"
      >
        <div className="space-y-3 text-xs text-slate-600">
          <p>
            Need help with your demo wallet, WinGo rules, or VIP benefits? Our simulated support
            desk is ready.
          </p>
          <button
            type="button"
            onClick={() => {
              setSheet(null);
              showToast('Support ticket #L7-2026 opened (Demo).', 'success');
            }}
            className="w-full py-2.5 rounded-full coral-gradient text-white text-sm font-bold cursor-pointer"
          >
            Start Live Support Chat
          </button>
        </div>
      </ModalSheet>

      {/* Beginner's Guide Sheet */}
      <ModalSheet
        open={sheet === 'guide'}
        onClose={() => setSheet(null)}
        title="Beginner's Guide"
      >
        <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
          <p>
            <strong className="text-slate-900">1. Choose Lottery Mode:</strong> Select WinGo, K3, 5D
            Win or TRX Win and pick a round timer (30s / 1m / 3m / 5m).
          </p>
          <p>
            <strong className="text-slate-900">2. Select Prediction:</strong> Predict Green/Red/Violet,
            a specific ball (0–9), or Big/Small before the 5-second lock.
          </p>
          <p>
            <strong className="text-slate-900">3. Instant Result:</strong> Winning demo payouts
            credit automatically at countdown zero.
          </p>
        </div>
      </ModalSheet>

      {/* About Us Sheet */}
      <ModalSheet open={sheet === 'about'} onClose={() => setSheet(null)} title="About Us">
        <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
          <p className="font-bold text-slate-900">LOTTERY7 Interactive Demo Platform</p>
          <p>
            Designed for mobile-first lottery gameplay, instant demo balance simulation, VIP tier
            tracking, and daily activity rewards.
          </p>
          <p className="text-slate-400">Version 7.2.0 (Demo)</p>
        </div>
      </ModalSheet>
    </AppShell>
  );
};
