import React, { useMemo, useState } from 'react';
import { RefreshCw, CheckCircle2, History } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PaymentMethodBadge } from '../components/BrandIllustrations';
import { ModalSheet } from '../components/ModalSheet';
import { usePlatform } from '../context/PlatformContext';
import { DEPOSIT_CHANNELS } from '../services/paymentService';
import { DepositMethod, TransactionType } from '../types/platform';

const PRESET_AMOUNTS: Record<DepositMethod, number[]> = {
  [DepositMethod.USDT]: [10, 50, 100, 300],
  [DepositMethod.BKASH]: [100, 300, 500, 1000],
  [DepositMethod.NAGAD]: [100, 300, 500, 1000],
};

export const DepositPage: React.FC = () => {
  const { balance, transactions, simulateDeposit, refreshBalance, showToast } = usePlatform();

  const [method, setMethod] = useState<DepositMethod>(DepositMethod.USDT);
  const channels = useMemo(
    () => DEPOSIT_CHANNELS.filter((c) => c.method === method),
    [method]
  );
  const [selectedChannelId, setSelectedChannelId] = useState<string>(DEPOSIT_CHANNELS[0].id);
  const [amount, setAmount] = useState<number>(100);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const activeChannel =
    channels.find((c) => c.id === selectedChannelId) || channels[0];

  const handleMethodSelect = (next: DepositMethod) => {
    setMethod(next);
    const first = DEPOSIT_CHANNELS.find((c) => c.method === next);
    if (first) setSelectedChannelId(first.id);
    setAmount(PRESET_AMOUNTS[next][1]);
  };

  const handleConfirmDeposit = () => {
    if (amount <= 0) {
      showToast('Select a valid deposit amount.', 'error');
      return;
    }
    simulateDeposit(amount, method, activeChannel.name);
    setConfirmOpen(false);
  };

  const depositHistory = transactions.filter((t) => t.type === TransactionType.DEPOSIT);

  return (
    <AppShell showBack>
      <div className="px-3 pt-3 pb-6 space-y-3">
        {/* Coral Balance Card */}
        <div className="coral-gradient rounded-2xl p-4 text-white shadow-sm">
          <div className="text-xs font-semibold text-white/85">Balance</div>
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

        {/* Payment Method Selector: Nagad / bKash / USDT BONUS */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { id: DepositMethod.NAGAD, label: 'Nagad' },
            { id: DepositMethod.BKASH, label: 'bKash' },
            { id: DepositMethod.USDT, label: 'USDT', badge: 'BONUS' },
          ].map((item) => {
            const active = method === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleMethodSelect(item.id)}
                className={`relative rounded-2xl p-3 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? 'coral-gradient text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-100'
                }`}
              >
                {item.badge && (
                  <span className="absolute -top-1.5 right-1.5 rounded-full bg-[#FFA11B] px-1.5 py-0.5 text-[9px] font-extrabold text-white shadow">
                    {item.badge}
                  </span>
                )}
                <PaymentMethodBadge method={item.id} />
                <span className="text-xs font-bold">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Select Channel */}
        <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 space-y-2.5">
          <div className="text-xs font-extrabold text-slate-800">Select channel</div>
          <div className="space-y-2">
            {channels.map((ch) => {
              const active = activeChannel.id === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setSelectedChannelId(ch.id)}
                  className={`w-full rounded-xl p-3 flex items-center gap-3 text-left transition-all cursor-pointer ${
                    active
                      ? 'coral-gradient text-white shadow-sm'
                      : 'bg-[#F6F7FC] text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <PaymentMethodBadge method={method} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-extrabold">{ch.name}</div>
                    <div className={`text-[11px] ${active ? 'text-white/90' : 'text-slate-500'}`}>
                      {ch.range}
                    </div>
                    <div className={`text-[11px] font-semibold ${active ? 'text-amber-200' : 'text-[#FA4E49]'}`}>
                      {ch.bonus}
                    </div>
                  </div>
                  {active && <CheckCircle2 className="w-5 h-5 text-white shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Select Amount */}
        <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 space-y-3">
          <div className="text-xs font-extrabold text-slate-800">
            {method === DepositMethod.USDT ? 'Select amount of USDT' : `Select amount of ${method}`}
          </div>

          <div className="grid grid-cols-4 gap-2">
            {PRESET_AMOUNTS[method].map((val) => {
              const active = amount === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(val)}
                  className={`py-2 rounded-lg text-xs font-extrabold font-mono-num border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#FA4E49] bg-rose-50 text-[#FA4E49]'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  ৳{val}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#F6F7FC] px-3 py-2.5 flex items-center gap-2">
            <span className="text-base font-extrabold text-[#FA4E49]">৳</span>
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full bg-transparent text-sm font-bold font-mono-num text-slate-900 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="w-full py-3 rounded-full coral-gradient text-white text-sm font-extrabold shadow-md shadow-[#FA4E49]/25 active:scale-[0.99] transition-transform cursor-pointer"
          >
            Deposit (Simulated Demo)
          </button>
        </div>

        {/* Deposit History */}
        <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
            <History className="w-4 h-4 text-[#FA4E49]" />
            <span>Deposit history</span>
          </div>
          <div className="divide-y divide-slate-100">
            {depositHistory.map((tx) => (
              <div key={tx.id} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-800">
                    {tx.method} · {tx.channel}
                  </div>
                  <div className="text-[11px] text-slate-400">{tx.timestamp}</div>
                </div>
                <div className="text-right">
                  <div className="font-extrabold text-[#16B964] font-mono-num">
                    +৳{tx.amount.toFixed(2)}
                  </div>
                  <div className="text-[10px] text-slate-400">{tx.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Simulated Deposit Confirmation Interface */}
      <ModalSheet
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Confirm Simulated Deposit"
      >
        <div className="space-y-3 text-xs">
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-amber-800">
            Demo Mode: No real funds or payment gateways are charged. Confirming credits simulated
            demo balance immediately.
          </div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500">Method</span>
            <span className="font-bold text-slate-900">{method}</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500">Channel</span>
            <span className="font-bold text-slate-900">{activeChannel.name}</span>
          </div>
          <div className="flex justify-between py-1.5">
            <span className="text-slate-500">Demo Credit Amount</span>
            <span className="text-base font-extrabold text-[#16B964] font-mono-num">
              ৳{amount.toFixed(2)}
            </span>
          </div>
          <button
            type="button"
            onClick={handleConfirmDeposit}
            className="w-full py-2.5 rounded-full coral-gradient text-white text-sm font-bold cursor-pointer"
          >
            Confirm Demo Deposit
          </button>
        </div>
      </ModalSheet>
    </AppShell>
  );
};
