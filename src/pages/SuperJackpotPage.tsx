import React, { useState } from 'react';
import { ChevronLeft, LayoutGrid } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ModalSheet } from '../components/ModalSheet';
import { usePlatform } from '../context/PlatformContext';

export const SuperJackpotPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = usePlatform();

  const [ruleOpen, setRuleOpen] = useState(false);
  const [starOpen, setStarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900 pb-8">
      <header className="sticky top-0 z-30 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto h-[50px] px-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="min-h-[40px] min-w-[36px] -ml-1 flex items-center justify-center rounded-full hover:bg-slate-100 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-slate-700" />
          </button>
          <h1 className="text-[17px] font-medium text-slate-900">Super Jackpot</h1>
          <span className="w-9" aria-hidden="true" />
        </div>
      </header>

      <div className="max-w-4xl mx-auto">
        {/* Orange Peach Jackpot Banner matching Screenshot_20261216-190847_51fd95e1.jpg */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#ED7D3A] via-[#F28D50] to-[#F7A46B] text-white px-4 py-5">
          <img
            src="/assets/icons/jackpot_hero_art.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute right-0 top-0 h-full w-auto object-contain"
          />
          <div className="relative z-10 max-w-[66%] space-y-2.5">
            <h2 className="text-[20px] font-bold leading-tight">Super Jackpot</h2>
            <p className="text-[12px] text-white/95 leading-snug">
              When you get the Super Jackpot in 【Slots】 Can get 1 additional bonus
            </p>
            <p className="text-[12px] text-white/95 leading-snug">
              The reward is valid for 30 day, and you will not be able to claim it after it expires!
            </p>
          </div>
        </div>

        <div className="px-3.5 pt-3.5 space-y-3">
          {/* Receive in batches Button */}
          <button
            type="button"
            onClick={() => showToast('No claimable Super Jackpot rewards right now.', 'info')}
            className="w-full py-2.5 rounded-full bg-[#CBD0DC] text-white text-[14.5px] font-medium flex items-center justify-center gap-2 cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4 text-white" />
            <span>Receive in batches</span>
          </button>

          {/* Rule & Winning star 2-Column Pills */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRuleOpen(true)}
              className="rounded-xl bg-white py-3 px-4 flex items-center justify-center gap-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:bg-slate-50 cursor-pointer"
            >
              <img
                src="/assets/icons/jackpot_rule_icon.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="w-6 h-6 object-contain"
              />
              <span className="text-[14.5px] font-medium text-slate-900">Rule</span>
            </button>

            <button
              type="button"
              onClick={() => setStarOpen(true)}
              className="rounded-xl bg-white py-3 px-4 flex items-center justify-center gap-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:bg-slate-50 cursor-pointer"
            >
              <img
                src="/assets/icons/jackpot_star_icon.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="w-6 h-6 object-contain"
              />
              <span className="text-[14.5px] font-medium text-slate-900">Winning star</span>
            </button>
          </div>

          {/* Empty State Card */}
          <div className="rounded-xl bg-white px-4 py-10 text-center shadow-[0_2px_10px_rgba(15,23,42,0.04)] space-y-2">
            <img
              src="/assets/icons/empty_scroll_grey.png"
              alt="No jackpot yet"
              draggable={false}
              className="w-52 mx-auto object-contain opacity-90"
            />
            <div className="text-[14px] text-slate-400">
              You don&apos;t have a big jackpot yet, let&apos;s bet
            </div>
          </div>

          {/* Bottom Go bet CTA */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => navigate('/wingo')}
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#F5C531] to-[#E5B01B] text-white text-[15px] font-semibold shadow-sm hover:opacity-95 cursor-pointer"
            >
              Go bet
            </button>
          </div>
        </div>
      </div>

      <ModalSheet open={ruleOpen} onClose={() => setRuleOpen(false)} title="Super Jackpot Rules">
        <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
          <p>1. Hit a Super Jackpot multiplier in eligible Slots or Lottery rounds to unlock an extra bonus.</p>
          <p>2. Rewards remain claimable for 30 days after triggering.</p>
          <p>3. A minimum deposit is required before claiming bonus rewards.</p>
        </div>
      </ModalSheet>

      <ModalSheet open={starOpen} onClose={() => setStarOpen(false)} title="Winning Star">
        <div className="space-y-2 text-xs text-slate-300">
          <div className="rounded-xl bg-[#1E2761] p-3 flex items-center justify-between">
            <span className="font-bold text-white">91****482</span>
            <span className="font-mono-num font-bold text-[#FBBF24]">৳5,000.00</span>
          </div>
          <div className="rounded-xl bg-[#1E2761] p-3 flex items-center justify-between">
            <span className="font-bold text-white">88****193</span>
            <span className="font-mono-num font-bold text-[#FBBF24]">৳2,500.00</span>
          </div>
        </div>
      </ModalSheet>
    </div>
  );
};
