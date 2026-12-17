import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  continueAsDemoUser,
  getInitialSessionUser,
  loginWithPhone,
  logoutDemoSession,
  registerWithPhone,
  updateDemoUserProfile,
} from '../services/authService';
import {
  CrashAwayOutcome,
  CrashBetPanelState,
  CrashFlightPhase,
  CrashPreviousHand,
  CrashSimPlayer,
  INITIAL_CRASH_MULTIPLIERS,
  MyCrashBetRecord,
  createInitialCrashPanel,
  generateCrashPoint,
  generateRoundSimPlayers,
} from '../services/crashService';
import { INITIAL_GAME_WALLETS, INITIAL_TRANSACTIONS } from '../services/paymentService';
import {
  DemoBet,
  DemoUser,
  GameWalletItem,
  TransactionRecord,
  TransactionStatus,
  TransactionType,
} from '../types/platform';

interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'error' | 'info';
}

export interface CrashEngineSnapshot {
  roundNumber: number;
  phase: CrashFlightPhase;
  multiplier: number;
  waitProgress: number;
  phaseStart: number;
  flightStart: number;
  crashTarget: number;
  rayAngle: number;
  axisShift: number;
}

interface PlatformContextValue {
  user: DemoUser | null;
  balance: number;
  thirdPartyBalance: number;
  totalDepositAmount: number;
  totalWithdrawAmount: number;
  todayBonus: number;
  totalBonus: number;
  transactions: TransactionRecord[];
  gameWallets: GameWalletItem[];
  bets: DemoBet[];
  boundBkash: string;
  boundNagad: string;
  boundUsdt: string;
  hasDeposited: boolean;
  language: 'en' | 'bn';
  setLanguage: (lang: 'en' | 'bn') => void;
  showToast: (text: string, tone?: 'success' | 'error' | 'info') => void;
  registerUser: (params: {
    phone: string;
    password: string;
    confirmPassword: string;
    inviteCode?: string;
  }) => { ok: boolean; error?: string };
  loginUser: (params: { phone: string; password: string }) => { ok: boolean; error?: string };
  enterAsDemo: () => void;
  logoutUser: () => void;
  simulateDeposit: (amount: number, method: string, channel: string) => void;
  simulateWithdraw: (amount: number, method: string, account: string) => { ok: boolean; error?: string };
  placeDemoBet: (bet: Omit<DemoBet, 'id' | 'status' | 'payout'>) => { ok: boolean; error?: string };
  placeCrashBet: (amount: number, roundLabel: string) => { ok: boolean; error?: string };
  refundCrashBet: (amount: number, roundLabel: string) => void;
  settleCrashCashout: (payout: number, multiplier: number, roundLabel: string) => void;
  crashRoundNumber: number;
  crashPhase: CrashFlightPhase;
  crashHistory: number[];
  crashPanel1: CrashBetPanelState;
  crashPanel2: CrashBetPanelState;
  crashSimPlayers: CrashSimPlayer[];
  crashPreviousHand: CrashPreviousHand;
  crashMyBets: MyCrashBetRecord[];
  crashAwayOutcome: CrashAwayOutcome | null;
  crashCashoutToast: { mult: number; payout: number } | null;
  crashSoundEnabled: boolean;
  setCrashSoundEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  setCrashPageMounted: (mounted: boolean) => void;
  stepCrashEngine: (now: number) => CrashEngineSnapshot;
  placeCrashPanelBet: (panelIdx: 1 | 2) => {
    ok: boolean;
    needsDeposit?: boolean;
    error?: string;
    action?: 'bet' | 'cancel' | 'cashout';
  };
  updateCrashPanel: (panelIdx: 1 | 2, updater: (prev: CrashBetPanelState) => CrashBetPanelState) => void;
  clearCrashAwayOutcome: () => void;
  settleBetsForPeriod: (
    period: string,
    payoutCalculator: (bet: DemoBet) => number
  ) => { hadBets: boolean; won: boolean; totalPayout: number; totalStaked: number };
  transferAllToMain: () => void;
  claimDemoBonus: (amount: number, label: string) => boolean;
  refreshBalance: () => void;
  setBoundBkash: (num: string) => void;
  setBoundNagad: (num: string) => void;
  setBoundUsdt: (addr: string) => void;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<DemoUser | null>(() => getInitialSessionUser());
  const [balance, setBalance] = useState<number>(() => {
    const saved = localStorage.getItem('a9pay_demo_balance');
    return saved !== null ? Number(saved) : 0.58;
  });
  const [totalDepositAmount, setTotalDepositAmount] = useState<number>(72516);
  const [totalWithdrawAmount, setTotalWithdrawAmount] = useState<number>(57894);
  const [todayBonus, setTodayBonus] = useState<number>(0);
  const [totalBonus, setTotalBonus] = useState<number>(14246.68);
  const [transactions, setTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [gameWallets, setGameWallets] = useState<GameWalletItem[]>(INITIAL_GAME_WALLETS);
  const [bets, setBets] = useState<DemoBet[]>([]);
  const betsRef = React.useRef<DemoBet[]>([]);
  useEffect(() => {
    betsRef.current = bets;
  }, [bets]);
  const [boundBkash, setBoundBkash] = useState<string>('019****150');
  const [boundNagad, setBoundNagad] = useState<string>('013****589');
  const [boundUsdt, setBoundUsdt] = useState<string>('TQn9****8xLp');
  const [hasDeposited, setHasDeposited] = useState<boolean>(() => {
    return localStorage.getItem('l7_demo_has_deposited') === 'true';
  });
  const [language, setLanguage] = useState<'en' | 'bn'>('en');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Authoritative refs so background Crash settlement always reads latest wallet & flags
  const balanceRef = React.useRef<number>(balance);
  const hasDepositedRef = React.useRef<boolean>(hasDeposited);
  const userRef = React.useRef<DemoUser | null>(user);

  useEffect(() => {
    balanceRef.current = balance;
    localStorage.setItem('a9pay_demo_balance', balance.toFixed(2));
  }, [balance]);

  useEffect(() => {
    hasDepositedRef.current = hasDeposited;
    localStorage.setItem('l7_demo_has_deposited', hasDeposited ? 'true' : 'false');
  }, [hasDeposited]);

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  const showToast = useCallback((text: string, tone: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2600);
  }, []);

  const registerUser = useCallback(
    (params: { phone: string; password: string; confirmPassword: string; inviteCode?: string }) => {
      const res = registerWithPhone(params);
      if (res.ok && res.user) {
        setUser(res.user);
        setBalance(0);
        setHasDeposited(false);
        showToast('Registration successful! Make a deposit first to unlock bonuses & betting.', 'success');
      }
      return { ok: res.ok, error: res.error };
    },
    [showToast]
  );

  const loginUser = useCallback(
    (params: { phone: string; password: string }) => {
      const res = loginWithPhone(params);
      if (res.ok && res.user) {
        setUser(res.user);
        showToast('Signed in successfully.', 'success');
      }
      return { ok: res.ok, error: res.error };
    },
    [showToast]
  );

  const enterAsDemo = useCallback(() => {
    const demo = continueAsDemoUser();
    setUser(demo);
    showToast('Entered A9Pay Demo Account.', 'info');
  }, [showToast]);

  const logoutUser = useCallback(() => {
    logoutDemoSession();
    setUser(null);
    showToast('Logged out of demo session.', 'info');
  }, [showToast]);

  const formatTxTimestamp = () => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
      now.getHours()
    )}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  };

  const makeOrderNo = (prefix: 'RC' | 'WD') => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${pad(
      now.getHours()
    )}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
    const tail = Math.floor(10000000 + Math.random() * 89999999);
    return `${prefix}${stamp}${tail}b`;
  };

  const simulateDeposit = useCallback(
    (amount: number, method: string, channel: string) => {
      const received =
        method.toLowerCase().includes('usdt') ? Number((amount * 1.02).toFixed(2)) : undefined;
      const credited = received ?? amount;
      setHasDeposited(true);
      setBalance((prev) => Number((prev + credited).toFixed(2)));
      setTotalDepositAmount((prev) => prev + credited);
      setTransactions((prev) => [
        {
          id: makeOrderNo('RC'),
          type: TransactionType.DEPOSIT,
          method,
          channel,
          amount,
          receivedAmount: received,
          status: TransactionStatus.COMPLETED,
          timestamp: formatTxTimestamp(),
          note: `Simulated ${method} (${channel}) demo deposit`,
        },
        ...prev,
      ]);
      showToast(`Demo deposit ৳${credited.toFixed(2)} added to wallet. Bonuses & betting unlocked!`, 'success');
    },
    [showToast]
  );

  const simulateWithdraw = useCallback(
    (amount: number, method: string, account: string) => {
      if (amount <= 0 || Number.isNaN(amount)) {
        return { ok: false, error: 'Enter a valid withdrawal amount.' };
      }
      if (amount > balance) {
        return { ok: false, error: 'Insufficient withdrawable demo balance. Add funds via Deposit first.' };
      }
      setBalance((prev) => Number((prev - amount).toFixed(2)));
      setTotalWithdrawAmount((prev) => prev + amount);
      setTransactions((prev) => [
        {
          id: makeOrderNo('WD'),
          type: TransactionType.WITHDRAW,
          method,
          channel: account,
          amount,
          status: TransactionStatus.COMPLETED,
          timestamp: formatTxTimestamp(),
          note: `Simulated ${method} withdrawal to ${account}`,
          remark: '',
        },
        ...prev,
      ]);
      showToast(`Simulated withdrawal ৳${amount.toFixed(2)} submitted.`, 'success');
      return { ok: true };
    },
    [balance, showToast]
  );

  const placeDemoBet = useCallback(
    (bet: Omit<DemoBet, 'id' | 'status' | 'payout'>) => {
      if (!hasDeposited) {
        return {
          ok: false,
          error: 'Please make a deposit first before placing any bet.',
        };
      }
      if (bet.amount > balance) {
        return { ok: false, error: 'Insufficient demo wallet balance. Use Deposit to add demo funds.' };
      }
      setBalance((prev) => Number((prev - bet.amount).toFixed(2)));
      if (user) {
        const nextUser = { ...user, exp: user.exp + Math.round(bet.amount * 10) };
        setUser(nextUser);
        updateDemoUserProfile(nextUser);
      }
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      const formattedTs = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
        now.getHours()
      )}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
      const newBet: DemoBet = {
        ...bet,
        id: `BET-${Date.now()}-${Math.floor(Math.random() * 999)}`,
        status: 'Pending',
        payout: 0,
        timestamp: formattedTs,
      };
      setBets((prev) => {
        const next = [newBet, ...prev];
        betsRef.current = next;
        return next;
      });
      setTransactions((prev) => [
        {
          id: `PLY-${Math.floor(100000 + Math.random() * 899999)}`,
          type: TransactionType.BET,
          method: `WinGo ${bet.mode}`,
          amount: bet.amount,
          status: TransactionStatus.COMPLETED,
          timestamp: 'Just now',
          note: `Demo entry on ${bet.selection} (x${bet.multiplier})`,
        },
        ...prev,
      ]);
      return { ok: true };
    },
    [balance, hasDeposited, user]
  );

  const placeCrashBet = useCallback(
    (amount: number, roundLabel: string) => {
      if (!hasDepositedRef.current) {
        return {
          ok: false,
          error: 'Please make a deposit first before placing any bet.',
        };
      }
      if (amount <= 0 || Number.isNaN(amount)) {
        return { ok: false, error: 'Enter a valid bet amount.' };
      }
      if (amount > balanceRef.current) {
        return { ok: false, error: 'Insufficient balance. Deposit funds first.' };
      }
      const nextBal = Number((balanceRef.current - amount).toFixed(2));
      balanceRef.current = nextBal;
      setBalance(nextBal);
      if (userRef.current) {
        const nextUser = { ...userRef.current, exp: userRef.current.exp + Math.round(amount * 10) };
        userRef.current = nextUser;
        setUser(nextUser);
        updateDemoUserProfile(nextUser);
      }
      setTransactions((prev) => [
        {
          id: `AVB-${Math.floor(100000 + Math.random() * 899999)}`,
          type: TransactionType.BET,
          method: 'L7 Crash',
          amount,
          status: TransactionStatus.COMPLETED,
          timestamp: formatTxTimestamp(),
          note: `L7 Crash bet on ${roundLabel}`,
        },
        ...prev,
      ]);
      return { ok: true };
    },
    []
  );

  const refundCrashBet = useCallback((amount: number, roundLabel: string) => {
    if (amount <= 0) return;
    const nextBal = Number((balanceRef.current + amount).toFixed(2));
    balanceRef.current = nextBal;
    setBalance(nextBal);
    setTransactions((prev) => [
      {
        id: `AVR-${Math.floor(100000 + Math.random() * 899999)}`,
        type: TransactionType.BONUS,
        method: 'L7 Crash Refund',
        amount,
        status: TransactionStatus.COMPLETED,
        timestamp: formatTxTimestamp(),
        note: `Cancelled L7 Crash bet (${roundLabel})`,
      },
      ...prev,
    ]);
  }, []);

  const settleCrashCashout = useCallback((payout: number, multiplier: number, roundLabel: string) => {
    if (payout <= 0) return;
    const rounded = Number(payout.toFixed(2));
    const nextBal = Number((balanceRef.current + rounded).toFixed(2));
    balanceRef.current = nextBal;
    setBalance(nextBal);
    setTransactions((prev) => [
      {
        id: `AVW-${Math.floor(100000 + Math.random() * 899999)}`,
        type: TransactionType.WIN,
        method: 'L7 Crash',
        amount: rounded,
        status: TransactionStatus.COMPLETED,
        timestamp: formatTxTimestamp(),
        note: `L7 Crash cashout at ${multiplier.toFixed(2)}x (${roundLabel})`,
      },
      ...prev,
    ]);
  }, []);

  // --- Global Persistent L7 Crash Engine ---
  const [crashRoundNumber, setCrashRoundNumber] = useState<number>(1043);
  const [crashPhase, setCrashPhase] = useState<CrashFlightPhase>('waiting');
  const [crashHistory, setCrashHistory] = useState<number[]>(INITIAL_CRASH_MULTIPLIERS);
  const [crashPanel1, setCrashPanel1] = useState<CrashBetPanelState>(() => createInitialCrashPanel(1));
  const [crashPanel2, setCrashPanel2] = useState<CrashBetPanelState>(() => createInitialCrashPanel(2));
  const [crashSimPlayers, setCrashSimPlayers] = useState<CrashSimPlayer[]>(() => generateRoundSimPlayers());
  const [crashPreviousHand, setCrashPreviousHand] = useState<CrashPreviousHand>(() => ({
    round: 1042,
    crashPoint: 2.67,
    players: generateRoundSimPlayers().map((p) =>
      p.targetCashout && p.targetCashout < 2.67
        ? { ...p, cashedMult: p.targetCashout, payout: Number((p.bet * p.targetCashout).toFixed(2)) }
        : p
    ),
  }));
  const [crashMyBets, setCrashMyBets] = useState<MyCrashBetRecord[]>([]);
  const [crashAwayOutcome, setCrashAwayOutcome] = useState<CrashAwayOutcome | null>(null);
  const [crashCashoutToast, setCrashCashoutToast] = useState<{ mult: number; payout: number } | null>(null);
  const [crashSoundEnabled, setCrashSoundEnabled] = useState<boolean>(true);

  const crashRuntimeRef = React.useRef<{
    roundNumber: number;
    phase: CrashFlightPhase;
    phaseStart: number;
    flightStart: number;
    crashTarget: number;
    multiplier: number;
    waitProgress: number;
    rayAngle: number;
    axisShift: number;
    panel1: CrashBetPanelState;
    panel2: CrashBetPanelState;
    simPlayers: CrashSimPlayer[];
    isPageMounted: boolean;
    lastRayTime: number;
    recentWinStreak: number;
    lastCrashPoint: number;
  } | null>(null);

  if (crashRuntimeRef.current === null) {
    const nowInit = typeof performance !== 'undefined' ? performance.now() : Date.now();
    crashRuntimeRef.current = {
      roundNumber: 1043,
      phase: 'waiting',
      phaseStart: nowInit,
      flightStart: nowInit,
      crashTarget: generateCrashPoint(),
      multiplier: 1.0,
      waitProgress: 100,
      rayAngle: 0,
      axisShift: 0,
      panel1: crashPanel1,
      panel2: crashPanel2,
      simPlayers: crashSimPlayers,
      isPageMounted: false,
      lastRayTime: nowInit,
      recentWinStreak: 0,
      lastCrashPoint: 2.67,
    };
  }

  const syncCrashPanelsToState = useCallback(() => {
    const rt = crashRuntimeRef.current;
    if (!rt) return;
    setCrashPanel1({ ...rt.panel1 });
    setCrashPanel2({ ...rt.panel2 });
  }, []);

  const triggerCrashCashoutInternal = useCallback(
    (panelIdx: 1 | 2, multOverride?: number): boolean => {
      const rt = crashRuntimeRef.current;
      if (!rt) return false;
      const panel = panelIdx === 1 ? rt.panel1 : rt.panel2;
      if (rt.phase !== 'flying' || !panel.active || panel.cashedOutMult !== null) {
        return false;
      }
      const cashMult = Number((multOverride ?? rt.multiplier).toFixed(2));
      const payout = Number((panel.activeStake * cashMult).toFixed(2));
      const updatedPanel: CrashBetPanelState = {
        ...panel,
        active: false,
        cashedOutMult: cashMult,
        cashedOutPayout: payout,
      };
      if (panelIdx === 1) {
        rt.panel1 = updatedPanel;
        setCrashPanel1(updatedPanel);
      } else {
        rt.panel2 = updatedPanel;
        setCrashPanel2(updatedPanel);
      }
      rt.recentWinStreak += 1;

      settleCrashCashout(payout, cashMult, `Round #${rt.roundNumber}`);
      setCrashCashoutToast({ mult: cashMult, payout });
      setTimeout(() => {
        setCrashCashoutToast((cur) => (cur && cur.mult === cashMult && cur.payout === payout ? null : cur));
      }, 2600);

      const nowStr = new Date().toTimeString().slice(0, 5);
      setCrashMyBets((prev) => [
        {
          id: `my-${Date.now()}-${panelIdx}`,
          round: rt.roundNumber,
          bet: panel.activeStake,
          mult: cashMult,
          payout,
          crashPoint: cashMult,
          time: nowStr,
        },
        ...prev,
      ]);

      if (!rt.isPageMounted) {
        setCrashAwayOutcome({
          id: Date.now() + panelIdx,
          round: rt.roundNumber,
          won: true,
          mult: cashMult,
          bet: panel.activeStake,
          payout,
        });
      }
      return true;
    },
    [settleCrashCashout]
  );

  const stepCrashEngine = useCallback(
    (now: number): CrashEngineSnapshot => {
      const rt = crashRuntimeRef.current!;
      const dt = Math.min(120, Math.max(0, now - rt.lastRayTime));
      rt.lastRayTime = now;
      const frameScale = dt / 16.67;

      const WAIT_MS = 4500;
      const CRASH_PAUSE_MS = 2600;
      const elapsed = now - rt.phaseStart;

      if (rt.phase === 'flying') {
        rt.rayAngle += 0.0028 * frameScale;
        rt.axisShift = (rt.axisShift + 0.55 * frameScale) % 42;
      } else {
        rt.rayAngle += 0.0008 * frameScale;
      }

      if (rt.phase === 'waiting') {
        rt.waitProgress = Math.max(0, (1 - elapsed / WAIT_MS) * 100);
        if (elapsed >= WAIT_MS) {
          const activateForTakeoff = (p: CrashBetPanelState): CrashBetPanelState => {
            if (p.queued) {
              return {
                ...p,
                queued: false,
                active: true,
                activeStake: p.activeStake || p.stake,
                cashedOutMult: null,
                cashedOutPayout: 0,
              };
            }
            if (p.autoBet && !p.active) {
              const res = placeCrashBet(p.stake, `Round #${rt.roundNumber}`);
              if (res.ok) {
                return {
                  ...p,
                  queued: false,
                  active: true,
                  activeStake: p.stake,
                  cashedOutMult: null,
                  cashedOutPayout: 0,
                };
              }
            }
            return p;
          };

          rt.panel1 = activateForTakeoff(rt.panel1);
          rt.panel2 = activateForTakeoff(rt.panel2);

          const activePanels = [rt.panel1, rt.panel2].filter((p) => p.active);
          const autoCashoutTargets = activePanels
            .filter((p) => p.autoCashout)
            .map((p) => Number(p.autoTargetInput))
            .filter((v) => !Number.isNaN(v) && v >= 1.02);
          const totalStake = activePanels.reduce((sum, p) => sum + (p.activeStake || p.stake), 0);

          rt.phase = 'flying';
          rt.phaseStart = now;
          rt.flightStart = now;
          rt.crashTarget = generateCrashPoint({
            hasActiveBet: activePanels.length > 0,
            totalStake,
            recentWinStreak: rt.recentWinStreak,
            autoCashoutTargets,
            lastCrashPoint: rt.lastCrashPoint,
          });
          rt.multiplier = 1.0;

          syncCrashPanelsToState();
          setCrashPhase('flying');
        }
      } else if (rt.phase === 'flying') {
        const flySec = Math.max(0, (now - rt.flightStart) / 1000);
        let liveMult = Number(Math.pow(Math.E, 0.078 * flySec).toFixed(2));
        if (liveMult < 1.0) liveMult = 1.0;

        if (liveMult >= rt.crashTarget) {
          liveMult = rt.crashTarget;
          rt.multiplier = liveMult;
          rt.phase = 'crashed';
          rt.phaseStart = now;
          rt.lastCrashPoint = liveMult;

          const crashedRound = rt.roundNumber;
          const nowStr = new Date().toTimeString().slice(0, 5);
          const lossesToAdd: MyCrashBetRecord[] = [];
          let lastLossBet: { bet: number } | null = null;

          const settlePanelAtCrash = (p: CrashBetPanelState, idx: number): CrashBetPanelState => {
            if (p.active && p.cashedOutMult === null) {
              lossesToAdd.push({
                id: `my-loss-${Date.now()}-${idx}`,
                round: crashedRound,
                bet: p.activeStake,
                mult: null,
                payout: 0,
                crashPoint: liveMult,
                time: nowStr,
              });
              lastLossBet = { bet: p.activeStake };
            }
            return {
              ...p,
              active: false,
              activeStake: p.queued ? p.activeStake : 0,
              cashedOutMult: null,
              cashedOutPayout: 0,
            };
          };

          rt.panel1 = settlePanelAtCrash(rt.panel1, 1);
          rt.panel2 = settlePanelAtCrash(rt.panel2, 2);

          if (lossesToAdd.length > 0) {
            rt.recentWinStreak = 0;
            setCrashMyBets((prev) => [...lossesToAdd, ...prev]);
            if (!rt.isPageMounted && lastLossBet) {
              setCrashAwayOutcome({
                id: Date.now(),
                round: crashedRound,
                won: false,
                mult: liveMult,
                bet: (lastLossBet as { bet: number }).bet,
                payout: 0,
              });
            }
          }

          syncCrashPanelsToState();
          setCrashHistory((prev) => [liveMult, ...prev].slice(0, 30));
          setCrashPreviousHand({
            round: crashedRound,
            crashPoint: liveMult,
            players: rt.simPlayers,
          });
          setCrashPhase('crashed');
        } else {
          rt.multiplier = liveMult;

          // Auto Cashout check for Panel 1 & Panel 2
          const t1 = Number(rt.panel1.autoTargetInput);
          if (rt.panel1.active && rt.panel1.autoCashout && t1 >= 1.01 && liveMult >= t1) {
            triggerCrashCashoutInternal(1, t1);
          }
          const t2 = Number(rt.panel2.autoTargetInput);
          if (rt.panel2.active && rt.panel2.autoCashout && t2 >= 1.01 && liveMult >= t2) {
            triggerCrashCashoutInternal(2, t2);
          }

          // Live simulated player cashouts
          let simChanged = false;
          const nextSims = rt.simPlayers.map((p) => {
            if (p.cashedMult === null && p.targetCashout !== null && liveMult >= p.targetCashout) {
              simChanged = true;
              return {
                ...p,
                cashedMult: p.targetCashout,
                payout: Number((p.bet * p.targetCashout).toFixed(2)),
              };
            }
            return p;
          });
          if (simChanged) {
            rt.simPlayers = nextSims;
            setCrashSimPlayers(nextSims);
          }
        }
      } else if (rt.phase === 'crashed') {
        if (elapsed >= CRASH_PAUSE_MS) {
          rt.phase = 'waiting';
          rt.phaseStart = now;
          rt.multiplier = 1.0;
          rt.waitProgress = 100;
          rt.roundNumber += 1;
          rt.simPlayers = generateRoundSimPlayers();

          setCrashPhase('waiting');
          setCrashRoundNumber(rt.roundNumber);
          setCrashSimPlayers(rt.simPlayers);
        }
      }

      return {
        roundNumber: rt.roundNumber,
        phase: rt.phase,
        multiplier: rt.multiplier,
        waitProgress: rt.waitProgress,
        phaseStart: rt.phaseStart,
        flightStart: rt.flightStart,
        crashTarget: rt.crashTarget,
        rayAngle: rt.rayAngle,
        axisShift: rt.axisShift,
      };
    },
    [placeCrashBet, syncCrashPanelsToState, triggerCrashCashoutInternal]
  );

  // Background heartbeat while user is outside /l7crash so bets settle against account balance
  useEffect(() => {
    const id = window.setInterval(() => {
      const rt = crashRuntimeRef.current;
      if (rt && !rt.isPageMounted) {
        stepCrashEngine(performance.now());
      }
    }, 150);
    return () => window.clearInterval(id);
  }, [stepCrashEngine]);

  const setCrashPageMounted = useCallback((mounted: boolean) => {
    if (crashRuntimeRef.current) {
      crashRuntimeRef.current.isPageMounted = mounted;
      crashRuntimeRef.current.lastRayTime = performance.now();
    }
  }, []);

  const clearCrashAwayOutcome = useCallback(() => {
    setCrashAwayOutcome(null);
  }, []);

  const updateCrashPanel = useCallback(
    (panelIdx: 1 | 2, updater: (prev: CrashBetPanelState) => CrashBetPanelState) => {
      const rt = crashRuntimeRef.current;
      if (!rt) return;
      if (panelIdx === 1) {
        rt.panel1 = updater(rt.panel1);
        setCrashPanel1(rt.panel1);
      } else {
        rt.panel2 = updater(rt.panel2);
        setCrashPanel2(rt.panel2);
      }
    },
    []
  );

  const placeCrashPanelBet = useCallback(
    (
      panelIdx: 1 | 2
    ): { ok: boolean; needsDeposit?: boolean; error?: string; action?: 'bet' | 'cancel' | 'cashout' } => {
      const rt = crashRuntimeRef.current;
      if (!rt) return { ok: false, error: 'Engine unavailable' };
      const panel = panelIdx === 1 ? rt.panel1 : rt.panel2;

      // 1. Flying & active -> Cash Out
      if (rt.phase === 'flying' && panel.active && panel.cashedOutMult === null) {
        const cashed = triggerCrashCashoutInternal(panelIdx);
        return { ok: cashed, action: 'cashout' };
      }

      // 2. Queued -> Cancel & Refund
      if (panel.queued) {
        const refundAmt = panel.activeStake || panel.stake;
        refundCrashBet(refundAmt, `Round #${rt.roundNumber}`);
        const nextPanel: CrashBetPanelState = {
          ...panel,
          queued: false,
          activeStake: 0,
        };
        if (panelIdx === 1) {
          rt.panel1 = nextPanel;
          setCrashPanel1(nextPanel);
        } else {
          rt.panel2 = nextPanel;
          setCrashPanel2(nextPanel);
        }
        showToast('Bet cancelled & refunded', 'info');
        return { ok: true, action: 'cancel' };
      }

      // 3. Place new bet (queues as RED pending until next round takeoff — or if already flying, stays RED pending for next flight!)
      if (!hasDepositedRef.current || balanceRef.current < panel.stake) {
        return {
          ok: false,
          needsDeposit: true,
          error: !hasDepositedRef.current
            ? 'Please make a deposit first before placing any bet.'
            : 'Insufficient balance. Deposit funds first.',
        };
      }

      const targetRound = rt.roundNumber + (rt.phase === 'waiting' ? 0 : 1);
      const res = placeCrashBet(panel.stake, `Round #${targetRound}`);
      if (!res.ok) {
        return {
          ok: false,
          needsDeposit: !hasDepositedRef.current || balanceRef.current < panel.stake,
          error: res.error,
        };
      }

      const nextPanel: CrashBetPanelState = {
        ...panel,
        queued: true,
        activeStake: panel.stake,
        cashedOutMult: null,
        cashedOutPayout: 0,
      };
      if (panelIdx === 1) {
        rt.panel1 = nextPanel;
        setCrashPanel1(nextPanel);
      } else {
        rt.panel2 = nextPanel;
        setCrashPanel2(nextPanel);
      }
      setCrashAwayOutcome(null);
      return { ok: true, action: 'bet' };
    },
    [placeCrashBet, refundCrashBet, showToast, triggerCrashCashoutInternal]
  );

  const settleBetsForPeriod = useCallback(
    (period: string, payoutCalculator: (bet: DemoBet) => number) => {
      const pendingForPeriod = betsRef.current.filter(
        (b) => b.period === period && b.status === 'Pending'
      );

      if (pendingForPeriod.length === 0) {
        return { hadBets: false, won: false, totalPayout: 0, totalStaked: 0 };
      }

      let totalWinPayout = 0;
      let totalStaked = 0;

      const updatedMap = new Map<string, { status: 'Won' | 'Lost'; payout: number }>();
      for (const bet of pendingForPeriod) {
        totalStaked += bet.amount;
        const winAmount = payoutCalculator(bet);
        if (winAmount > 0) {
          totalWinPayout += winAmount;
          updatedMap.set(bet.id, { status: 'Won', payout: winAmount });
        } else {
          updatedMap.set(bet.id, { status: 'Lost', payout: 0 });
        }
      }

      setBets((prev) => {
        const next = prev.map((bet) => {
          const settled = updatedMap.get(bet.id);
          return settled ? { ...bet, ...settled } : bet;
        });
        betsRef.current = next;
        return next;
      });

      if (totalWinPayout > 0) {
        setBalance((prev) => Number((prev + totalWinPayout).toFixed(2)));
        setTransactions((prev) => [
          {
            id: `WIN-${Math.floor(100000 + Math.random() * 899999)}`,
            type: TransactionType.WIN,
            method: 'WinGo Demo',
            amount: totalWinPayout,
            status: TransactionStatus.COMPLETED,
            timestamp: 'Just now',
            note: `Simulated WinGo payout for period ${period}`,
          },
          ...prev,
        ]);
      }

      return {
        hadBets: true,
        won: totalWinPayout > 0,
        totalPayout: Number(totalWinPayout.toFixed(2)),
        totalStaked: Number(totalStaked.toFixed(2)),
      };
    },
    []
  );

  const transferAllToMain = useCallback(() => {
    const sum = gameWallets.reduce((acc, g) => acc + g.balance, 0);
    setGameWallets((prev) => prev.map((g) => ({ ...g, balance: 0 })));
    if (sum > 0) {
      setBalance((prev) => Number((prev + sum).toFixed(2)));
    }
    showToast('All game wallets synced to Main Wallet.', 'success');
  }, [gameWallets, showToast]);

  const claimDemoBonus = useCallback(
    (amount: number, label: string): boolean => {
      if (!hasDeposited) {
        showToast('Please deposit first! Bonuses cannot be claimed before making a deposit.', 'error');
        return false;
      }
      setBalance((prev) => Number((prev + amount).toFixed(2)));
      setTodayBonus((prev) => Number((prev + amount).toFixed(2)));
      setTotalBonus((prev) => Number((prev + amount).toFixed(2)));
      setTransactions((prev) => [
        {
          id: `BNS-${Math.floor(100000 + Math.random() * 899999)}`,
          type: TransactionType.BONUS,
          method: label,
          amount,
          status: TransactionStatus.COMPLETED,
          timestamp: 'Just now',
          note: `Simulated bonus claim: ${label}`,
        },
        ...prev,
      ]);
      showToast(`Claimed ৳${amount.toFixed(2)} ${label}!`, 'success');
      return true;
    },
    [hasDeposited, showToast]
  );

  const refreshBalance = useCallback(() => {
    showToast('Wallet balance refreshed (Demo).', 'info');
  }, [showToast]);

  const thirdPartyBalance = gameWallets.reduce((acc, item) => acc + item.balance, 0);

  return (
    <PlatformContext.Provider
      value={{
        user,
        balance,
        thirdPartyBalance,
        totalDepositAmount,
        totalWithdrawAmount,
        todayBonus,
        totalBonus,
        transactions,
        gameWallets,
        bets,
        boundBkash,
        boundNagad,
        boundUsdt,
        hasDeposited,
        language,
        setLanguage,
        showToast,
        registerUser,
        loginUser,
        enterAsDemo,
        logoutUser,
        simulateDeposit,
        simulateWithdraw,
        placeDemoBet,
        placeCrashBet,
        refundCrashBet,
        settleCrashCashout,
        crashRoundNumber,
        crashPhase,
        crashHistory,
        crashPanel1,
        crashPanel2,
        crashSimPlayers,
        crashPreviousHand,
        crashMyBets,
        crashAwayOutcome,
        crashCashoutToast,
        crashSoundEnabled,
        setCrashSoundEnabled,
        setCrashPageMounted,
        stepCrashEngine,
        placeCrashPanelBet,
        updateCrashPanel,
        clearCrashAwayOutcome,
        settleBetsForPeriod,
        transferAllToMain,
        claimDemoBonus,
        refreshBalance,
        setBoundBkash,
        setBoundNagad,
        setBoundUsdt,
      }}
    >
      {children}

      {/* Non-blocking Toast Banner */}
      <div className="pointer-events-none fixed top-16 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2 px-4 w-full max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto rounded-full px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all ${
              t.tone === 'error'
                ? 'bg-red-600'
                : t.tone === 'success'
                ? 'bg-emerald-600'
                : 'bg-slate-900/90'
            }`}
          >
            {t.text}
          </div>
        ))}
      </div>
    </PlatformContext.Provider>
  );
};

export function usePlatform(): PlatformContextValue {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
