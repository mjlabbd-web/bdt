import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { ModalSheet } from '../components/ModalSheet';
import { usePlatform } from '../context/PlatformContext';

const ACTIVITY_BONUS_BANNERS = [
  {
    id: 'fast-deposit' as const,
    image: '/assets/banners/activity_fast_deposit.png',
    alt: 'L7lotrry FAST DEPOSIT Bonus - Claim It Right Away',
    caption: 'Tutorial AR Wallet How To Buy & Sell ARB Coins',
  },
  {
    id: 'salary-system' as const,
    image: '/assets/banners/activity_salary_system.png',
    alt: 'Best Salary System TG Win - Guaranteed Prize',
    caption: 'ARBET 8,000.00 INR GUARANTEED PRIZE',
  },
  {
    id: 'referral-bonus' as const,
    image: '/assets/banners/activity_referral_bonus.png',
    alt: "L7lotrry Referral's First Deposit Bonus Maximum Reward ৳5,800",
    caption: 'CROSS-THE-ROAD CHALLENGE',
  },
];

export const ActivityPage: React.FC = () => {
  const navigate = useNavigate();
  const { todayBonus, totalBonus, claimDemoBonus, showToast } = usePlatform();

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [attendanceOpen, setAttendanceOpen] = useState(false);
  const [bannerSheet, setBannerSheet] = useState<
    null | 'fast-deposit' | 'salary-system' | 'referral-bonus'
  >(null);
  const [giftCode, setGiftCode] = useState('L7GIFT88');
  const [checkedInToday, setCheckedInToday] = useState(false);

  const handleGiftRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!giftCode.trim()) {
      showToast('Enter a demo gift code (try L7GIFT88).', 'error');
      return;
    }
    const ok = claimDemoBonus(50, `Gift Code (${giftCode.toUpperCase()})`);
    if (ok) {
      setGiftModalOpen(false);
    }
  };

  return (
    <AppShell showBack>
      <div className="pb-8 bg-[#0F132C]">
        {/* Blue Gradient Bonus Header matching screenshot */}
        <div className="bg-gradient-to-b from-[#1AA3E8] to-[#1A4DA8] px-4 pt-4 pb-5 text-white text-center space-y-4">
          <div className="grid grid-cols-2">
            <div className="border-r border-white/25 pr-2">
              <div className="text-[12px] text-white/90 font-medium">Today&apos;s bonus</div>
              <div className="text-[22px] font-extrabold font-mono-num mt-1">
                ৳{todayBonus.toFixed(2)}
              </div>
            </div>
            <div className="pl-2">
              <div className="text-[12px] text-white/90 font-medium">Total bonus</div>
              <div className="text-[22px] font-extrabold font-mono-num mt-1">
                ৳{totalBonus.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDetailsOpen(true)}
            className="mx-auto inline-flex items-center justify-center rounded-full bg-white text-[#1A5FB4] px-9 py-2 text-[14px] font-bold shadow-sm active:scale-95 transition-transform cursor-pointer"
          >
            Bonus details
          </button>
        </div>

        {/* Thin Crimson Accent Line separating header from dark navy body */}
        <div className="h-[1.5px] w-full bg-[#C82333]/90" aria-hidden="true" />

        <div className="px-3 pt-4 space-y-3.5">
          {/* 4 Activity Quick Icons Row matching user's exact screenshot */}
          <div className="grid grid-cols-4 gap-2 text-center">
            <button
              type="button"
              onClick={() => claimDemoBonus(25, 'Activity Award')}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <img
                src="/assets/icons/act_award.png"
                alt="Activity Award"
                draggable={false}
                className="w-12 h-12 rounded-xl object-cover shadow-md group-active:scale-95 transition-transform"
              />
              <span className="text-[11px] font-medium text-[#D5DFF8] leading-tight">
                Activity Award
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/promotion')}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <img
                src="/assets/icons/act_invite.png"
                alt="Invitation bonus"
                draggable={false}
                className="w-12 h-12 rounded-xl object-cover shadow-md group-active:scale-95 transition-transform"
              />
              <span className="text-[11px] font-medium text-[#D5DFF8] leading-tight">
                Invitation bonus
              </span>
            </button>

            <button
              type="button"
              onClick={() => claimDemoBonus(15, 'Betting rebate')}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <img
                src="/assets/icons/act_rebate.png"
                alt="Betting rebate"
                draggable={false}
                className="w-12 h-12 rounded-xl object-cover shadow-md group-active:scale-95 transition-transform"
              />
              <span className="text-[11px] font-medium text-[#D5DFF8] leading-tight">
                Betting rebate
              </span>
            </button>

            <button
              type="button"
              onClick={() => claimDemoBonus(50, 'Super Jackpot')}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <img
                src="/assets/icons/act_jackpot.png"
                alt="Super Jackpot"
                draggable={false}
                className="w-12 h-12 rounded-xl object-cover shadow-md group-active:scale-95 transition-transform"
              />
              <span className="text-[11px] font-medium text-[#D5DFF8] leading-tight">
                Super Jackpot
              </span>
            </button>
          </div>

          {/* 2 Illustrated Cards: Gifts & Attendance bonus matching user's exact artwork */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => navigate('/gift')}
              className="rounded-xl bg-[#1E2457] overflow-hidden shadow-md border border-[#2C367C]/70 text-left flex flex-col active:scale-[0.99] transition-transform cursor-pointer"
            >
              <img
                src="/assets/icons/act_gifts_art.png"
                alt="Gifts"
                draggable={false}
                className="w-full h-28 object-cover block"
              />
              <div className="p-3 flex-1">
                <div className="text-[15px] font-bold text-white">Gifts</div>
                <div className="text-[11px] text-[#A8B4DC] mt-1 leading-snug">
                  Enter the redemption code to receive gift rewards
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('/attendance')}
              className="rounded-xl bg-[#1E2457] overflow-hidden shadow-md border border-[#2C367C]/70 text-left flex flex-col active:scale-[0.99] transition-transform cursor-pointer"
            >
              <img
                src="/assets/icons/act_attendance_art.png"
                alt="Attendance bonus"
                draggable={false}
                className="w-full h-28 object-cover block"
              />
              <div className="p-3 flex-1">
                <div className="text-[15px] font-bold text-white">Attendance bonus</div>
                <div className="text-[11px] text-[#A8B4DC] mt-1 leading-snug">
                  The more consecutive days you sign in, the higher the reward will be.
                </div>
              </div>
            </button>
          </div>

          {/* Scrollable Stacked Bonus Banners matching user's screenshot */}
          <div className="space-y-3 pt-0.5">
            {ACTIVITY_BONUS_BANNERS.map((banner) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => setBannerSheet(banner.id)}
                className="w-full rounded-2xl bg-white overflow-hidden shadow-md border border-slate-200/80 text-left active:scale-[0.99] transition-transform cursor-pointer block"
              >
                <img
                  src={banner.image}
                  alt={banner.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block select-none"
                  draggable={false}
                />
                <div className="px-3.5 py-2.5 bg-white">
                  <div className="text-[13.5px] font-bold text-[#0F2454] leading-snug">
                    {banner.caption}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bonus Details Sheet */}
      <ModalSheet open={detailsOpen} onClose={() => setDetailsOpen(false)} title="Bonus Details (Demo)">
        <div className="space-y-3 text-xs text-slate-300">
          <div className="flex justify-between py-2 border-b border-white/10">
            <span>Today&apos;s Demo Bonus</span>
            <span className="font-bold text-white font-mono-num">৳{todayBonus.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/10">
            <span>Cumulative Bonus</span>
            <span className="font-bold text-[#38BDF8] font-mono-num">৳{totalBonus.toFixed(2)}</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Tap any of the 4 Activity icons, Attendance Bonus, First Deposit Bonus, or Mysterious Gift
            to claim simulated rewards.
          </p>
        </div>
      </ModalSheet>

      {/* Gift Redeem Sheet */}
      <ModalSheet open={giftModalOpen} onClose={() => setGiftModalOpen(false)} title="Redeem Demo Gift">
        <form onSubmit={handleGiftRedeem} className="space-y-3">
          <label className="block text-xs font-semibold text-slate-300">
            Enter Gift Code (Demo code: L7GIFT88)
          </label>
          <input
            type="text"
            value={giftCode}
            onChange={(e) => setGiftCode(e.target.value)}
            placeholder="Enter gift code"
            className="w-full rounded-xl bg-[#0F132C] border border-[#344294] px-3.5 py-2.5 text-sm font-semibold text-white focus:outline-none focus:border-[#38BDF8]"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-full l7-cta-gradient text-white text-sm font-bold cursor-pointer"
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
                    ? 'border-[#16B964] bg-emerald-950/50'
                    : 'border-[#344294] bg-[#1E2761]'
                }`}
              >
                <div className="text-[10px] font-semibold text-slate-300">Day {i + 1}</div>
                <div className="text-xs font-extrabold text-[#38BDF8] font-mono-num mt-0.5">
                  ৳{amt}
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            disabled={checkedInToday}
            onClick={() => {
              if (claimDemoBonus(10, 'Attendance Day 1')) {
                setCheckedInToday(true);
                setAttendanceOpen(false);
              }
            }}
            className={`w-full py-2.5 rounded-full text-sm font-bold cursor-pointer ${
              checkedInToday
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                : 'l7-cta-gradient text-white'
            }`}
          >
            {checkedInToday ? 'Checked in Today' : 'Claim Day 1 (৳10.00)'}
          </button>
        </div>
      </ModalSheet>

      {/* Fast Deposit Bonus Sheet */}
      <ModalSheet
        open={bannerSheet === 'fast-deposit'}
        onClose={() => setBannerSheet(null)}
        title="Fast Deposit Bonus"
      >
        <div className="space-y-3 text-xs text-slate-300">
          <p>
            Complete a fast demo deposit or bind your E-Wallet details to collect instant Fast
            Deposit rewards.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setBannerSheet(null);
                navigate('/deposit');
              }}
              className="py-2.5 rounded-full l7-cta-gradient text-white font-bold cursor-pointer"
            >
              Go to Deposit
            </button>
            <button
              type="button"
              onClick={() => {
                if (claimDemoBonus(100, 'Fast Deposit Bonus')) {
                  setBannerSheet(null);
                }
              }}
              className="py-2.5 rounded-full border border-[#38BDF8]/60 text-[#60C5FF] font-bold cursor-pointer"
            >
              Collect ৳100 Demo
            </button>
          </div>
        </div>
      </ModalSheet>

      {/* Best Salary System TG Win Sheet */}
      <ModalSheet
        open={bannerSheet === 'salary-system'}
        onClose={() => setBannerSheet(null)}
        title="Best Salary System TG Win"
      >
        <div className="space-y-3 text-xs text-slate-300">
          <p>
            Daily and weekly agent salary payouts with guaranteed demo prize milestones up to
            ৳8,000.00.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setBannerSheet(null);
                navigate('/promotion');
              }}
              className="py-2.5 rounded-full l7-cta-gradient text-white font-bold cursor-pointer"
            >
              View Promotion
            </button>
            <button
              type="button"
              onClick={() => {
                if (claimDemoBonus(150, 'Salary System Bonus')) {
                  setBannerSheet(null);
                }
              }}
              className="py-2.5 rounded-full border border-[#38BDF8]/60 text-[#60C5FF] font-bold cursor-pointer"
            >
              Claim ৳150 Demo
            </button>
          </div>
        </div>
      </ModalSheet>

      {/* Referral's First Deposit Bonus Sheet */}
      <ModalSheet
        open={bannerSheet === 'referral-bonus'}
        onClose={() => setBannerSheet(null)}
        title="Referral's First Deposit Bonus"
      >
        <div className="space-y-3 text-xs text-slate-300">
          <p>
            Invite friends to LOTTERY7 and unlock up to ৳5,800 maximum referral bonus on qualifying
            first deposits.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setBannerSheet(null);
                navigate('/promotion');
              }}
              className="py-2.5 rounded-full l7-cta-gradient text-white font-bold cursor-pointer"
            >
              Copy Invite Link
            </button>
            <button
              type="button"
              onClick={() => {
                if (claimDemoBonus(200, 'Referral First Deposit Bonus')) {
                  setBannerSheet(null);
                }
              }}
              className="py-2.5 rounded-full border border-[#38BDF8]/60 text-[#60C5FF] font-bold cursor-pointer"
            >
              Claim ৳200 Demo
            </button>
          </div>
        </div>
      </ModalSheet>
    </AppShell>
  );
};
