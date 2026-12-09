import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, HelpCircle, Users } from 'lucide-react';
import { DemoBet, WinGoResult } from '../types/platform';

interface WinGoBottomTabsProps {
  activeTab: 'history' | 'chart' | 'strategy';
  history: WinGoResult[];
  bets: DemoBet[];
  onFollowStrategy: (selection: string) => void;
  onShowInfo: (msg: string) => void;
}

const LionAvatar: React.FC = () => (
  <div className="w-11 h-11 rounded-full bg-amber-100 border-2 border-amber-400 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
    <svg viewBox="0 0 64 64" className="w-10 h-10" aria-hidden="true">
      {/* Mane */}
      <circle cx="32" cy="32" r="26" fill="#C2591B" />
      <circle cx="32" cy="32" r="22" fill="#E07A22" />
      {/* Ears */}
      <circle cx="17" cy="18" r="5" fill="#FBBF24" />
      <circle cx="47" cy="18" r="5" fill="#FBBF24" />
      {/* Face */}
      <circle cx="32" cy="34" r="16" fill="#FCD34D" />
      {/* Eyes */}
      <circle cx="26" cy="31" r="2.6" fill="#1E293B" />
      <circle cx="38" cy="31" r="2.6" fill="#1E293B" />
      <circle cx="25.3" cy="30" r="0.9" fill="#FFFFFF" />
      <circle cx="37.3" cy="30" r="0.9" fill="#FFFFFF" />
      {/* Snout & Nose */}
      <ellipse cx="32" cy="38" rx="6.5" ry="4.5" fill="#FEF3C7" />
      <polygon points="29,35 35,35 32,38.5" fill="#9A3412" />
      <path d="M29 40Q32 43 35 40" stroke="#9A3412" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  </div>
);

interface StrategyItem {
  id: string;
  title: string;
  followed: number;
  author: string;
  tag1: string;
  tag1Style: string;
  tag2: string;
  roi: string;
  totalProfit: string;
  totalBet: string;
  pick: string;
}

const STRATEGIES: StrategyItem[] = [
  {
    id: 's1',
    title: 'BigSmall',
    followed: 2389,
    author: 'Micheal',
    tag1: 'follow',
    tag1Style: 'bg-cyan-50 text-cyan-600 border-cyan-200',
    tag2: 'martingale',
    roi: '+97.55%',
    totalProfit: '৳157,991,691.08',
    totalBet: '৳2,784,860,575.37',
    pick: 'Big',
  },
  {
    id: 's2',
    title: 'BigSmall',
    followed: 288,
    author: 'Micheal',
    tag1: 'Big',
    tag1Style: 'bg-amber-50 text-amber-600 border-amber-200',
    tag2: 'martingale',
    roi: '+96%',
    totalProfit: '৳14,155,866.80',
    totalBet: '৳369,203,470.69',
    pick: 'Big',
  },
  {
    id: 's3',
    title: 'Color',
    followed: 116,
    author: 'Micheal',
    tag1: 'red',
    tag1Style: 'bg-rose-50 text-rose-500 border-rose-200',
    tag2: 'martingale',
    roi: '+120.5%',
    totalProfit: '৳1,873,751.56',
    totalBet: '৳19,725,182.77',
    pick: 'Red',
  },
  {
    id: 's4',
    title: 'Color',
    followed: 263,
    author: 'Micheal',
    tag1: 'Green',
    tag1Style: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    tag2: 'martingale',
    roi: '+341%',
    totalProfit: '৳28,412,900.40',
    totalBet: '৳94,110,320.15',
    pick: 'Green',
  },
];

function getHistoryNumberStyle(num: number): string {
  if (num === 0) {
    return 'bg-gradient-to-b from-[#F64444] to-[#9B51E0] bg-clip-text text-transparent';
  }
  if (num === 5) {
    return 'bg-gradient-to-b from-[#16B964] to-[#9B51E0] bg-clip-text text-transparent';
  }
  if ([1, 3, 7, 9].includes(num)) return 'text-[#16B964]';
  return 'text-[#F64444]';
}

function getChartDotBg(num: number): string {
  if (num === 0) return 'bg-gradient-to-br from-[#F64444] to-[#9B51E0] text-white';
  if (num === 5) return 'bg-gradient-to-br from-[#16B964] to-[#9B51E0] text-white';
  if ([1, 3, 7, 9].includes(num)) return 'bg-[#16B964] text-white';
  return 'bg-[#F64444] text-white';
}

export const WinGoBottomTabs: React.FC<WinGoBottomTabsProps> = ({
  activeTab,
  history,
  bets,
  onFollowStrategy,
  onShowInfo,
}) => {
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(history.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const pagedHistory = useMemo(
    () => history.slice((safePage - 1) * pageSize, safePage * pageSize),
    [history, safePage]
  );

  const chartRows = useMemo(() => history.slice(0, 10), [history]);

  const digitStats = useMemo(() => {
    const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    return digits.map((d) => {
      const firstHit = history.findIndex((r) => r.number === d);
      const missing = firstHit === -1 ? history.length : firstHit;
      const freq = history.filter((r) => r.number === d).length;
      const avgMissing = freq > 0 ? Math.max(1, Math.round((history.length - freq) / freq)) : history.length;

      let maxConsec = 0;
      let cur = 0;
      for (const r of history) {
        if (r.number === d) {
          cur += 1;
          if (cur > maxConsec) maxConsec = cur;
        } else {
          cur = 0;
        }
      }

      return { d, missing, avgMissing, freq, maxConsec };
    });
  }, [history]);

  if (activeTab === 'history') {
    return (
      <div className="space-y-3">
        <div className="rounded-2xl bg-white overflow-hidden shadow-sm border border-slate-100">
          <div className="coral-gradient grid grid-cols-12 px-3 py-3 text-white text-xs font-bold">
            <div className="col-span-5">Period</div>
            <div className="col-span-2 text-center">Number</div>
            <div className="col-span-3 text-center">Big Small</div>
            <div className="col-span-2 text-center">Color</div>
          </div>

          <div className="divide-y divide-slate-100">
            {pagedHistory.map((row) => (
              <div
                key={row.period}
                className="grid grid-cols-12 items-center px-3 py-2.5 text-xs hover:bg-slate-50/70"
              >
                <div className="col-span-5 font-mono-num text-slate-700 font-medium truncate pr-1">
                  {row.period}
                </div>
                <div className="col-span-2 flex justify-center">
                  <span
                    className={`font-extrabold text-xl leading-none font-mono-num ${getHistoryNumberStyle(
                      row.number
                    )}`}
                  >
                    {row.number}
                  </span>
                </div>
                <div className="col-span-3 text-center font-medium text-slate-700">
                  {row.size}
                </div>
                <div className="col-span-2 flex items-center justify-center gap-1.5">
                  {row.colors.map((c) => (
                    <span
                      key={c}
                      className={`w-2.5 h-2.5 rounded-full ${
                        c === 'green'
                          ? 'bg-[#16B964]'
                          : c === 'violet'
                          ? 'bg-[#C048E8]'
                          : 'bg-[#F64444]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Card matching screenshot */}
        <div className="rounded-2xl bg-white py-3 px-4 shadow-sm border border-slate-100 flex items-center justify-center gap-6">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              safePage <= 1
                ? 'bg-[#F3F4F8] text-slate-400 cursor-not-allowed'
                : 'coral-gradient text-white shadow-xs'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-xs font-semibold text-slate-700 font-mono-num">
            {safePage}/{totalPages}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              safePage >= totalPages
                ? 'bg-[#F3F4F8] text-slate-400 cursor-not-allowed'
                : 'coral-gradient text-white shadow-xs'
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  if (activeTab === 'chart') {
    const rowHeight = 44;
    const svgHeight = chartRows.length * rowHeight;
    const polyPoints = chartRows
      .map((row, idx) => {
        const x = (row.number + 0.5) * 100;
        const y = idx * rowHeight + rowHeight / 2;
        return `${x},${y}`;
      })
      .join(' ');

    return (
      <div className="rounded-2xl bg-white overflow-hidden shadow-sm border border-slate-100">
        {/* Coral Header */}
        <div className="coral-gradient grid grid-cols-12 px-3 py-3 text-white text-xs font-bold">
          <div className="col-span-5">Period</div>
          <div className="col-span-7 text-center">Number</div>
        </div>

        {/* Statistic (last 100 Periods) */}
        <div className="px-3 py-3 border-b border-slate-100 space-y-2 text-[11px]">
          <div className="grid grid-cols-12 items-center">
            <div className="col-span-5 font-semibold text-slate-800">Statistic</div>
            <div className="col-span-7 text-slate-500 font-medium">(last {history.length} Periods)</div>
          </div>

          <div className="grid grid-cols-12 items-center">
            <div className="col-span-5 text-slate-700 font-medium">Winning Numbers</div>
            <div className="col-span-7 grid grid-cols-10 gap-0.5 justify-items-center">
              {digitStats.map((st) => (
                <span
                  key={st.d}
                  className="w-5 h-5 rounded-full border border-[#0284C7] text-[#0284C7] font-bold font-mono-num text-[10px] flex items-center justify-center"
                >
                  {st.d}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-12 items-center text-slate-500">
            <div className="col-span-5 text-slate-700 font-medium">Missing</div>
            <div className="col-span-7 grid grid-cols-10 gap-0.5 text-center font-mono-num">
              {digitStats.map((st) => (
                <span key={st.d}>{st.missing}</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-12 items-center text-slate-500">
            <div className="col-span-5 text-slate-700 font-medium">Avg missing</div>
            <div className="col-span-7 grid grid-cols-10 gap-0.5 text-center font-mono-num">
              {digitStats.map((st) => (
                <span key={st.d}>{st.avgMissing}</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-12 items-center text-slate-500">
            <div className="col-span-5 text-slate-700 font-medium">Frequency</div>
            <div className="col-span-7 grid grid-cols-10 gap-0.5 text-center font-mono-num">
              {digitStats.map((st) => (
                <span key={st.d}>{st.freq}</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-12 items-center text-slate-500">
            <div className="col-span-5 text-slate-700 font-medium">Max consecutive</div>
            <div className="col-span-7 grid grid-cols-10 gap-0.5 text-center font-mono-num">
              {digitStats.map((st) => (
                <span key={st.d}>{st.maxConsec}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Trend Rows with SVG Polyline */}
        <div className="divide-y divide-slate-100 relative">
          {chartRows.map((row, idx) => (
            <div
              key={row.period}
              className="grid grid-cols-12 items-center px-3 relative"
              style={{ height: `${rowHeight}px` }}
            >
              <div className="col-span-4 text-[11px] font-mono-num text-slate-700 truncate pr-1">
                {row.period}
              </div>

              <div className="col-span-7 relative h-full flex items-center">
                {/* Draw SVG polyline once inside first row span across full height */}
                {idx === 0 && (
                  <svg
                    viewBox={`0 0 1000 ${svgHeight}`}
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute left-0 top-0 w-full z-10"
                    style={{ height: `${svgHeight}px` }}
                    aria-hidden="true"
                  >
                    <polyline
                      fill="none"
                      stroke="#0284C7"
                      strokeWidth="2.5"
                      points={polyPoints}
                    />
                  </svg>
                )}
                <div className="w-full grid grid-cols-10 items-center justify-items-center relative z-20">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => {
                    const hit = row.number === digit;
                    return (
                      <span
                        key={digit}
                        className={`w-[18px] h-[18px] rounded-full flex items-center justify-center text-[10px] font-bold font-mono-num ${
                          hit
                            ? `${getChartDotBg(digit)} shadow-xs`
                            : 'border border-slate-300 text-slate-400 bg-white'
                        }`}
                      >
                        {digit}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="col-span-1 flex justify-end">
                <span
                  className={`w-[18px] h-[18px] rounded-full text-[10px] font-extrabold text-white flex items-center justify-center ${
                    row.size === 'Big' ? 'bg-[#FFA11B]' : 'bg-[#47A2FF]'
                  }`}
                >
                  {row.size[0]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Follow Strategy Tab matching Screenshot 1
  return (
    <div className="space-y-3">
      {STRATEGIES.map((st) => (
        <div
          key={st.id}
          className="rounded-2xl bg-white p-4 shadow-sm border border-slate-100 space-y-3"
        >
          {/* Header: Lion Avatar + Title + Followed Count + Tags */}
          <div className="flex items-start gap-3">
            <div className="flex flex-col items-center gap-1">
              <LionAvatar />
              <span className="text-[11px] font-medium text-slate-500">{st.author}</span>
            </div>

            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="text-sm font-extrabold text-slate-900">{st.title}</div>
              <div className="flex items-center gap-1 text-xs font-bold text-[#0284C7]">
                <Users className="w-3.5 h-3.5" />
                <span className="font-mono-num">{st.followed}</span>
                <span className="text-slate-500 font-medium">followed</span>
              </div>
              <div className="flex items-center gap-2 pt-0.5">
                <span
                  className={`px-3 py-0.5 rounded-full text-[11px] font-semibold border ${st.tag1Style}`}
                >
                  {st.tag1}
                </span>
                <span className="px-3 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-500 border border-slate-200">
                  {st.tag2}
                </span>
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="space-y-1.5 text-xs pt-1">
            <div className="flex items-center gap-2">
              <span className="text-slate-500">Return on Investment</span>
              <span className="text-lg font-extrabold text-[#0284C7] font-mono-num">
                {st.roi}
              </span>
              <button
                type="button"
                onClick={() => onShowInfo(`${st.title} (${st.tag1}) simulated demo ROI metric.`)}
                aria-label="ROI info"
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-slate-500">
                <span>Total Profit</span>
                <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
              </span>
              <span className="font-bold text-slate-900 font-mono-num">{st.totalProfit}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-slate-500">
                <span>Total bet amount</span>
                <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
              </span>
              <span className="font-bold text-slate-900 font-mono-num">{st.totalBet}</span>
            </div>
          </div>

          {/* Full-width Sky-Navy CTA */}
          <button
            type="button"
            onClick={() => onFollowStrategy(st.pick)}
            className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#1E3A8A] text-white text-sm font-bold shadow-sm active:scale-[0.99] transition-transform cursor-pointer"
          >
            Follow Strategy
          </button>
        </div>
      ))}

      {bets.length > 0 && (
        <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-100 space-y-2">
          <div className="text-xs font-bold text-slate-700">Your Recent Demo Entries</div>
          {bets.slice(0, 5).map((b) => (
            <div
              key={b.id}
              className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2 text-xs"
            >
              <div>
                <span className="font-bold text-slate-900">{b.selection}</span>
                <span className="text-slate-400 ml-2 font-mono-num">...{b.period.slice(-6)}</span>
              </div>
              <div className="font-mono-num font-bold">
                {b.status === 'Won' ? (
                  <span className="text-[#16B964]">+৳{b.payout.toFixed(2)}</span>
                ) : b.status === 'Lost' ? (
                  <span className="text-slate-400">-৳{b.amount.toFixed(2)}</span>
                ) : (
                  <span className="text-amber-500">Pending (৳{b.amount})</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
