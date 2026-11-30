import React from 'react';
import { ArrowLeft, Languages, Printer } from 'lucide-react';
import type { Language, Translations } from '../i18n/translations';

interface ResultTopBarProps {
  title: string;
  onBack: () => void;
  lang: Language;
  onToggleLang: () => void;
  t: Translations;
}

export const ResultTopBar: React.FC<ResultTopBarProps> = ({
  title,
  onBack,
  lang,
  onToggleLang,
  t,
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <header
      data-testid="result-sticky-header"
      className="sticky top-0 z-40 h-[56px] md:h-16 bg-white/95 backdrop-blur-md border-b border-orange-200/80 print:hidden"
    >
      <div className="max-w-6xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Back / Edit Details */}
        <button
          type="button"
          onClick={onBack}
          data-testid="back-edit-btn"
          className="min-h-[44px] px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-stone-800 hover:text-[#C2410C] hover:bg-[#FFF8F0] rounded-xl inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6F00]"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.backEditBtn}</span>
        </button>

        {/* Center: Report Title (visible on md+) */}
        <div className="hidden md:block font-display text-base font-semibold text-[#1E1B4B] truncate">
          {title}
        </div>

        {/* Right: Language Switch + Print / Save PDF */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'hi' ? 'Switch language to English' : 'Switch language to Hindi'}
            className="min-h-[40px] px-2.5 sm:px-3 py-2 bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-700 text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.langToggleLabel}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            data-testid="print-pdf-btn"
            className="min-h-[44px] px-3 sm:px-4 py-2 bg-[#E65100] hover:bg-[#C2410C] text-white text-xs sm:text-sm font-semibold rounded-xl inline-flex items-center gap-1.5 transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6F00]"
          >
            <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.printPdfBtn}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
