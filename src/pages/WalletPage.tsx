import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowDownCircle,
  ArrowLeftRight,
  ArrowUpCircle,
  ChevronRight,
  Wallet,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PaymentMethodBadge } from '../components/BrandIllustrations';
import { usePlatform } from '../context/PlatformContext';
import { TransactionType, WithdrawMethod } from '../types/platform';

const PRESET_WITHDRAW = [100, 500, 2000, 5000, 10000, 15000, 20000, 25000];

export const WalletPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    balance,
    thirdPartyBalance,
    totalDepositAmount,
    totalWithdrawAmount,
    gameWallets,
    transactions,
    boundBkash,
    transferAllToMain,
    simulateWithdraw,
    showToast,
  } = usePlatform();

  const [quickAmount, setQuickAmount] = useState<string>('0');
  const [historyTab, setHistoryTab] = useState<'deposit' | 'withdraw'>('deposit');

  const depositHistory = transactions.filter((t) => t.type === TransactionType.DEPOSIT);
  const withdrawHistory = transactions.filter((t) => t.type === TransactionType.WITHDRAW);

  const handleQuickWithdraw = () => {
    const val = Number(quickAmount);
    const res = simulateWithdraw(val, WithdrawMethod.BKASH, boundBkash);
    if (!res.ok) {
      showToast(res.error || 'Unable to withdraw', 'error');
      return;
    }
    setQuickAmount('0');
  };

  return (
    <AppShell>
      <div className="pb-6">
        {/* Coral-Red Wallet Header */}
        <div className="coral-gradient px-4 pt-3 pb-6 text-white text-center space-y-3 rounded-b-3xl">
          <div className="flex items-center justify-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </span>
            <span className="text-base font-bold">Wallet</span>
          </div>

          <div>
            <div className="text-3xl font-extrabold font-mono-num">৳{balance.toFixed(2)}</div>
            <div className="text-xs text-white/85 mt-0.5">Total balance</div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="border-r border-white/20">
              <div className="text-base font-extrabold font-mono-num">
                {totalWithdrawAmount.toLocaleString()}
              </div>
              <div className="text-[11px] text-white/85">Total Withdrawal Amount</div>
            </div>
            <div>
              <div className="text-base font-extrabold font-mono-num">
                {totalDepositAmount.toLocaleString()}
              </div>
              <div className="text-[11px] text-white/85">Total deposit amount</div>
            </div>
          </div>
        </div>

        <div className="px-3 -mt-3 space-y-3">
          {/* Main Wallet & Third Party Wallet Card */}
          <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 space-y-3">
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl bg-[#F6F7FC] p-3">
                <div className="text-base font-extrabold text-slate-900 font-mono-num">
                  ৳{balance.toFixed(2)}
                </div>
                <div className="text-[11px] font-semibold text-slate-500 mt-0.5">Main wallet</div>
              </div>
              <div className="rounded-xl bg-[#F6F7FC] p-3">
                <div className="text-base font-extrabold text-slate-900 font-mono-num">
                  ৳{thirdPartyBalance.toFixed(2)}
                </div>
                <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                  Third party wallet
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={transferAllToMain}
              className="w-full py-2.5 rounded-full coral-gradient text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.99] transition-transform cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Main wallet transfer</span>
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/deposit')}
                className="py-2 rounded-xl bg-emerald-50 text-[#16B964] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-emerald-100/80 cursor-pointer"
              >
                <ArrowDownCircle className="w-4 h-4" />
                <span>Deposit</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/withdraw')}
                className="py-2 rounded-xl bg-rose-50 text-[#FA4E49] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-rose-100/80 cursor-pointer"
              >
                <ArrowUpCircle className="w-4 h-4" />
                <span>Withdraw</span>
              </button>
            </div>
          </div>

          {/* bKash Quick Withdraw Card (matching Screen 5) */}
          <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 space-y-3">
            <button
              type="button"
              onClick={() => navigate('/withdraw')}
              className="w-full flex items-center justify-between pb-2 border-b border-slate-100 cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <PaymentMethodBadge method="bKash" />
                <div className="text-left">
                  <div className="text-xs font-extrabold text-slate-900">BKASH</div>
                  <div className="text-[11px] font-mono-num text-slate-500">{boundBkash}</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <div className="text-xs font-bold text-slate-800">Withdrawal Amount</div>
            <div className="grid grid-cols-4 gap-2">
              {PRESET_WITHDRAW.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setQuickAmount(String(amt))}
                  className={`py-1.5 rounded-lg text-xs font-bold font-mono-num border transition-colors cursor-pointer ${
                    Number(quickAmount) === amt
                      ? 'border-[#FA4E49] bg-rose-50 text-[#FA4E49]'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {amt >= 1000 ? `${amt / 1000}K` : amt}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-[#F6F7FC] px-3 py-2 flex items-center gap-2">
              <span className="text-base font-extrabold text-[#FA4E49]">৳</span>
              <input
                type="number"
                min="0"
                value={quickAmount}
                onChange={(e) => setQuickAmount(e.target.value)}
                className="w-full bg-transparent text-base font-bold font-mono-num text-slate-900 focus:outline-none"
              />
            </div>

            <div className="text-[11px] text-slate-500 font-medium">
              Withdrawable balance{' '}
              <span className="font-bold text-[#FA4E49] font-mono-num">৳{balance.toFixed(2)}</span>
            </div>

            <button
              type="button"
              onClick={handleQuickWithdraw}
              className="w-full py-2.5 rounded-full bg-slate-300 hover:bg-[#FA4E49] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Withdraw
            </button>
          </div>

          {/* Separate Lottery Game Wallet Cards */}
          <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 space-y-2.5">
            <div className="text-xs font-extrabold text-slate-800">Lottery Wallets</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {gameWallets.map((gw) => (
                <div
                  key={gw.id}
                  className="rounded-xl bg-[#F6F7FC] p-2.5 text-center border border-slate-100"
                >
                  <div className="text-xs font-extrabold text-slate-900 font-mono-num">
                    ৳{gw.balance.toFixed(2)}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 mt-0.5 truncate">
                    {gw.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Deposit & Withdrawal History */}
          <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 space-y-3">
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F6F7FC]">
              <button
                type="button"
                onClick={() => setHistoryTab('deposit')}
                className={`py-2 rounded-lg text-xs font-bold cursor-pointer ${
                  historyTab === 'deposit' ? 'coral-gradient text-white' : 'text-slate-600'
                }`}
              >
                Deposit History
              </button>
              <button
                type="button"
                onClick={() => setHistoryTab('withdraw')}
                className={`py-2 rounded-lg text-xs font-bold cursor-pointer ${
                  historyTab === 'withdraw' ? 'coral-gradient text-white' : 'text-slate-600'
                }`}
              >
                Withdrawal History
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {(historyTab === 'deposit' ? depositHistory : withdrawHistory).map((tx) => (
                <div key={tx.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-800">
                      {tx.method} {tx.channel ? `· ${tx.channel}` : ''}
                    </div>
                    <div className="text-[11px] text-slate-400">{tx.timestamp}</div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`font-extrabold font-mono-num ${
                        tx.type === TransactionType.DEPOSIT ? 'text-[#16B964]' : 'text-[#FA4E49]'
                      }`}
                    >
                      {tx.type === TransactionType.DEPOSIT ? '+' : '-'}৳{tx.amount.toFixed(2)}
                    </div>
                    <div className="text-[10px] text-slate-400">{tx.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
