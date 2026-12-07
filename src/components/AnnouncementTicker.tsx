import React, { useState } from 'react';
import { Flame, Volume2 } from 'lucide-react';
import { ModalSheet } from './ModalSheet';

export const AnnouncementTicker: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className={`flex items-center justify-between gap-2 rounded-full bg-white shadow-sm border border-slate-100 ${
          compact ? 'px-2.5 py-1.5' : 'px-3 py-2'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <Volume2 className="w-4 h-4 text-[#F4363A] shrink-0" />
          <div className="overflow-hidden flex-1">
            <div className="animate-ticker text-[12px] font-medium text-slate-700">
              <span className="pr-10">
                Attention!! To all a9pay.com members, Currently our customer service only uses LIVE CHAT &amp; demo Slots, Live Games, WinGo 30s/1m/3m/5m are live.
              </span>
              <span className="pr-10">
                Attention!! To all a9pay.com members, Currently our customer service only uses LIVE CHAT &amp; demo Slots, Live Games, WinGo 30s/1m/3m/5m are live.
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1 rounded-full border border-[#F4363A]/40 bg-white text-[#F4363A] text-[11px] font-bold px-3 py-1 shrink-0 active:scale-95 transition-transform cursor-pointer shadow-[0_1px_2px_rgba(244,54,58,0.12)]"
        >
          <Flame className="w-3 h-3 fill-[#F4363A] text-[#F4363A]" />
          <span>Detail</span>
        </button>
      </div>

      <ModalSheet open={open} onClose={() => setOpen(false)} title="Platform Announcement">
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p className="font-semibold text-slate-900">Welcome to a9pay.com Demo Platform</p>
          <p>
            Explore WinGo 30Sec/1Min/3Min/5Min, JILI / JDB / CQ9 / PG / BGAMING Slot Games,
            Evolution Live Casino tables, and simulated Nagad, bKash &amp; USDT wallet flows.
          </p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-full py-2.5 rounded-full coral-gradient text-white font-semibold text-sm cursor-pointer"
          >
            Got it
          </button>
        </div>
      </ModalSheet>
    </>
  );
};
