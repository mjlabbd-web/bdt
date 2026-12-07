import {
  DepositMethod,
  GameWalletItem,
  TransactionRecord,
  TransactionStatus,
  TransactionType,
  VipTierInfo,
  WithdrawMethod,
} from '../types/platform';

export interface DepositChannel {
  id: string;
  name: string;
  range: string;
  bonus: string;
  method: DepositMethod;
}

export const DEPOSIT_CHANNELS: DepositChannel[] = [
  { id: 'tronpay', name: 'TRONPAY', range: 'Balance: 10 - 50K', bonus: 'Bonus: 2%', method: DepositMethod.USDT },
  { id: '66wallet', name: '66wallet-USDT', range: 'Balance: 10 - 50K', bonus: 'Bonus: 2%', method: DepositMethod.USDT },
  { id: 'bkash-vip', name: 'bKash-VIP1', range: 'Balance: 100 - 25K', bonus: 'Bonus: 1.5%', method: DepositMethod.BKASH },
  { id: 'bkash-fast', name: 'bKash-FastPay', range: 'Balance: 200 - 30K', bonus: 'Bonus: 1%', method: DepositMethod.BKASH },
  { id: 'nagad-vip', name: 'Nagad-Express', range: 'Balance: 100 - 25K', bonus: 'Bonus: 1.5%', method: DepositMethod.NAGAD },
  { id: 'nagad-auto', name: 'Nagad-AutoPay', range: 'Balance: 300 - 50K', bonus: 'Bonus: 2%', method: DepositMethod.NAGAD },
];

export const INITIAL_GAME_WALLETS: GameWalletItem[] = [
  { id: 'lottery', name: 'Lottery', balance: 0.0, accent: '#FA4E49' },
  { id: 'slots', name: 'JILI Slots', balance: 0.0, accent: '#3B82F6' },
  { id: 'casino', name: 'EVO Live', balance: 0.0, accent: '#8B5CF6' },
  { id: 'sports', name: 'Wingo Sports', balance: 0.0, accent: '#10B981' },
  { id: 'fishing', name: 'Ocean Fishing', balance: 0.0, accent: '#06B6D4' },
  { id: 'rummy', name: 'Card Rummy', balance: 0.0, accent: '#F59E0B' },
];

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'TXN-904812',
    type: TransactionType.DEPOSIT,
    method: DepositMethod.BKASH,
    channel: 'bKash-VIP1',
    amount: 500,
    status: TransactionStatus.COMPLETED,
    timestamp: 'Today 14:22',
    note: 'Simulated demo deposit via bKash-VIP1',
  },
  {
    id: 'TXN-904799',
    type: TransactionType.BONUS,
    method: 'Activity Bonus',
    amount: 120,
    status: TransactionStatus.COMPLETED,
    timestamp: 'Yesterday 19:05',
    note: 'Simulated attendance & first gift bonus',
  },
  {
    id: 'TXN-904741',
    type: TransactionType.WITHDRAW,
    method: WithdrawMethod.BKASH,
    channel: '019****150',
    amount: 300,
    status: TransactionStatus.COMPLETED,
    timestamp: 'Yesterday 11:40',
    note: 'Simulated demo withdrawal to 019****150',
  },
];

export const VIP_TIERS: VipTierInfo[] = [
  {
    level: 1,
    name: 'VIP1',
    requiredExp: 3000,
    levelUpReward: 30,
    monthlyReward: 10,
    safeReward: 0,
    rebateRate: '0.4%',
    badgeColor: '#F59E0B',
  },
  {
    level: 2,
    name: 'VIP2',
    requiredExp: 30000,
    levelUpReward: 60,
    monthlyReward: 30,
    safeReward: 0,
    rebateRate: '0.6%',
    badgeColor: '#FB7185',
  },
  {
    level: 3,
    name: 'VIP3',
    requiredExp: 200000,
    levelUpReward: 180,
    monthlyReward: 90,
    safeReward: 50,
    rebateRate: '0.8%',
    badgeColor: '#10B981',
  },
  {
    level: 4,
    name: 'VIP4',
    requiredExp: 800000,
    levelUpReward: 500,
    monthlyReward: 250,
    safeReward: 150,
    rebateRate: '1.0%',
    badgeColor: '#6366F1',
  },
  {
    level: 5,
    name: 'VIP5',
    requiredExp: 2500000,
    levelUpReward: 1500,
    monthlyReward: 750,
    safeReward: 500,
    rebateRate: '1.2%',
    badgeColor: '#A855F7',
  },
];
