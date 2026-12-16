import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type CouponTab = 'Unused' | 'Used' | 'Expired';

export const CouponsPage: React.FC = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<CouponTab>('Unused');

  return (
    <div className="min-h-screen bg-[#0F132C] text-slate-100">
      <header className="sticky top-0 z-30 bg-[#17215B] text-white">
        <div className="max-w-4xl mx-auto h-[50px] px-3 flex items-center justify-between border-b border-[#25327E]/60">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="min-h-[40px] min-w-[36px] -ml-1 flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-[17px] font-medium text-white">My Top-Up Coupons</h1>
          <span className="w-9" aria-hidden="true" />
        </div>

        {/* L7 Royal Blue Tab Strip */}
        <div className="coral-gradient grid grid-cols-3 text-white">
          {(['Unused', 'Used', 'Expired'] as CouponTab[]).map((item) => {
            const active = tab === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={`relative py-2.5 text-[14.5px] font-medium text-center transition-opacity cursor-pointer ${
                  active ? 'font-semibold opacity-100 text-[#FFD13B]' : 'opacity-90'
                }`}
              >
                <span>{item}</span>
                {active && (
                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[6px] border-b-[#0F132C]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 pt-12 flex flex-col items-center justify-center text-center">
        <img
          src="/assets/icons/empty_scroll_grey.png"
          alt="No data"
          draggable={false}
          className="w-56 h-auto object-contain opacity-80"
        />
        <div className="mt-2 text-[14px] text-[#9BA8D6] font-medium">No data</div>
      </div>
    </div>
  );
};
