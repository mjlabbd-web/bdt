import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Clock, HelpCircle, RefreshCw, Shuffle, Wallet } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { AnnouncementTicker } from '../components/AnnouncementTicker';
import { ModalSheet } from '../components/ModalSheet';
import { WinGoBottomTabs } from '../components/WinGoBottomTabs';
import { WinGoResultPopup } from '../components/WinGoResultPopup';
import { usePlatform } from '../context/PlatformContext';
import {
  createInitialHistory,
  evaluateSelectionWin,
  getPeriodId,
  getRemainingSeconds,
  MODE_LABELS,
  simulateDrawResult,
} from '../services/gameService';
import { WinGoMode, WinGoResult } from '../types/platform';

const MULTIPLIERS = [1, 5, 10, 20, 50, 100];
const BASE_AMOUNTS = [1, 10, 100, 500];

function getBallClass(num: number): string {
  if (num === 0) return 'wingo-ball-0';
  if (num === 5) return 'wingo-ball-5';
  if ([1, 3, 7, 9].includes(num)) return 'wingo-ball-green';
  return 'wingo-ball-red';
}

export const WinGoPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialModeParam = searchParams.get('mode') as WinGoMode | null;
  const gameTitleParam = searchParams.get('game');

  const {
    balance,
    bets,
    placeDemoBet,
    settleBetsForPeriod,
    refreshBalance,
    showToast,
  } = usePlatform();

  const [mode, setMode] = useState<WinGoMode>(
    initialModeParam && Object.values(WinGoMode).includes(initialModeParam)
      ? initialModeParam
      : WinGoMode.SEC_30
  );
  const [remaining, setRemaining] = useState<number>(() => getRemainingSeconds(mode));
  const [periodId, setPeriodId] = useState<string>(() => getPeriodId(mode));
  const [historyByMode, setHistoryByMode] = useState<Record<WinGoMode, WinGoResult[]>>(() => ({
    [WinGoMode.SEC_30]: createInitialHistory(WinGoMode.SEC_30),
    [WinGoMode.MIN_1]: createInitialHistory(WinGoMode.MIN_1),
    [WinGoMode.MIN_3]: createInitialHistory(WinGoMode.MIN_3),
    [WinGoMode.MIN_5]: createInitialHistory(WinGoMode.MIN_5),
  }));
  const [multiplier, setMultiplier] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'history' | 'chart' | 'strategy'>('history');
  const [highlightedNum, setHighlightedNum] = useState<number | null>(null);
  const [howToPlayOpen, setHowToPlayOpen] = useState(false);

  // Betting slip state
  const [slipSelection, setSlipSelection] = useState<string | null>(null);
  const [baseAmount, setBaseAmount] = useState<number>(10);
  const [slipMultiplier, setSlipMultiplier] = useState<number>(1);
  const [resultPopup, setResultPopup] = useState<{
    open: boolean;
    won: boolean;
    payout: number;
    staked: number;
    result: WinGoResult | null;
  }>({
    open: false,
    won: false,
    payout: 0,
    staked: 0,
    result: null,
  });

  const currentHistory = historyByMode[mode];
  const lastFive = useMemo(() => currentHistory.slice(0, 5), [currentHistory]);

  useEffect(() => {
    setRemaining(getRemainingSeconds(mode));
    setPeriodId(getPeriodId(mode));
  }, [mode]);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextRem = getRemainingSeconds(mode);
      const nextPeriod = getPeriodId(mode);

      setRemaining(nextRem);
      setPeriodId((prevPeriod) => {
        if (nextPeriod !== prevPeriod) {
          const result = simulateDrawResult(prevPeriod);
          setHistoryByMode((prev) => ({
            ...prev,
            [mode]: [result, ...prev[mode]].slice(0, 50),
          }));
          const settlement = settleBetsForPeriod(prevPeriod, (bet) => {
            const mult = evaluateSelectionWin(bet.selection, result);
            return mult > 0 ? Number((bet.amount * mult).toFixed(2)) : 0;
          });
          if (settlement.hadBets) {
            setResultPopup({
              open: true,
              won: settlement.won,
              payout: settlement.totalPayout,
              staked: settlement.totalStaked,
              result,
            });
          }
        }
        return nextPeriod;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [mode, settleBetsForPeriod]);

  const mins = String(Math.floor(remaining / 60)).padStart(2, '0');
  const secs = String(remaining % 60).padStart(2, '0');
  const isLocked = remaining <= 5;

  const openSlip = (selection: string) => {
    if (isLocked) {
      showToast('Period closing in 5 seconds. Wait for next draw.', 'info');
      return;
    }
    setSlipSelection(selection);
    setSlipMultiplier(multiplier);
  };

  const handleRandomPick = () => {
    const rand = Math.floor(Math.random() * 10);
    setHighlightedNum(rand);
    setTimeout(() => {
      openSlip(String(rand));
    }, 220);
  };

  const confirmDemoBet = () => {
    if (!slipSelection) return;
    const totalAmount = baseAmount * slipMultiplier;
    const res = placeDemoBet({
      mode,
      period: periodId,
      selection: slipSelection,
      multiplier: slipMultiplier,
      amount: totalAmount,
    });
    if (!res.ok) {
      showToast(res.error || 'Unable to place demo entry', 'error');
      return;
    }
    showToast(`Placed demo entry: ${slipSelection} · ৳${totalAmount}`, 'success');
    setSlipSelection(null);
  };

  const modeTabs = [
    { key: WinGoMode.SEC_30, line1: 'WinGo', line2: '30sec' },
    { key: WinGoMode.MIN_1, line1: 'WinGo', line2: '1Min' },
    { key: WinGoMode.MIN_3, line1: 'WinGo', line2: '3Min' },
    { key: WinGoMode.MIN_5, line1: 'WinGo', line2: '5Min' },
  ];

  return (
    <AppShell showBack>
      <div className="relative pb-6">
        {/* Coral Top Curve Backdrop */}
        <div className="coral-gradient h-28 rounded-b-[28px] px-3 pt-2" />

        <div className="px-3 -mt-24 space-y-3">
          {/* Wallet Summary Card */}
          <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-100 text-center space-y-3">
            <div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl font-extrabold text-slate-900 font-mono-num">
                  ৳{balance.toFixed(2)}
                </span>
                <button
                  type="button"
                  onClick={refreshBalance}
                  aria-label="Refresh balance"
                  className="p-1 text-slate-400 hover:text-[#FA4E49] cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 mt-0.5">
                <Wallet className="w-3.5 h-3.5 text-[#FA4E49]" />
                <span>Wallet balance</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-0.5">
              <button
                type="button"
                onClick={() => navigate('/withdraw')}
                className="py-2 rounded-full bg-[#F64444] text-white text-sm font-bold shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
              >
                Withdraw
              </button>
              <button
                type="button"
                onClick={() => navigate('/deposit')}
                className="py-2 rounded-full bg-[#16B964] text-white text-sm font-bold shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
              >
                Deposit
              </button>
            </div>
          </div>

          {/* Announcement */}
          <AnnouncementTicker compact />

          {gameTitleParam && (
            <div className="text-center text-xs font-semibold text-[#FA4E49]">
              {gameTitleParam} Arena · Demo Mode Simulation
            </div>
          )}

          {/* 4 Game Mode Selector Cards */}
          <div className="grid grid-cols-4 gap-2 bg-white rounded-2xl p-1.5 shadow-sm border border-slate-100">
            {modeTabs.map((item) => {
              const active = mode === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setMode(item.key)}
                  className={`rounded-xl py-2 px-1 flex flex-col items-center justify-center transition-all cursor-pointer ${
                    active
                      ? 'coral-gradient text-white shadow-sm'
                      : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <Clock className={`w-5 h-5 mb-1 ${active ? 'text-white' : 'text-slate-400'}`} />
                  <span className="text-[11px] font-bold leading-tight">{item.line1}</span>
                  <span className="text-[11px] font-bold leading-tight">{item.line2}</span>
                </button>
              );
            })}
          </div>

          {/* Coral Countdown & Period Card */}
          <div className="coral-gradient rounded-2xl p-3.5 text-white shadow-md relative overflow-hidden">
            <div className="grid grid-cols-2 gap-3 items-center">
              {/* Left side: How to play + Mode + Last 5 results */}
              <div className="space-y-2 border-r border-white/25 pr-2">
                <button
                  type="button"
                  onClick={() => setHowToPlayOpen(true)}
                  className="inline-flex items-center gap-1 rounded-full border border-white/70 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold hover:bg-white/20 cursor-pointer"
                >
                  <HelpCircle className="w-3 h-3" />
                  <span>How to play</span>
                </button>
                <div className="text-sm font-extrabold">{MODE_LABELS[mode]}</div>
                <div className="flex items-center gap-1.5">
                  {lastFive.map((res) => (
                    <span
                      key={res.period}
                      className={`wingo-ball ${getBallClass(res.number)} w-6 h-6 text-[11px]`}
                    >
                      {res.number}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right side: Time remaining + digit boxes + Period ID */}
              <div className="text-right space-y-1.5 pl-1">
                <div className="text-xs font-semibold text-white/95">Time remaining</div>
                <div className="flex items-center justify-end gap-1 font-mono-num">
                  <span className="w-6 h-7 rounded bg-white text-slate-900 font-extrabold text-base flex items-center justify-center shadow-sm">
                    {mins[0]}
                  </span>
                  <span className="w-6 h-7 rounded bg-white text-slate-900 font-extrabold text-base flex items-center justify-center shadow-sm">
                    {mins[1]}
                  </span>
                  <span className="text-white font-extrabold text-base px-0.5">:</span>
                  <span className="w-6 h-7 rounded bg-white text-slate-900 font-extrabold text-base flex items-center justify-center shadow-sm">
                    {secs[0]}
                  </span>
                  <span className="w-6 h-7 rounded bg-white text-slate-900 font-extrabold text-base flex items-center justify-center shadow-sm">
                    {secs[1]}
                  </span>
                </div>
                <div className="text-[11px] font-bold font-mono-num tracking-tight text-white/95">
                  {periodId}
                </div>
              </div>
            </div>
          </div>

          {/* Betting Controls Card with 5-second big countdown overlay */}
          <div className="relative rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 space-y-3 overflow-hidden">
            {isLocked && (
              <div className="absolute inset-0 z-30 bg-black/55 backdrop-blur-[1.5px] flex items-center justify-center gap-4">
                <div className="w-28 h-36 rounded-2xl bg-white shadow-xl flex items-center justify-center text-[84px] font-black text-[#F65347] font-mono-num leading-none">
                  0
                </div>
                <div className="w-28 h-36 rounded-2xl bg-white shadow-xl flex items-center justify-center text-[84px] font-black text-[#F65347] font-mono-num leading-none">
                  {remaining}
                </div>
              </div>
            )}
            {/* Green / Violet / Red */}
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => openSlip('Green')}
                className="py-2.5 rounded-tr-xl rounded-bl-xl rounded-tl-md rounded-br-md bg-[#16B964] text-white text-sm font-bold shadow-sm active:scale-95 transition-transform cursor-pointer"
              >
                Green
              </button>
              <button
                type="button"
                onClick={() => openSlip('Violet')}
                className="py-2.5 rounded-lg bg-[#9B51E0] text-white text-sm font-bold shadow-sm active:scale-95 transition-transform cursor-pointer"
              >
                Violet
              </button>
              <button
                type="button"
                onClick={() => openSlip('Red')}
                className="py-2.5 rounded-tl-xl rounded-br-xl rounded-tr-md rounded-bl-md bg-[#F64444] text-white text-sm font-bold shadow-sm active:scale-95 transition-transform cursor-pointer"
              >
                Red
              </button>
            </div>

            {/* 0 - 9 Number Balls Grid */}
            <div className="rounded-2xl bg-[#F4F5FA] p-3 grid grid-cols-5 gap-y-3 gap-x-2 justify-items-center">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => openSlip(String(num))}
                  className={`wingo-ball ${getBallClass(num)} w-12 h-12 text-lg transition-transform active:scale-90 cursor-pointer ${
                    highlightedNum === num ? 'ring-4 ring-[#FA4E49]/50 scale-110' : 'hover:scale-105'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>

            {/* Random + Multipliers */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              <button
                type="button"
                onClick={handleRandomPick}
                className="px-2.5 py-1.5 rounded-lg border border-[#FA4E49] text-[#FA4E49] text-xs font-bold shrink-0 inline-flex items-center gap-1 hover:bg-rose-50 cursor-pointer"
              >
                <Shuffle className="w-3 h-3" />
                <span>Random</span>
              </button>
              {MULTIPLIERS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMultiplier(m)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors cursor-pointer ${
                    multiplier === m
                      ? 'bg-[#16B964] text-white'
                      : 'bg-[#F4F5FA] text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  X{m}
                </button>
              ))}
            </div>

            {/* Big / Small Split Button */}
            <div className="grid grid-cols-2 rounded-full overflow-hidden shadow-sm">
              <button
                type="button"
                onClick={() => openSlip('Big')}
                className="py-2.5 bg-[#FFA11B] text-white text-sm font-extrabold active:opacity-90 cursor-pointer"
              >
                Big
              </button>
              <button
                type="button"
                onClick={() => openSlip('Small')}
                className="py-2.5 bg-[#47A2FF] text-white text-sm font-extrabold active:opacity-90 cursor-pointer"
              >
                Small
              </button>
            </div>
          </div>

          {/* Tabs: Game history / Chart / Follow Strategy */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'history', label: 'Game history' },
              { id: 'chart', label: 'Chart' },
              { id: 'strategy', label: 'Follow Strategy' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'coral-gradient text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <WinGoBottomTabs
            activeTab={activeTab}
            history={currentHistory}
            bets={bets}
            onFollowStrategy={(pick) => openSlip(pick)}
            onShowInfo={(msg) => showToast(msg, 'info')}
          />
        </div>
      </div>

      {/* Betting Slip Modal */}
      <ModalSheet
        open={Boolean(slipSelection)}
        onClose={() => setSlipSelection(null)}
        title={`WinGo ${mode} · Select ${slipSelection ?? ''}`}
      >
        <div className="space-y-4">
          <div>
            <div className="text-xs font-semibold text-slate-500 mb-2">Balance Unit (Demo)</div>
            <div className="grid grid-cols-4 gap-2">
              {BASE_AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setBaseAmount(amt)}
                  className={`py-2 rounded-lg text-xs font-bold font-mono-num cursor-pointer ${
                    baseAmount === amt
                      ? 'coral-gradient text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  ৳{amt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-500 mb-2">Multiplier</div>
            <div className="grid grid-cols-6 gap-1.5">
              {MULTIPLIERS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSlipMultiplier(m)}
                  className={`py-2 rounded-lg text-xs font-bold font-mono-num cursor-pointer ${
                    slipMultiplier === m
                      ? 'bg-[#16B964] text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  X{m}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#F6F7FC] p-3 flex items-center justify-between text-xs">
            <span className="text-slate-600">Simulated Entry Total</span>
            <span className="text-base font-extrabold text-[#FA4E49] font-mono-num">
              ৳{(baseAmount * slipMultiplier).toFixed(2)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setSlipSelection(null)}
              className="py-2.5 rounded-full bg-slate-100 text-slate-700 text-sm font-bold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={confirmDemoBet}
              className="py-2.5 rounded-full coral-gradient text-white text-sm font-bold cursor-pointer"
            >
              Confirm Demo
            </button>
          </div>
        </div>
      </ModalSheet>

      {/* How to Play Modal */}
      <ModalSheet
        open={howToPlayOpen}
        onClose={() => setHowToPlayOpen(false)}
        title="How to Play WinGo (Demo)"
      >
        <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
          <p>1. Choose a countdown interval: 30sec, 1Min, 3Min, or 5Min.</p>
          <p>2. Pick Green, Red, Violet, an exact number (0–9), or Big (5–9) / Small (0–4).</p>
          <p>3. When the countdown timer reaches 00:00, a simulated result is drawn for the period.</p>
          <p className="text-[#FA4E49] font-semibold">
            Note: All draws and balances in this UI are simulated demo credits.
          </p>
        </div>
      </ModalSheet>

      {/* Win / Losser Result Notification Popup */}
      <WinGoResultPopup
        open={resultPopup.open}
        won={resultPopup.won}
        payout={resultPopup.payout}
        staked={resultPopup.staked}
        modeLabel={MODE_LABELS[mode]}
        result={resultPopup.result}
        onClose={() => setResultPopup((prev) => ({ ...prev, open: false }))}
      />
    </AppShell>
  );
};
