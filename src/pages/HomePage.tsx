import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Sparkles, Tv } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { AnnouncementTicker } from '../components/AnnouncementTicker';
import {
  BrandLogo,
  CasinoIllustration,
  FishingIllustration,
  FiveDBannerArt,
  K3BannerArt,
  LotteryBallsIllustration,
  OriginalIllustration,
  RummyIllustration,
  SlotsIllustration,
  SportsIllustration,
  TrophyIllustration,
  TrxBannerArt,
  WinGoBannerArt,
} from '../components/BrandIllustrations';
import { usePlatform } from '../context/PlatformContext';
import { WinGoMode } from '../types/platform';

const SLOT_PROVIDERS = [
  {
    id: 'JILI',
    title: 'JILI',
    subtitle: 'GAME',
    featured: 'Super Ace · Fortune Gems',
    gradient: 'from-[#FF8076] to-[#F74A59]',
    emblem: '777',
  },
  {
    id: 'JDB',
    title: 'JDB',
    subtitle: 'GAME',
    featured: 'Dragon King · Cai Shen',
    gradient: 'from-[#FF7D74] to-[#F54959]',
    emblem: '👑',
  },
  {
    id: 'CQ9',
    title: 'CQ9',
    subtitle: 'GAME',
    featured: 'Jump High · Good Fortune',
    gradient: 'from-[#FF8278] to-[#F64C5C]',
    emblem: '🎰',
  },
  {
    id: 'Evolution',
    title: 'Evolution',
    subtitle: 'LIVE',
    featured: 'Crazy Time · Roulette',
    gradient: 'from-[#FF7A73] to-[#EE4558]',
    emblem: '♠',
    isLive: true,
  },
  {
    id: 'PG',
    title: 'PG SOFT',
    subtitle: 'SLOTS',
    featured: 'Fortune Tiger · Mahjong',
    gradient: 'from-[#FF8078] to-[#F44A5B]',
    emblem: '🐯',
  },
  {
    id: 'BGAMING',
    title: 'BGAMING',
    subtitle: 'PROVIDER',
    featured: 'Elvis Frog · Bonanza',
    gradient: 'from-[#FF7E74] to-[#F34857]',
    emblem: '💎',
  },
];

const LIVE_GAMES = [
  {
    id: 'crazy-time',
    name: 'Crazy Time',
    provider: 'Evolution',
    players: '1.4k',
    gradient: 'from-[#F93E58] to-[#D92652]',
  },
  {
    id: 'baccarat',
    name: 'Speed Baccarat',
    provider: 'EVO Live',
    players: '980',
    gradient: 'from-[#FB604E] to-[#E5384B]',
  },
  {
    id: 'roulette',
    name: 'Lightning Roulette',
    provider: 'Evolution',
    players: '840',
    gradient: 'from-[#EC4899] to-[#BE185D]',
  },
  {
    id: 'dragon-tiger',
    name: 'Dragon Tiger',
    provider: 'Sexy Live',
    players: '1.1k',
    gradient: 'from-[#F59E0B] to-[#EA580C]',
  },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, showToast } = usePlatform();
  const [showInstallBar, setShowInstallBar] = useState(true);

  return (
    <AppShell>
      <div className="px-3 pt-2 pb-6 space-y-3">
        {/* Top Coral Promotional Strip Banner (matches screenshot below header) */}
        <button
          type="button"
          onClick={() => navigate(user ? '/activity' : '/auth')}
          className="w-full rounded-2xl coral-gradient px-4 py-3 flex items-center justify-between text-left text-white shadow-sm overflow-hidden relative cursor-pointer"
        >
          <div className="space-y-0.5 z-10">
            <div className="flex items-center gap-2">
              <BrandLogo variant="gold" size="sm" />
              <span className="text-[10px] font-extrabold bg-white/20 px-2 py-0.5 rounded-full">
                Your Lucky Choice
              </span>
            </div>
            <div className="text-xs font-semibold text-white/95 pt-0.5">
              Play · Win · Earn — Demo Welcome Bonus ৳188
            </div>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 text-[#FFD13B]" />
          </div>
        </button>

        {/* Announcement Ticker */}
        <AnnouncementTicker />

        {/* Top 3 Overflowing Category Cards: Popular / Lottery / Slots */}
        <div className="grid grid-cols-3 gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => navigate('/slots')}
            className="rounded-2xl bg-gradient-to-b from-[#669DFF] to-[#2B62E6] px-2 pb-2.5 pt-1 flex flex-col items-center justify-between min-h-[96px] shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
          >
            <TrophyIllustration />
            <span className="text-[13px] font-bold text-white">Popular</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/wingo')}
            className="rounded-2xl bg-gradient-to-b from-[#BA8BFF] to-[#8C52F0] px-2 pb-2.5 pt-1 flex flex-col items-center justify-between min-h-[96px] shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
          >
            <LotteryBallsIllustration />
            <span className="text-[13px] font-bold text-white">Lottery</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/slots')}
            className="rounded-2xl bg-gradient-to-b from-[#6BD5FF] to-[#279CEB] px-2 pb-2.5 pt-1 flex flex-col items-center justify-between min-h-[96px] shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
          >
            <SlotsIllustration />
            <span className="text-[13px] font-bold text-white">Slots</span>
          </button>
        </div>

        {/* Middle Unified Coral-Peach Strip Card: Sports | Casino | Rummy */}
        <div className="rounded-2xl bg-gradient-to-r from-[#FF9378] via-[#FF7C70] to-[#FF8E7C] p-2.5 shadow-sm grid grid-cols-3 divide-x divide-white/25">
          <button
            type="button"
            onClick={() => navigate('/wingo')}
            className="flex flex-col items-center justify-between py-1 px-1 active:scale-95 transition-transform cursor-pointer"
          >
            <SportsIllustration />
            <span className="text-[13px] font-bold text-white mt-1">Sports</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/live')}
            className="flex flex-col items-center justify-between py-1 px-1 active:scale-95 transition-transform cursor-pointer"
          >
            <CasinoIllustration />
            <span className="text-[13px] font-bold text-white mt-1">Casino</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/live')}
            className="flex flex-col items-center justify-between py-1 px-1 active:scale-95 transition-transform cursor-pointer"
          >
            <RummyIllustration />
            <span className="text-[13px] font-bold text-white mt-1">Rummy</span>
          </button>
        </div>

        {/* Bottom 2 Wide Horizontal Cards: Fishing / Original */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/slots?provider=JILI')}
            className="rounded-2xl bg-gradient-to-r from-[#FFC159] to-[#FF9B40] px-3 py-2.5 flex items-center justify-between min-h-[76px] shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
          >
            <FishingIllustration />
            <span className="text-[14px] font-extrabold text-white pr-1">Fishing</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/wingo')}
            className="rounded-2xl bg-gradient-to-r from-[#FF98C6] to-[#F770AE] px-3 py-2.5 flex items-center justify-between min-h-[76px] shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
          >
            <OriginalIllustration />
            <span className="text-[14px] font-extrabold text-white pr-1">Original</span>
          </button>
        </div>

        {/* | Slots Section (3-column provider cards matching screenshot) */}
        <section className="pt-1 space-y-2.5">
          <div className="flex items-center justify-between px-0.5">
            <div className="flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-[#F4363A]" aria-hidden="true" />
              <h2 className="text-base font-extrabold text-slate-900">Slots</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/slots')}
              className="text-xs font-bold text-[#F4363A] inline-flex items-center gap-0.5 cursor-pointer"
            >
              <span>All Slots</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-2.5">
            {SLOT_PROVIDERS.map((prov) => (
              <button
                key={prov.id}
                type="button"
                onClick={() =>
                  prov.isLive ? navigate('/live') : navigate(`/slots?provider=${prov.id}`)
                }
                className={`rounded-2xl bg-gradient-to-b ${prov.gradient} p-2.5 flex flex-col items-center justify-between min-h-[126px] text-white shadow-sm active:scale-[0.98] transition-transform cursor-pointer relative overflow-hidden`}
              >
                <div className="text-center leading-tight z-10">
                  <div className="text-[13px] font-black tracking-tight">{prov.title}</div>
                  <div className="text-[9px] font-bold tracking-wider text-white/85">
                    {prov.subtitle}
                  </div>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-2xl font-black shadow-inner my-1 z-10">
                  {prov.emblem}
                </div>

                <div className="text-[10px] font-semibold text-white/95 truncate w-full text-center z-10">
                  {prov.featured.split('·')[0].trim()}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* | Live Games Section */}
        <section className="pt-1 space-y-2.5">
          <div className="flex items-center justify-between px-0.5">
            <div className="flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-[#F4363A]" aria-hidden="true" />
              <h2 className="text-base font-extrabold text-slate-900">Live Games</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/live')}
              className="text-xs font-bold text-[#F4363A] inline-flex items-center gap-0.5 cursor-pointer"
            >
              <span>Live Lobby</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            {LIVE_GAMES.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => navigate(`/live?table=${game.id}`)}
                className={`rounded-2xl bg-gradient-to-br ${game.gradient} p-3 text-left text-white shadow-sm active:scale-[0.98] transition-transform cursor-pointer flex flex-col justify-between min-h-[96px]`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold bg-black/25 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                    <Tv className="w-3 h-3" />
                    LIVE
                  </span>
                  <span className="text-[10px] font-semibold text-white/90">
                    {game.players} playing
                  </span>
                </div>
                <div className="pt-3">
                  <div className="text-sm font-extrabold leading-tight">{game.name}</div>
                  <div className="text-[11px] text-white/85">{game.provider}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* | Lottery Section */}
        <section className="pt-1 space-y-2.5">
          <div className="flex items-center gap-2 px-0.5">
            <span className="w-1 h-4 rounded-full bg-[#F4363A]" aria-hidden="true" />
            <h2 className="text-base font-extrabold text-slate-900">Lottery</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/wingo')}
              className="w-full rounded-2xl coral-banner-gradient px-4 py-3.5 flex items-center justify-between text-left shadow-sm active:scale-[0.99] transition-transform cursor-pointer"
            >
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-white leading-tight">Win Go</h3>
                <p className="text-[11px] font-medium text-white/90 leading-snug">
                  Guess Number
                  <br />
                  Green/Red/Violet to win
                </p>
              </div>
              <WinGoBannerArt />
            </button>

            <button
              type="button"
              onClick={() => navigate(`/wingo?mode=${WinGoMode.MIN_1}&game=K3`)}
              className="w-full rounded-2xl coral-banner-gradient px-4 py-3.5 flex items-center justify-between text-left shadow-sm active:scale-[0.99] transition-transform cursor-pointer"
            >
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-white leading-tight">K3</h3>
                <p className="text-[11px] font-medium text-white/90 leading-snug">
                  Guess Number
                  <br />
                  Big/Small/Odd/Even
                </p>
              </div>
              <K3BannerArt />
            </button>

            <button
              type="button"
              onClick={() => navigate(`/wingo?mode=${WinGoMode.MIN_3}&game=5D`)}
              className="w-full rounded-2xl coral-banner-gradient px-4 py-3.5 flex items-center justify-between text-left shadow-sm active:scale-[0.99] transition-transform cursor-pointer"
            >
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-white leading-tight">5D Win</h3>
                <p className="text-[11px] font-medium text-white/90 leading-snug">
                  Guess Number
                  <br />
                  Big/Small/Odd/Even
                </p>
              </div>
              <FiveDBannerArt />
            </button>

            <button
              type="button"
              onClick={() => navigate(`/wingo?mode=${WinGoMode.MIN_5}&game=TRX`)}
              className="w-full rounded-2xl coral-banner-gradient px-4 py-3.5 flex items-center justify-between text-left shadow-sm active:scale-[0.99] transition-transform cursor-pointer"
            >
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-white leading-tight">TRX Win</h3>
                <p className="text-[11px] font-medium text-white/90 leading-snug">
                  Guess Number
                  <br />
                  Green/Red/Violet to win
                </p>
              </div>
              <TrxBannerArt />
            </button>
          </div>
        </section>

        {/* Floating "Add to Desktop" bar matching screenshot */}
        {showInstallBar && (
          <div className="pt-1 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF7066] to-[#F4363A] px-3 py-1.5 text-white shadow-md">
              <span className="rounded-md bg-black/20 px-1.5 py-0.5 text-[10px] font-black italic">
                a9pay
              </span>
              <button
                type="button"
                onClick={() => showToast('Use browser menu → Add to Home Screen for desktop/mobile app icon.', 'info')}
                className="text-xs font-bold cursor-pointer"
              >
                Add to Desktop
              </button>
              <button
                type="button"
                onClick={() => setShowInstallBar(false)}
                aria-label="Dismiss"
                className="text-white/80 hover:text-white text-xs font-bold pl-1 cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
};
