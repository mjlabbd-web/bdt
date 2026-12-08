import React, { useEffect, useState } from 'react';
import { Check, Rocket, X } from 'lucide-react';
import { WinGoResult } from '../types/platform';

interface WinGoResultPopupProps {
  open: boolean;
  won: boolean;
  payout: number;
  staked: number;
  modeLabel: string;
  result: WinGoResult | null;
  onClose: () => void;
}

export const WinGoResultPopup: React.FC<WinGoResultPopupProps> = ({
  open,
  won,
  payout,
  staked,
  modeLabel,
  result,
  onClose,
}) => {
  const [autoClose, setAutoClose] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(3);

  useEffect(() => {
    if (!open) return;
    setSecondsLeft(3);
    setAutoClose(true);
  }, [open, result?.period]);

  useEffect(() => {
    if (!open || !autoClose) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onClose();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [open, autoClose, onClose]);

  if (!open || !result) return null;

  const primaryColor = result.colors[0] || 'green';
  const colorLabel =
    primaryColor === 'green' ? 'Green' : primaryColor === 'violet' ? 'Violet' : 'Red';

  const colorPillBg = !won
    ? 'bg-neutral-500 text-white'
    : primaryColor === 'green'
    ? 'bg-[#25C16F] text-white'
    : primaryColor === 'violet'
    ? 'bg-[#9B51E0] text-white'
    : 'bg-[#F64444] text-white';

  const sizePillBg = !won
    ? 'bg-neutral-600 text-white'
    : result.size === 'Big'
    ? 'bg-[#FFA11B] text-white'
    : 'bg-[#25C16F] text-white';

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/65 backdrop-blur-[2px] px-4"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-[320px] pt-10 ${!won ? 'grayscale' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Confetti specks for Win */}
        {won && (
          <div className="pointer-events-none absolute inset-0 -m-6 overflow-visible" aria-hidden="true">
            <span className="absolute top-6 left-4 w-2.5 h-1.5 rotate-45 bg-amber-300 rounded-xs" />
            <span className="absolute top-14 right-3 w-2.5 h-1.5 -rotate-12 bg-emerald-400 rounded-xs" />
            <span className="absolute top-32 left-1 w-2 h-2 rounded-full bg-rose-400" />
            <span className="absolute top-40 right-2 w-2.5 h-1.5 rotate-12 bg-sky-400 rounded-xs" />
            <span className="absolute bottom-16 left-5 w-2.5 h-1.5 -rotate-45 bg-yellow-300 rounded-xs" />
            <span className="absolute bottom-20 right-5 w-2 h-2 rounded-full bg-purple-400" />
          </div>
        )}

        {/* Top Winged Emblem + Ribbon */}
        <div className="relative z-20 flex flex-col items-center -mb-8">
          {/* Ribbon Curve */}
          <div className="relative flex items-center justify-center">
            <div
              className={`w-56 h-9 rounded-full shadow-md border-2 ${
                won
                  ? 'bg-gradient-to-r from-[#E68A2E] via-[#FFC857] to-[#E68A2E] border-[#FFE7A3]'
                  : 'bg-gradient-to-r from-neutral-500 via-neutral-300 to-neutral-500 border-neutral-200'
              }`}
            />
            {/* Wings + Circle Medallion */}
            <div className="absolute -top-6 flex items-center justify-center">
              <svg viewBox="0 0 140 76" className="w-36 h-20 drop-shadow-md" aria-hidden="true">
                {/* Left & Right Wings */}
                <path
                  d="M42 40C24 38 14 26 16 14C24 22 33 25 44 26Z"
                  fill={won ? '#FFF3D6' : '#E5E7EB'}
                />
                <path
                  d="M42 48C22 48 11 38 10 26C19 33 30 36 44 37Z"
                  fill={won ? '#FFE0A3' : '#D1D5DB'}
                />
                <path
                  d="M98 40C116 38 126 26 124 14C116 22 107 25 96 26Z"
                  fill={won ? '#FFF3D6' : '#E5E7EB'}
                />
                <path
                  d="M98 48C118 48 129 38 130 26C121 33 110 36 96 37Z"
                  fill={won ? '#FFE0A3' : '#D1D5DB'}
                />
                {/* Center Gold/Silver Coin */}
                <circle
                  cx="70"
                  cy="38"
                  r="28"
                  fill={won ? '#FFCD4B' : '#9CA3AF'}
                  stroke={won ? '#FFF5CC' : '#F3F4F6'}
                  strokeWidth="3.5"
                />
                <circle
                  cx="70"
                  cy="38"
                  r="22"
                  fill={won ? '#F5A623' : '#6B7280'}
                />
              </svg>
              <Rocket className="w-8 h-8 text-white absolute top-6 -rotate-45 drop-shadow" />
            </div>
          </div>
        </div>

        {/* Main Ticket Card */}
        <div
          className={`relative z-10 rounded-3xl px-4 pt-12 pb-4 text-center shadow-2xl border ${
            won
              ? 'bg-gradient-to-b from-[#FF6D53] via-[#FA5544] to-[#F03E35] border-white/25 text-white'
              : 'bg-gradient-to-b from-[#454A54] via-[#2F333B] to-[#1E2127] border-white/15 text-white'
          }`}
        >
          <h2 className="text-[22px] font-extrabold tracking-tight drop-shadow-sm">
            {won ? 'Congratulations' : 'Losser'}
          </h2>

          {/* Lottery results row */}
          <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-bold">
            <span className="text-white/95 mr-0.5">Lottery results</span>
            <span className={`px-2 py-0.5 rounded-md ${colorPillBg}`}>{colorLabel}</span>
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center font-extrabold font-mono-num ${colorPillBg}`}
            >
              {result.number}
            </span>
            <span className={`px-2 py-0.5 rounded-md ${sizePillBg}`}>{result.size}</span>
          </div>

          {/* Printer Slot + Trapezoid White Receipt Paper */}
          <div className="mt-4 relative flex flex-col items-center">
            <div
              className={`w-[92%] h-3.5 rounded-full shadow-inner ${
                won ? 'bg-[#B3281D]/80' : 'bg-black/55'
              }`}
            />
            <div
              className="w-[84%] -mt-1.5 bg-gradient-to-b from-[#FFEBE8] via-white to-white rounded-b-lg px-3 py-4 shadow-lg text-center"
              style={{
                clipPath: 'polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)',
              }}
            >
              <div
                className={`text-xs font-extrabold ${
                  won ? 'text-[#F1463A]' : 'text-neutral-600'
                }`}
              >
                {won ? 'Bonus' : 'Sorry'}
              </div>
              <div
                className={`text-2xl font-black font-mono-num mt-0.5 ${
                  won ? 'text-[#F1463A]' : 'text-neutral-900'
                }`}
              >
                {won ? `৳${payout.toFixed(2)}` : `-৳${staked.toFixed(2)}`}
              </div>
              <div className="text-[10px] font-semibold text-neutral-500 mt-1.5 leading-tight font-mono-num">
                Period: {modeLabel}
                <br />
                {result.period}
              </div>
            </div>
          </div>

          {/* 3 seconds auto close */}
          <button
            type="button"
            onClick={() => setAutoClose((v) => !v)}
            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-white/95 cursor-pointer"
          >
            <span
              className={`w-4 h-4 rounded-full border border-white flex items-center justify-center ${
                autoClose ? 'bg-white text-[#F1463A]' : 'bg-transparent text-transparent'
              }`}
            >
              <Check className="w-3 h-3 stroke-[3]" />
            </span>
            <span>
              {autoClose ? `${secondsLeft} seconds auto close` : 'Auto close paused'}
            </span>
          </button>
        </div>

        {/* Bottom Circular X Close Button */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close result popup"
            className="w-9 h-9 rounded-full border-2 border-white/80 text-white flex items-center justify-center hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
