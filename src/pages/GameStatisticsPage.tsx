import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePlatform } from '../context/PlatformContext';

type StatRange = 'Today' | 'Yesterday' | 'This week' | 'This month';

export const GameStatisticsPage: React.FC = () => {
  const navigate = useNavigate();
  const { bets } = usePlatform();
  const [range, setRange] = useState<StatRange>('Today');

  const lotteryTotalBet =
    range === 'Yesterday' ? 0 : bets.reduce((acc, b) => acc + b.amount, 0);
  const lotteryBetCount = range === 'Yesterday' ? 0 : bets.length;
  const lotteryWinAmount =
    range === 'Yesterday' ? 0 : bets.reduce((acc, b) => acc + b.payout, 0);

  const categories = [
    {
      id: 'lottery',
      title: 'lottery',
      icon: '/assets/icons/gs_lottery.png',
      totalBet: lotteryTotalBet,
      count: lotteryBetCount,
      win: lotteryWinAmount,
    },
    {
      id: 'video',
      title: 'video',
      icon: '/assets/icons/gs_video.png',
      totalBet: 0,
      count: 0,
      win: 0,
    },
    {
      id: 'slot',
      title: 'Slot',
      icon: '/assets/icons/gs_slot.png',
      totalBet: 0,
      count: 0,
      win: 0,
    },
    {
      id: 'fish',
      title: 'Fish',
      icon: '/assets/icons/gs_fish.png',
      totalBet: 0,
      count: 0,
      win: 0,
    },
  ];

  const overallTotalBet = categories.reduce((acc, c) => acc + c.totalBet, 0);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900 pb-8">
      <header className="sticky top-0 z-30 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto h-[50px] px-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="min-h-[40px] min-w-[36px] -ml-1 flex items-center justify-center rounded-full hover:bg-slate-100 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-slate-700" />
          </button>
          <h1 className="text-[17px] font-medium text-slate-900">Game statistics</h1>
          <span className="w-9" aria-hidden="true" />
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-3.5 pt-3.5 space-y-3">
        {/* Filter Pills */}
        <div className="grid grid-cols-4 gap-2">
          {(['Today', 'Yesterday', 'This week', 'This month'] as StatRange[]).map((tab) => {
            const active = range === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setRange(tab)}
                className={`py-2 rounded-full text-[12.5px] font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#F5C531] to-[#E5B01B] text-white font-semibold shadow-2xs'
                    : 'bg-white text-slate-500 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Total Bet Summary Card */}
        <div className="rounded-xl bg-white py-6 px-4 text-center shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
          <div className="text-[22px] font-bold text-[#F69D3C] font-mono-num">
            ৳{overallTotalBet.toFixed(2)}
          </div>
          <div className="text-[14px] text-slate-500 mt-1">Total bet</div>
        </div>

        {/* Category Breakdown Card */}
        <div className="rounded-xl bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.04)] space-y-5">
          {categories.map((cat) => (
            <div key={cat.id} className="space-y-3">
              <div className="flex items-center gap-2.5">
                <img
                  src={cat.icon}
                  alt={cat.title}
                  draggable={false}
                  className="w-7 h-7 rounded-full object-contain shrink-0"
                />
                <span className="text-[16px] font-bold text-slate-900">{cat.title}</span>
              </div>

              <div className="relative pl-6 space-y-2.5 text-[14px]">
                <span
                  className="pointer-events-none absolute left-[7px] top-2.5 bottom-2.5 border-l border-dashed border-[#E8C55A]"
                  aria-hidden="true"
                />

                <div className="relative flex items-center justify-between">
                  <span className="absolute -left-6 w-3.5 h-3.5 rounded-full border border-[#E8C55A] bg-white flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5B01B]" />
                  </span>
                  <span className="text-slate-500">Total bet</span>
                  <span className="font-mono-num text-slate-900">
                    ৳{cat.totalBet.toFixed(2)}
                  </span>
                </div>

                <div className="relative flex items-center justify-between">
                  <span className="absolute -left-6 w-3.5 h-3.5 rounded-full border border-[#E8C55A] bg-white flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5B01B]" />
                  </span>
                  <span className="text-slate-500">Number of bets</span>
                  <span className="font-mono-num text-slate-900">{cat.count}</span>
                </div>

                <div className="relative flex items-center justify-between">
                  <span className="absolute -left-6 w-3.5 h-3.5 rounded-full border border-[#E8C55A] bg-white flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5B01B]" />
                  </span>
                  <span className="text-slate-500">Winning amount</span>
                  <span className="font-mono-num text-[#E5A913]">
                    ৳{cat.win.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
