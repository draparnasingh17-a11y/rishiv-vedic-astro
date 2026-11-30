import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Gem,
  Info,
  MessageCircle,
  Orbit,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { formatPanditName } from '../astrology/panditVoice';
import {
  generateParashariAnalysis,
  type DetailedDoshaAnalysis,
} from '../astrology/parashariRules';
import type { BirthDetails, KundaliResult } from '../astrology/vedicEngine';
import { PLANETS } from '../data/vedicConstants';
import type { Language, Translations } from '../i18n/translations';
import { NorthIndianChart } from './NorthIndianChart';

export type PatrikaTabId = 'charts' | 'life' | 'planets' | 'dosha' | 'dasha' | 'upay';

interface SampoornaPatrikaViewProps {
  kundali: KundaliResult;
  details: BirthDetails;
  lang: Language;
  t: Translations;
  onOpenFloatingChat?: () => void;
}

const BRAND_LOGO_URL = '/assets/aistudio/IMG-20261119-WA0003_6b248a8b.jpg';

function formatDashaDate(date: Date, lang: Language): string {
  const year = date.getUTCFullYear();
  const monthIdx = date.getUTCMonth();
  const monthsHi = ['जन', 'फर', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'];
  const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${lang === 'hi' ? monthsHi[monthIdx] : monthsEn[monthIdx]} ${year}`;
}

function formatBirthTimeDisplay(details: BirthDetails): string {
  return `${String(details.hour).padStart(2, '0')}:${String(details.minute).padStart(2, '0')} ${details.ampm}`;
}

const DoshaCard: React.FC<{ dosha: DetailedDoshaAnalysis; lang: Language }> = ({ dosha, lang }) => {
  const isYes = dosha.status === 'yes';
  const isAnshik = dosha.status === 'anshik';

  const statusColor = isYes
    ? 'text-red-700'
    : isAnshik
      ? 'text-amber-800'
      : 'text-emerald-700';

  const points = lang === 'hi' ? dosha.pointsHi : dosha.pointsEn;

  return (
    <article
      data-testid={`dosha-card-${dosha.id}`}
      className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-3 print-break-avoid"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-100">
        <h3 className="text-base font-semibold text-stone-900">
          {lang === 'hi' ? dosha.titleHi : dosha.titleEn}
        </h3>
        <span className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold ${statusColor}`}>
          {isYes || isAnshik ? (
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>{lang === 'hi' ? dosha.statusLabelHi : dosha.statusLabelEn}</span>
        </span>
      </div>

      <p className="text-sm sm:text-[15px] leading-relaxed text-stone-700">
        {lang === 'hi' ? dosha.summaryHi : dosha.summaryEn}
      </p>

      <ul className="space-y-1.5 pt-1 text-sm text-stone-600 list-disc pl-5">
        {points.map((pt, idx) => (
          <li key={idx} className="leading-relaxed">
            {pt}
          </li>
        ))}
      </ul>
    </article>
  );
};

export const SampoornaPatrikaView: React.FC<SampoornaPatrikaViewProps> = ({
  kundali,
  details,
  lang,
  t,
  onOpenFloatingChat,
}) => {
  const [activeTab, setActiveTab] = useState<PatrikaTabId>('charts');
  const [expandedLife, setExpandedLife] = useState<Record<string, boolean>>({
    personality: true,
    career: true,
    wealth: true,
    marriage: true,
    health: true,
  });

  const analysis = useMemo(() => generateParashariAnalysis(kundali), [kundali]);

  const tabs: {
    id: PatrikaTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'charts', label: t.tabCharts, icon: Compass },
    { id: 'life', label: t.tabLife, icon: BookOpen },
    { id: 'planets', label: t.tabPlanets, icon: Orbit },
    { id: 'dosha', label: t.tabDoshaYoga, icon: ShieldAlert },
    { id: 'dasha', label: t.tabDasha, icon: Clock },
    { id: 'upay', label: t.tabUpay, icon: Gem },
  ];

  const toggleLifeAccordion = (id: string) => {
    setExpandedLife((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const pakshaText = kundali.tithi.paksha === 'Shukla' ? t.shuklaPaksha : t.krishnaPaksha;
  const cityDisplay =
    lang === 'hi' && kundali.location.cityNameHi
      ? kundali.location.cityNameHi
      : kundali.location.cityName;

  const person = useMemo(() => formatPanditName(kundali.name), [kundali.name]);
  const maha = kundali.dasha.currentMahadasha;
  const antar = kundali.dasha.currentAntardasha;
  const mahaMeta = PLANETS[maha.lord];
  const antarMeta = PLANETS[antar.lord];

  return (
    <div data-testid="sampoorna-patrika-screen" className="space-y-6">
      {/* Traditional Pandit Janam Patrika Masthead Banner */}
      <section className="bg-[#FFFDF8] border border-[#E6C79C] rounded-2xl p-5 sm:p-7 shadow-[0_1px_4px_rgba(194,65,12,0.06)] print-break-avoid">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#EFE0C6]">
          <div className="flex items-center gap-3.5">
            <img
              src={BRAND_LOGO_URL}
              alt="RISHIV logo"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-contain bg-white border border-orange-200/80 p-1 shrink-0"
            />
            <div>
              <div className="text-xs font-medium text-[#B45309]">
                {lang === 'hi' ? '॥ श्री गणेशाय नमः ॥ · ऋषिव वैदिक ज्योतिष' : 'Shri Ganeshaya Namah · RISHIV Vedic Astrology'}
              </div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#1E1B4B] mt-0.5">
                {t.patrikaTitle} — {kundali.name}
              </h1>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-stone-600 sm:text-right font-mono tabular-nums space-y-0.5">
            <div>
              {details.date} · {formatBirthTimeDisplay(details)}
            </div>
            <div className="font-sans text-stone-500">
              {cityDisplay} ({kundali.location.lat.toFixed(2)}°N, {kundali.location.lon.toFixed(2)}°E)
            </div>
          </div>
        </div>

        {/* Clean Unboxed Core Summary Row */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-stone-700">
          <span>
            <strong className="text-stone-900">{t.lagnaLabel}:</strong>{' '}
            {lang === 'hi' ? kundali.lagnaRashi.hi : `${kundali.lagnaRashi.en} (${kundali.lagnaRashi.sanskrit})`}
          </span>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span>
            <strong className="text-stone-900">{t.moonSignLabel}:</strong>{' '}
            {lang === 'hi' ? kundali.moonRashi.hi : `${kundali.moonRashi.en} (${kundali.moonRashi.sanskrit})`}
          </span>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span>
            <strong className="text-stone-900">{t.nakshatraPadaLabel}:</strong>{' '}
            {lang === 'hi' ? kundali.moonNakshatra.hi : kundali.moonNakshatra.en} ({t.padaLabel} {kundali.moonPada})
          </span>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span>
            <strong className="text-stone-900">{t.activeMahadashaLabel}:</strong>{' '}
            {lang === 'hi' ? `${mahaMeta.hi} / ${antarMeta.hi}` : `${mahaMeta.en} / ${antarMeta.en}`}
          </span>
        </div>

        {/* Pandit Ji's Warm Personal Greeting & Patrika Summary */}
        <div
          data-testid="pandit-greeting-box"
          className="mt-4 pt-4 border-t border-[#EFE0C6] space-y-2"
        >
          <div className="text-xs font-semibold text-[#B45309]">
            {lang === 'hi' ? 'पंडित जी का व्यक्तिगत संदेश' : "Pandit Ji's Personal Reading"}
          </div>
          {(lang === 'hi' ? analysis.panditIntroHi : analysis.panditIntroEn).map((line, i) => (
            <p key={i} className="text-sm sm:text-[15px] leading-[1.7] text-stone-700">
              {line}
            </p>
          ))}
          {onOpenFloatingChat && (
            <div className="pt-1.5 print:hidden">
              <button
                type="button"
                data-testid="open-pandit-chat-cta"
                onClick={onOpenFloatingChat}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#E65100] hover:bg-[#D84315] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors shadow-[0_1px_2px_rgba(230,81,0,0.2)]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'hi'
                    ? 'पंडित जी से अपना सवाल पूछें'
                    : 'Ask Pandit Ji a Question'}
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Clean Horizontal Sub-Tabs for 6 Patrika Chapters (hidden on Print so full Patrika prints) */}
      <div
        role="tablist"
        aria-label={t.patrikaTitle}
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 border-b border-stone-200 print:hidden"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-testid={`patrika-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[44px] px-3.5 py-2.5 text-xs sm:text-sm font-semibold rounded-t-xl inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer relative ${
                isActive
                  ? 'text-[#C2410C] bg-[#FFF8F0]'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/70'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-2 right-2 h-[2.5px] bg-[#E65100] rounded-t-full"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* =================================================================== */}
      {/* CHAPTER 1: CHARTS (D1, D9, MOON), AVAKHADA CHAKRA & GRAH STHITI     */}
      {/* =================================================================== */}
      <section
        data-testid="patrika-panel-charts"
        className={`space-y-6 ${activeTab === 'charts' ? 'block' : 'hidden print:block'}`}
      >
        {/* 3 North Indian Charts: D1 Lagna, D9 Navamsha, Moon (Chandra) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className="bg-white border border-stone-200/90 rounded-2xl p-5 shadow-[0_1px_3px_rgba(28,25,23,0.04)] print-break-avoid">
            <div className="pb-3 border-b border-stone-100 mb-4">
              <h2 className="text-base font-semibold text-stone-900">{t.northIndianChartTitle}</h2>
              <p className="text-xs text-stone-500 mt-0.5">{t.northIndianChartHint}</p>
            </div>
            <NorthIndianChart houses={kundali.houses} personName={kundali.name} chartType="D1" lang={lang} />
          </div>

          <div className="bg-white border border-stone-200/90 rounded-2xl p-5 shadow-[0_1px_3px_rgba(28,25,23,0.04)] print-break-avoid">
            <div className="pb-3 border-b border-stone-100 mb-4">
              <h2 className="text-base font-semibold text-stone-900">{t.navamshaChartTitle}</h2>
              <p className="text-xs text-stone-500 mt-0.5">{t.navamshaChartHint}</p>
            </div>
            <NorthIndianChart houses={kundali.navamshaHouses} personName={kundali.name} chartType="D9" lang={lang} />
          </div>

          <div className="bg-white border border-stone-200/90 rounded-2xl p-5 shadow-[0_1px_3px_rgba(28,25,23,0.04)] md:col-span-2 xl:col-span-1 print-break-avoid">
            <div className="pb-3 border-b border-stone-100 mb-4">
              <h2 className="text-base font-semibold text-stone-900">{t.moonChartTitle}</h2>
              <p className="text-xs text-stone-500 mt-0.5">{t.moonChartHint}</p>
            </div>
            <NorthIndianChart houses={kundali.moonHouses} personName={kundali.name} chartType="Moon" lang={lang} />
          </div>
        </div>

        {/* Complete Avakhada Chakra (14 traditional fields + Ayanamsa) */}
        <div
          data-testid="avakhada-card"
          className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] print-break-avoid"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-100">
            <h2 className="text-lg font-semibold text-stone-900">{t.avakhadaTitle}</h2>
            <span className="text-xs font-mono tabular-nums text-stone-500">
              {t.ayanamsaLabel}: {kundali.formattedAyanamsa}
            </span>
          </div>

          <dl className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-4">
            <div className="pb-3 border-b border-stone-100">
              <dt className="text-xs text-stone-500">{t.lagnaLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {lang === 'hi'
                  ? `${kundali.lagnaRashi.hi} (${kundali.lagnaRashi.number})`
                  : `${kundali.lagnaRashi.en} (${kundali.lagnaRashi.sanskrit})`}
                <div className="text-xs font-mono tabular-nums font-normal text-stone-500 mt-0.5">
                  {kundali.lagnaDegree}
                </div>
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100">
              <dt className="text-xs text-stone-500">{t.moonSignLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {lang === 'hi'
                  ? `${kundali.moonRashi.hi} (${kundali.moonRashi.number})`
                  : `${kundali.moonRashi.en} (${kundali.moonRashi.sanskrit})`}
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100">
              <dt className="text-xs text-stone-500">{t.nakshatraPadaLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {lang === 'hi' ? kundali.moonNakshatra.hi : kundali.moonNakshatra.en}
                <div className="text-xs font-normal text-stone-500 mt-0.5">
                  {t.padaLabel} {kundali.moonPada}
                </div>
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100">
              <dt className="text-xs text-stone-500">{t.tithiLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {pakshaText} · {lang === 'hi' ? kundali.tithi.hi : kundali.tithi.en}
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100">
              <dt className="text-xs text-stone-500">{t.varnaLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {lang === 'hi' ? kundali.avakhada.varnaHi : kundali.avakhada.varnaEn}
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100">
              <dt className="text-xs text-stone-500">{t.vashyaLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {lang === 'hi' ? kundali.avakhada.vashyaHi : kundali.avakhada.vashyaEn}
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100">
              <dt className="text-xs text-stone-500">{t.yoniLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {lang === 'hi' ? kundali.avakhada.yoniHi : kundali.avakhada.yoniEn}
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100">
              <dt className="text-xs text-stone-500">{t.ganaLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {lang === 'hi' ? kundali.avakhada.ganaHi : kundali.avakhada.gana}
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100">
              <dt className="text-xs text-stone-500">{t.nadiLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {lang === 'hi' ? kundali.avakhada.nadiHi : kundali.avakhada.nadi}
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100">
              <dt className="text-xs text-stone-500">{t.payaLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {lang === 'hi' ? kundali.avakhada.payaHi : kundali.avakhada.payaEn}
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100">
              <dt className="text-xs text-stone-500">{t.luckyGemLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#C2410C]">
                {lang === 'hi' ? kundali.avakhada.luckyGemHi : kundali.avakhada.luckyGemEn}
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100">
              <dt className="text-xs text-stone-500">{t.luckyColorLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {lang === 'hi' ? kundali.avakhada.luckyColorHi : kundali.avakhada.luckyColorEn}
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100 sm:border-b-0 sm:pb-0">
              <dt className="text-xs text-stone-500">{t.luckyNumbersLabel}</dt>
              <dd className="mt-1 text-sm font-mono tabular-nums font-semibold text-stone-900">
                {kundali.avakhada.luckyNumbers}
              </dd>
            </div>

            <div className="pb-3 border-b border-stone-100 sm:border-b-0 sm:pb-0 col-span-2 sm:col-span-2 lg:col-span-3">
              <dt className="text-xs text-stone-500">{t.luckyDaysLabel}</dt>
              <dd className="mt-1 text-sm font-semibold text-stone-900">
                {lang === 'hi' ? kundali.avakhada.luckyDaysHi : kundali.avakhada.luckyDaysEn}
              </dd>
            </div>
          </dl>
        </div>

        {/* Detailed Planetary Positions Table (Grah Sthiti) with Retrograde & Combust */}
        <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] print-break-avoid">
          <h2 className="text-lg font-semibold text-stone-900 pb-4 border-b border-stone-100">
            {t.grahSthitiTitle}
          </h2>

          <div className="overflow-x-auto -mx-5 sm:-mx-6 px-5 sm:px-6 mt-2">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-stone-200 text-xs font-medium text-stone-500">
                  <th className="py-3 pr-3">{t.colPlanet}</th>
                  <th className="py-3 px-3">{t.colSign}</th>
                  <th className="py-3 px-3">{t.colDegree}</th>
                  <th className="py-3 px-3">{t.colNakshatra}</th>
                  <th className="py-3 px-3">{t.colStatus}</th>
                  <th className="py-3 pl-3 text-right">{t.colHouse}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {kundali.planets.map((planet) => {
                  const meta = PLANETS[planet.key];
                  const statusParts: string[] = [];
                  if (planet.retrograde) statusParts.push(t.retrogradeLabel);
                  if (planet.combust) statusParts.push(t.combustLabel);
                  const statusDisplay = statusParts.length > 0 ? statusParts.join(' · ') : '—';

                  return (
                    <tr key={planet.key} className="hover:bg-[#FFFDF9] transition-colors">
                      <td className="py-3 pr-3 font-medium text-stone-900 whitespace-nowrap">
                        {lang === 'hi'
                          ? meta.hi
                          : meta.en === meta.sanskrit
                            ? meta.en
                            : `${meta.en} (${meta.sanskrit})`}
                      </td>
                      <td className="py-3 px-3 text-stone-700 whitespace-nowrap">
                        {lang === 'hi' ? planet.rashi.hi : `${planet.rashi.en} · ${planet.rashi.sanskrit}`}
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-stone-700 whitespace-nowrap">
                        {planet.formattedDegree}
                      </td>
                      <td className="py-3 px-3 text-stone-700 whitespace-nowrap">
                        {lang === 'hi' ? planet.nakshatra.hi : planet.nakshatra.en} ·{' '}
                        <span className="text-stone-500 font-mono tabular-nums">
                          {t.padaLabel} {planet.pada}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-xs whitespace-nowrap">
                        <span
                          className={
                            planet.combust
                              ? 'font-semibold text-red-700'
                              : planet.retrograde
                                ? 'font-semibold text-[#C2410C]'
                                : 'text-stone-400'
                          }
                        >
                          {statusDisplay}
                        </span>
                      </td>
                      <td className="py-3 pl-3 text-right font-mono tabular-nums font-semibold text-stone-900">
                        {planet.house}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 2: DETAILED LIFE PREDICTIONS (5 LONG-FORM ACCORDION CARDS)  */}
      {/* =================================================================== */}
      <section
        data-testid="patrika-panel-life"
        className={`space-y-4 ${activeTab === 'life' ? 'block' : 'hidden print:block print:pt-6'}`}
      >
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-stone-900">{t.lifePredictionsHeading}</h2>
          <p className="text-xs sm:text-sm text-stone-500">
            {lang === 'hi'
              ? `प्रिय ${person.fullHi}, आपकी लग्न, चंद्र राशि, नक्षत्र और प्रमुख भावेशों के आधार पर जीवन के पाँच प्रमुख क्षेत्रों का सरल व आत्मीय विश्लेषण।`
              : `Dear ${person.fullEn}, here is a warm, personal Parashari reading of your five core life areas based on your Lagna, Moon Sign, Nakshatra, and key house lords.`}
          </p>
        </div>

        <div className="space-y-4">
          {analysis.lifePredictions.map((section, idx) => {
            const isOpen = expandedLife[section.id] ?? true;
            const paragraphs = lang === 'hi' ? section.paragraphsHi : section.paragraphsEn;

            return (
              <article
                key={section.id}
                data-testid={`life-section-${section.id}`}
                className="bg-white border border-stone-200/90 rounded-2xl shadow-[0_1px_3px_rgba(28,25,23,0.04)] overflow-hidden print-break-avoid"
              >
                <button
                  type="button"
                  onClick={() => toggleLifeAccordion(section.id)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FFFDF9] transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-base sm:text-lg font-semibold text-stone-900">
                      0{idx + 1}. {lang === 'hi' ? section.titleHi : section.titleEn}
                    </div>
                    <div className="text-xs text-stone-500 mt-0.5">
                      {lang === 'hi' ? section.subtitleHi : section.subtitleEn}
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-400 shrink-0 transition-transform duration-200 print:hidden ${
                      isOpen ? 'rotate-180 text-[#E65100]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  className={`px-5 sm:px-6 pb-5 sm:pb-6 pt-1 border-t border-stone-100 space-y-3.5 ${
                    isOpen ? 'block' : 'hidden print:block'
                  }`}
                >
                  {paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className="text-sm sm:text-[15px] leading-[1.75] text-stone-700">
                      {para}
                    </p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 3: PLANET-IN-HOUSE DETAILED ANALYSIS (ALL 9 PLANETS)        */}
      {/* =================================================================== */}
      <section
        data-testid="patrika-panel-planets"
        className={`space-y-4 ${activeTab === 'planets' ? 'block' : 'hidden print:block print:pt-6'}`}
      >
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-stone-900">{t.navagrahaHeading}</h2>
          <p className="text-xs sm:text-sm text-stone-500">
            {lang === 'hi'
              ? `${person.firstHi}, आइए एक-एक करके आपकी कुंडली के सभी नौ ग्रहों का भाव-फल और उनका जीवन पर प्रभाव समझते हैं।`
              : `${person.firstEn}, let us walk gently through all nine planets in your chart and see how each one shapes your journey.`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {analysis.planetInHouse.map((item) => {
            const p = item.planet;
            const metaTags: string[] = [
              lang === 'hi' ? item.dignityHi : item.dignityEn,
              p.formattedDegree,
              lang === 'hi'
                ? `${p.nakshatra.hi} (चरण ${p.pada})`
                : `${p.nakshatra.en} (Pada ${p.pada})`,
            ];
            if (p.retrograde) metaTags.push(t.retrogradeLabel);
            if (p.combust) metaTags.push(t.combustLabel);

            return (
              <article
                key={p.key}
                data-testid={`planet-house-card-${p.key}`}
                className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-2.5 print-break-avoid"
              >
                <div className="pb-2.5 border-b border-stone-100">
                  <h3 className="text-base font-semibold text-stone-900">
                    {lang === 'hi' ? item.titleHi : item.titleEn}
                  </h3>
                  <div className="mt-1 text-xs text-stone-500 font-mono tabular-nums">
                    {metaTags.join(' · ')}
                  </div>
                </div>
                <p className="text-sm sm:text-[15px] leading-[1.7] text-stone-700">
                  {lang === 'hi' ? item.summaryHi : item.summaryEn}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 4: DOSHA & YOGA ANALYSIS                                    */}
      {/* =================================================================== */}
      <section
        data-testid="patrika-panel-dosha"
        className={`space-y-6 ${activeTab === 'dosha' ? 'block' : 'hidden print:block print:pt-6'}`}
      >
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-stone-900">{t.doshaYogaHeading}</h2>
          <div className="space-y-4">
            <DoshaCard dosha={analysis.manglikAnalysis} lang={lang} />
            <DoshaCard dosha={analysis.kaalsarpAnalysis} lang={lang} />
            <DoshaCard dosha={analysis.sadeSatiAnalysis} lang={lang} />
          </div>
        </div>

        {/* Shubh Yogas Card */}
        <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-4 print-break-avoid">
          <h3 className="text-lg font-semibold text-stone-900 pb-3 border-b border-stone-100">
            {t.shubhYogasHeading}
          </h3>
          <div className="divide-y divide-stone-100">
            {analysis.shubhYogas.map((yoga) => (
              <div key={yoga.id} className="py-3.5 first:pt-1 last:pb-0 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm sm:text-base font-semibold text-stone-900">
                    {lang === 'hi' ? yoga.nameHi : yoga.nameEn}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      yoga.present ? 'text-emerald-700' : 'text-stone-500'
                    }`}
                  >
                    {yoga.present ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{yoga.present ? t.yogaPresentLabel : t.yogaAbsentLabel}</span>
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-stone-600">
                  {lang === 'hi' ? yoga.detailHi : yoga.detailEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 5: VIMSHOTTARI MAHADASHA TIMELINE                           */}
      {/* =================================================================== */}
      <section
        data-testid="patrika-panel-dasha"
        className={`space-y-6 ${activeTab === 'dasha' ? 'block' : 'hidden print:block print:pt-6'}`}
      >
        <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-5 print-break-avoid">
          <div className="pb-3 border-b border-stone-100">
            <h2 className="text-xl font-semibold text-stone-900">{t.currentDashaTitle}</h2>
            <p className="text-xs text-stone-500 mt-1">
              {lang === 'hi'
                ? `जन्म नक्षत्र स्वामी: ${PLANETS[kundali.dasha.birthNakshatraLord].hi} · जन्म समय शेष दशा: ${kundali.dasha.balanceYearsAtBirth.toFixed(1)} वर्ष`
                : `Birth Nakshatra Lord: ${PLANETS[kundali.dasha.birthNakshatraLord].en} · Balance at Birth: ${kundali.dasha.balanceYearsAtBirth.toFixed(1)} years`}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FFF8F0] border border-orange-200/70 rounded-xl p-4 sm:p-5">
            <div>
              <div className="text-xs text-stone-500">{t.activeMahadashaLabel}</div>
              <div className="text-lg sm:text-xl font-semibold text-stone-900 mt-0.5">
                {lang === 'hi' ? `${mahaMeta.hi} महादशा` : `${mahaMeta.en} Mahadasha`}
              </div>
              <div className="text-xs font-mono tabular-nums text-[#C2410C] mt-1">
                {formatDashaDate(maha.startDate, lang)} – {formatDashaDate(maha.endDate, lang)}
              </div>
            </div>

            <div className="sm:border-l sm:border-orange-200/70 sm:pl-5">
              <div className="text-xs text-stone-500">{t.activeAntardashaLabel}</div>
              <div className="text-lg sm:text-xl font-semibold text-stone-900 mt-0.5">
                {lang === 'hi' ? `${antarMeta.hi} अंतर्दशा` : `${antarMeta.en} Antardasha`}
              </div>
              <div className="text-xs font-mono tabular-nums text-stone-600 mt-1">
                {formatDashaDate(antar.startDate, lang)} – {formatDashaDate(antar.endDate, lang)}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {(lang === 'hi' ? analysis.dashaDetailedHi : analysis.dashaDetailedEn).map((para, idx) => (
              <p key={idx} className="text-sm sm:text-[15px] leading-[1.75] text-stone-700">
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Full 9-Planet Vimshottari Mahadasha Timeline Table */}
        <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] print-break-avoid">
          <h3 className="text-base font-semibold text-stone-900 pb-3 border-b border-stone-100">
            {t.mahadashaTimelineLabel}
          </h3>
          <div className="overflow-x-auto -mx-5 sm:-mx-6 px-5 sm:px-6 mt-2">
            <table className="w-full text-left border-collapse min-w-[440px] text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-xs text-stone-500">
                  <th className="py-2.5 pr-3 font-medium">
                    {lang === 'hi' ? 'महादशा स्वामी' : 'Mahadasha Lord'}
                  </th>
                  <th className="py-2.5 px-3 font-medium">
                    {lang === 'hi' ? 'अवधि' : 'Duration'}
                  </th>
                  <th className="py-2.5 px-3 font-medium">
                    {lang === 'hi' ? 'आरंभ' : 'Start Date'}
                  </th>
                  <th className="py-2.5 pl-3 font-medium text-right">
                    {lang === 'hi' ? 'समाप्ति' : 'End Date'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {kundali.dasha.mahadashas.map((period) => {
                  const meta = PLANETS[period.lord];
                  return (
                    <tr
                      key={`${period.lord}-${period.startDate.getTime()}`}
                      className={
                        period.isCurrent
                          ? 'bg-[#FFF8F0] font-semibold text-[#C2410C]'
                          : 'text-stone-700'
                      }
                    >
                      <td className="py-3 pr-3 whitespace-nowrap">
                        {lang === 'hi' ? meta.hi : `${meta.en} (${meta.sanskrit})`}
                        {period.isCurrent && (
                          <span className="ml-2 text-xs font-semibold text-[#E65100]">
                            · {lang === 'hi' ? 'वर्तमान' : 'Running'}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-xs text-stone-500 whitespace-nowrap">
                        {period.durationYears.toFixed(1)} {lang === 'hi' ? 'वर्ष' : 'yrs'}
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums whitespace-nowrap">
                        {formatDashaDate(period.startDate, lang)}
                      </td>
                      <td className="py-3 pl-3 font-mono tabular-nums text-right whitespace-nowrap">
                        {formatDashaDate(period.endDate, lang)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* CHAPTER 6: VEDIC UPAY, BEEJ MANTRAS, DAANA & GEMSTONE SUGGESTIONS   */}
      {/* =================================================================== */}
      <section
        data-testid="patrika-panel-upay"
        className={`space-y-6 ${activeTab === 'upay' ? 'block' : 'hidden print:block print:pt-6'}`}
      >
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-stone-900">{t.upayHeading}</h2>
          <p className="text-xs sm:text-sm text-stone-500">
            {lang === 'hi'
              ? `${person.firstHi}, उपाय हमेशा श्रद्धा और सहजता से करने चाहिए—बिना किसी आडंबर के। आपकी कुंडली के लग्नेश, त्रिकोणेश और वर्तमान महादशा के अनुसार ये सरल वैदिक उपाय विशेष फलदायी रहेंगे।`
              : `${person.firstEn}, authentic remedies work best when practiced calmly and sincerely without stress. Here are the Vedic mantras, charity, gemstones, and daily habits best suited to your chart.`}
          </p>
        </div>

        {/* 1. Personalized Beej Mantras */}
        <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-4 print-break-avoid">
          <h3 className="text-base font-semibold text-stone-900 pb-3 border-b border-stone-100">
            {t.mantrasHeading}
          </h3>
          <div className="divide-y divide-stone-100">
            {analysis.upayPackage.mantras.map((m) => (
              <div key={m.planet} className="py-3.5 first:pt-1 last:pb-0 space-y-1">
                <div className="text-xs font-medium text-stone-500">
                  {lang === 'hi' ? m.reasonHi : m.reasonEn}
                </div>
                <div className="text-base sm:text-lg font-display font-semibold text-[#C2410C]">
                  {lang === 'hi' ? m.mantraHi : m.mantraEn}
                </div>
                <div className="text-xs text-stone-600">
                  {lang === 'hi' ? m.countHi : m.countEn}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Gemstone Suggestions (Lagna & Trikona Lords) */}
        <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-4 print-break-avoid">
          <h3 className="text-base font-semibold text-stone-900 pb-3 border-b border-stone-100">
            {t.gemstoneHeading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {analysis.upayPackage.gemstones.map((g) => (
              <div
                key={`${g.planet}-${g.roleEn}`}
                className="bg-[#FFFDF9] border border-orange-200/70 rounded-xl p-4 space-y-2.5"
              >
                <div className="text-xs font-semibold text-[#C2410C]">
                  {lang === 'hi' ? g.roleHi : g.roleEn}
                </div>
                <div className="text-base font-semibold text-stone-900">
                  {lang === 'hi' ? g.gemHi : g.gemEn}
                </div>
                <p className="text-xs leading-relaxed text-stone-600">
                  {lang === 'hi' ? g.benefitHi : g.benefitEn}
                </p>
                <dl className="pt-2 border-t border-orange-100 space-y-1 text-xs text-stone-600">
                  <div>
                    <strong className="text-stone-800">{t.gemSubstituteLabel}:</strong>{' '}
                    {lang === 'hi' ? g.substituteHi : g.substituteEn}
                  </div>
                  <div>
                    <strong className="text-stone-800">{t.gemMetalLabel}:</strong>{' '}
                    {lang === 'hi' ? g.metalHi : g.metalEn}
                  </div>
                  <div>
                    <strong className="text-stone-800">{t.gemFingerLabel}:</strong>{' '}
                    {lang === 'hi' ? g.fingerHi : g.fingerEn}
                  </div>
                  <div>
                    <strong className="text-stone-800">{t.gemDayLabel}:</strong>{' '}
                    {lang === 'hi' ? g.dayHi : g.dayEn}
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <p className="text-xs text-stone-500 pt-1">
            {lang === 'hi'
              ? 'नोट: कोई भी रत्न धारण करने से पूर्व शुद्धता की जाँच कराएं तथा विशेषतः नीलम या हीरा धारण करने से पहले 3 दिन का अनुकूलता परीक्षण अवश्य करें।'
              : 'Note: Always verify natural gemstone authenticity and conduct a brief trial period before wearing strong stones such as Blue Sapphire or Diamond.'}
          </p>
        </div>

        {/* 3. Daana (Charity) + 4. Daily Spiritual Remedies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-4 print-break-avoid">
            <h3 className="text-base font-semibold text-stone-900 pb-3 border-b border-stone-100">
              {t.daanaHeading}
            </h3>
            <ul className="divide-y divide-stone-100">
              {analysis.upayPackage.daana.map((d) => {
                const meta = PLANETS[d.planet];
                return (
                  <li key={d.planet} className="py-3 first:pt-1 last:pb-0 space-y-1">
                    <div className="text-sm font-semibold text-stone-900">
                      {lang === 'hi' ? `${meta.hi} दान · ${d.dayHi}` : `${meta.en} Daana · ${d.dayEn}`}
                    </div>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {lang === 'hi' ? d.itemsHi : d.itemsEn}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="bg-[#FFF8F0] border border-orange-200/70 rounded-2xl p-5 sm:p-6 space-y-4 print-break-avoid">
            <h3 className="text-base font-semibold text-stone-900 flex items-center gap-2 pb-3 border-b border-orange-200/60">
              <Sparkles className="w-4 h-4 text-[#E65100]" aria-hidden="true" />
              <span>{t.dailyUpayHeading}</span>
            </h3>
            <ol className="space-y-3.5">
              {analysis.upayPackage.dailyRemedies.map((remedy, idx) => (
                <li key={remedy.titleEn} className="space-y-1">
                  <div className="text-sm font-semibold text-stone-900">
                    {idx + 1}. {lang === 'hi' ? remedy.titleHi : remedy.titleEn}
                  </div>
                  <p className="text-sm leading-relaxed text-stone-700 pl-4">
                    {lang === 'hi' ? remedy.detailHi : remedy.detailEn}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Heartfelt Pandit Ji Closing Blessing (Ashirvachan) */}
        <div
          data-testid="pandit-blessing-box"
          className="bg-[#FFFDF8] border border-[#E6C79C] rounded-2xl p-5 sm:p-6 text-center space-y-1.5 print-break-avoid"
        >
          <div className="text-xs font-semibold text-[#B45309]">
            {lang === 'hi' ? '॥ आशीर्वचन ॥' : 'Pandit Ji’s Blessing'}
          </div>
          <p className="text-sm sm:text-[15px] leading-[1.75] text-stone-800 max-w-2xl mx-auto">
            {lang === 'hi' ? analysis.panditBlessingHi : analysis.panditBlessingEn}
          </p>
        </div>
      </section>
    </div>
  );
};
