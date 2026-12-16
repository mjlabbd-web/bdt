import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { AnnouncementTicker } from '../components/AnnouncementTicker';
import {
  FiveDBannerArt,
  K3BannerArt,
  L7_LOGO_URL,
  TrxBannerArt,
  WinGoBannerArt,
} from '../components/BrandIllustrations';
import { usePlatform } from '../context/PlatformContext';
import { WinGoMode } from '../types/platform';

const PARTNER_BANNER_URL = '/assets/aistudio/IMG_20261208_231002_272_14b403ca.jpg';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = usePlatform();

  return (
    <AppShell>
      <div className="px-3 pt-2.5 pb-6 space-y-3 bg-[#0F132C]">
        {/* Single Promotional Banner */}
        <button
          type="button"
          onClick={() => navigate('/promotion')}
          className="w-full rounded-2xl overflow-hidden shadow-md border border-[#2B357A]/80 bg-[#0F172A] block cursor-pointer active:scale-[0.99] transition-transform"
        >
          <img
            src={PARTNER_BANNER_URL}
            alt="LOTTERY7 Partner Rewards"
            referrerPolicy="no-referrer"
            className="w-full h-40 sm:h-52 object-cover object-[center_82%] select-none"
            draggable={false}
          />
        </button>

        {/* Announcement Ticker */}
        <AnnouncementTicker />

        {/* | Lottery Section (Win Go, K3, 5D Win, TRX Win) */}
        <section className="pt-1 space-y-2.5">
          <div className="flex items-center gap-2 px-0.5">
            <span className="w-1 h-4 rounded-full bg-[#38BDF8]" aria-hidden="true" />
            <h2 className="text-base font-extrabold text-white">Lottery</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/wingo')}
              className="w-full rounded-2xl coral-banner-gradient border border-[#2E62D6]/50 px-4 py-3.5 flex items-center justify-between text-left shadow-md active:scale-[0.99] transition-transform cursor-pointer"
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
              className="w-full rounded-2xl coral-banner-gradient border border-[#2E62D6]/50 px-4 py-3.5 flex items-center justify-between text-left shadow-md active:scale-[0.99] transition-transform cursor-pointer"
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
              className="w-full rounded-2xl coral-banner-gradient border border-[#2E62D6]/50 px-4 py-3.5 flex items-center justify-between text-left shadow-md active:scale-[0.99] transition-transform cursor-pointer"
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
              className="w-full rounded-2xl coral-banner-gradient border border-[#2E62D6]/50 px-4 py-3.5 flex items-center justify-between text-left shadow-md active:scale-[0.99] transition-transform cursor-pointer"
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

        {/* Add to Desktop Pill */}
        <div className="pt-1 flex justify-center">
          <button
            type="button"
            onClick={() =>
              showToast('Use browser menu → Add to Home Screen for quick mobile access.', 'info')
            }
            className="inline-flex items-center gap-2 rounded-full l7-cta-gradient px-5 py-2 text-white text-xs font-bold shadow-md cursor-pointer"
          >
            <img
              src={L7_LOGO_URL}
              alt="L7"
              referrerPolicy="no-referrer"
              className="w-5 h-5 rounded-md object-cover"
            />
            <span>Add to Desktop</span>
          </button>
        </div>
      </div>
    </AppShell>
  );
};
