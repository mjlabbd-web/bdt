import React, { useState } from 'react';
import { Award, Crown, Gift, Trophy, Wallet } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import {
  AttendanceCalendarIllustration,
  GiftsEnvelopeIllustration,
  L7_LOGO_URL,
} from '../components/BrandIllustrations';
import { ModalSheet } from '../components/ModalSheet';
import { usePlatform } from '../context/PlatformContext';

const INVITATION_TIERS = [
  { recharge: '100-299', member: '0', agent: '30' },
  { recharge: '300-499', member: '30', agent: '50' },
  { recharge: '500-999', member: '50', agent: '100' },
  { recharge: '1000-4999', member: '100', agent: '150' },
  { recharge: '5000-9999', member: '300', agent: '350' },
  { recharge: '10000-49999', member: '500', agent: '600' },
  { recharge: '50000-99999', member: '2000', agent: '2500' },
  { recharge: '100000++', member: '5000', agent: '5100' },
];

export const ActivityPage: React.FC = () => {
  const { todayBonus, totalBonus, claimDemoBonus, showToast } = usePlatform();

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [attendanceOpen, setAttendanceOpen] = useState(false);
  const [mysteriousOpen, setMysteriousOpen] = useState(false);
  const [giftCode, setGiftCode] = useState('L7GIFT88');
  const [checkedInToday, setCheckedInToday] = useState(false);

  const handleGiftRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!giftCode.trim()) {
      showToast('Enter a demo gift code (try L7GIFT88).', 'error');
      return;
    }
    claimDemoBonus(50, `Gift Code (${giftCode.toUpperCase()})`);
    setGiftModalOpen(false);
  };

  return (
    <AppShell showBack>
      <div className="pb-6 bg-[#F2F6FC]">
        {/* Top Sky-Blue to Navy-Blue Bonus Header matching screenshot */}
        <div className="bg-gradient-to-b from-[#38BDF8] via-[#0284C7] to-[#1E3A8A] px-4 pt-5 pb-6 text-white text-center space-y-4">
          <div className="grid grid-cols-2">
            <div className="border-r border-white/30 pr-2">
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
            className="mx-auto inline-flex items-center justify-center rounded-full bg-white text-[#0284C7] px-8 py-2 text-sm font-bold shadow-sm active:scale-95 transition-transform cursor-pointer"
          >
            Bonus details
          </button>
        </div>

        <div className="px-3 pt-4 space-y-4">
          {/* 4 Activity Icons Row matching screenshot */}
          <div className="grid grid-cols-4 gap-2 text-center">
            <button
              type="button"
              onClick={() => claimDemoBonus(25, 'Activity Award')}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] flex items-center justify-center text-white shadow-sm group-active:scale-95 transition-transform">
                <Award className="w-6 h-6" />
              </span>
              <span className="text-xs font-medium text-slate-600 leading-tight px-1">
                Activity Award
              </span>
            </button>

            <button
              type="button"
              onClick={() => claimDemoBonus(15, 'Betting rebate')}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#1E3A8A] flex items-center justify-center text-white shadow-sm group-active:scale-95 transition-transform">
                <Wallet className="w-6 h-6" />
              </span>
              <span className="text-xs font-medium text-slate-600 leading-tight px-1">
                Betting rebate
              </span>
            </button>

            <button
              type="button"
              onClick={() => claimDemoBonus(50, 'Super Jackpot')}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2DD4BF] to-[#0284C7] flex items-center justify-center text-white shadow-sm group-active:scale-95 transition-transform">
                <Trophy className="w-6 h-6" />
              </span>
              <span className="text-xs font-medium text-slate-600 leading-tight px-1">
                Super Jackpot
              </span>
            </button>

            <button
              type="button"
              onClick={() => claimDemoBonus(30, 'Invite Wheel')}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <span className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#1D4ED8] flex items-center justify-center text-white shadow-sm group-active:scale-95 transition-transform">
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#38BDF8] border-2 border-white" />
                <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none" aria-hidden="true">
                  <circle cx="14" cy="14" r="9.5" stroke="#FFFFFF" strokeWidth="1.8" />
                  <circle cx="14" cy="14" r="3" fill="#FFFFFF" />
                  <path
                    d="M14 4.5V11M14 17V23.5M4.5 14H11M17 14H23.5M7.3 7.3L11.8 11.8M16.2 16.2L20.7 20.7M20.7 7.3L16.2 11.8M11.8 16.2L7.3 20.7"
                    stroke="#FFFFFF"
                    strokeWidth="1.3"
                  />
                </svg>
              </span>
              <span className="text-xs font-medium text-slate-600 leading-tight px-1">
                Invite Wheel
              </span>
            </button>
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

          {/* Featured Bottom Card: L7 LOTTERY INVITATION BONUS + Mysterious Gift */}
          <button
            type="button"
            onClick={() => setMysteriousOpen(true)}
            className="w-full rounded-2xl bg-white overflow-hidden shadow-sm border border-slate-100 text-left active:scale-[0.99] transition-transform cursor-pointer block"
          >
            {/* L7 Lottery Invitation Bonus Navy & Gold Banner matching screenshot */}
            <div className="relative bg-gradient-to-br from-[#020B3B] via-[#0B2575] to-[#1D4ED8] p-3 text-white overflow-hidden">
              <div
                className="pointer-events-none -right-8 -top-8 absolute w-36 h-36 rounded-full bg-sky-400/20 blur-xl"
                aria-hidden="true"
              />

              {/* Top Banner Title */}
              <div className="flex flex-col items-center text-center mb-2.5">
                <div className="inline-flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#1E3A8A] border border-amber-300 px-2.5 py-0.5 text-[11px] font-black italic tracking-tight text-amber-300 shadow">
                    <Crown className="w-3 h-3 text-amber-300" />
                    <span>L7 LOTTERY</span>
                  </span>
                </div>
                <div className="mt-1 text-sm sm:text-base font-black tracking-wide uppercase bg-gradient-to-b from-[#FEF08A] via-[#FACC15] to-[#D97706] bg-clip-text text-transparent drop-shadow">
                  INVITATION BONUS
                </div>
              </div>

              {/* Invitation Bonus Matrix + Right Side Promo Badge */}
              <div className="grid grid-cols-12 gap-2 items-stretch">
                <div className="col-span-8 rounded-lg border border-amber-300/90 overflow-hidden bg-[#081A5C]/90">
                  <div className="grid grid-cols-3 bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#F59E0B] text-[#0F172A] text-[8.5px] font-black text-center py-1">
                    <div>Recharge Amount</div>
                    <div>Member Bonus</div>
                    <div>Agent Bonus</div>
                  </div>
                  <div className="divide-y divide-amber-300/35 text-[8.5px] font-bold font-mono-num text-center">
                    {INVITATION_TIERS.map((tier) => (
                      <div key={tier.recharge} className="grid grid-cols-3 py-0.5 text-amber-100">
                        <div className="text-white">{tier.recharge}</div>
                        <div className="text-amber-300">{tier.member}</div>
                        <div className="text-sky-200">{tier.agent}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Featured L7 VIP Visual Card */}
                <div className="col-span-4 rounded-lg bg-gradient-to-b from-sky-400/20 to-amber-400/15 border border-amber-300/50 p-2 flex flex-col items-center justify-between text-center">
                  <img
                    src={L7_LOGO_URL}
                    alt="L7 Lottery"
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-xl object-cover border border-amber-300 shadow-md"
                  />
                  <div>
                    <div className="text-[10px] font-black text-amber-300 italic leading-tight">
                      L7 LOTTERY
                    </div>
                    <div className="text-[8px] text-sky-100 mt-0.5 leading-tight">
                      Up to ৳5,100 Agent Bonus
                    </div>
                  </div>
                  <span className="w-full py-0.5 rounded-full bg-gradient-to-r from-[#FDE047] to-[#F59E0B] text-[#0F172A] text-[8px] font-black">
                    CLAIM NOW
                  </span>
                </div>
              </div>

              {/* Terms footer */}
              <div className="mt-2 rounded bg-black/35 border border-amber-300/30 px-2 py-1 text-[7.5px] text-slate-200 leading-tight">
                <span className="font-bold text-amber-300">Terms And Conditions: </span>
                Each member participates with a single verified account. Rewards credit on qualifying
                invitation deposits.
              </div>
            </div>

            {/* Bottom Caption matching screenshot */}
            <div className="px-4 py-3 bg-white">
              <div className="text-[16px] font-bold text-slate-900">Mysterious Gift</div>
            </div>
          </button>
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
            <span className="font-bold text-[#0284C7] font-mono-num">৳{totalBonus.toFixed(2)}</span>
          </div>
          <p className="text-[11px] text-slate-500">
            Tap any of the 4 Activity icons, Attendance Bonus, or Mysterious Gift to claim simulated
            rewards.
          </p>
        </div>
      </ModalSheet>

      {/* Gift Redeem Sheet */}
      <ModalSheet open={giftModalOpen} onClose={() => setGiftModalOpen(false)} title="Redeem Demo Gift">
        <form onSubmit={handleGiftRedeem} className="space-y-3">
          <label className="block text-xs font-semibold text-slate-600">
            Enter Gift Code (Demo code: L7GIFT88)
          </label>
          <input
            type="text"
            value={giftCode}
            onChange={(e) => setGiftCode(e.target.value)}
            placeholder="Enter gift code"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#0284C7]"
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
                    : 'border-slate-100 bg-[#EEF4FB]'
                }`}
              >
                <div className="text-[10px] font-semibold text-slate-500">Day {i + 1}</div>
                <div className="text-xs font-extrabold text-[#0284C7] font-mono-num mt-0.5">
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

      {/* Mysterious Gift / Invitation Bonus Sheet */}
      <ModalSheet
        open={mysteriousOpen}
        onClose={() => setMysteriousOpen(false)}
        title="Mysterious Gift · Invitation Bonus"
      >
        <div className="space-y-3 text-xs text-slate-600">
          <div className="rounded-xl bg-sky-50 border border-sky-100 p-3 flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl coral-gradient text-white flex items-center justify-center shrink-0">
              <Gift className="w-5 h-5" />
            </span>
            <div>
              <div className="font-extrabold text-slate-900">L7 Lottery Invitation Reward</div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Earn up to ৳5,000 member bonus &amp; ৳5,100 agent bonus on qualifying deposits.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              claimDemoBonus(100, 'Mysterious Gift');
              setMysteriousOpen(false);
            }}
            className="w-full py-2.5 rounded-full coral-gradient text-white text-sm font-bold cursor-pointer"
          >
            Claim ৳100.00 Demo Mysterious Gift
          </button>
        </div>
      </ModalSheet>
    </AppShell>
  );
};
