import React from 'react';

export const L7_LOGO_URL = '/assets/aistudio/images__1___10__adf936d9.jpeg';
export const L7_BANNER_URL = '/assets/aistudio/4d9712936d6998fc6d008ae9a64b7078_23eaad46.jpg';

export const BrandLogo: React.FC<{
  variant?: 'white' | 'red' | 'gold';
  size?: 'sm' | 'md' | 'lg';
}> = ({ variant = 'white', size = 'md' }) => {
  const iconSize =
    size === 'lg' ? 'w-11 h-11 rounded-xl' : size === 'sm' ? 'w-7 h-7 rounded-lg' : 'w-8 h-8 rounded-lg';
  const textSize =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-lg';

  const textColor =
    variant === 'red'
      ? 'text-[#F4363A]'
      : variant === 'gold'
      ? 'bg-gradient-to-b from-[#FFF3A1] via-[#FFD13B] to-[#F59E0B] bg-clip-text text-transparent drop-shadow-sm'
      : 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]';

  return (
    <span className="inline-flex items-center gap-2 select-none">
      <img
        src={L7_LOGO_URL}
        alt="L7 Lottery 7 Logo"
        referrerPolicy="no-referrer"
        className={`${iconSize} object-cover shadow-sm border border-white/30 shrink-0`}
      />
      <span
        className={`font-display font-black italic tracking-tight leading-none ${textSize} ${textColor}`}
      >
        LOTTERY7
      </span>
    </span>
  );
};

export const TrophyIllustration: React.FC = () => (
  <svg viewBox="0 0 72 60" className="w-16 h-13 -mt-3 drop-shadow-md" aria-hidden="true">
    <defs>
      <linearGradient id="goldCup" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF08A" />
        <stop offset="50%" stopColor="#FFC125" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>
    {/* Floating coins */}
    <circle cx="12" cy="30" r="5" fill="#FBBF24" stroke="#FDE68A" strokeWidth="1.2" />
    <circle cx="59" cy="18" r="4.5" fill="#FBBF24" stroke="#FDE68A" strokeWidth="1.2" />
    <circle cx="56" cy="40" r="5" fill="#F59E0B" stroke="#FDE68A" strokeWidth="1.2" />
    {/* Cup */}
    <path d="M21 10H51V24C51 34 44 41 36 41C28 41 21 34 21 24V10Z" fill="url(#goldCup)" />
    <path d="M21 13H13C12 21 15 27 21 27" fill="none" stroke="#FFD65A" strokeWidth="4" strokeLinecap="round" />
    <path d="M51 13H59C60 21 57 27 51 27" fill="none" stroke="#FFD65A" strokeWidth="4" strokeLinecap="round" />
    <rect x="33" y="40" width="6" height="9" fill="#E59800" />
    <rect x="24" y="48" width="24" height="5.5" rx="2.5" fill="#B45309" />
    {/* Purple Diamond Gem */}
    <polygon points="36,15 43,21 36,28 29,21" fill="#C026D3" stroke="#F5D0FE" strokeWidth="1.2" />
  </svg>
);

export const LotteryBallsIllustration: React.FC = () => (
  <svg viewBox="0 0 72 60" className="w-16 h-13 -mt-3 drop-shadow-md" aria-hidden="true">
    {/* Bingo cards behind */}
    <rect x="18" y="4" width="22" height="24" rx="3" transform="rotate(-12 29 16)" fill="#FFFFFF" stroke="#E2E8F0" />
    <rect x="31" y="5" width="22" height="24" rx="3" transform="rotate(10 42 17)" fill="#F0FDF4" stroke="#BBF7D0" />
    <text x="27" y="13" fontSize="5" fontWeight="800" fill="#16A34A">BINGO</text>
    {/* Yellow ball 32 */}
    <circle cx="17" cy="34" r="11" fill="#FACC15" />
    <circle cx="17" cy="34" r="7.5" fill="#FEFCE8" />
    <text x="17" y="37" textAnchor="middle" fontSize="8" fontWeight="800" fill="#CA8A04">32</text>
    {/* Purple ball 3 */}
    <circle cx="54" cy="36" r="10.5" fill="#9333EA" />
    <circle cx="54" cy="36" r="7" fill="#FAF5FF" />
    <text x="54" y="39" textAnchor="middle" fontSize="8" fontWeight="800" fill="#6B21A8">3</text>
    {/* Front Red ball 10 */}
    <circle cx="36" cy="34" r="15" fill="#EF4444" />
    <circle cx="36" cy="34" r="10" fill="#FFF1F2" />
    <text x="36" y="38" textAnchor="middle" fontSize="11" fontWeight="900" fill="#DC2626">10</text>
  </svg>
);

export const SlotsIllustration: React.FC = () => (
  <svg viewBox="0 0 72 60" className="w-16 h-13 -mt-3 drop-shadow-md" aria-hidden="true">
    <circle cx="12" cy="18" r="4" fill="#FDE047" />
    <circle cx="60" cy="14" r="4.5" fill="#FBBF24" />
    <rect x="12" y="14" width="46" height="34" rx="8" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2.5" />
    <rect x="17" y="20" width="11" height="22" rx="3" fill="#FFFFFF" />
    <rect x="30" y="20" width="11" height="22" rx="3" fill="#FFFFFF" />
    <rect x="43" y="20" width="11" height="22" rx="3" fill="#FFFFFF" />
    <text x="22.5" y="36" textAnchor="middle" fontSize="14" fontWeight="900" fill="#E11D48">7</text>
    <text x="35.5" y="36" textAnchor="middle" fontSize="14" fontWeight="900" fill="#E11D48">7</text>
    <text x="48.5" y="36" textAnchor="middle" fontSize="14" fontWeight="900" fill="#E11D48">7</text>
    <path d="M58 28H64V16" fill="none" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
    <circle cx="64" cy="15" r="3.5" fill="#EF4444" />
  </svg>
);

export const SportsIllustration: React.FC = () => (
  <svg viewBox="0 0 64 56" className="w-12 h-11 drop-shadow" aria-hidden="true">
    <circle cx="32" cy="28" r="19" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
    <polygon points="32,18 39,23 36,31 28,31 25,23" fill="#F43F5E" />
    <path d="M32 9V18M49 23L39 23M43 43L36 31M21 43L28 31M15 23L25 23" stroke="#FB7185" strokeWidth="2" />
  </svg>
);

export const CasinoIllustration: React.FC = () => (
  <svg viewBox="0 0 64 56" className="w-12 h-11 drop-shadow" aria-hidden="true">
    <circle cx="32" cy="22" r="11" fill="#FDE68A" />
    <path d="M21 20C21 12 43 12 43 20C40 16 24 16 21 20Z" fill="#78350F" />
    <path d="M18 48C18 38 46 38 46 48Z" fill="#FFFFFF" />
    <rect x="44" y="16" width="11" height="11" rx="2" transform="rotate(14 49 21)" fill="#FFFFFF" stroke="#E2E8F0" />
    <circle cx="49" cy="21" r="1.5" fill="#E11D48" />
    <rect x="9" y="28" width="11" height="11" rx="2" transform="rotate(-14 14 33)" fill="#FFFFFF" stroke="#E2E8F0" />
    <circle cx="14" cy="33" r="1.5" fill="#1E293B" />
  </svg>
);

export const RummyIllustration: React.FC = () => (
  <svg viewBox="0 0 64 56" className="w-12 h-11 drop-shadow" aria-hidden="true">
    <ellipse cx="32" cy="44" rx="20" ry="6" fill="#D97706" />
    <ellipse cx="32" cy="41" rx="18" ry="5" fill="#FBBF24" />
    <rect x="14" y="14" width="18" height="26" rx="3" transform="rotate(-16 23 27)" fill="#FFFFFF" stroke="#E2E8F0" />
    <rect x="23" y="10" width="18" height="26" rx="3" fill="#FFFFFF" stroke="#E2E8F0" />
    <rect x="32" y="14" width="18" height="26" rx="3" transform="rotate(16 41 27)" fill="#FFF1F2" stroke="#FECDD3" />
    <text x="32" y="27" textAnchor="middle" fontSize="13" fontWeight="900" fill="#E11D48">♥</text>
  </svg>
);

export const FishingIllustration: React.FC = () => (
  <svg viewBox="0 0 88 56" className="w-20 h-12 drop-shadow-md" aria-hidden="true">
    <ellipse cx="46" cy="29" rx="24" ry="15" fill="#38BDF8" />
    <ellipse cx="48" cy="34" rx="17" ry="9" fill="#E0F2FE" />
    <polygon points="20,29 8,16 13,29 8,42" fill="#0284C7" />
    <polygon points="38,14 48,4 54,15" fill="#0369A1" />
    <circle cx="57" cy="22" r="4.5" fill="#FFFFFF" />
    <circle cx="58" cy="22" r="2.2" fill="#0F172A" />
    <path d="M51 33C56 36 63 35 66 31" stroke="#0F172A" strokeWidth="2" fill="none" strokeLinecap="round" />
    <polygon points="44,39 48,44 52,39" fill="#1E293B" />
  </svg>
);

export const OriginalIllustration: React.FC = () => (
  <svg viewBox="0 0 88 56" className="w-20 h-12 drop-shadow-md" aria-hidden="true">
    {/* Red Biplane matching screenshot */}
    <path d="M22 30H58L66 24L58 36H22Z" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
    <rect x="30" y="15" width="32" height="7" rx="3.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
    <rect x="28" y="34" width="28" height="6" rx="3" fill="#B91C1C" stroke="#FFFFFF" strokeWidth="1.5" />
    <line x1="66" y1="20" x2="66" y2="38" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    <circle cx="42" cy="45" r="4" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.5" />
  </svg>
);

export const WinGoBannerArt: React.FC = () => (
  <div className="relative flex items-center justify-end w-24 h-16 shrink-0" aria-hidden="true">
    <span className="wingo-ball wingo-ball-red w-9 h-9 text-sm -mr-2 -mt-4 z-10">9</span>
    <span className="wingo-ball wingo-ball-0 w-10 h-10 text-sm mt-3 z-20">0</span>
    <span className="wingo-ball wingo-ball-green w-8 h-8 text-xs -ml-2 -mt-5 z-10">6</span>
  </div>
);

export const K3BannerArt: React.FC = () => (
  <div className="relative flex items-center justify-end w-24 h-16 shrink-0 gap-1" aria-hidden="true">
    <div className="w-9 h-9 rounded-lg bg-white shadow-md rotate-[-12deg] flex items-center justify-center border border-slate-200">
      <div className="grid grid-cols-2 gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
        <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
        <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
        <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
      </div>
    </div>
    <div className="w-9 h-9 rounded-lg bg-white shadow-md rotate-[14deg] mt-3 flex items-center justify-center border border-slate-200">
      <div className="grid grid-cols-3 gap-0.5">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
        <span className="w-1.5 h-1.5" />
        <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
        <span className="w-1.5 h-1.5" />
        <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
        <span className="w-1.5 h-1.5" />
        <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
        <span className="w-1.5 h-1.5" />
        <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
      </div>
    </div>
  </div>
);

export const FiveDBannerArt: React.FC = () => (
  <div className="relative flex items-center justify-end w-24 h-16 shrink-0" aria-hidden="true">
    <span className="wingo-ball wingo-ball-green w-9 h-9 text-xs -mr-2 mt-2 z-20">5D</span>
    <span className="wingo-ball wingo-ball-violet w-8 h-8 text-xs -mt-4 z-10">8</span>
    <span className="wingo-ball wingo-ball-red w-7 h-7 text-[11px] -ml-1.5 mt-4 z-10">3</span>
  </div>
);

export const TrxBannerArt: React.FC = () => (
  <div className="relative flex items-center justify-end w-24 h-16 shrink-0" aria-hidden="true">
    <div className="w-11 h-11 rounded-full bg-white/95 shadow-md flex items-center justify-center border-2 border-amber-300 z-20">
      <span className="text-xs font-black text-[#FA4E49]">TRX</span>
    </div>
    <span className="wingo-ball wingo-ball-green w-7 h-7 text-[11px] -ml-2 -mt-6 z-10">7</span>
  </div>
);

export const PaymentMethodBadge: React.FC<{ method: 'Nagad' | 'bKash' | 'USDT' | 'E-Wallet' }> = ({
  method,
}) => {
  if (method === 'Nagad') {
    return (
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FF6B2C] to-[#EA2828] flex items-center justify-center text-white font-black text-xs shadow-sm">
        N
      </div>
    );
  }
  if (method === 'bKash') {
    return (
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#F43F8E] to-[#C81362] flex items-center justify-center text-white font-black text-xs shadow-sm">
        bK
      </div>
    );
  }
  if (method === 'USDT') {
    return (
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#26A17B] to-[#12805C] flex items-center justify-center text-white font-black text-sm shadow-sm">
        ₮
      </div>
    );
  }
  return (
    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FF7043] to-[#F43F5E] flex items-center justify-center text-white font-black text-xs shadow-sm">
      EW
    </div>
  );
};

export const AnimeAvatar: React.FC<{ size?: 'md' | 'lg' }> = ({ size = 'md' }) => {
  const dim = size === 'lg' ? 'w-16 h-16' : 'w-14 h-14';
  return (
    <div
      className={`${dim} rounded-full overflow-hidden border-2 border-white shadow-md bg-gradient-to-b from-[#FFD4D8] to-[#FF9AA6] shrink-0 flex items-center justify-center`}
    >
      <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="animeHair" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2E294E" />
            <stop offset="100%" stopColor="#5C3D7A" />
          </linearGradient>
          <linearGradient id="animeJacket" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF5248" />
            <stop offset="100%" stopColor="#D9264B" />
          </linearGradient>
        </defs>
        {/* Background glow */}
        <circle cx="40" cy="40" r="40" fill="#FFE6EA" />
        {/* Back hair */}
        <path d="M16 42C16 20 26 12 40 12C54 12 64 20 64 42L62 64H18Z" fill="url(#animeHair)" />
        {/* Shoulders / Jacket */}
        <path d="M12 80C14 63 25 57 40 57C55 57 66 63 68 80Z" fill="url(#animeJacket)" />
        <path d="M32 57L40 69L48 57Z" fill="#FFFFFF" />
        {/* Neck & Face */}
        <rect x="35" y="48" width="10" height="11" rx="4" fill="#FFE0CC" />
        <path d="M24 34C24 23 31 19 40 19C49 19 56 23 56 34C56 46 49 52 40 52C31 52 24 46 24 34Z" fill="#FFE8D9" />
        {/* Anime Eyes */}
        <ellipse cx="32.5" cy="36" rx="3.4" ry="4.2" fill="#2B1E4A" />
        <circle cx="31.5" cy="34.5" r="1.3" fill="#FFFFFF" />
        <circle cx="33.8" cy="37.5" r="0.7" fill="#FF9EBB" />
        <ellipse cx="47.5" cy="36" rx="3.4" ry="4.2" fill="#2B1E4A" />
        <circle cx="46.5" cy="34.5" r="1.3" fill="#FFFFFF" />
        <circle cx="48.8" cy="37.5" r="0.7" fill="#FF9EBB" />
        {/* Blush & Smile */}
        <ellipse cx="28" cy="41" rx="3.2" ry="1.6" fill="#FF94A8" opacity="0.55" />
        <ellipse cx="52" cy="41" rx="3.2" ry="1.6" fill="#FF94A8" opacity="0.55" />
        <path d="M36.5 44.5C38.5 46.5 41.5 46.5 43.5 44.5" stroke="#D96B78" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        {/* Front Bangs & Hairpin */}
        <path d="M22 33C23 20 31 15 40 15C49 15 57 20 58 33C53 26 48 25 44 29C41 24 36 24 32 30C29 26 25 27 22 33Z" fill="url(#animeHair)" />
        <rect x="47" y="22" width="7" height="2.6" rx="1.3" transform="rotate(20 50 23)" fill="#FFD13B" />
      </svg>
    </div>
  );
};

export const GiftsEnvelopeIllustration: React.FC = () => (
  <svg viewBox="0 0 160 100" className="w-full h-28" aria-hidden="true">
    <defs>
      <linearGradient id="giftBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FF7A6E" />
        <stop offset="100%" stopColor="#FFB09C" />
      </linearGradient>
      <linearGradient id="envRed" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FF4B5C" />
        <stop offset="100%" stopColor="#D61F3C" />
      </linearGradient>
    </defs>
    <rect width="160" height="100" fill="url(#giftBg)" />
    {/* Soft podium */}
    <ellipse cx="82" cy="96" rx="54" ry="14" fill="#FFDCD4" opacity="0.8" />
    {/* Back smaller red envelope */}
    <g transform="translate(26 22) rotate(-14)">
      <rect width="42" height="58" rx="7" fill="url(#envRed)" stroke="#FF9AA6" strokeWidth="1" />
      <path d="M0 14Q21 26 42 14" fill="none" stroke="#FFD166" strokeWidth="2" />
      <circle cx="21" cy="21" r="6" fill="#FBBF24" stroke="#FEF08A" strokeWidth="1" />
    </g>
    {/* Front larger red envelope */}
    <g transform="translate(66 8) rotate(12)">
      <rect width="54" height="72" rx="9" fill="url(#envRed)" stroke="#FFB3BC" strokeWidth="1.2" />
      <path d="M0 18Q27 34 54 18" fill="none" stroke="#FFD166" strokeWidth="2.4" />
      <circle cx="27" cy="28" r="8.5" fill="#FBBF24" stroke="#FEF08A" strokeWidth="1.5" />
    </g>
    {/* Floating gold coins */}
    <ellipse cx="42" cy="20" rx="7" ry="4.5" transform="rotate(-20 42 20)" fill="#FBBF24" stroke="#FEF08A" />
    <ellipse cx="36" cy="84" rx="8" ry="5" transform="rotate(15 36 84)" fill="#FBBF24" stroke="#FEF08A" />
    <ellipse cx="132" cy="74" rx="7" ry="4.5" transform="rotate(-25 132 74)" fill="#FBBF24" stroke="#FEF08A" />
  </svg>
);

export const AttendanceCalendarIllustration: React.FC = () => (
  <svg viewBox="0 0 160 100" className="w-full h-28" aria-hidden="true">
    <defs>
      <linearGradient id="attBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FF7A6E" />
        <stop offset="100%" stopColor="#FFB09C" />
      </linearGradient>
    </defs>
    <rect width="160" height="100" fill="url(#attBg)" />
    {/* Gold vouchers */}
    <g transform="translate(14 14) rotate(-24)">
      <rect width="26" height="14" rx="2" fill="#FBBF24" stroke="#FEF08A" />
      <text x="13" y="10" textAnchor="middle" fontSize="7" fontWeight="900" fill="#B45309">50</text>
    </g>
    <g transform="translate(116 14) rotate(28)">
      <rect width="28" height="15" rx="2" fill="#FBBF24" stroke="#FEF08A" />
      <text x="14" y="11" textAnchor="middle" fontSize="7" fontWeight="900" fill="#B45309">100</text>
    </g>
    <g transform="translate(12 50) rotate(20)">
      <rect width="26" height="14" rx="2" fill="#FBBF24" stroke="#FEF08A" />
      <text x="13" y="10" textAnchor="middle" fontSize="7" fontWeight="900" fill="#B45309">100</text>
    </g>
    {/* Green leaves */}
    <ellipse cx="44" cy="48" rx="14" ry="8" transform="rotate(-35 44 48)" fill="#84CC16" />
    {/* Coral box base */}
    <rect x="34" y="66" width="92" height="34" rx="6" fill="#FF5D52" />
    {/* Spiral calendar pad */}
    <g transform="translate(46 16) rotate(-10)">
      <rect width="58" height="58" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
      <rect width="58" height="14" rx="6" fill="#E0E7FF" />
      <circle cx="16" cy="4" r="4" fill="none" stroke="#6366F1" strokeWidth="2.2" />
      <circle cx="38" cy="4" r="4" fill="none" stroke="#6366F1" strokeWidth="2.2" />
      <circle cx="16" cy="28" r="3" fill="#CBD5E1" />
      <circle cx="29" cy="28" r="3" fill="#CBD5E1" />
      <circle cx="42" cy="28" r="3" fill="#CBD5E1" />
      <circle cx="16" cy="40" r="3" fill="#CBD5E1" />
      <circle cx="29" cy="40" r="3" fill="#A5B4FC" />
      <circle cx="42" cy="40" r="3" fill="#CBD5E1" />
    </g>
    {/* Yellow Pencil */}
    <g transform="translate(106 24) rotate(28)">
      <rect width="12" height="44" rx="2" fill="#FACC15" stroke="#CA8A04" strokeWidth="0.8" />
      <polygon points="0,44 12,44 6,54" fill="#FDE68A" />
      <polygon points="4,50 8,50 6,54" fill="#1E293B" />
    </g>
    {/* Coins */}
    <circle cx="144" cy="64" r="8" fill="#FBBF24" stroke="#FEF08A" strokeWidth="1.5" />
    <circle cx="130" cy="84" r="6" fill="#FBBF24" stroke="#FEF08A" strokeWidth="1.5" />
  </svg>
);

