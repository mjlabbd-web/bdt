import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { ModalSheet } from './ModalSheet';

export const AnnouncementTicker: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className={`flex items-center justify-between gap-2 rounded-full bg-[#1A2050] shadow-sm border border-[#2A3373]/80 ${
          compact ? 'px-2.5 py-1.5' : 'px-3 py-2'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <Volume2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <div className="overflow-hidden flex-1">
            <div className="animate-ticker text-[12px] font-medium text-slate-200">
              <span className="pr-10">
                Dear Valued Member, To make depositing easier and faster, we&apos;ve upgraded our deposit channels · WinGo, K3, 5D Win &amp; TRX Win are live.
              </span>
              <span className="pr-10">
                Dear Valued Member, To make depositing easier and faster, we&apos;ve upgraded our deposit channels · WinGo, K3, 5D Win &amp; TRX Win are live.
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center justify-center rounded-full l7-cta-gradient text-white text-[11px] font-bold px-4 py-1.5 shrink-0 active:scale-95 transition-transform cursor-pointer shadow-xs"
        >
          <span>Detail</span>
        </button>
      </div>

      <ModalSheet open={open} onClose={() => setOpen(false)} title="Platform Announcement">
        <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
          <p className="font-semibold text-white">Welcome to LOTTERY7 Demo Platform</p>
          <p>
            Explore WinGo 30Sec/1Min/3Min/5Min, K3, 5D Win, TRX Win lottery draws, and simulated
            Nagad, bKash &amp; USDT wallet flows.
          </p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-full py-2.5 rounded-full l7-cta-gradient text-white font-semibold text-sm cursor-pointer"
          >
            Got it
          </button>
        </div>
      </ModalSheet>
    </>
  );
};
