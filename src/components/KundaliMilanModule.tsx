import React, { useEffect, useId, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, HeartHandshake } from 'lucide-react';
import { formatPanditName } from '../astrology/panditVoice';
import {
  calculateKundaliMilan,
  type BirthDetails,
  type GeoLocation,
  type MilanResult,
} from '../astrology/vedicEngine';
import { getDefaultCity, INDIAN_CITIES } from '../data/indianCities';
import type { Language, Translations } from '../i18n/translations';
import { CityLocationPicker } from './CityLocationPicker';
import { ResultTopBar } from './ResultTopBar';

interface KundaliMilanModuleProps {
  lang: Language;
  onToggleLang: () => void;
  t: Translations;
  engineVersion: number;
  onResultViewChange?: (inResultView: boolean) => void;
}

interface PersonFormState {
  name: string;
  date: string;
  hour: string;
  minute: string;
  ampm: 'AM' | 'PM';
  location: GeoLocation;
}

const varanasi = getDefaultCity();
const lucknow = INDIAN_CITIES.find((c) => c.id === 'lucknow') || varanasi;

const INITIAL_BOY: PersonFormState = {
  name: '',
  date: '1994-08-22',
  hour: '09',
  minute: '15',
  ampm: 'AM',
  location: {
    cityName: varanasi.name,
    cityNameHi: varanasi.nameHi,
    lat: varanasi.lat,
    lon: varanasi.lon,
    tz: varanasi.tz,
  },
};

const INITIAL_GIRL: PersonFormState = {
  name: '',
  date: '1996-02-14',
  hour: '06',
  minute: '45',
  ampm: 'PM',
  location: {
    cityName: lucknow.name,
    cityNameHi: lucknow.nameHi,
    lat: lucknow.lat,
    lon: lucknow.lon,
    tz: lucknow.tz,
  },
};

const BRAND_LOGO_URL = '/assets/aistudio/IMG-20261119-WA0003_6b248a8b.jpg';

function toBirthDetails(p: PersonFormState): BirthDetails {
  return {
    name: p.name.trim(),
    date: p.date,
    hour: Number(p.hour),
    minute: Number(p.minute),
    ampm: p.ampm,
    location: p.location,
  };
}

interface PersonFormCardProps {
  title: string;
  namePlaceholder: string;
  prefix: string;
  state: PersonFormState;
  onChange: (next: PersonFormState) => void;
  nameError?: string;
  dateError?: string;
  lang: Language;
  t: Translations;
}

const PersonFormCard: React.FC<PersonFormCardProps> = ({
  title,
  namePlaceholder,
  prefix,
  state,
  onChange,
  nameError,
  dateError,
  lang,
  t,
}) => {
  return (
    <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 space-y-4 shadow-[0_1px_3px_rgba(28,25,23,0.04)]">
      <h2 className="text-base font-semibold text-stone-900 pb-3 border-b border-stone-100">
        {title}
      </h2>

      {/* Name */}
      <div className="space-y-1.5">
        <label htmlFor={`${prefix}-name`} className="block text-sm font-medium text-stone-800">
          {t.fullName}
        </label>
        <input
          id={`${prefix}-name`}
          type="text"
          value={state.name}
          onChange={(e) => onChange({ ...state, name: e.target.value })}
          placeholder={namePlaceholder}
          aria-invalid={Boolean(nameError)}
          className={`w-full min-h-[44px] px-3.5 py-2.5 bg-white border rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100] ${
            nameError ? 'border-red-500' : 'border-stone-300'
          }`}
        />
        {nameError && (
          <p role="alert" className="text-xs text-red-600">
            {nameError}
          </p>
        )}
      </div>

      {/* Date */}
      <div className="space-y-1.5">
        <label htmlFor={`${prefix}-dob`} className="block text-sm font-medium text-stone-800">
          {t.dateOfBirth}
        </label>
        <input
          id={`${prefix}-dob`}
          type="date"
          value={state.date}
          onChange={(e) => onChange({ ...state, date: e.target.value })}
          aria-invalid={Boolean(dateError)}
          className={`w-full min-h-[44px] px-3.5 py-2.5 bg-white border rounded-xl text-sm font-mono tabular-nums text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100] ${
            dateError ? 'border-red-500' : 'border-stone-300'
          }`}
        />
        {dateError && (
          <p role="alert" className="text-xs text-red-600">
            {dateError}
          </p>
        )}
      </div>

      {/* Time */}
      <div className="space-y-1.5">
        <span className="block text-sm font-medium text-stone-800">{t.timeOfBirth}</span>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label htmlFor={`${prefix}-hour`} className="sr-only">
              Hour
            </label>
            <select
              id={`${prefix}-hour`}
              value={state.hour}
              onChange={(e) => onChange({ ...state, hour: e.target.value })}
              className="w-full min-h-[44px] px-3 py-2 bg-white border border-stone-300 rounded-xl text-sm font-mono tabular-nums text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100]"
            >
              {Array.from({ length: 12 }, (_, i) => {
                const v = String(i + 1).padStart(2, '0');
                return (
                  <option key={v} value={v}>
                    {v}
                  </option>
                );
              })}
            </select>
          </div>
          <div>
            <label htmlFor={`${prefix}-min`} className="sr-only">
              Minute
            </label>
            <select
              id={`${prefix}-min`}
              value={state.minute}
              onChange={(e) => onChange({ ...state, minute: e.target.value })}
              className="w-full min-h-[44px] px-3 py-2 bg-white border border-stone-300 rounded-xl text-sm font-mono tabular-nums text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100]"
            >
              {Array.from({ length: 60 }, (_, i) => {
                const v = String(i).padStart(2, '0');
                return (
                  <option key={v} value={v}>
                    {v}
                  </option>
                );
              })}
            </select>
          </div>
          <div className="grid grid-cols-2 p-1 bg-stone-100 rounded-xl border border-stone-200">
            {(['AM', 'PM'] as const).map((period) => (
              <button
                key={period}
                type="button"
                onClick={() => onChange({ ...state, ampm: period })}
                aria-pressed={state.ampm === period}
                className={`min-h-[36px] text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  state.ampm === period
                    ? 'bg-[#E65100] text-white'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Location */}
      <CityLocationPicker
        label={t.birthPlace}
        value={state.location}
        onChange={(loc) => onChange({ ...state, location: loc })}
        lang={lang}
        t={t}
      />
    </div>
  );
};

export const KundaliMilanModule: React.FC<KundaliMilanModuleProps> = ({
  lang,
  onToggleLang,
  t,
  engineVersion,
  onResultViewChange,
}) => {
  const idPrefix = useId();
  const [boy, setBoy] = useState<PersonFormState>(INITIAL_BOY);
  const [girl, setGirl] = useState<PersonFormState>(INITIAL_GIRL);

  // Form-First flow: results hidden until user submits both Boy & Girl details
  const [submittedPair, setSubmittedPair] = useState<{
    boy: BirthDetails;
    girl: BirthDetails;
  } | null>(null);

  const [errors, setErrors] = useState<{
    boyName?: string;
    boyDate?: string;
    girlName?: string;
    girlDate?: string;
  }>({});

  const inResultView = submittedPair !== null;

  useEffect(() => {
    onResultViewChange?.(inResultView);
    return () => {
      onResultViewChange?.(false);
    };
  }, [inResultView, onResultViewChange]);

  const milan = useMemo(
    () => (submittedPair ? calculateKundaliMilan(submittedPair.boy, submittedPair.girl) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [submittedPair, engineVersion]
  );

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (!boy.name.trim()) nextErrors.boyName = t.errBoyNameRequired;
    if (!boy.date) nextErrors.boyDate = t.errDateRequired;
    if (!girl.name.trim()) nextErrors.girlName = t.errGirlNameRequired;
    if (!girl.date) nextErrors.girlDate = t.errDateRequired;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmittedPair({
      boy: toBirthDetails(boy),
      girl: toBirthDetails(girl),
    });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleBackToForm = () => {
    setSubmittedPair(null);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  // Dedicated Full-Screen Kundali Milan Result View
  if (milan) {
    const pct = Math.min(100, Math.max(0, (milan.totalScore / 36) * 100));
    const verdictStyles: Record<MilanResult['verdictKey'], { bar: string; text: string }> = {
      excellent: { bar: 'bg-emerald-600', text: 'text-emerald-800' },
      good: { bar: 'bg-[#E65100]', text: 'text-[#C2410C]' },
      average: { bar: 'bg-amber-500', text: 'text-amber-800' },
      low: { bar: 'bg-red-600', text: 'text-red-700' },
    };
    const vStyle = verdictStyles[milan.verdictKey];

    const manglikNote =
      milan.manglikStatus === 'cancelled'
        ? t.manglikCancelledNote
        : milan.manglikStatus === 'mismatch'
          ? t.manglikMismatchNote
          : t.manglikClearNote;

    const boyAddressed = formatPanditName(milan.boy.name);
    const girlAddressed = formatPanditName(milan.girl.name);
    const panditMilanNoteHi =
      milan.verdictKey === 'excellent' || milan.verdictKey === 'good'
        ? `नमस्कार! ${boyAddressed.fullHi} और ${girlAddressed.fullHi} की जन्म पत्रिकाओं का अष्टकूट मिलान करने पर कुल ${milan.totalScore} / 36 गुण मिल रहे हैं, जो विवाह और सुखी गृहस्थ जीवन के लिए बहुत ही शुभ व मंगलकारी संकेत है। ईश्वर आप दोनों के भावी जीवन को प्रेम, समझदारी और समृद्धि से परिपूर्ण रखें।`
        : milan.verdictKey === 'average'
          ? `नमस्कार! ${boyAddressed.fullHi} और ${girlAddressed.fullHi} की कुंडलियों में ${milan.totalScore} / 36 गुण मिल रहे हैं—यह एक मध्यम किंतु स्वीकार्य मिलान है। विवाह का अंतिम निर्णय लेने से पहले नीचे दी गई अष्टकूट तालिका में नाड़ी, भकूट और मंगल स्थिति पर शांत मन से ध्यान देना समझदारी रहेगी।`
          : `नमस्कार! ${boyAddressed.fullHi} और ${girlAddressed.fullHi} के अष्टकूट मिलान में इस समय ${milan.totalScore} / 36 गुण प्राप्त हो रहे हैं, जो सामान्यतः कम माने जाते हैं। आगे बढ़ने से पहले किसी अनुभवी ज्योतिषाचार्य से दोनों के लग्न, सप्तम भाव और दशा का सूक्ष्म परीक्षण अवश्य करा लें।`;

    const panditMilanNoteEn =
      milan.verdictKey === 'excellent' || milan.verdictKey === 'good'
        ? `Namaskar! After carefully matching the horoscopes of ${boyAddressed.fullEn} and ${girlAddressed.fullEn}, the Ashtakoot score comes to ${milan.totalScore} / 36—a warm and auspicious foundation for a loving, harmonious marriage. May divine blessings grace your journey together.`
        : milan.verdictKey === 'average'
          ? `Namaskar! The horoscopes of ${boyAddressed.fullEn} and ${girlAddressed.fullEn} match at ${milan.totalScore} / 36—a moderate and workable compatibility. Before finalizing, reviewing Nadi, Bhakoot, and Mars placement carefully below will offer helpful clarity.`
          : `Namaskar! At ${milan.totalScore} / 36 points, the Ashtakoot score for ${boyAddressed.fullEn} and ${girlAddressed.fullEn} is on the lower side. Before moving ahead, it is wise to review both charts' 7th house, planetary strengths, and Dasha timing in detail with a senior astrologer.`;

    return (
      <div data-testid="milan-result-screen" className="min-h-screen bg-[#FAFAFA]">
        <ResultTopBar
          title={t.milanReportTitle}
          onBack={handleBackToForm}
          lang={lang}
          onToggleLang={onToggleLang}
          t={t}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-12 md:pt-7 md:pb-16 space-y-6">
          {/* Traditional Report Masthead */}
          <section className="bg-[#FFFDF8] border border-[#E6C79C] rounded-2xl p-5 sm:p-6 shadow-[0_1px_4px_rgba(194,65,12,0.06)] print-break-avoid">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={BRAND_LOGO_URL}
                  alt="RISHIV logo"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-xl object-contain bg-white border border-orange-200/80 p-1 shrink-0"
                />
                <div>
                  <div className="text-xs font-medium text-[#B45309]">
                    {lang === 'hi'
                      ? '॥ शुभ विवाह गुण मिलान ॥ · ऋषिव वैदिक ज्योतिष'
                      : 'Shubh Vivah Ashtakoot Milan · RISHIV Vedic Astrology'}
                  </div>
                  <h1 className="font-display text-xl sm:text-2xl font-bold text-[#1E1B4B] mt-0.5">
                    {milan.boy.name} & {milan.girl.name}
                  </h1>
                </div>
              </div>
              <div className="text-xs text-stone-600 sm:text-right space-y-0.5">
                <div>
                  {t.colBoy}: {lang === 'hi' ? milan.boy.moonRashi.hi : milan.boy.moonRashi.en} ·{' '}
                  {lang === 'hi' ? milan.boy.moonNakshatra.hi : milan.boy.moonNakshatra.en}
                </div>
                <div>
                  {t.colGirl}: {lang === 'hi' ? milan.girl.moonRashi.hi : milan.girl.moonRashi.en} ·{' '}
                  {lang === 'hi' ? milan.girl.moonNakshatra.hi : milan.girl.moonNakshatra.en}
                </div>
              </div>
            </div>

            {/* Pandit Ji's Personal Matchmaking Consultation Note */}
            <div
              data-testid="milan-pandit-note"
              className="mt-4 pt-4 border-t border-[#EFE0C6] space-y-1.5"
            >
              <div className="text-xs font-semibold text-[#B45309]">
                {lang === 'hi' ? 'पंडित जी का विवाह मिलान परामर्श' : "Pandit Ji's Matchmaking Guidance"}
              </div>
              <p className="text-sm sm:text-[15px] leading-[1.7] text-stone-700">
                {lang === 'hi' ? panditMilanNoteHi : panditMilanNoteEn}
              </p>
            </div>
          </section>

          {/* Results: Score Gauge + Manglik Dosha + 8-Koota Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Total Score & Manglik Dosha */}
            <div className="lg:col-span-5 space-y-6">
              {/* Score Card */}
              <div
                data-testid="milan-score-card"
                className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-5 print-break-avoid"
              >
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold text-stone-900">{t.ashtakootScoreTitle}</h2>
                  <p className="text-xs text-stone-500">
                    {milan.boy.name} · {milan.girl.name}
                  </p>
                </div>

                <div className="flex items-baseline gap-2.5">
                  <span
                    data-testid="milan-total-score"
                    className="text-5xl font-bold font-mono tabular-nums text-stone-900"
                  >
                    {milan.totalScore}
                  </span>
                  <span className="text-lg font-mono tabular-nums text-stone-500 font-medium">
                    / 36
                  </span>
                  <span className="text-xs text-stone-500 font-medium ml-1">{t.outOf36}</span>
                </div>

                {/* Visual Progress Bar / Gauge */}
                <div className="space-y-2">
                  <div
                    className="w-full h-3 bg-stone-100 rounded-full overflow-hidden"
                    role="progressbar"
                    aria-valuenow={milan.totalScore}
                    aria-valuemin={0}
                    aria-valuemax={36}
                    aria-label={t.ashtakootScoreTitle}
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${vStyle.bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] font-mono tabular-nums text-stone-400">
                    <span>0</span>
                    <span>18</span>
                    <span>28</span>
                    <span>36</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 space-y-1">
                  <div className={`text-base font-semibold ${vStyle.text}`}>
                    {lang === 'hi' ? milan.verdictHi : milan.verdictEn}
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {lang === 'hi' ? milan.verdictDescHi : milan.verdictDescEn}
                  </p>
                </div>
              </div>

              {/* Manglik Dosha Check Card */}
              <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] space-y-4 print-break-avoid">
                <h2 className="text-lg font-semibold text-stone-900 pb-3 border-b border-stone-100">
                  {t.manglikCheckTitle}
                </h2>

                <div className="divide-y divide-stone-100">
                  {/* Boy Manglik row */}
                  <div className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-stone-900">{milan.boy.name}</div>
                      <div className="text-xs text-stone-500 mt-0.5">
                        {t.manglikHousePrefix} {milan.boyMarsHouse} ·{' '}
                        {lang === 'hi'
                          ? milan.boy.planets.find((p) => p.key === 'Ma')?.rashi.hi
                          : milan.boy.planets.find((p) => p.key === 'Ma')?.rashi.sanskrit}
                      </div>
                    </div>
                    <div
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                        milan.boyManglik ? 'text-amber-800' : 'text-emerald-700'
                      }`}
                    >
                      {milan.boyManglik ? (
                        <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{milan.boyManglik ? t.manglikYes : t.manglikNo}</span>
                    </div>
                  </div>

                  {/* Girl Manglik row */}
                  <div className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-stone-900">{milan.girl.name}</div>
                      <div className="text-xs text-stone-500 mt-0.5">
                        {t.manglikHousePrefix} {milan.girlMarsHouse} ·{' '}
                        {lang === 'hi'
                          ? milan.girl.planets.find((p) => p.key === 'Ma')?.rashi.hi
                          : milan.girl.planets.find((p) => p.key === 'Ma')?.rashi.sanskrit}
                      </div>
                    </div>
                    <div
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                        milan.girlManglik ? 'text-amber-800' : 'text-emerald-700'
                      }`}
                    >
                      {milan.girlManglik ? (
                        <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{milan.girlManglik ? t.manglikYes : t.manglikNo}</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed pt-2 border-t border-stone-100">
                  {manglikNote}
                </p>
              </div>
            </div>

            {/* Right: 8-Koota Breakdown Table */}
            <div className="lg:col-span-7 bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] print-break-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-stone-100">
                <h2 className="text-lg font-semibold text-stone-900">{t.kootaBreakdownTitle}</h2>
                <span className="text-xs text-stone-500">
                  {lang === 'hi'
                    ? `${milan.boy.moonNakshatra.hi} · ${milan.girl.moonNakshatra.hi}`
                    : `${milan.boy.moonNakshatra.en} · ${milan.girl.moonNakshatra.en}`}
                </span>
              </div>

              <div className="overflow-x-auto -mx-5 sm:-mx-6 px-5 sm:px-6 mt-2">
                <table className="w-full text-left border-collapse min-w-[440px]">
                  <thead>
                    <tr className="border-b border-stone-200 text-xs font-medium text-stone-500">
                      <th className="py-3 pr-3">{t.colKoota}</th>
                      <th className="py-3 px-3">{t.colBoy}</th>
                      <th className="py-3 px-3">{t.colGirl}</th>
                      <th className="py-3 pl-3 text-right">{t.colPoints}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-sm">
                    {milan.kootas.map((k) => (
                      <tr key={k.id} className="hover:bg-[#FFFDF9] transition-colors">
                        <td className="py-3 pr-3 font-medium text-stone-900 whitespace-nowrap">
                          {lang === 'hi' ? k.nameHi : k.nameEn}
                        </td>
                        <td className="py-3 px-3 text-stone-700 whitespace-nowrap">
                          {lang === 'hi' ? k.boyValueHi : k.boyValueEn}
                        </td>
                        <td className="py-3 px-3 text-stone-700 whitespace-nowrap">
                          {lang === 'hi' ? k.girlValueHi : k.girlValueEn}
                        </td>
                        <td className="py-3 pl-3 text-right font-mono tabular-nums whitespace-nowrap">
                          <span
                            className={`font-semibold ${
                              k.obtained === 0
                                ? 'text-red-700'
                                : k.obtained === k.max
                                  ? 'text-emerald-700'
                                  : 'text-stone-900'
                            }`}
                          >
                            {k.obtained}
                          </span>
                          <span className="text-stone-400"> / {k.max}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-stone-200 font-semibold text-stone-900">
                      <td colSpan={3} className="py-3.5 pr-3 text-sm">
                        {t.totalRow}
                      </td>
                      <td className="py-3.5 pl-3 text-right font-mono tabular-nums text-base text-[#E65100]">
                        {milan.totalScore} / 36
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Clean Form-First Initial View (NO default score or Koota table below)
  return (
    <section aria-labelledby={`${idPrefix}-heading`} className="space-y-6">
      <div className="space-y-1">
        <h1
          id={`${idPrefix}-heading`}
          className="text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight"
        >
          {t.milanHeading}
        </h1>
        <p className="text-sm text-stone-600 max-w-2xl">{t.milanDesc}</p>
      </div>

      {/* Input Form: Boy & Girl side-by-side on desktop */}
      <form
        onSubmit={handleCalculate}
        noValidate
        data-testid="milan-input-form"
        className="space-y-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PersonFormCard
            title={t.boyDetailsTitle}
            namePlaceholder={t.boyNamePlaceholder}
            prefix={`${idPrefix}-boy`}
            state={boy}
            onChange={(next) => {
              setBoy(next);
              if (errors.boyName && next.name.trim()) {
                setErrors((prev) => ({ ...prev, boyName: undefined }));
              }
            }}
            nameError={errors.boyName}
            dateError={errors.boyDate}
            lang={lang}
            t={t}
          />
          <PersonFormCard
            title={t.girlDetailsTitle}
            namePlaceholder={t.girlNamePlaceholder}
            prefix={`${idPrefix}-girl`}
            state={girl}
            onChange={(next) => {
              setGirl(next);
              if (errors.girlName && next.name.trim()) {
                setErrors((prev) => ({ ...prev, girlName: undefined }));
              }
            }}
            nameError={errors.girlName}
            dateError={errors.girlDate}
            lang={lang}
            t={t}
          />
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            data-testid="check-match-btn"
            className="w-full sm:w-auto min-w-[260px] min-h-[50px] px-8 py-3 bg-[#E65100] hover:bg-[#C2410C] active:scale-[0.99] text-white text-sm sm:text-base font-semibold rounded-xl transition-all shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
            <span>{t.checkMatchBtn}</span>
          </button>
        </div>
      </form>
    </section>
  );
};
