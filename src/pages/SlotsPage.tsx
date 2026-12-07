import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Play, RotateCw, Sparkles } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ModalSheet } from '../components/ModalSheet';
import { usePlatform } from '../context/PlatformContext';

interface SlotGame {
  id: string;
  name: string;
  provider: string;
  rtp: string;
  emblem: string;
  gradient: string;
}

const SLOT_GAMES: SlotGame[] = [
  { id: 'super-ace', name: 'Super Ace', provider: 'JILI', rtp: '97.0%', emblem: '🂡', gradient: 'from-[#FF7D74] to-[#F43F5E]' },
  { id: 'fortune-gems', name: 'Fortune Gems', provider: 'JILI', rtp: '97.2%', emblem: '💎', gradient: 'from-[#FB7185] to-[#E11D48]' },
  { id: 'money-coming', name: 'Money Coming', provider: 'JILI', rtp: '96.8%', emblem: '💵', gradient: 'from-[#F59E0B] to-[#EA580C]' },
  { id: 'cai-shen', name: 'Cai Shen Fishing', provider: 'JDB', rtp: '96.5%', emblem: '👑', gradient: 'from-[#FF8076] to-[#EC4899]' },
  { id: 'dragon-king', name: 'Dragon Soar', provider: 'JDB', rtp: '96.9%', emblem: '🐉', gradient: 'from-[#EF4444] to-[#B91C1C]' },
  { id: 'jump-high', name: 'Jump High 2', provider: 'CQ9', rtp: '96.4%', emblem: '🪩', gradient: 'from-[#A855F7] to-[#7C3AED]' },
  { id: 'good-fortune', name: 'Good Fortune M', provider: 'CQ9', rtp: '96.7%', emblem: '🏮', gradient: 'from-[#FB923C] to-[#EA580C]' },
  { id: 'fortune-tiger', name: 'Fortune Tiger', provider: 'PG', rtp: '96.8%', emblem: '🐯', gradient: 'from-[#F97316] to-[#DC2626]' },
  { id: 'elvis-frog', name: 'Elvis Frog', provider: 'BGAMING', rtp: '96.0%', emblem: '🐸', gradient: 'from-[#10B981] to-[#047857]' },
];

const PROVIDERS = ['All', 'JILI', 'JDB', 'CQ9', 'PG', 'BGAMING'];
const SYMBOLS = ['7️⃣', '💎', '👑', '🍒', '🔔'];

export const SlotsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialProv = searchParams.get('provider') || 'All';
  const { balance, simulateDeposit, placeDemoBet, showToast } = usePlatform();

  const [provider, setProvider] = useState<string>(
    PROVIDERS.includes(initialProv) ? initialProv : 'All'
  );
  const [activeSlot, setActiveSlot] = useState<SlotGame | null>(null);
  const [reels, setReels] = useState<string[]>(['7️⃣', '7️⃣', '7️⃣']);
  const [spinning, setSpinning] = useState(false);
  const [spinStake, setSpinStake] = useState<number>(10);
  const [lastWin, setLastWin] = useState<number | null>(null);

  const filteredGames = useMemo(
    () => (provider === 'All' ? SLOT_GAMES : SLOT_GAMES.filter((g) => g.provider === provider)),
    [provider]
  );

  const handleSpin = () => {
    if (spinning || !activeSlot) return;
    if (balance < spinStake) {
      showToast('Insufficient demo balance. Add funds in Deposit first.', 'error');
      return;
    }

    placeDemoBet({
      mode: '30s' as never,
      period: `${activeSlot.provider}-SPIN`,
      selection: activeSlot.name,
      multiplier: 1,
      amount: spinStake,
    });

    setSpinning(true);
    setLastWin(null);

    setTimeout(() => {
      const next = [
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      ];
      setReels(next);
      setSpinning(false);

      if (next[0] === next[1] && next[1] === next[2]) {
        const winAmt = spinStake * 8;
        setLastWin(winAmt);
        simulateDeposit(winAmt, `${activeSlot.name} Jackpot`, 'Demo Slots');
      } else if (next[0] === next[1] || next[1] === next[2] || next[0] === next[2]) {
        const winAmt = spinStake * 2;
        setLastWin(winAmt);
        simulateDeposit(winAmt, `${activeSlot.name} Match`, 'Demo Slots');
      } else {
        setLastWin(0);
      }
    }, 650);
  };

  return (
    <AppShell showBack>
      <div className="px-3 pt-3 pb-6 space-y-3">
        {/* Top Banner */}
        <div className="coral-gradient rounded-2xl p-4 text-white flex items-center justify-between shadow-sm">
          <div>
            <div className="text-xs font-semibold text-white/85">Slot Games Lobby (Demo)</div>
            <div className="text-xl font-extrabold font-mono-num mt-0.5">৳{balance.toFixed(2)}</div>
          </div>
          <span className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#FFD13B]" />
          </span>
        </div>

        {/* Provider Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {PROVIDERS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setProvider(p)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-colors cursor-pointer ${
                provider === p
                  ? 'coral-gradient text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-100'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* 3-Column Slot Game Cards Grid */}
        <div className="grid grid-cols-3 md:grid-cols-4 gap-2.5">
          {filteredGames.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => {
                setActiveSlot(game);
                setLastWin(null);
              }}
              className={`rounded-2xl bg-gradient-to-b ${game.gradient} p-2.5 flex flex-col items-center justify-between min-h-[132px] text-white shadow-sm active:scale-[0.98] transition-transform cursor-pointer`}
            >
              <div className="w-full flex items-center justify-between text-[9px] font-bold">
                <span className="bg-black/25 px-1.5 py-0.5 rounded-full">{game.provider}</span>
                <span className="text-amber-200">{game.rtp}</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl my-1 shadow-inner">
                {game.emblem}
              </div>
              <div className="text-center w-full">
                <div className="text-xs font-extrabold truncate">{game.name}</div>
                <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold bg-white text-[#F4363A] px-2.5 py-0.5 rounded-full">
                  <Play className="w-2.5 h-2.5 fill-current" />
                  Play
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Demo Slot Machine Modal */}
      <ModalSheet
        open={Boolean(activeSlot)}
        onClose={() => setActiveSlot(null)}
        title={`${activeSlot?.provider ?? ''} · ${activeSlot?.name ?? ''} (Demo)`}
      >
        <div className="space-y-4 text-center">
          <div className="rounded-2xl bg-gradient-to-b from-[#2A1B3D] to-[#1A1026] p-5 border-2 border-amber-400/60 shadow-inner">
            <div className="grid grid-cols-3 gap-2.5">
              {reels.map((sym, i) => (
                <div
                  key={i}
                  className={`h-20 rounded-xl bg-white flex items-center justify-center text-4xl shadow-md transition-transform ${
                    spinning ? 'animate-pulse scale-95' : ''
                  }`}
                >
                  {sym}
                </div>
              ))}
            </div>
            <div className="mt-3 text-xs font-bold text-amber-300">
              {lastWin === null
                ? 'Match 2 or 3 symbols for simulated demo payout'
                : lastWin > 0
                ? `Won ৳${lastWin.toFixed(2)} Demo Credits!`
                : 'No match this spin — try again'}
            </div>
          </div>

          <div className="flex items-center justify-center gap-2">
            {[5, 10, 20, 50].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setSpinStake(amt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono-num cursor-pointer ${
                  spinStake === amt ? 'coral-gradient text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                ৳{amt}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={spinning}
            onClick={handleSpin}
            className="w-full py-3 rounded-full coral-gradient text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-60"
          >
            <RotateCw className={`w-4 h-4 ${spinning ? 'animate-spin' : ''}`} />
            <span>{spinning ? 'Spinning...' : `Spin Demo (৳${spinStake})`}</span>
          </button>
        </div>
      </ModalSheet>
    </AppShell>
  );
};
