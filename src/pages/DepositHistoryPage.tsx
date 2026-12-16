import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, Copy, LayoutGrid } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePlatform } from '../context/PlatformContext';
import { DepositMethod, TransactionStatus, TransactionType } from '../types/platform';

type MethodFilter = 'All' | 'Nagad' | 'bKash' | 'USDT';
type StatusFilter = 'All' | 'Completed' | 'Processing';

export const DepositHistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { transactions, showToast } = usePlatform();

  const [methodFilter, setMethodFilter] = useState<MethodFilter>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [dateFilter, setDateFilter] = useState<string>('Choose a date');

  const depositRecords = useMemo(() => {
    const userDeposits = transactions.filter((t) => t.type === TransactionType.DEPOSIT);
    return userDeposits.filter((tx) => {
      if (methodFilter !== 'All' && !tx.method.toLowerCase().includes(methodFilter.toLowerCase())) {
        return false;
      }
      if (statusFilter === 'Completed' && tx.status !== TransactionStatus.COMPLETED) {
        return false;
      }
      if (statusFilter === 'Processing' && tx.status !== TransactionStatus.PENDING) {
        return false;
      }
      return true;
    });
  }, [transactions, methodFilter, statusFilter]);

  const handleCopyOrder = (orderNo: string) => {
    navigator.clipboard?.writeText(orderNo).catch(() => {});
    showToast(`Copied Order Number: ${orderNo}`, 'success');
  };

  return (
    <div className="min-h-screen bg-[#0F132C] text-slate-100 pb-8">
      <header className="sticky top-0 z-30 bg-[#17215B] text-white border-b border-[#25327E]/60">
        <div className="max-w-4xl mx-auto h-[50px] px-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="min-h-[40px] min-w-[36px] -ml-1 flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-[17px] font-medium text-white">Deposit history</h1>
          <span className="w-9" aria-hidden="true" />
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-3.5 pt-3 space-y-3">
        {/* Payment Method Filter Row */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar">
          <button
            type="button"
            onClick={() => setMethodFilter('All')}
            className={`shrink-0 px-4 py-2 rounded-lg text-[13px] font-medium flex items-center gap-2 cursor-pointer border ${
              methodFilter === 'All'
                ? 'coral-gradient text-white font-semibold border-[#38BDF8]/50'
                : 'bg-[#1A2154] text-[#DCE7FF] border-[#2B357A]/70'
            }`}
          >
            <LayoutGrid className="w-4 h-4 text-[#38BDF8]" />
            <span>All</span>
          </button>

          <button
            type="button"
            onClick={() => setMethodFilter('Nagad')}
            className={`shrink-0 px-3.5 py-2 rounded-lg text-[13px] font-medium flex items-center gap-2 cursor-pointer border ${
              methodFilter === 'Nagad'
                ? 'coral-gradient text-white font-semibold border-[#38BDF8]/50'
                : 'bg-[#1A2154] text-[#DCE7FF] border-[#2B357A]/70'
            }`}
          >
            <img
              src="/assets/icons/pay_nagad.png"
              alt=""
              aria-hidden="true"
              className="w-5 h-5 rounded-full object-cover bg-white"
            />
            <span>Nagad</span>
          </button>

          <button
            type="button"
            onClick={() => setMethodFilter('bKash')}
            className={`shrink-0 px-3.5 py-2 rounded-lg text-[13px] font-medium flex items-center gap-2 cursor-pointer border ${
              methodFilter === 'bKash'
                ? 'coral-gradient text-white font-semibold border-[#38BDF8]/50'
                : 'bg-[#1A2154] text-[#DCE7FF] border-[#2B357A]/70'
            }`}
          >
            <img
              src="/assets/icons/pay_bkash.png"
              alt=""
              aria-hidden="true"
              className="w-5 h-5 rounded-full object-cover"
            />
            <span>bKash</span>
          </button>

          <button
            type="button"
            onClick={() => setMethodFilter('USDT')}
            className={`shrink-0 px-3.5 py-2 rounded-lg text-[13px] font-medium flex items-center gap-2 cursor-pointer border ${
              methodFilter === 'USDT'
                ? 'coral-gradient text-white font-semibold border-[#38BDF8]/50'
                : 'bg-[#1A2154] text-[#DCE7FF] border-[#2B357A]/70'
            }`}
          >
            <img
              src="/assets/icons/pay_usdt.png"
              alt=""
              aria-hidden="true"
              className="w-5 h-5 rounded-full object-cover"
            />
            <span>{DepositMethod.USDT}</span>
          </button>
        </div>

        {/* Status & Date Filter Dropdown Row */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="w-full appearance-none rounded-lg bg-[#1A2154] border border-[#2B357A]/70 px-3.5 py-2.5 text-[13.5px] text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="All">All</option>
              <option value="Completed">Completed</option>
              <option value="Processing">Processing</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B98C7]" />
          </div>

          <div className="relative">
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full appearance-none rounded-lg bg-[#1A2154] border border-[#2B357A]/70 px-3.5 py-2.5 text-[13.5px] text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="Choose a date">Choose a date</option>
              <option value="Today">Today</option>
              <option value="Yesterday">Yesterday</option>
              <option value="Last 7 days">Last 7 days</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B98C7]" />
          </div>
        </div>

        {/* Deposit Cards */}
        {depositRecords.length === 0 ? (
          <div className="rounded-xl bg-[#1A2154] border border-[#2B357A]/70 p-10 text-center space-y-2">
            <img
              src="/assets/icons/empty_scroll_grey.png"
              alt="No deposit history"
              className="w-40 mx-auto object-contain opacity-80"
            />
            <div className="text-xs text-[#9BA8D6]">No deposit records found</div>
          </div>
        ) : (
          <div className="space-y-3">
            {depositRecords.map((tx) => {
              const isCompleted = tx.status === TransactionStatus.COMPLETED;
              return (
                <div
                  key={tx.id}
                  className="rounded-xl bg-[#1A2154] border border-[#2B357A]/70 p-4 shadow-md space-y-3"
                >
                  <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
                    <span className="rounded-md bg-[#1EA3EC] px-4 py-1 text-[13px] font-medium text-white">
                      Deposit
                    </span>
                    <span
                      className={`text-[14px] font-medium ${
                        isCompleted ? 'text-[#25C16F]' : 'text-[#FFD13B]'
                      }`}
                    >
                      {tx.status}
                    </span>
                  </div>

                  <div className="space-y-2 text-[13.5px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[#9BA8D6]">Order amount</span>
                      <span className="font-mono-num font-semibold text-[#FFD13B]">
                        ৳{tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[#9BA8D6]">Type</span>
                      <span className="text-slate-200">{tx.channel || tx.method}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[#9BA8D6]">Time</span>
                      <span className="font-mono-num text-slate-200">{tx.timestamp}</span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#9BA8D6]">Order number</span>
                      <div className="flex items-center gap-1.5 font-mono-num text-slate-200">
                        <span>{tx.id}</span>
                        <button
                          type="button"
                          onClick={() => handleCopyOrder(tx.id)}
                          aria-label="Copy order number"
                          className="p-0.5 text-[#38BDF8] hover:text-white cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      showToast(`Receipt verified for order ${tx.id}`, 'success')
                    }
                    className="w-full py-2.5 rounded-full l7-cta-gradient text-white text-[14px] font-semibold shadow-sm hover:opacity-95 cursor-pointer"
                  >
                    Submit Receipt
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
