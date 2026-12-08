import React, { useState } from 'react';
import { Award, BarChart3, Gift, Trophy, Wallet } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import {
  AttendanceCalendarIllustration,
  GiftsEnvelopeIllustration,
} from '../components/BrandIllustrations';
import { ModalSheet } from '../components/ModalSheet';
import { usePlatform } from '../context/PlatformContext';

export const ActivityPage: React.FC = () => {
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
      bg: 'bg-gradient-to-br from-[#FF8B73] to-[#FF6557]',
      amount: 25,
    },
    {
      label: 'Betting rebate',
      icon: Wallet,
      bg: 'bg-gradient-to-br from-[#FFBA35] to-[#FF9408]',
      amount: 15,
    },
    {
      label: 'Super Jackpot',
      icon: Trophy,
      bg: 'bg-gradient-to-br from-[#64E8B6] to-[#1EC786]',
      amount: 50,
    },
    {
      label: 'First gift',
      icon: Gift,
      bg: 'bg-gradient-to-br from-[#8B7BFF] to-[#634EEB]',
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
      <div className="pb-6 bg-[#F5F6FA]">
        {/* Top Coral-Pink Gradient Bonus Header matching screenshot */}
        <div className="bg-gradient-to-b from-[#FF6154] to-[#FF8A7A] px-4 pt-5 pb-6 text-white text-center space-y-4">
          <div className="grid grid-cols-2">
            <div className="border-r border-white/35 pr-2">
              <div className="text-xs text-white/95 font-medium">Today&apos;s bonus</div>
              <div className="text-[22px] font-extrabold font-mono-num mt-1">
                ৳{todayBonus.toFixed(2)}
              </div>
            </div>
            <div className="pl-2">
              <div className="text-xs text-white/95 font-medium">Total bonus</div>
              <div className="text-[22px] font-extrabold font-mono-num mt-1">
                ৳{totalBonus.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDetailsOpen(true)}
            className="mx-auto inline-flex items-center justify-center rounded-full bg-white text-[#F6574C] px-8 py-2 text-sm font-bold shadow-sm active:scale-95 transition-transform cursor-pointer"
          >
            Bonus details
          </button>
        </div>

        <div className="px-3 pt-4 space-y-4">
          {/* 4 Activity Icons Row directly on light lavender canvas */}
          <div className="grid grid-cols-4 gap-2 text-center">
            {quickActions.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => claimDemoBonus(item.amount, item.label)}
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <span
                    className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center text-white shadow-sm group-active:scale-95 transition-transform`}
                  >
                    <Icon className="w-6 h-6" />
                  </span>
                  <span className="text-xs font-medium text-slate-600 leading-tight px-1">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 2 Illustrated Cards: Gifts & Attendance bonus matching screenshot */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setGiftModalOpen(true)}
              className="rounded-xl bg-white overflow-hidden shadow-sm border border-slate-100 text-left flex flex-col active:scale-[0.99] transition-transform cursor-pointer"
            >
              <GiftsEnvelopeIllustration />
              <div className="p-3 flex-1">
                <div className="text-[15px] font-extrabold text-slate-900">Gifts</div>
                <div className="text-xs text-slate-500 mt-1 leading-snug">
                  Enter the redemption code to receive gift rewards
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setAttendanceOpen(true)}
              className="rounded-xl bg-white overflow-hidden shadow-sm border border-slate-100 text-left flex flex-col active:scale-[0.99] transition-transform cursor-pointer"
            >
              <AttendanceCalendarIllustration />
              <div className="p-3 flex-1">
                <div className="text-[15px] font-extrabold text-slate-900">Attendance bonus</div>
                <div className="text-xs text-slate-500 mt-1 leading-snug">
                  The more consecutive days you sign in, the higher the reward will be.
                </div>
              </div>
            </button>
          </div>

          {/* Bonus Chart Section */}
          <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-100 space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-rose-50 text-[#FA4E49] flex items-center justify-center">
                  <BarChart3 className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">Bonus Chart</h3>
                  <p className="text-[11px] text-slate-500">Weekly Activity &amp; Rebate Breakdown</p>
                </div>
              </div>
              <span className="text-xs font-extrabold text-[#FA4E49] font-mono-num">
                ৳{totalBonus.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 items-end h-28 pt-3 px-1 bg-[#F6F7FC] rounded-xl pb-2">
              {[
                { day: 'Mon', val: 140, pct: 38 },
                { day: 'Tue', val: 210, pct: 55 },
                { day: 'Wed', val: 185, pct: 48 },
                { day: 'Thu', val: 320, pct: 82 },
                { day: 'Fri', val: 260, pct: 68 },
                { day: 'Sat', val: 390, pct: 95 },
                {
                  day: 'Sun',
                  val: Math.max(80, Math.round(todayBonus)),
                  pct: Math.min(100, Math.max(28, Math.round((todayBonus / 400) * 100) + 28)),
                },
              ].map((bar) => (
                <div key={bar.day} className="flex flex-col items-center justify-end h-full gap-1">
                  <span className="text-[9px] font-bold text-slate-500 font-mono-num">
                    ৳{bar.val}
                  </span>
                  <div className="w-full max-w-[22px] bg-rose-100 rounded-t-md h-16 flex items-end overflow-hidden">
                    <div
                      className="w-full coral-gradient rounded-t-md transition-all"
                      style={{ height: `${bar.pct}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-600">{bar.day}</span>
                </div>
              ))}
            </div>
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
