import React from 'react';
import { Check, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePlatform } from '../context/PlatformContext';

export const LanguagePage: React.FC = () => {
  const navigate = useNavigate();
  const { language, setLanguage, showToast } = usePlatform();

  const handleSelect = (code: 'en' | 'bn', label: string) => {
    setLanguage(code);
    showToast(`Language switched to ${label}`, 'success');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900">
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
          <h1 className="text-[17px] font-medium text-slate-900">Language</h1>
          <span className="w-9" aria-hidden="true" />
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-3.5 pt-4 space-y-2.5">
        {/* English Option */}
        <button
          type="button"
          onClick={() => handleSelect('en', 'English')}
          className={`w-full rounded-xl px-4 py-3.5 flex items-center justify-between transition-all cursor-pointer ${
            language === 'en'
              ? 'bg-white shadow-[0_2px_10px_rgba(15,23,42,0.06)] border border-slate-100'
              : 'bg-white/60 hover:bg-white border border-transparent'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/icons/flag_us.png"
              alt="English"
              draggable={false}
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
            <span className="text-[16px] font-normal text-slate-900">English</span>
          </div>

          {language === 'en' ? (
            <span className="w-6 h-6 rounded-full bg-[#F5C531] text-white flex items-center justify-center">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>
          ) : (
            <span className="w-6 h-6 rounded-full border border-slate-300 bg-white" />
          )}
        </button>

        {/* Bengali Option */}
        <button
          type="button"
          onClick={() => handleSelect('bn', 'বাংলা')}
          className={`w-full rounded-xl px-4 py-3.5 flex items-center justify-between transition-all cursor-pointer ${
            language === 'bn'
              ? 'bg-white shadow-[0_2px_10px_rgba(15,23,42,0.06)] border border-slate-100'
              : 'bg-white/60 hover:bg-white border border-transparent'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/icons/flag_bd.png"
              alt="বাংলা"
              draggable={false}
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
            <span className="text-[16px] font-normal text-slate-900">বাংলা</span>
          </div>

          {language === 'bn' ? (
            <span className="w-6 h-6 rounded-full bg-[#F5C531] text-white flex items-center justify-center">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>
          ) : (
            <span className="w-6 h-6 rounded-full border border-slate-300 bg-white" />
          )}
        </button>
      </div>
    </div>
  );
};
