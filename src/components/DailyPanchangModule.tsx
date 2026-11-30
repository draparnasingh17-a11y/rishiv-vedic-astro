import React, { useId, useMemo, useState } from 'react';
import { Clock, ShieldAlert, Sparkles, Sunrise, Sunset } from 'lucide-react';
import { calculateDailyPanchang, type GeoLocation } from '../astrology/vedicEngine';
import { getDefaultCity } from '../data/indianCities';
import type { Language, Translations } from '../i18n/translations';
import { CityLocationPicker } from './CityLocationPicker';

interface DailyPanchangModuleProps {
  lang: Language;
  t: Translations;
  engineVersion: number;
}

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const defaultCity = getDefaultCity();

export const DailyPanchangModule: React.FC<DailyPanchangModuleProps> = ({
  lang,
  t,
  engineVersion,
}) => {
  const idPrefix = useId();
  const [dateStr, setDateStr] = useState<string>(() => getTodayDateString());
  const [location, setLocation] = useState<GeoLocation>({
    cityName: defaultCity.name,
    cityNameHi: defaultCity.nameHi,
    lat: defaultCity.lat,
    lon: defaultCity.lon,
    tz: defaultCity.tz,
  });

  const panchang = useMemo(() => {
    const safeDate = /^\d{4}-\d{2}-\d{2}$/.test(dateStr) ? dateStr : getTodayDateString();
    return calculateDailyPanchang(safeDate, location);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateStr, location, engineVersion]);

  const pakshaText = panchang.tithi.paksha === 'Shukla' ? t.shuklaPaksha : t.krishnaPaksha;

  return (
    <section aria-labelledby={`${idPrefix}-heading`} className="space-y-6">
      <div className="space-y-1">
        <h1
          id={`${idPrefix}-heading`}
          className="text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight"
        >
          {t.panchangHeading}
        </h1>
        <p className="text-sm text-stone-600 max-w-2xl">{t.panchangDesc}</p>
      </div>

      {/* Controls Bar */}
      <div className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={`${idPrefix}-date`} className="block text-sm font-medium text-stone-800">
                {t.selectDate}
              </label>
              <button
                type="button"
                onClick={() => setDateStr(getTodayDateString())}
                className="text-xs font-medium text-[#E65100] hover:text-[#C2410C] py-1 px-1.5 rounded-md cursor-pointer whitespace-nowrap"
              >
                {t.todayBtn}
              </button>
            </div>
            <input
              id={`${idPrefix}-date`}
              type="date"
              value={dateStr}
              onChange={(e) => setDateStr(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-stone-300 rounded-xl text-sm font-mono tabular-nums text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100]"
            />
          </div>

          <div className="md:col-span-7">
            <CityLocationPicker
              label={t.selectCity}
              value={location}
              onChange={setLocation}
              lang={lang}
              t={t}
            />
          </div>
        </div>
      </div>

      {/* Hero Summary Strip: Vaar, Tithi & Paksha, Moon Sign */}
      <div className="bg-[#FFF8F0] border border-orange-200/70 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#C2410C]">
              {lang === 'hi' && panchang.location.cityNameHi
                ? panchang.location.cityNameHi
                : panchang.location.cityName}{' '}
              · <span className="font-mono tabular-nums">{panchang.dateStr}</span>
            </p>
            <h2 className="text-2xl font-semibold text-stone-900">
              {lang === 'hi'
                ? panchang.vaar.hi
                : `${panchang.vaar.vedicEn} (${panchang.vaar.en})`}
            </h2>
            <p className="text-sm text-stone-700">
              {pakshaText} ·{' '}
              <span className="font-semibold text-stone-900">
                {lang === 'hi' ? panchang.tithi.hi : panchang.tithi.en}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-orange-200/60">
            <div>
              <div className="text-xs text-stone-500">{t.moonSignLabel}</div>
              <div className="text-base font-semibold text-stone-900 mt-0.5">
                {lang === 'hi'
                  ? panchang.moonRashi.hi
                  : `${panchang.moonRashi.en} (${panchang.moonRashi.sanskrit})`}
              </div>
            </div>
            <div className="h-9 w-px bg-orange-200/80" aria-hidden="true" />
            <div>
              <div className="text-xs text-stone-500">{t.dayLordLabel}</div>
              <div className="text-base font-semibold text-stone-900 mt-0.5">
                {lang === 'hi' ? panchang.vaar.lordHi : panchang.vaar.lordEn}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Panchang Elements & Solar / Muhurat Timings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Five Panchang Limbs */}
        <div className="lg:col-span-6 bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)]">
          <h2 className="text-lg font-semibold text-stone-900 pb-4 border-b border-stone-100">
            {t.panchangElementsTitle}
          </h2>

          <dl className="divide-y divide-stone-100">
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-sm text-stone-500">{t.vaarLabel}</dt>
              <dd className="text-sm font-semibold text-stone-900 text-right">
                {lang === 'hi'
                  ? panchang.vaar.hi
                  : `${panchang.vaar.vedicEn} · ${panchang.vaar.en}`}
              </dd>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-sm text-stone-500">{t.tithiLabel}</dt>
              <dd className="text-sm font-semibold text-stone-900 text-right">
                {pakshaText} · {lang === 'hi' ? panchang.tithi.hi : panchang.tithi.en}
              </dd>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-sm text-stone-500">{t.nakshatraPadaLabel}</dt>
              <dd className="text-sm font-semibold text-stone-900 text-right">
                {lang === 'hi' ? panchang.nakshatra.hi : panchang.nakshatra.en} · {t.padaLabel}{' '}
                <span className="font-mono tabular-nums">{panchang.nakshatraPada}</span>
              </dd>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-sm text-stone-500">{t.yogaLabel}</dt>
              <dd className="text-sm font-semibold text-stone-900 text-right">
                {lang === 'hi' ? panchang.yoga.hi : panchang.yoga.en}
              </dd>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-sm text-stone-500">{t.karanaLabel}</dt>
              <dd className="text-sm font-semibold text-stone-900 text-right">
                {lang === 'hi' ? panchang.karana.hi : panchang.karana.en}
              </dd>
            </div>
          </dl>
        </div>

        {/* Sunrise, Sunset, Rahu Kaal, Abhijit Muhurat */}
        <div className="lg:col-span-6 space-y-4">
          {/* Sunrise & Sunset */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-stone-200/90 rounded-2xl p-5 shadow-[0_1px_3px_rgba(28,25,23,0.04)]">
              <div className="flex items-center gap-2 text-stone-500 text-xs font-medium">
                <Sunrise className="w-4 h-4 text-[#E65100]" aria-hidden="true" />
                <span>{t.sunriseLabel}</span>
              </div>
              <div
                data-testid="panchang-sunrise"
                className="mt-2.5 text-xl font-semibold font-mono tabular-nums text-stone-900"
              >
                {panchang.sunriseFormatted}
              </div>
            </div>

            <div className="bg-white border border-stone-200/90 rounded-2xl p-5 shadow-[0_1px_3px_rgba(28,25,23,0.04)]">
              <div className="flex items-center gap-2 text-stone-500 text-xs font-medium">
                <Sunset className="w-4 h-4 text-[#C68A1E]" aria-hidden="true" />
                <span>{t.sunsetLabel}</span>
              </div>
              <div
                data-testid="panchang-sunset"
                className="mt-2.5 text-xl font-semibold font-mono tabular-nums text-stone-900"
              >
                {panchang.sunsetFormatted}
              </div>
            </div>
          </div>

          {/* Abhijit Muhurat */}
          <div className="bg-white border border-emerald-200 rounded-2xl p-5 shadow-[0_1px_3px_rgba(28,25,23,0.04)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-emerald-800 text-sm font-semibold">
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.abhijitLabel}</span>
                </div>
                <p className="text-xs text-stone-500 mt-1">{t.abhijitNote}</p>
              </div>
              <span className="text-xs font-medium text-emerald-700 shrink-0">
                {lang === 'hi' ? 'शुभ मुहूर्त' : 'Auspicious'}
              </span>
            </div>
            <div
              data-testid="panchang-abhijit"
              className="mt-3 text-lg font-semibold font-mono tabular-nums text-stone-900 flex items-center gap-2"
            >
              <Clock className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              <span>{panchang.abhijitFormatted}</span>
            </div>
          </div>

          {/* Rahu Kaal */}
          <div className="bg-white border border-amber-300 rounded-2xl p-5 shadow-[0_1px_3px_rgba(28,25,23,0.04)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-amber-900 text-sm font-semibold">
                  <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                  <span>{t.rahuKaalLabel}</span>
                </div>
                <p className="text-xs text-stone-500 mt-1">{t.rahuKaalNote}</p>
              </div>
              <span className="text-xs font-medium text-amber-800 shrink-0">
                {lang === 'hi' ? 'अशुभ काल' : 'Caution'}
              </span>
            </div>
            <div
              data-testid="panchang-rahu-kaal"
              className="mt-3 text-lg font-semibold font-mono tabular-nums text-stone-900 flex items-center gap-2"
            >
              <Clock className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <span>{panchang.rahuKaalFormatted}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
