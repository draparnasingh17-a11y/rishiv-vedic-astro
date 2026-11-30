/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarDays, Compass, HeartHandshake, Languages } from 'lucide-react';
import { generateParashariAnalysis } from './astrology/parashariRules';
import { initSwissEphemeris } from './astrology/swissEphemerisBridge';
import {
  setActiveEphemerisAdapter,
  type BirthDetails,
  type KundaliResult,
} from './astrology/vedicEngine';
import { DailyPanchangModule } from './components/DailyPanchangModule';
import { FloatingKundaliChat } from './components/FloatingKundaliChat';
import { JanamKundaliModule } from './components/JanamKundaliModule';
import { KundaliMilanModule } from './components/KundaliMilanModule';
import { TRANSLATIONS, type Language } from './i18n/translations';

type ActiveModule = 'kundali' | 'panchang' | 'milan';

const BRAND_LOGO_URL = '/assets/aistudio/IMG-20261119-WA0003_6b248a8b.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveModule>('kundali');
  // Primary UI in authentic Shuddh Hindi with optional English toggle
  const [lang, setLang] = useState<Language>('hi');
  const [logoFailed, setLogoFailed] = useState(false);
  const [engineVersion, setEngineVersion] = useState(0);
  const [isResultView, setIsResultView] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeKundali, setActiveKundali] = useState<{
    kundali: KundaliResult;
    details: BirthDetails;
  } | null>(null);

  const activeAnalysis = useMemo(
    () => (activeKundali ? generateParashariAnalysis(activeKundali.kundali) : null),
    [activeKundali]
  );

  const handleKundaliCalculated = useCallback(
    (data: { kundali: KundaliResult; details: BirthDetails }) => {
      setActiveKundali(data);
    },
    []
  );

  // Initialize @swisseph/browser WASM in background; automatically falls back to astronomy-engine if unavailable
  useEffect(() => {
    let mounted = true;
    initSwissEphemeris().then((adapter) => {
      if (mounted && adapter) {
        setActiveEphemerisAdapter(adapter);
        setEngineVersion((v) => v + 1);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const t = TRANSLATIONS[lang];
  const toggleLang = () => setLang((prev) => (prev === 'hi' ? 'en' : 'hi'));

  const navItems: {
    id: ActiveModule;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'kundali', label: t.navKundali, icon: Compass },
    { id: 'panchang', label: t.navPanchang, icon: CalendarDays },
    { id: 'milan', label: t.navMilan, icon: HeartHandshake },
  ];

  const handleTabChange = (tab: ActiveModule) => {
    setActiveTab(tab);
    setIsResultView(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#1C1917]">
      {/* Top App Bar: Hidden when dedicated full-screen Result Screen (with its own sticky header) is open */}
      {!isResultView && (
        <header className="sticky top-0 z-30 h-[52px] md:h-16 bg-white/95 backdrop-blur-md border-b border-stone-200/80 print:hidden">
          <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 md:gap-8">
            {/* Zone 1: Brand Logo + Single-Line Wordmark */}
            <button
              type="button"
              onClick={() => handleTabChange('kundali')}
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6F00] rounded-lg"
              aria-label="RISHIV Vedic Astrology Home"
            >
              {!logoFailed ? (
                <img
                  src={BRAND_LOGO_URL}
                  alt="RISHIV logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="w-9 h-9 md:w-10 md:h-10 rounded-lg object-contain bg-white border border-stone-200/70 p-0.5 shrink-0"
                />
              ) : (
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-[#FFF8F0] border border-orange-200 flex items-center justify-center text-[#E65100] font-display font-bold text-lg shrink-0">
                  R
                </div>
              )}
              <span className="font-display text-lg md:text-xl font-bold tracking-tight text-[#1E1B4B]">
                RISHIV
              </span>
            </button>

            {/* Zone 2: Desktop Single-Line Navigation Links */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-8 h-full"
              role="tablist"
            >
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleTabChange(item.id)}
                    className={`relative h-full px-1 inline-flex items-center text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#E65100] font-semibold'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#E65100] rounded-t-full"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Language Switcher (Single Primary Header Action) */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={lang === 'hi' ? 'Switch language to English' : 'Switch language to Hindi'}
                className="min-h-[40px] px-3.5 py-2 bg-[#FFF8F0] hover:bg-orange-100/80 border border-orange-200/80 text-[#C2410C] text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.langToggleLabel}</span>
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content Canvas */}
      <main
        className={
          isResultView
            ? 'flex-1 w-full'
            : 'flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-36 md:pt-8 md:pb-20'
        }
      >
        {!isResultView && (
          <div className="mb-5 flex items-center justify-between gap-2 text-xs text-stone-500 border-b border-stone-200/60 pb-3 print:hidden">
            <span>
              RISHIV · {t.brandSubtitle}
            </span>
            <span className="font-mono tabular-nums text-stone-400">
              {lang === 'hi' ? 'निरयण लाहिड़ी (चित्रपक्ष)' : 'Sidereal · Lahiri Ayanamsa'}
            </span>
          </div>
        )}

        {activeTab === 'kundali' && (
          <JanamKundaliModule
            lang={lang}
            onToggleLang={toggleLang}
            t={t}
            engineVersion={engineVersion}
            onResultViewChange={setIsResultView}
            onKundaliCalculated={handleKundaliCalculated}
            onOpenChat={() => setIsChatOpen(true)}
          />
        )}
        {activeTab === 'panchang' && (
          <DailyPanchangModule lang={lang} t={t} engineVersion={engineVersion} />
        )}
        {activeTab === 'milan' && (
          <KundaliMilanModule
            lang={lang}
            onToggleLang={toggleLang}
            t={t}
            engineVersion={engineVersion}
            onResultViewChange={setIsResultView}
          />
        )}
      </main>

      {/* Quiet Footer */}
      {!isResultView && (
        <footer className="hidden md:block border-t border-stone-200/70 bg-white print:hidden">
          <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between text-xs text-stone-500">
            <span>
              © {new Date().getFullYear()} RISHIV Vedic Astrology ·{' '}
              {lang === 'hi'
                ? '100% निःशुल्क एवं गोपनीय वैदिक ज्योतिष गणना'
                : '100% Free Client-Side Jyotish Calculations'}
            </span>
            <span>
              {lang === 'hi' ? 'लाहिड़ी (चित्रपक्ष) अयनांश' : 'Lahiri (Chitrapaksha) Ayanamsa'}
            </span>
          </div>
        </footer>
      )}

      {/* Mobile Fixed Bottom Navigation Bar (Android WebView Native Feel, 60px height) */}
      {!isResultView && (
        <nav
          aria-label="Mobile bottom navigation"
          role="tablist"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200/90 pb-safe print:hidden"
        >
          <div className="grid grid-cols-3 h-[60px] max-w-lg mx-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(item.id)}
                  className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] px-1 transition-colors cursor-pointer relative ${
                    isActive ? 'text-[#E65100]' : 'text-stone-500 hover:text-stone-800'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-[2.5px] bg-[#E65100] rounded-b-full"
                    />
                  )}
                  <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-medium leading-tight py-0.5 tracking-tight whitespace-nowrap truncate max-w-full">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Global Always-Visible Floating ChatGPT-Style Pandit Ji Chat Box */}
      <FloatingKundaliChat
        isOpen={isChatOpen}
        onOpen={() => setIsChatOpen(true)}
        onClose={() => setIsChatOpen(false)}
        kundali={activeKundali?.kundali ?? null}
        details={activeKundali?.details ?? null}
        analysis={activeAnalysis}
        lang={lang}
        hasMobileBottomNav={!isResultView}
        onRequestKundaliForm={() => handleTabChange('kundali')}
      />
    </div>
  );
}
