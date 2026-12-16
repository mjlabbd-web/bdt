import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { ModalSheet } from '../components/ModalSheet';
import { usePlatform } from '../context/PlatformContext';

const ATTENDANCE_DAYS = [
  { day: 1, amount: 20 },
  { day: 2, amount: 40 },
  { day: 3, amount: 90 },
  { day: 4, amount: 200 },
  { day: 5, amount: 500 },
  { day: 6, amount: 2500 },
];

export const AttendancePage: React.FC = () => {
  const { bets, claimDemoBonus, showToast } = usePlatform();
  const [streakDays, setStreakDays] = useState<number>(1);
  const [claimedToday, setClaimedToday] = useState<boolean>(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyItems, setHistoryItems] = useState<{ day: number; amount: number; time: string }[]>(
    []
  );

  const todayAccumulatedBet = bets.reduce((acc, b) => acc + b.amount, 0);
  const nextReward =
    streakDays <= 6
      ? ATTENDANCE_DAYS[Math.max(0, streakDays - 1)].amount
      : 7000;

  const handleAttendance = () => {
    if (claimedToday) {
      showToast('Already checked in today!', 'info');
      return;
    }
    const ok = claimDemoBonus(nextReward, `Attendance Bonus (${streakDays} Day)`);
    if (ok) {
      setClaimedToday(true);
      setHistoryItems((prev) => [
        { day: streakDays, amount: nextReward, time: new Date().toLocaleTimeString() },
        ...prev,
      ]);
      setStreakDays((d) => (d >= 7 ? 1 : d + 1));
    }
  };

  return (
    <AppShell showBack headerTitle="Attendance">
      <div className="min-h-[calc(100vh-116px)] bg-[#F2F4FA] pb-10 text-slate-900">
        {/* Red Attendance Hero matching user's exact screenshot */}
        <div className="relative overflow-hidden bg-[#EE444B] text-white px-4 pt-4 pb-5">
          {/* Right Calendar Artwork */}
          <img
            src="/assets/icons/att_hero_calendar.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute right-0 bottom-0 w-44 sm:w-52 h-auto object-contain opacity-95"
          />

          <div className="relative z-10 max-w-[65%] space-y-2.5">
            <div>
              <h2 className="text-[20px] font-bold leading-tight">Attendance bonus</h2>
              <p className="text-[12px] text-white/95 leading-snug mt-0.5">
                Get rewards based on consecutive bet days
              </p>
            </div>

            {/* White Ribbon Tag */}
            <div className="inline-block bg-white text-[#EE444B] px-3 py-1.5 rounded-r-sm shadow-xs text-[12px] font-semibold leading-tight">
              <div>Attended consecutively</div>
              <div className="font-extrabold text-[14px] font-mono-num">
                {streakDays} Day
              </div>
            </div>

            <div>
              <div className="text-[12px] text-white/95">Today accumulated bet</div>
              <div className="text-[20px] font-extrabold font-mono-num mt-0.5">
                ৳{todayAccumulatedBet.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setRulesOpen(true)}
              className="px-6 py-1.5 rounded-full bg-gradient-to-b from-[#FFB74D] to-[#F57C00] text-white text-[13px] font-bold shadow cursor-pointer active:scale-95 transition-transform"
            >
              Game Rules
            </button>
            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              className="px-5 py-1.5 rounded-full bg-gradient-to-b from-[#FFB74D] to-[#F57C00] text-white text-[13px] font-bold shadow cursor-pointer active:scale-95 transition-transform"
            >
              Attendance history
            </button>
          </div>
        </div>

        {/* Days 1-6 Cards Grid + Day 7 Card */}
        <div className="px-3.5 pt-4 space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            {ATTENDANCE_DAYS.map((item) => {
              const isCurrent = item.day === streakDays;
              return (
                <div
                  key={item.day}
                  className={`rounded-xl bg-white py-3.5 px-2 text-center shadow-2xs border transition-all ${
                    isCurrent ? 'border-[#3B82F6] ring-2 ring-[#3B82F6]/20' : 'border-slate-100'
                  }`}
                >
                  <div className="text-[15px] font-bold text-[#1F2937] font-mono-num">
                    ৳{item.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div className="my-2.5 flex justify-center">
                    <img
                      src="/assets/icons/att_coin.png"
                      alt=""
                      aria-hidden="true"
                      draggable={false}
                      className="w-11 h-11 object-contain"
                    />
                  </div>
                  <div className="text-[12px] font-medium text-[#6B7280]">{item.day} Day</div>
                </div>
              );
            })}
          </div>

          {/* 7 Day Special Gift Card */}
          <div
            className={`rounded-xl bg-white px-4 py-3.5 shadow-2xs border flex items-center justify-between gap-3 ${
              streakDays === 7 ? 'border-[#3B82F6] ring-2 ring-[#3B82F6]/20' : 'border-slate-100'
            }`}
          >
            <img
              src="/assets/icons/att_day7_gift.png"
              alt="Day 7 Gift Box"
              draggable={false}
              className="w-32 h-22 object-contain shrink-0"
            />
            <div className="flex-1 text-center space-y-1">
              <div className="text-[17px] font-bold text-[#1F2937] font-mono-num">
                — ৳7,000.00 —
              </div>
              <div className="text-[13px] font-medium text-[#6B7280]">7 Day</div>
            </div>
          </div>

          {/* Bottom Blue Pill Attendance CTA */}
          <div className="pt-4 px-4">
            <button
              type="button"
              onClick={handleAttendance}
              className={`w-full py-3 rounded-full text-white text-[15px] font-bold shadow-md transition-transform cursor-pointer active:scale-[0.99] ${
                claimedToday
                  ? 'bg-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-[#458DFC] to-[#2669F5]'
              }`}
            >
              {claimedToday ? 'Checked in Today' : 'Attendance'}
            </button>
          </div>
        </div>
      </div>

      {/* Game Rules Modal */}
      <ModalSheet open={rulesOpen} onClose={() => setRulesOpen(false)} title="Attendance Game Rules">
        <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
          <p>1. Make a deposit first to qualify for daily consecutive attendance bonuses.</p>
          <p>2. Rewards increase over 7 consecutive days: ৳20 → ৳40 → ৳90 → ৳200 → ৳500 → ৳2,500 → ৳7,000.</p>
          <p>3. Tap Attendance once per day to claim your current day streak reward.</p>
        </div>
      </ModalSheet>

      {/* Attendance History Modal */}
      <ModalSheet open={historyOpen} onClose={() => setHistoryOpen(false)} title="Attendance History">
        <div className="text-xs text-slate-300">
          {historyItems.length === 0 ? (
            <div className="py-6 text-center text-slate-400">No attendance claims yet.</div>
          ) : (
            <div className="divide-y divide-white/10">
              {historyItems.map((h, i) => (
                <div key={i} className="py-2.5 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white">Day {h.day} Attendance</div>
                    <div className="text-[11px] text-slate-400">{h.time}</div>
                  </div>
                  <div className="font-extrabold text-[#16B964] font-mono-num">
                    +৳{h.amount.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </ModalSheet>
    </AppShell>
  );
};
