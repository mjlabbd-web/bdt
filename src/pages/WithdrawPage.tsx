import React, { useState } from 'react';
import { History, RefreshCw } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PaymentMethodBadge } from '../components/BrandIllustrations';
import { usePlatform } from '../context/PlatformContext';
import { TransactionType, WithdrawMethod } from '../types/platform';

const WITHDRAW_PRESETS = [100, 500, 1000, 2000, 5000, 10000, 20000, 25000];

export const WithdrawPage: React.FC = () => {
  const {
    balance,
    transactions,
    boundBkash,
    simulateWithdraw,
    refreshBalance,
    showToast,
  } = usePlatform();

  const [method, setMethod] = useState<WithdrawMethod>(WithdrawMethod.BKASH);
  const [amountInput, setAmountInput] = useState<string>('');

  const parsedAmount = Number(amountInput) || 0;
  const withdrawHistory = transactions.filter((t) => t.type === TransactionType.WITHDRAW);

  const accountDisplay =
    method === WithdrawMethod.BKASH
      ? `bKash: ${boundBkash}`
      : method === WithdrawMethod.USDT
      ? 'TRC20: TQn9...8xLp (Demo)'
      : 'E-Wallet: A9-EW-123456';

  const handleWithdraw = () => {
    const res = simulateWithdraw(parsedAmount, method, accountDisplay);
    if (!res.ok) {
      showToast(res.error || 'Unable to process simulated withdrawal', 'error');
      return;
    }
    setAmountInput('');
  };

  return (
    <AppShell showBack>
      <div className="px-3 pt-3 pb-6 space-y-3">
        {/* Available Balance Card */}
        <div className="coral-gradient rounded-2xl p-4 text-white shadow-sm">
          <div className="text-xs font-semibold text-white/85">Available balance</div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-3xl font-extrabold font-mono-num">৳{balance.toFixed(2)}</span>
            <button
              type="button"
              onClick={refreshBalance}
              aria-label="Refresh balance"
              className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Method Selector: E-Wallet / USDT / bKash */}
        <div className="grid grid-cols-3 gap-2.5">
          {[WithdrawMethod.EWALLET, WithdrawMethod.USDT, WithdrawMethod.BKASH].map((m) => {
            const active = method === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setMethod(m)}
                className={`rounded-2xl p-3 flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? 'coral-gradient text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-100'
                }`}
              >
                <PaymentMethodBadge method={m} />
                <span className="text-xs font-bold">{m}</span>
              </button>
            );
          })}
        </div>

        {/* Bound Account Display */}
        <div className="rounded-xl bg-white px-4 py-3 shadow-sm border border-slate-100 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium">Receiving Account</span>
          <span className="font-bold text-slate-900 font-mono-num">{accountDisplay}</span>
        </div>

        {/* Withdrawal Amount Card */}
        <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 space-y-3">
          <div className="text-xs font-extrabold text-slate-800">Withdrawal Amount</div>

          <div className="grid grid-cols-4 gap-2">
            {WITHDRAW_PRESETS.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setAmountInput(String(amt))}
                className={`py-1.5 rounded-lg text-xs font-bold font-mono-num border transition-colors cursor-pointer ${
                  parsedAmount === amt
                    ? 'border-[#FA4E49] bg-rose-50 text-[#FA4E49]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {amt >= 1000 ? `${amt / 1000}K` : amt}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#F6F7FC] px-3 py-2.5 flex items-center gap-2">
            <span className="text-base font-extrabold text-[#FA4E49]">৳</span>
            <input
              type="number"
              min="0"
              placeholder="Enter amount"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-full bg-transparent text-sm font-bold font-mono-num text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="space-y-1 text-xs">
            <div className="flex justify-between text-slate-500">
              <span>Withdrawable balance</span>
              <span className="font-bold text-[#FA4E49] font-mono-num">৳{balance.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Withdrawal amount received</span>
              <span className="font-bold text-slate-900 font-mono-num">
                ৳{parsedAmount.toFixed(2)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleWithdraw}
            className="w-full py-3 rounded-full coral-gradient text-white text-sm font-extrabold shadow-md shadow-[#FA4E49]/25 active:scale-[0.99] transition-transform cursor-pointer"
          >
            Withdraw (Simulated Demo)
          </button>
        </div>

        {/* Withdrawal History */}
        <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
            <History className="w-4 h-4 text-[#FA4E49]" />
            <span>Withdrawal history</span>
          </div>
          <div className="divide-y divide-slate-100">
            {withdrawHistory.map((tx) => (
              <div key={tx.id} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-800">
                    {tx.method} · {tx.channel}
                  </div>
                  <div className="text-[11px] text-slate-400">{tx.timestamp}</div>
                </div>
                <div className="text-right">
                  <div className="font-extrabold text-[#FA4E49] font-mono-num">
                    -৳{tx.amount.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-slate-400">{tx.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
};
