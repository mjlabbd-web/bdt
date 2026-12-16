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
  min: number;
  max: number;
  bonus?: string;
  bonusPct?: number;
  walletNo: string;
  method: DepositMethod;
}

export const DEPOSIT_CHANNELS: DepositChannel[] = [
  // Nagad (7 channels matching screenshot)
  { id: 'popopay-psna', name: 'PopoPay-PSNA', range: 'Balance:100 - 25K', min: 100, max: 25000, walletNo: '01603984471', method: DepositMethod.NAGAD },
  { id: 'onepay-psna', name: 'ONEPAY-PSNA', range: 'Balance:100 - 30K', min: 100, max: 30000, walletNo: '01603984471', method: DepositMethod.NAGAD },
  { id: 'rolezpayps-na', name: 'RolezPayPS-NA', range: 'Balance:1000 - 20K', min: 1000, max: 20000, walletNo: '01603984471', method: DepositMethod.NAGAD },
  { id: 'oppay-na', name: 'OPPAY-NA', range: 'Balance:100 - 50K', min: 100, max: 50000, walletNo: '01603984471', method: DepositMethod.NAGAD },
  { id: 'gopay-na', name: 'GOPAY-NA', range: 'Balance:100 - 50K', min: 100, max: 50000, walletNo: '01603984471', method: DepositMethod.NAGAD },
  { id: 'gopayps-nagad', name: 'GoPayPS-NAGAD', range: 'Balance:100 - 50K', min: 100, max: 50000, walletNo: '01603984471', method: DepositMethod.NAGAD },
  { id: 'ttpay-nagad', name: 'TTPay-NAGAD', range: 'Balance:200 - 50K', min: 200, max: 50000, walletNo: '01603984471', method: DepositMethod.NAGAD },

  // bKash (7 channels matching screenshot)
  { id: 'oppay-bk', name: 'OPPAY-BK', range: 'Balance:300 - 30K', min: 300, max: 30000, walletNo: '01604209009', method: DepositMethod.BKASH },
  { id: 'gopay-bk', name: 'GOPAY-BK', range: 'Balance:500 - 50K', min: 500, max: 50000, walletNo: '01604209009', method: DepositMethod.BKASH },
  { id: 'rolezpayps-bk', name: 'RolezPayPS-BK', range: 'Balance:1000 - 20K', min: 1000, max: 20000, walletNo: '01604209009', method: DepositMethod.BKASH },
  { id: 'onepay-psbk', name: 'ONEPAY-PSBK', range: 'Balance:300 - 30K', min: 300, max: 30000, walletNo: '01604209009', method: DepositMethod.BKASH },
  { id: 'gopayps-bkash', name: 'GoPayPS-BKASH', range: 'Balance:500 - 50K', min: 500, max: 50000, walletNo: '01604209009', method: DepositMethod.BKASH },
  { id: 'popopay-psbk', name: 'PopoPay-PSBK', range: 'Balance:300 - 25K', min: 300, max: 25000, walletNo: '01604209009', method: DepositMethod.BKASH },
  { id: 'soarpay-psbk', name: 'SoarPay-PSBK', range: 'Balance:1000 - 10K', min: 1000, max: 10000, walletNo: '01604209009', method: DepositMethod.BKASH },

  // USDT (2 channels matching screenshot)
  { id: 'tronpay-usdt', name: 'TRONPAY-USDT', range: 'Balance:10 - 50K', min: 10, max: 50000, bonus: 'Bonus: 2%', bonusPct: 2, walletNo: 'TX9qK7mR2vP8wL4xN6zJ3cB5dF1yH9aS2e', method: DepositMethod.USDT },
  { id: '66wallet-usdt', name: '66wallet-USDT', range: 'Balance:10 - 50K', min: 10, max: 50000, bonus: 'Bonus: 2%', bonusPct: 2, walletNo: 'TR8uW4nM9pQ2vX7kL5cB1zN6yF3jH8dE4a', method: DepositMethod.USDT },
];

export const INITIAL_GAME_WALLETS: GameWalletItem[] = [
  { id: 'wingo', name: 'Win Go', balance: 0.0, accent: '#FA4E49' },
  { id: 'k3', name: 'K3 Lottery', balance: 0.0, accent: '#F97316' },
  { id: '5d', name: '5D Win', balance: 0.0, accent: '#8B5CF6' },
  { id: 'trx', name: 'TRX Win', balance: 0.0, accent: '#10B981' },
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
