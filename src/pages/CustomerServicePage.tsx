import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

export const CustomerServicePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0F132C] text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 coral-gradient text-white shadow-sm">
        <div className="max-w-4xl mx-auto h-[52px] px-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="min-h-[40px] min-w-[36px] -ml-1 flex items-center justify-center rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>

          <h1 className="text-[17px] font-semibold tracking-wide text-white">
            Customer Service
          </h1>

          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="Home"
            className="min-h-[40px] min-w-[36px] flex items-center justify-center rounded-full hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
          >
            <Home className="w-5 h-5 text-white" />
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto">
        {/* Top Customer Service 24H Illustration Banner */}
        <div className="w-full overflow-hidden bg-[#141A42] border-b border-[#2B357A]/60">
          <img
            src="/assets/icons/cs_hero_banner.png"
            alt="24 Hours Customer Service"
            draggable={false}
            className="w-full h-auto block object-cover"
          />
        </div>

        {/* LiveChat Action Card */}
        <div className="px-3.5 pt-4">
          <button
            type="button"
            onClick={() => navigate('/livechat')}
            className="w-full rounded-xl bg-[#1A2154] px-4 py-3.5 shadow-md border border-[#2B357A]/70 flex items-center justify-between hover:bg-[#212A66] active:scale-[0.99] transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/icons/cs_livechat_icon.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-[#38BDF8]/40"
              />
              <span className="text-[15px] font-medium text-white">LiveChat</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#8B98C7]" />
          </button>
        </div>
      </main>
    </div>
  );
};
