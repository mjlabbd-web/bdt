import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, CalendarCheck, Gift, Sparkles, Trophy, Zap } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { K3BannerArt, WinGoBannerArt } from '../components/BrandIllustrations';
import { ModalSheet } from '../components/ModalSheet';
import { usePlatform } from '../context/PlatformContext';
import { WinGoMode } from '../types/platform';

export const ActivityPage: React.FC = () => {
  const navigate = useNavigate();
  const { todayBonus, totalBonus, claimDemoBonus, showToast } = usePlatform();

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [attendanceOpen, setAttendanceOpen] = useState(false);
  const [giftCode, setGiftCode] = useState('A9PAY88');
  const [checkedInToday, setCheckedInToday] = useState(false);

  const quickActions = [
    {
      label: 'Activity Award',
      icon: Award,
      bg: 'bg-gradient-to-br from-[#FF8B47] to-[#FA4E49]',
      amount: 25,
    },
    {
      label: 'Betting rebate',
      icon: Zap,
      bg: 'bg-gradient-to-br from-[#38BDF8] to-[#2563EB]',
      amount: 15,
    },
    {
      label: 'Super Jackpot',
      icon: Trophy,
      bg: 'bg-gradient-to-br from-[#2DD4BF] to-[#0D9488]',
      amount: 50,
    },
    {
      label: 'First gift',
      icon: Gift,
      bg: 'bg-gradient-to-br from-[#A78BFA] to-[#7C3AED]',
      amount: 30,
    },
  ];

  const handleGiftRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!giftCode.trim()) {
      showToast('Enter a demo gift code (try A9PAY88).', 'error');
      return;
    }
    claimDemoBonus(50, `Gift Code (${giftCode.toUpperCase()})`);
    setGiftModalOpen(false);
  };

  return (
    <AppShell showBack>
      <div className="pb-6">
        {/* Top Coral-Red Bonus Header */}
        <div className="coral-gradient px-4 pt-3 pb-6 text-white text-center space-y-3 rounded-b-3xl">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-xs text-white/90 font-medium">Today&apos;s bonus</div>
              <div className="text-xl font-extrabold font-mono-num mt-0.5">
                ৳{todayBonus.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-xs text-white/90 font-medium">Total bonus</div>
              <div className="text-xl font-extrabold font-mono-num mt-0.5">
                ৳{totalBonus.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDetailsOpen(true)}
            className="mx-auto inline-flex items-center justify-center rounded-full bg-white text-[#FA4E49] px-7 py-1.5 text-xs font-extrabold shadow-sm active:scale-95 transition-transform cursor-pointer"
          >
            Bonus details
          </button>
        </div>

        <div className="px-3 -mt-3 space-y-3">
          {/* 4 Activity Action Icons */}
          <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 grid grid-cols-4 gap-2 text-center">
            {quickActions.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => claimDemoBonus(item.amount, item.label)}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer"
                >
                  <span
                    className={`w-11 h-11 rounded-2xl ${item.bg} flex items-center justify-center text-white shadow-sm group-active:scale-95 transition-transform`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-semibold text-slate-700 leading-tight">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 2 Illustrated Promo Cards: Gifts & Attendance bonus */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setGiftModalOpen(true)}
              className="rounded-2xl bg-white overflow-hidden shadow-sm border border-slate-100 text-left active:scale-[0.99] transition-transform cursor-pointer"
            >
              <div className="h-24 bg-gradient-to-br from-[#FF7B6B] to-[#F43F5E] p-3 flex items-center justify-center relative">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-amber-200 shadow-inner">
                  <Gift className="w-9 h-9" />
                </div>
                <Sparkles className="w-4 h-4 text-yellow-200 absolute top-3 right-3" />
              </div>
              <div className="p-2.5">
                <div className="text-sm font-extrabold text-slate-900">Gifts</div>
                <div className="text-[11px] text-slate-500">Redeem demo gift code</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setAttendanceOpen(true)}
              className="rounded-2xl bg-white overflow-hidden shadow-sm border border-slate-100 text-left active:scale-[0.99] transition-transform cursor-pointer"
            >
              <div className="h-24 bg-gradient-to-br from-[#FBBF24] via-[#F97316] to-[#FB7185] p-3 flex items-center justify-center relative">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white shadow-inner">
                  <CalendarCheck className="w-9 h-9" />
                </div>
                <span className="absolute top-2.5 right-2.5 text-[10px] font-extrabold bg-white/25 text-white px-2 py-0.5 rounded-full">
                  7 Days
                </span>
              </div>
              <div className="p-2.5">
                <div className="text-sm font-extrabold text-slate-900">Attendance bonus</div>
                <div className="text-[11px] text-slate-500">Daily check-in rewards</div>
              </div>
            </button>
          </div>

          {/* Promotional Member Banner */}
          <button
            type="button"
            onClick={() => navigate('/vip')}
            className="w-full rounded-xl coral-gradient px-4 py-2.5 flex items-center justify-between text-white shadow-sm cursor-pointer"
          >
            <div className="text-left">
              <div className="text-sm font-extrabold tracking-wide">A9PAY MEMBERS</div>
              <div className="text-[11px] text-white/90">Unlock VIP level up & monthly rewards</div>
            </div>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">View VIP →</span>
          </button>

          {/* Featured WinGo & K3 Cards */}
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => navigate('/wingo')}
              className="w-full rounded-2xl coral-banner-gradient px-4 py-3.5 flex items-center justify-between text-left shadow-sm cursor-pointer"
            >
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-white leading-tight">Win Go</h3>
                <p className="text-[11px] font-medium text-white/90">
                  Guess Number · Green/Red/Violet to win
                </p>
              </div>
              <WinGoBannerArt />
            </button>

            <button
              type="button"
              onClick={() => navigate(`/wingo?mode=${WinGoMode.MIN_1}&game=K3`)}
              className="w-full rounded-2xl coral-banner-gradient px-4 py-3.5 flex items-center justify-between text-left shadow-sm cursor-pointer"
            >
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-white leading-tight">K3</h3>
                <p className="text-[11px] font-medium text-white/90">
                  Guess Number · Big/Small/Odd/Even
                </p>
              </div>
              <K3BannerArt />
            </button>
          </div>
        </div>
      </div>

      {/* Bonus Details Sheet */}
      <ModalSheet open={detailsOpen} onClose={() => setDetailsOpen(false)} title="Bonus Details (Demo)">
        <div className="space-y-3 text-xs text-slate-600">
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span>Today&apos;s Demo Bonus</span>
            <span className="font-bold text-slate-900 font-mono-num">৳{todayBonus.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span>Cumulative Bonus</span>
            <span className="font-bold text-[#FA4E49] font-mono-num">৳{totalBonus.toFixed(2)}</span>
          </div>
          <p className="text-[11px] text-slate-500">
            Tap any of the 4 Activity icons or daily Attendance Bonus to test simulated bonus claims.
          </p>
        </div>
      </ModalSheet>

      {/* Gift Redeem Sheet */}
      <ModalSheet open={giftModalOpen} onClose={() => setGiftModalOpen(false)} title="Redeem Demo Gift">
        <form onSubmit={handleGiftRedeem} className="space-y-3">
          <label className="block text-xs font-semibold text-slate-600">
            Enter Gift Code (Demo code: A9PAY88)
          </label>
          <input
            type="text"
            value={giftCode}
            onChange={(e) => setGiftCode(e.target.value)}
            placeholder="Enter gift code"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#FA4E49]"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-full coral-gradient text-white text-sm font-bold cursor-pointer"
          >
            Receive ৳50.00 Demo Gift
          </button>
        </form>
      </ModalSheet>

      {/* Attendance Bonus Sheet */}
      <ModalSheet
        open={attendanceOpen}
        onClose={() => setAttendanceOpen(false)}
        title="Attendance Bonus (7-Day Streak)"
      >
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-2">
            {[10, 20, 30, 50, 80, 120, 200].map((amt, i) => (
              <div
                key={amt}
                className={`rounded-xl p-2 text-center border ${
                  i === 0 && checkedInToday
                    ? 'border-[#16B964] bg-emerald-50'
                    : 'border-slate-100 bg-[#F6F7FC]'
                }`}
              >
                <div className="text-[10px] font-semibold text-slate-500">Day {i + 1}</div>
                <div className="text-xs font-extrabold text-[#FA4E49] font-mono-num mt-0.5">
                  ৳{amt}
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            disabled={checkedInToday}
            onClick={() => {
              setCheckedInToday(true);
              claimDemoBonus(10, 'Attendance Day 1');
              setAttendanceOpen(false);
            }}
            className={`w-full py-2.5 rounded-full text-sm font-bold cursor-pointer ${
              checkedInToday
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                : 'coral-gradient text-white'
            }`}
          >
            {checkedInToday ? 'Checked in Today' : 'Claim Day 1 (৳10.00)'}
          </button>
        </div>
      </ModalSheet>
    </AppShell>
  );
};
