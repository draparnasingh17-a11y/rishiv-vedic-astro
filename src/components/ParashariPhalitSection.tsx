import React, { useMemo } from 'react';
import { AlertTriangle, CheckCircle2, Clock, Info, Sparkles } from 'lucide-react';
import { generateParashariAnalysis } from '../astrology/parashariRules';
import type { KundaliResult } from '../astrology/vedicEngine';
import { PLANETS } from '../data/vedicConstants';
import type { Language, Translations } from '../i18n/translations';

interface ParashariPhalitSectionProps {
  kundali: KundaliResult;
  lang: Language;
  t: Translations;
}

function formatDashaDate(date: Date, lang: Language): string {
  const year = date.getUTCFullYear();
  const monthIdx = date.getUTCMonth();
  const monthsHi = ['जन', 'फर', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'];
  const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${lang === 'hi' ? monthsHi[monthIdx] : monthsEn[monthIdx]} ${year}`;
}

export const ParashariPhalitSection: React.FC<ParashariPhalitSectionProps> = ({
  kundali,
  lang,
  t,
}) => {
  const analysis = useMemo(() => generateParashariAnalysis(kundali), [kundali]);
  const maha = kundali.dasha.currentMahadasha;
  const antar = kundali.dasha.currentAntardasha;
  const mahaMeta = PLANETS[maha.lord];
  const antarMeta = PLANETS[antar.lord];

  return (
    <div data-testid="parashari-phalit-section" className="space-y-6">
      {/* Section Header */}
      <div className="pt-2">
        <h2 className="text-xl sm:text-2xl font-semibold text-stone-900 tracking-tight">
          {t.detailedPhalitTitle}
        </h2>
        <p className="text-xs text-stone-500 mt-1">
          {lang === 'hi'
            ? `${kundali.lagnaRashi.hi} लग्न · ${kundali.moonRashi.hi} राशि · ${kundali.moonNakshatra.hi} नक्षत्र (चरण ${kundali.moonPada})`
            : `${kundali.lagnaRashi.sanskrit} Lagna · ${kundali.moonRashi.sanskrit} Rashi · ${kundali.moonNakshatra.en} (Pada ${kundali.moonPada})`}
        </p>
      </div>

      {/* 1 & 2: Lagna Phalit (Personality & Health) + Moon/Nakshatra Phalit */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-4">
          <h3 className="text-base font-semibold text-stone-900 pb-3 border-b border-stone-100">
            {t.lagnaPhalitTitle}
          </h3>
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold text-[#C2410C]">{t.personalityLabel}</h4>
            <p className="text-sm leading-relaxed text-stone-700">
              {lang === 'hi' ? analysis.lagnaPersonalityHi : analysis.lagnaPersonalityEn}
            </p>
          </div>
          <div className="pt-3 border-t border-stone-100 space-y-1.5">
            <h4 className="text-xs font-semibold text-[#C2410C]">{t.healthLabel}</h4>
            <p className="text-sm leading-relaxed text-stone-700">
              {lang === 'hi' ? analysis.lagnaHealthHi : analysis.lagnaHealthEn}
            </p>
          </div>
        </div>

        <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-4">
          <h3 className="text-base font-semibold text-stone-900 pb-3 border-b border-stone-100">
            {t.moonPhalitTitle}
          </h3>
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold text-[#C2410C]">{t.mindLabel}</h4>
            <p className="text-sm leading-relaxed text-stone-700">
              {lang === 'hi' ? analysis.moonMindHi : analysis.moonMindEn}
            </p>
          </div>
          <div className="pt-3 border-t border-stone-100 space-y-1.5">
            <h4 className="text-xs font-semibold text-[#C2410C]">{t.nakshatraEffectLabel}</h4>
            <p className="text-sm leading-relaxed text-stone-700">
              {lang === 'hi' ? analysis.nakshatraNatureHi : analysis.nakshatraNatureEn}
            </p>
          </div>
        </div>
      </div>

      {/* 3: Key Yogas & Manglik Dosha Check */}
      <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-4">
        <h3 className="text-base font-semibold text-stone-900 pb-3 border-b border-stone-100">
          {t.keyYogasTitle}
        </h3>
        <div className="divide-y divide-stone-100">
          {analysis.yogas.map((yoga) => {
            const isCaution = yoga.tone === 'caution';
            const isAuspicious = yoga.tone === 'auspicious';
            const statusText =
              yoga.id === 'manglik'
                ? yoga.present
                  ? t.manglikYes
                  : t.manglikNo
                : yoga.present
                  ? t.yogaPresentLabel
                  : t.yogaAbsentLabel;

            return (
              <div key={yoga.id} className="py-3.5 first:pt-1 last:pb-0 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-stone-900">
                    {lang === 'hi' ? yoga.nameHi : yoga.nameEn}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      isCaution
                        ? 'text-amber-800'
                        : isAuspicious
                          ? 'text-emerald-700'
                          : 'text-stone-500'
                    }`}
                  >
                    {isCaution ? (
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    ) : isAuspicious ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{statusText}</span>
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-stone-600">
                  {lang === 'hi' ? yoga.detailHi : yoga.detailEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4: Current Vimshottari Mahadasha & Timeline */}
      <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
          <h3 className="text-base font-semibold text-stone-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#E65100]" aria-hidden="true" />
            <span>{t.currentDashaTitle}</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FFF8F0] border border-orange-200/60 rounded-xl p-4">
          <div>
            <div className="text-xs text-stone-500">{t.activeMahadashaLabel}</div>
            <div className="text-lg font-semibold text-stone-900 mt-0.5">
              {lang === 'hi' ? `${mahaMeta.hi} महादशा` : `${mahaMeta.en} Mahadasha`}
            </div>
            <div className="text-xs font-mono tabular-nums text-[#C2410C] mt-0.5">
              {formatDashaDate(maha.startDate, lang)} – {formatDashaDate(maha.endDate, lang)}
            </div>
          </div>

          <div className="sm:border-l sm:border-orange-200/70 sm:pl-4">
            <div className="text-xs text-stone-500">{t.activeAntardashaLabel}</div>
            <div className="text-lg font-semibold text-stone-900 mt-0.5">
              {lang === 'hi' ? `${antarMeta.hi} अंतर्दशा` : `${antarMeta.en} Antardasha`}
            </div>
            <div className="text-xs font-mono tabular-nums text-stone-600 mt-0.5">
              {formatDashaDate(antar.startDate, lang)} – {formatDashaDate(antar.endDate, lang)}
            </div>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-stone-700">
          {lang === 'hi' ? analysis.dashaEffectHi : analysis.dashaEffectEn}
        </p>

        {/* Compact Vimshottari Mahadasha Sequence */}
        <div className="pt-2">
          <h4 className="text-xs font-semibold text-stone-500 mb-2.5">
            {t.mahadashaTimelineLabel}
          </h4>
          <div className="overflow-x-auto -mx-5 sm:-mx-6 px-5 sm:px-6">
            <table className="w-full text-left border-collapse min-w-[380px] text-xs">
              <thead>
                <tr className="border-b border-stone-200 text-stone-500">
                  <th className="py-2 pr-3 font-medium">
                    {lang === 'hi' ? 'महादशा स्वामी' : 'Mahadasha Lord'}
                  </th>
                  <th className="py-2 px-3 font-medium">
                    {lang === 'hi' ? 'आरंभ' : 'Start'}
                  </th>
                  <th className="py-2 pl-3 font-medium text-right">
                    {lang === 'hi' ? 'समाप्ति' : 'End'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {kundali.dasha.mahadashas.map((period) => {
                  const meta = PLANETS[period.lord];
                  return (
                    <tr
                      key={`${period.lord}-${period.startDate.getTime()}`}
                      className={period.isCurrent ? 'bg-[#FFF8F0] font-semibold text-[#C2410C]' : 'text-stone-700'}
                    >
                      <td className="py-2 pr-3 whitespace-nowrap">
                        {lang === 'hi' ? meta.hi : `${meta.en} (${meta.sanskrit})`}
                        {period.isCurrent && (
                          <span className="ml-2 text-[11px] font-medium text-[#E65100]">
                            · {lang === 'hi' ? 'वर्तमान' : 'Active'}
                          </span>
                        )}
                      </td>
                      <td className="py-2 px-3 font-mono tabular-nums whitespace-nowrap">
                        {formatDashaDate(period.startDate, lang)}
                      </td>
                      <td className="py-2 pl-3 font-mono tabular-nums text-right whitespace-nowrap">
                        {formatDashaDate(period.endDate, lang)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 5: Simple Vedic Remedies */}
      <div className="bg-[#FFF8F0] border border-orange-200/70 rounded-2xl p-5 sm:p-6 space-y-4">
        <h3 className="text-base font-semibold text-stone-900 flex items-center gap-2 pb-2 border-b border-orange-200/60">
          <Sparkles className="w-4 h-4 text-[#E65100]" aria-hidden="true" />
          <span>{t.vedicRemediesTitle}</span>
        </h3>
        <ol className="space-y-4">
          {analysis.remedies.map((remedy, idx) => (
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
  );
};
