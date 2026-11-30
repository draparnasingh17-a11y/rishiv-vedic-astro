import React, { useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import type { ParashariAnalysis } from '../astrology/parashariRules';
import type { BirthDetails, KundaliResult } from '../astrology/vedicEngine';
import type { Language } from '../i18n/translations';
import { KundaliChatPanel } from './KundaliChatPanel';

interface FloatingKundaliChatProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  kundali: KundaliResult | null;
  details: BirthDetails | null;
  analysis: ParashariAnalysis | null;
  lang: Language;
  hasMobileBottomNav: boolean;
  onRequestKundaliForm: () => void;
}

const BRAND_LOGO_URL = '/assets/aistudio/IMG-20261119-WA0003_6b248a8b.jpg';

export const FloatingKundaliChat: React.FC<FloatingKundaliChatProps> = ({
  isOpen,
  onOpen,
  onClose,
  kundali,
  details,
  analysis,
  lang,
  hasMobileBottomNav,
  onRequestKundaliForm,
}) => {
  // Close floating chat on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const launcherBottomClass = hasMobileBottomNav
    ? 'bottom-[74px] md:bottom-6'
    : 'bottom-5 md:bottom-6';

  return (
    <div className="print:hidden">
      {/* Subtle backdrop scrim on small mobile screens when floating sheet is open */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="sm:hidden fixed inset-0 z-40 bg-stone-900/35 backdrop-blur-[1px]"
        />
      )}

      {/* Floating ChatGPT-Style Chat Window (kept mounted so conversation persists when minimized) */}
      <div
        data-testid="floating-chat-window"
        role="dialog"
        aria-modal="false"
        aria-label={lang === 'hi' ? 'पंडित जी से पूछें — कुंडली चैट' : 'Ask Pandit Ji — Kundali Chat'}
        aria-hidden={!isOpen}
        className={`fixed z-50 transition-all duration-200 ease-out ${
          isOpen
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-95 pointer-events-none'
        } inset-x-2.5 bottom-2.5 top-14 sm:inset-auto sm:right-5 sm:bottom-6 sm:w-[410px] sm:max-w-[calc(100vw-2.5rem)] sm:h-[590px] sm:max-h-[calc(100vh-4rem)]`}
      >
        <KundaliChatPanel
          kundali={kundali}
          details={details}
          analysis={analysis}
          lang={lang}
          variant="floating"
          onClose={onClose}
          onRequestKundaliForm={() => {
            onClose();
            onRequestKundaliForm();
          }}
        />
      </div>

      {/* Floating Action Launcher Button (always visible when chat is minimized) */}
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          data-testid="floating-chat-launcher"
          aria-label={lang === 'hi' ? 'पंडित जी से पूछें (चैट खोलें)' : 'Ask Pandit Ji (Open Chat)'}
          className={`fixed right-4 sm:right-6 ${launcherBottomClass} z-50 min-h-[52px] pl-2.5 pr-4 py-2 rounded-full bg-[#E65100] hover:bg-[#D84315] active:scale-[0.97] text-white shadow-[0_8px_28px_rgba(230,81,0,0.38)] ring-2 ring-white/90 inline-flex items-center gap-2.5 cursor-pointer transition-all`}
        >
          <span className="relative flex items-center justify-center w-9 h-9 rounded-full bg-white p-0.5 shrink-0">
            <img
              src={BRAND_LOGO_URL}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-contain"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white"
            />
          </span>
          <span className="flex flex-col items-start text-left leading-tight">
            <span className="text-xs sm:text-sm font-semibold inline-flex items-center gap-1 whitespace-nowrap">
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{lang === 'hi' ? 'पंडित जी से पूछें' : 'Ask Pandit Ji'}</span>
            </span>
            <span className="text-[10px] text-orange-100 whitespace-nowrap">
              {kundali
                ? lang === 'hi'
                  ? `${kundali.name} की कुंडली पर चैट`
                  : `Chat about ${kundali.name}'s chart`
                : lang === 'hi'
                  ? 'कुंडली चैट बॉक्स'
                  : 'Kundali Chat Box'}
            </span>
          </span>
        </button>
      )}
    </div>
  );
};
