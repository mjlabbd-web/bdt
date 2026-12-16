import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  continueAsDemoUser,
  getInitialSessionUser,
  loginWithPhone,
  logoutDemoSession,
  registerWithPhone,
  updateDemoUserProfile,
} from '../services/authService';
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

  useEffect(() => {
    localStorage.setItem('a9pay_demo_balance', balance.toFixed(2));
  }, [balance]);

  useEffect(() => {
    localStorage.setItem('l7_demo_has_deposited', hasDeposited ? 'true' : 'false');
  }, [hasDeposited]);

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
