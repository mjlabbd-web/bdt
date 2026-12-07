import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  ChevronLeft,
  Crown,
  Download,
  Gamepad2,
  Gift,
  Headphones,
  Home,
  Bell,
  User,
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  LogIn,
  Tv,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from './BrandIllustrations';
import { usePlatform } from '../context/PlatformContext';
import { ModalSheet } from './ModalSheet';

interface AppShellProps {
  children: React.ReactNode;
  showBack?: boolean;
}

export const AppShell: React.FC<AppShellProps> = ({ children, showBack = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, balance, language, setLanguage, showToast } = usePlatform();
  const [notifOpen, setNotifOpen] = useState(false);
  const [downloadOpen, setDownloadOpen] = useState(false);

  const isHome = location.pathname === '/';

  const navItems = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/activity', label: 'Activity', icon: Gift },
    { to: '/promotion', label: 'Promotion', isCenter: true },
    { to: '/wallet', label: 'Wallet', icon: Wallet },
    { to: '/account', label: 'Account', icon: User },
  ];

  const desktopExtraLinks = [
    { to: '/wingo', label: 'WinGo Arena', icon: Gamepad2 },
    { to: '/slots', label: 'Slot Games', icon: Sparkles },
    { to: '/live', label: 'Live Casino', icon: Tv },
    { to: '/deposit', label: 'Deposit Funds', icon: ArrowDownCircle },
    { to: '/withdraw', label: 'Withdraw', icon: ArrowUpCircle },
    { to: '/vip', label: 'VIP Club', icon: Crown },
  ];

  return (
    <div className="min-h-screen bg-[#F5F6FA] flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-slate-200/80 z-30">
        <div className="coral-gradient px-5 py-5 flex items-center justify-between">
          <button type="button" onClick={() => navigate('/')} className="cursor-pointer">
            <BrandLogo variant="white" size="md" />
          </button>
          <span className="text-[10px] font-bold text-white/90 bg-white/20 px-2 py-0.5 rounded-full">
            DEMO
          </span>
        </div>

        {/* User Wallet Summary */}
        <div className="p-4 border-b border-slate-100">
          {user ? (
            <div className="rounded-xl bg-[#F6F7FC] p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 truncate">{user.username}</span>
                <span className="text-[11px] font-bold text-[#FA4E49]">VIP{user.vipLevel}</span>
              </div>
              <div className="text-xl font-extrabold text-slate-900 font-mono-num">
                ৳{balance.toFixed(2)}
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/deposit')}
                  className="py-1.5 rounded-lg bg-[#16B964] text-white text-xs font-semibold cursor-pointer hover:opacity-95"
                >
                  Deposit
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/withdraw')}
                  className="py-1.5 rounded-lg bg-[#FA4E49] text-white text-xs font-semibold cursor-pointer hover:opacity-95"
                >
                  Withdraw
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/auth')}
              className="w-full py-2.5 rounded-xl coral-gradient text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              Login / Register
            </button>
          )}
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <div className="px-3 pb-1 text-[11px] font-semibold text-slate-400">Main Menu</div>
          {navItems.map((item) => {
            const Icon = item.icon || Crown;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#FFF1F2] text-[#FA4E49]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          <div className="px-3 pt-4 pb-1 text-[11px] font-semibold text-slate-400">Games &amp; Wallet</div>
          {desktopExtraLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#FFF1F2] text-[#FA4E49]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 text-[11px] text-slate-400">
          Simulated frontend demo · a9pay.com
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen pb-20 lg:pb-8">
        {/* Top Header: Crisp white on Home (matching screenshot), coral-red on inner pages */}
        {isHome ? (
          <header className="sticky top-0 z-30 bg-white border-b border-slate-100 shadow-[0_1px_6px_rgba(0,0,0,0.03)]">
            <div className="max-w-4xl mx-auto h-[50px] px-3.5 flex items-center justify-between">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex items-center cursor-pointer"
              >
                <BrandLogo variant="red" size="md" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const next = language === 'en' ? 'bn' : 'en';
                    setLanguage(next);
                    showToast(`Language: ${next === 'bn' ? 'বাংলা' : 'English'}`, 'info');
                  }}
                  aria-label="Toggle language or notifications"
                  className="w-8 h-7 rounded-lg bg-[#FFE4E6] text-[#F4363A] flex items-center justify-center hover:bg-rose-200/70 transition-colors cursor-pointer"
                >
                  <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={() => setDownloadOpen(true)}
                  aria-label="Download App"
                  className="w-8 h-8 rounded-lg text-[#F4363A] flex items-center justify-center hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <Download className="w-5 h-5 stroke-[2.2]" />
                </button>
              </div>
            </div>
          </header>
        ) : (
          <header className="sticky top-0 z-30 coral-gradient text-white shadow-sm">
            <div className="max-w-4xl mx-auto h-[50px] px-3 flex items-center justify-between">
              <div className="w-20 flex items-center justify-start">
                {showBack ? (
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    aria-label="Go back"
                    className="min-h-[40px] min-w-[40px] -ml-1 flex items-center justify-center rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate(user ? '/vip' : '/auth')}
                    className="min-h-[34px] px-2.5 flex items-center gap-1 rounded-full bg-white/15 text-[11px] font-bold hover:bg-white/25 transition-colors cursor-pointer"
                  >
                    <Crown className="w-3.5 h-3.5 text-[#FFD13B]" />
                    <span>{user ? `VIP${user.vipLevel}` : 'Join'}</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex items-center justify-center cursor-pointer"
              >
                <BrandLogo variant="white" size="md" />
              </button>

              <div className="w-20 flex items-center justify-end gap-0.5">
                <button
                  type="button"
                  onClick={() => setNotifOpen(true)}
                  aria-label="Notifications"
                  className="min-h-[40px] min-w-[36px] flex items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <Bell className="w-[18px] h-[18px]" />
                </button>
                <button
                  type="button"
                  onClick={() => showToast('24/7 Demo Customer Support online.', 'info')}
                  aria-label="Customer Service"
                  className="min-h-[40px] min-w-[36px] flex items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <Headphones className="w-[18px] h-[18px]" />
                </button>
              </div>
            </div>
          </header>
        )}

        {/* Page Container */}
        <main className="flex-1 w-full max-w-4xl mx-auto">{children}</main>
      </div>

      {/* Fixed Bottom Navigation Bar (Mobile / Tablet) */}
      <nav
        aria-label="Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] h-[60px]"
      >
        <div className="max-w-md mx-auto h-full grid grid-cols-5 items-center px-1">
          {navItems.map((item) => {
            if (item.isCenter) {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="flex flex-col items-center justify-center -mt-4 cursor-pointer"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`w-12 h-12 rounded-full coral-gradient flex items-center justify-center text-white border-[3px] border-white shadow-md shadow-[#FA4E49]/35 transition-transform ${
                          isActive ? 'scale-105' : ''
                        }`}
                      >
                        {/* Diamond Promotion Emblem matching screenshot */}
                        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
                          <path
                            d="M5 9L8.5 5H15.5L19 9L12 19L5 9Z"
                            fill="#FFFFFF"
                            stroke="#FFFFFF"
                            strokeWidth="1.2"
                            strokeLinejoin="round"
                          />
                          <path d="M8.5 9.5L12 14.5L15.5 9.5" stroke="#FA4E49" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span
                        className={`text-[10px] font-semibold mt-0.5 leading-tight ${
                          isActive ? 'text-[#FA4E49]' : 'text-slate-500'
                        }`}
                      >
                        {item.label}
                      </span>
                    </>
                  )}
                </NavLink>
              );
            }

            const Icon = item.icon!;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className="flex flex-col items-center justify-center h-full min-h-[44px]"
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`w-5 h-5 transition-colors ${
                        isActive ? 'text-[#FA4E49]' : 'text-slate-400'
                      }`}
                    />
                    <span
                      className={`text-[10px] font-semibold mt-0.5 leading-tight ${
                        isActive ? 'text-[#FA4E49]' : 'text-slate-500'
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Notifications Sheet */}
      <ModalSheet open={notifOpen} onClose={() => setNotifOpen(false)} title="Notifications">
        <div className="space-y-3">
          <div className="rounded-xl bg-[#FFF5F5] p-3.5 border border-rose-100">
            <p className="text-xs font-bold text-[#FA4E49]">Welcome Bonus Active</p>
            <p className="text-xs text-slate-600 mt-1">
              Register with your phone number &amp; password to unlock ৳188.00 simulated demo credits.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
            <p className="text-xs font-bold text-slate-800">VIP Monthly Settlement</p>
            <p className="text-xs text-slate-600 mt-1">
              VIP level rewards are settled at 2:00 am on the 1st of every month in demo mode.
            </p>
          </div>
        </div>
      </ModalSheet>

      {/* Download Sheet */}
      <ModalSheet open={downloadOpen} onClose={() => setDownloadOpen(false)} title="a9pay.com Mobile Web App">
        <div className="space-y-3 text-center">
          <div className="mx-auto w-14 h-14 rounded-2xl coral-gradient flex items-center justify-center text-white shadow-md">
            <Download className="w-7 h-7" />
          </div>
          <p className="text-sm font-bold text-slate-900">Add a9pay.com to Desktop / Home</p>
          <p className="text-xs text-slate-500">
            Install a9pay.com for fast access to WinGo, Slots, Live Casino, and Demo Wallet.
          </p>
          <button
            type="button"
            onClick={() => {
              setDownloadOpen(false);
              showToast('a9pay.com shortcut ready! Use browser menu -> Add to Home Screen.', 'success');
            }}
            className="w-full py-2.5 rounded-full coral-gradient text-white text-sm font-semibold cursor-pointer"
          >
            Add to Desktop
          </button>
        </div>
      </ModalSheet>
    </div>
  );
};
