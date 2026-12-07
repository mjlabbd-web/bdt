import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Copy,
  CreditCard,
  Crown,
  Globe,
  Headphones,
  LogOut,
  ReceiptText,
  Settings,
  ShieldCheck,
  User,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ModalSheet } from '../components/ModalSheet';
import { usePlatform } from '../context/PlatformContext';

export const AccountPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    user,
    balance,
    transactions,
    boundBkash,
    setBoundBkash,
    language,
    setLanguage,
    logoutUser,
    showToast,
  } = usePlatform();

  const [sheet, setSheet] = useState<
    null | 'security' | 'payment' | 'transactions' | 'settings' | 'support' | 'language'
  >(null);
  const [bkashInput, setBkashInput] = useState(boundBkash);

  const handleLogout = () => {
    logoutUser();
    navigate('/auth');
  };

  const copyId = () => {
    const idText = user?.id || '123456';
    navigator.clipboard?.writeText(idText).catch(() => {});
    showToast(`Copied ID: ${idText}`, 'success');
  };

  if (!user) {
    return (
      <AppShell>
        <div className="px-4 py-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-rose-50 text-[#FA4E49] mx-auto flex items-center justify-center">
            <User className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-extrabold text-slate-900">Sign in to your a9pay.com Account</h2>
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

  const menuRows = [
    {
      id: 'security' as const,
      label: language === 'bn' ? 'অ্যাকাউন্ট নিরাপত্তা' : 'Account Security',
      icon: ShieldCheck,
      iconBg: 'bg-indigo-50 text-indigo-600',
    },
    {
      id: 'payment' as const,
      label: language === 'bn' ? 'পেমেন্ট মেথড' : 'Payment Methods',
      icon: CreditCard,
      iconBg: 'bg-sky-50 text-sky-600',
    },
    {
      id: 'transactions' as const,
      label: language === 'bn' ? 'লেনদেনের ইতিহাস' : 'Transaction History',
      icon: ReceiptText,
      iconBg: 'bg-blue-50 text-blue-600',
    },
    {
      id: 'settings' as const,
      label: language === 'bn' ? 'সেটিংস' : 'Settings',
      icon: Settings,
      iconBg: 'bg-purple-50 text-purple-600',
    },
    {
      id: 'support' as const,
      label: language === 'bn' ? 'কাস্টমার সার্ভিস' : 'Customer Service',
      icon: Headphones,
      iconBg: 'bg-cyan-50 text-cyan-600',
    },
    {
      id: 'language' as const,
      label: language === 'bn' ? 'ভাষা (বাংলা)' : 'Language',
      icon: Globe,
      iconBg: 'bg-violet-50 text-violet-600',
      rightValue: language === 'bn' ? 'বাংলা' : 'English',
    },
  ];

  return (
    <AppShell>
      <div className="pb-6">
        {/* Coral Header Banner */}
        <div className="coral-gradient h-20 rounded-b-3xl" />

        <div className="px-3 -mt-14 space-y-3">
          {/* Profile Card */}
          <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-100 space-y-3">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full bg-slate-100 border-2 border-rose-100 flex items-center justify-center text-slate-400 shrink-0">
                <User className="w-8 h-8" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold text-slate-900 truncate">
                    {user.username}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('/vip')}
                    className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 cursor-pointer"
                  >
                    <Crown className="w-3 h-3" />
                    VIP{user.vipLevel}
                  </button>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono-num mt-0.5">
                  <span>ID: {user.id}</span>
                  <button
                    type="button"
                    onClick={copyId}
                    aria-label="Copy ID"
                    className="text-[#FA4E49] hover:opacity-80 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Balance & Quick Links */}
            <div className="rounded-xl bg-[#F6F7FC] px-3.5 py-2.5 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-slate-500">Demo Balance</div>
                <div className="text-base font-extrabold text-slate-900 font-mono-num">
                  ৳{balance.toFixed(2)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/deposit')}
                  className="px-3 py-1.5 rounded-full bg-[#16B964] text-white text-xs font-bold cursor-pointer"
                >
                  Deposit
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/withdraw')}
                  className="px-3 py-1.5 rounded-full bg-[#FA4E49] text-white text-xs font-bold cursor-pointer"
                >
                  Withdraw
                </button>
              </div>
            </div>
          </div>

          {/* Menu List Card */}
          <div className="rounded-2xl bg-white shadow-sm border border-slate-100 divide-y divide-slate-100 overflow-hidden">
            {menuRows.map((row) => {
              const Icon = row.icon;
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setSheet(row.id)}
                  className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-full ${row.iconBg} flex items-center justify-center`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-semibold text-slate-800">{row.label}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {row.rightValue && (
                      <span className="text-xs font-medium text-slate-400">{row.rightValue}</span>
                    )}
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full py-3 rounded-full bg-white border border-rose-200 text-[#FA4E49] text-sm font-bold shadow-sm inline-flex items-center justify-center gap-2 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{language === 'bn' ? 'লগআউট' : 'Logout'}</span>
          </button>
        </div>
      </div>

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

      {/* Transaction History Sheet */}
      <ModalSheet
        open={sheet === 'transactions'}
        onClose={() => setSheet(null)}
        title="Transaction History (Demo)"
      >
        <div className="divide-y divide-slate-100">
          {transactions.map((tx) => (
            <div key={tx.id} className="py-2.5 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-slate-800">
                  {tx.type} · {tx.method}
                </div>
                <div className="text-[11px] text-slate-400">{tx.timestamp}</div>
              </div>
              <div className="text-right font-mono-num font-bold text-slate-900">
                ৳{tx.amount.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </ModalSheet>

      {/* Settings Sheet */}
      <ModalSheet
        open={sheet === 'settings'}
        onClose={() => setSheet(null)}
        title="Settings"
      >
        <div className="space-y-3 text-xs text-slate-600">
          <div className="flex items-center justify-between py-2 border-b border-slate-100">
            <span>Demo Sound & Haptics</span>
            <span className="font-bold text-[#16B964]">Enabled</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span>VIP Club Shortcut</span>
            <button
              type="button"
              onClick={() => {
                setSheet(null);
                navigate('/vip');
              }}
              className="text-[#FA4E49] font-bold cursor-pointer"
            >
              Open VIP →
            </button>
          </div>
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
            Need help with your a9pay.com demo wallet, WinGo rules, or VIP benefits? Our simulated
            support desk is ready.
          </p>
          <button
            type="button"
            onClick={() => {
              setSheet(null);
              showToast('Support ticket #A9-2026 opened (Demo).', 'success');
            }}
            className="w-full py-2.5 rounded-full coral-gradient text-white text-sm font-bold cursor-pointer"
          >
            Start Live Support Chat
          </button>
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
                  : 'bg-[#F6F7FC] text-slate-700'
              }`}
            >
              <span>{lang.label}</span>
              {language === lang.code && <span>✓</span>}
            </button>
          ))}
        </div>
      </ModalSheet>
    </AppShell>
  );
};
