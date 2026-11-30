import React, { useEffect, useId, useMemo, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import {
  calculateJanamKundali,
  type BirthDetails,
  type GeoLocation,
  type KundaliResult,
  type VedicHouseSystem,
} from '../astrology/vedicEngine';
import { getDefaultCity } from '../data/indianCities';
import type { Language, Translations } from '../i18n/translations';
import { CityLocationPicker } from './CityLocationPicker';
import { ResultTopBar } from './ResultTopBar';
import { SampoornaPatrikaView } from './SampoornaPatrikaView';

interface JanamKundaliModuleProps {
  lang: Language;
  onToggleLang: () => void;
  t: Translations;
  engineVersion: number;
  onResultViewChange?: (inResultView: boolean) => void;
  onKundaliCalculated?: (data: { kundali: KundaliResult; details: BirthDetails }) => void;
  onOpenChat?: () => void;
}

const defaultCity = getDefaultCity();

const DEFAULT_LOCATION: GeoLocation = {
  cityName: defaultCity.name,
  cityNameHi: defaultCity.nameHi,
  lat: defaultCity.lat,
  lon: defaultCity.lon,
  tz: defaultCity.tz,
};

export const JanamKundaliModule: React.FC<JanamKundaliModuleProps> = ({
  lang,
  onToggleLang,
  t,
  engineVersion,
  onResultViewChange,
  onKundaliCalculated,
  onOpenChat,
}) => {
  const formId = useId();
  const [name, setName] = useState('');
  const [date, setDate] = useState('1996-05-15');
  const [hour, setHour] = useState('07');
  const [minute, setMinute] = useState('30');
  const [ampm, setAmpm] = useState<'AM' | 'PM'>('AM');
  const [houseSystem, setHouseSystem] = useState<VedicHouseSystem>('whole-sign');
  const [location, setLocation] = useState<GeoLocation>(DEFAULT_LOCATION);

  // Form-First flow: results remain hidden until user explicitly submits the form
  const [submittedDetails, setSubmittedDetails] = useState<BirthDetails | null>(null);

  const [errors, setErrors] = useState<{
    name?: string;
    date?: string;
    time?: string;
    lat?: string;
    lon?: string;
  }>({});

  const inResultView = submittedDetails !== null;

  useEffect(() => {
    onResultViewChange?.(inResultView);
    return () => {
      onResultViewChange?.(false);
    };
  }, [inResultView, onResultViewChange]);

  // Recomputes automatically when submittedDetails or Swiss Ephemeris engineVersion updates
  const result = useMemo(
    () => (submittedDetails ? calculateJanamKundali(submittedDetails) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [submittedDetails, engineVersion]
  );

  useEffect(() => {
    if (result && submittedDetails) {
      onKundaliCalculated?.({ kundali: result, details: submittedDetails });
    }
  }, [result, submittedDetails, onKundaliCalculated]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (!name.trim()) {
      nextErrors.name = t.errNameRequired;
    }
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      nextErrors.date = t.errDateRequired;
    }
    const h = Number(hour);
    const m = Number(minute);
    if (!Number.isInteger(h) || h < 1 || h > 12 || !Number.isInteger(m) || m < 0 || m > 59) {
      nextErrors.time = t.errTimeInvalid;
    }
    if (Number.isNaN(location.lat) || location.lat < -66 || location.lat > 66) {
      nextErrors.lat = t.errLatInvalid;
    }
    if (Number.isNaN(location.lon) || location.lon < -180 || location.lon > 180) {
      nextErrors.lon = t.errLonInvalid;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmittedDetails({
      name: name.trim(),
      date,
      hour: h,
      minute: m,
      ampm,
      houseSystem,
      location,
    });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleBackToForm = () => {
    setSubmittedDetails(null);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleReset = () => {
    setName('');
    setDate('1996-05-15');
    setHour('07');
    setMinute('30');
    setAmpm('AM');
    setHouseSystem('whole-sign');
    setLocation(DEFAULT_LOCATION);
    setErrors({});
  };

  // Dedicated Full-Screen "Sampoorna Janam Patrika" Result View
  if (result && submittedDetails) {
    return (
      <div className="min-h-screen bg-[#FAFAFA]">
        <ResultTopBar
          title={t.patrikaTitle}
          onBack={handleBackToForm}
          lang={lang}
          onToggleLang={onToggleLang}
          t={t}
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pt-7 md:pb-20">
          <SampoornaPatrikaView
            kundali={result}
            details={submittedDetails}
            lang={lang}
            t={t}
            onOpenChat={onOpenChat}
          />
        </div>
      </div>
    );
  }

  // Clean Form-First Initial View (NO sample charts or tables below)
  return (
    <section aria-labelledby={`${formId}-heading`} className="max-w-2xl mx-auto space-y-6">
      <div className="space-y-1.5 text-center sm:text-left">
        <h1
          id={`${formId}-heading`}
          className="text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight"
        >
          {t.kundaliHeading}
        </h1>
        <p className="text-sm text-stone-600">{t.kundaliDesc}</p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        data-testid="kundali-input-form"
        className="bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-7 space-y-5 shadow-[0_1px_4px_rgba(28,25,23,0.05)]"
      >
        {/* Full Name */}
        <div className="space-y-1.5">
          <label htmlFor={`${formId}-name`} className="block text-sm font-medium text-stone-800">
            {t.fullName}
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder={t.fullNamePlaceholder}
            aria-invalid={Boolean(errors.name)}
            className={`w-full min-h-[46px] px-3.5 py-2.5 bg-white border rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100] ${
              errors.name ? 'border-red-500' : 'border-stone-300'
            }`}
          />
          {errors.name && (
            <p role="alert" className="text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        {/* Date & Time Row on sm+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Date of Birth */}
          <div className="space-y-1.5">
            <label htmlFor={`${formId}-dob`} className="block text-sm font-medium text-stone-800">
              {t.dateOfBirth}
            </label>
            <input
              id={`${formId}-dob`}
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
              }}
              aria-invalid={Boolean(errors.date)}
              className={`w-full min-h-[46px] px-3.5 py-2.5 bg-white border rounded-xl text-sm font-mono tabular-nums text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100] ${
                errors.date ? 'border-red-500' : 'border-stone-300'
              }`}
            />
            {errors.date && (
              <p role="alert" className="text-xs text-red-600">
                {errors.date}
              </p>
            )}
          </div>

          {/* Time of Birth */}
          <div className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-800">{t.timeOfBirth}</span>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label htmlFor={`${formId}-hour`} className="sr-only">
                  Hour
                </label>
                <select
                  id={`${formId}-hour`}
                  value={hour}
                  onChange={(e) => setHour(e.target.value)}
                  className="w-full min-h-[46px] px-2.5 py-2 bg-white border border-stone-300 rounded-xl text-sm font-mono tabular-nums text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100]"
                >
                  {Array.from({ length: 12 }, (_, i) => {
                    const val = String(i + 1).padStart(2, '0');
                    return (
                      <option key={val} value={val}>
                        {val}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label htmlFor={`${formId}-minute`} className="sr-only">
                  Minute
                </label>
                <select
                  id={`${formId}-minute`}
                  value={minute}
                  onChange={(e) => setMinute(e.target.value)}
                  className="w-full min-h-[46px] px-2.5 py-2 bg-white border border-stone-300 rounded-xl text-sm font-mono tabular-nums text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100]"
                >
                  {Array.from({ length: 60 }, (_, i) => {
                    const val = String(i).padStart(2, '0');
                    return (
                      <option key={val} value={val}>
                        {val}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div
                className="grid grid-cols-2 p-1 bg-stone-100 rounded-xl border border-stone-200"
                role="group"
                aria-label="AM or PM"
              >
                {(['AM', 'PM'] as const).map((period) => (
                  <button
                    key={period}
                    type="button"
                    onClick={() => setAmpm(period)}
                    aria-pressed={ampm === period}
                    className={`min-h-[36px] text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      ampm === period
                        ? 'bg-[#E65100] text-white shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>
            {errors.time && (
              <p role="alert" className="text-xs text-red-600">
                {errors.time}
              </p>
            )}
          </div>
        </div>

        {/* Birth Place */}
        <CityLocationPicker
          label={t.birthPlace}
          value={location}
          onChange={setLocation}
          lang={lang}
          t={t}
          latError={errors.lat}
          lonError={errors.lon}
        />

        {/* House System Switcher: Whole Sign / Sripati */}
        <div className="space-y-1.5">
          <span className="block text-sm font-medium text-stone-800">{t.houseSystemLabel}</span>
          <div
            className="grid grid-cols-2 p-1 bg-stone-100 rounded-xl border border-stone-200"
            role="group"
            aria-label={t.houseSystemLabel}
          >
            {(
              [
                { id: 'whole-sign', label: t.wholeSignLabel },
                { id: 'sripati', label: t.sripatiLabel },
              ] as const
            ).map((sys) => (
              <button
                key={sys.id}
                type="button"
                onClick={() => setHouseSystem(sys.id)}
                aria-pressed={houseSystem === sys.id}
                className={`min-h-[40px] px-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap truncate ${
                  houseSystem === sys.id
                    ? 'bg-white text-[#C2410C] shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {sys.label}
              </button>
            ))}
          </div>
        </div>

        {/* Submit & Reset Actions */}
        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            data-testid="generate-kundali-btn"
            className="flex-1 min-h-[50px] px-5 py-3 bg-[#E65100] hover:bg-[#C2410C] active:scale-[0.99] text-white text-sm sm:text-base font-semibold rounded-xl transition-all shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.generateKundali}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label={t.resetForm}
            className="min-h-[50px] px-4 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 text-sm font-medium rounded-xl transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{t.resetForm}</span>
          </button>
        </div>
      </form>
    </section>
  );
};
