import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, Tv, Users } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ModalSheet } from '../components/ModalSheet';
import { usePlatform } from '../context/PlatformContext';

interface LiveTable {
  id: string;
  name: string;
  provider: string;
  limits: string;
  players: number;
  gradient: string;
}

const LIVE_TABLES: LiveTable[] = [
  { id: 'crazy-time', name: 'Crazy Time', provider: 'Evolution', limits: '৳10 – ৳50K', players: 1420, gradient: 'from-[#F93E58] to-[#D92652]' },
  { id: 'baccarat', name: 'Speed Baccarat A', provider: 'EVO Live', limits: '৳20 – ৳100K', players: 984, gradient: 'from-[#FB604E] to-[#E5384B]' },
  { id: 'roulette', name: 'Lightning Roulette', provider: 'Evolution', limits: '৳10 – ৳50K', players: 842, gradient: 'from-[#EC4899] to-[#BE185D]' },
  { id: 'dragon-tiger', name: 'Dragon Tiger', provider: 'Sexy Live', limits: '৳10 – ৳30K', players: 1120, gradient: 'from-[#F59E0B] to-[#EA580C]' },
  { id: 'teen-patti', name: 'Teen Patti Live', provider: 'Ezugi', limits: '৳20 – ৳25K', players: 675, gradient: 'from-[#8B5CF6] to-[#6D28D9]' },
  { id: 'andar-bahar', name: 'Andar Bahar Live', provider: 'Pragmatic Live', limits: '৳10 – ৳20K', players: 590, gradient: 'from-[#06B6D4] to-[#0284C7]' },
];

export const LiveGamesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTableId = searchParams.get('table');
  const { balance, simulateDeposit, placeDemoBet, showToast } = usePlatform();

  const [selectedTable, setSelectedTable] = useState<LiveTable | null>(
    () => LIVE_TABLES.find((t) => t.id === initialTableId) || null
  );
  const [side, setSide] = useState<'Player' | 'Banker'>('Player');
  const [stake, setStake] = useState<number>(20);
  const [roundResult, setRoundResult] = useState<{
    playerCard: number;
    bankerCard: number;
    winner: 'Player' | 'Banker' | 'Tie';
  } | null>(null);

  const playDemoRound = () => {
    if (!selectedTable) return;
    if (balance < stake) {
      showToast('Insufficient demo balance. Add funds via Deposit first.', 'error');
      return;
    }

    placeDemoBet({
      mode: '30s' as never,
      period: `${selectedTable.provider}-LIVE`,
      selection: `${selectedTable.name} (${side})`,
      multiplier: 1,
      amount: stake,
    });

    const playerCard = Math.floor(1 + Math.random() * 13);
    const bankerCard = Math.floor(1 + Math.random() * 13);
    const winner: 'Player' | 'Banker' | 'Tie' =
      playerCard > bankerCard ? 'Player' : bankerCard > playerCard ? 'Banker' : 'Tie';

    setRoundResult({ playerCard, bankerCard, winner });

    if (winner === side) {
      const winAmt = stake * 2;
      simulateDeposit(winAmt, `${selectedTable.name} Win`, 'Demo Live');
    } else if (winner === 'Tie') {
      simulateDeposit(stake, `${selectedTable.name} Tie Refund`, 'Demo Live');
    } else {
      showToast(`${winner} won this demo hand.`, 'info');
    }
  };

  return (
    <AppShell showBack>
      <div className="px-3 pt-3 pb-6 space-y-3">
        <div className="coral-gradient rounded-2xl p-4 text-white flex items-center justify-between shadow-sm">
          <div>
            <div className="text-xs font-semibold text-white/85">Live Casino Lobby (Demo)</div>
            <div className="text-xl font-extrabold font-mono-num mt-0.5">৳{balance.toFixed(2)}</div>
          </div>
          <span className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center">
            <Tv className="w-6 h-6 text-white" />
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
          {LIVE_TABLES.map((table) => (
            <button
              key={table.id}
              type="button"
              onClick={() => {
                setSelectedTable(table);
                setRoundResult(null);
              }}
              className={`rounded-2xl bg-gradient-to-br ${table.gradient} p-3.5 text-left text-white shadow-sm active:scale-[0.98] transition-transform cursor-pointer flex flex-col justify-between min-h-[124px]`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold bg-black/25 px-2 py-0.5 rounded-full">
                  {table.provider}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold">
                  <Users className="w-3 h-3" />
                  {table.players}
                </span>
              </div>
              <div className="space-y-0.5 pt-4">
                <div className="text-sm font-extrabold">{table.name}</div>
                <div className="text-[11px] text-white/85 font-mono-num">{table.limits}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Live Table Simulator Modal */}
      <ModalSheet
        open={Boolean(selectedTable)}
        onClose={() => setSelectedTable(null)}
        title={`${selectedTable?.name ?? ''} · Live Demo`}
      >
        <div className="space-y-4 text-center">
          <div className="rounded-2xl bg-gradient-to-b from-[#0F2922] to-[#081A15] p-4 text-white border border-emerald-500/40">
            <div className="text-[11px] text-emerald-300 font-semibold flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Simulated Live Dealer Table
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-xs text-sky-300 font-bold">Player / Dragon</div>
                <div className="text-2xl font-black font-mono-num mt-1">
                  {roundResult ? roundResult.playerCard : '?'}
                </div>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-xs text-rose-300 font-bold">Banker / Tiger</div>
                <div className="text-2xl font-black font-mono-num mt-1">
                  {roundResult ? roundResult.bankerCard : '?'}
                </div>
              </div>
            </div>

            {roundResult && (
              <div className="mt-2.5 text-xs font-extrabold text-amber-300">
                Result: {roundResult.winner}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {(['Player', 'Banker'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSide(opt)}
                className={`py-2.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                  side === opt ? 'coral-gradient text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                Select {opt}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2">
            {[10, 20, 50, 100].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setStake(amt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono-num cursor-pointer ${
                  stake === amt ? 'bg-[#16B964] text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                ৳{amt}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={playDemoRound}
            className="w-full py-3 rounded-full coral-gradient text-white text-sm font-extrabold shadow-md cursor-pointer"
          >
            Deal Live Demo Hand (৳{stake})
          </button>
        </div>
      </ModalSheet>
    </AppShell>
  );
};
