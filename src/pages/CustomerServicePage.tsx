import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';

export const CustomerServicePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900 flex flex-col">
      {/* Top Bar matching Customer Service screenshot & site sky-blue/navy tone */}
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
        <div className="w-full overflow-hidden bg-[#E5F2FF]">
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
            className="w-full rounded-xl bg-white px-4 py-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.06)] border border-slate-100 flex items-center justify-between hover:bg-slate-50 active:scale-[0.99] transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/icons/cs_livechat_icon.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="w-10 h-10 rounded-full object-cover shrink-0"
              />
              <span className="text-[15px] font-medium text-slate-800">LiveChat</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </button>
        </div>
      </main>
    </div>
  );
};
