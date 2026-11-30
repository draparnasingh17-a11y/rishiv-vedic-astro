import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { MapPin, Search, SlidersHorizontal, X } from 'lucide-react';
import { INDIAN_CITIES, searchCities, type CityOption } from '../data/indianCities';
import type { GeoLocation } from '../astrology/vedicEngine';
import type { Language, Translations } from '../i18n/translations';

interface CityLocationPickerProps {
  label: string;
  value: GeoLocation;
  onChange: (loc: GeoLocation) => void;
  lang: Language;
  t: Translations;
  latError?: string;
  lonError?: string;
}

export const CityLocationPicker: React.FC<CityLocationPickerProps> = ({
  label,
  value,
  onChange,
  lang,
  t,
  latError,
  lonError,
}) => {
  const inputId = useId();
  const [manualMode, setManualMode] = useState(false);
  const [query, setQuery] = useState(
    lang === 'hi' && value.cityNameHi ? value.cityNameHi : value.cityName
  );
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Keep displayed input synced when language or external value changes
  useEffect(() => {
    if (!isOpen) {
      setQuery(lang === 'hi' && value.cityNameHi ? value.cityNameHi : value.cityName);
    }
  }, [lang, value.cityName, value.cityNameHi, isOpen]);

  // Close dropdown on outside click
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  const filteredCities = useMemo(() => {
    const currentDisplay = lang === 'hi' && value.cityNameHi ? value.cityNameHi : value.cityName;
    if (query.trim() === currentDisplay) {
      return INDIAN_CITIES.slice(0, 40);
    }
    return searchCities(query).slice(0, 40);
  }, [query, lang, value.cityName, value.cityNameHi]);

  const handleSelectCity = (city: CityOption) => {
    onChange({
      cityName: city.name,
      cityNameHi: city.nameHi,
      lat: city.lat,
      lon: city.lon,
      tz: city.tz,
    });
    setQuery(lang === 'hi' ? city.nameHi : city.name);
    setIsOpen(false);
  };

  const handleManualField = (field: 'lat' | 'lon' | 'tz', raw: string) => {
    const parsed = parseFloat(raw);
    onChange({
      ...value,
      cityName: 'Custom Location',
      cityNameHi: 'कस्टम स्थान',
      [field]: Number.isNaN(parsed) ? 0 : parsed,
    });
  };

  return (
    <div ref={containerRef} className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={inputId} className="block text-sm font-medium text-stone-800">
          {label}
        </label>
        <button
          type="button"
          onClick={() => setManualMode((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E65100] hover:text-[#C2410C] py-1 px-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{manualMode ? t.useCityListToggle : t.manualCoordsToggle}</span>
        </button>
      </div>

      {!manualMode ? (
        <div className="relative">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={inputId}
              type="text"
              value={query}
              onFocus={() => setIsOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              placeholder={t.searchCityPlaceholder}
              autoComplete="off"
              aria-expanded={isOpen}
              aria-haspopup="listbox"
              className="w-full min-h-[44px] pl-10 pr-9 py-2.5 bg-white border border-stone-300 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100] transition-colors"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear city search"
                onClick={() => {
                  setQuery('');
                  setIsOpen(true);
                }}
                className="absolute right-1.5 w-9 h-9 flex items-center justify-center text-stone-400 hover:text-stone-700 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="mt-1.5 text-xs text-stone-500 font-mono tabular-nums">
            {value.lat.toFixed(4)}°N · {value.lon.toFixed(4)}°E · UTC+{value.tz.toFixed(1)}
          </p>

          {isOpen && (
            <div
              role="listbox"
              aria-label={`${label} options`}
              className="absolute z-50 mt-1.5 w-full max-h-64 overflow-y-auto bg-white border border-stone-200 rounded-xl shadow-lg divide-y divide-stone-100"
            >
              {filteredCities.length === 0 ? (
                <div className="px-4 py-3 text-sm text-stone-500">
                  {lang === 'hi'
                    ? 'कोई शहर नहीं मिला। अक्षांश/देशांतर स्वयं लिखें।'
                    : 'No matching city found. Use manual coordinates above.'}
                </div>
              ) : (
                filteredCities.map((city) => {
                  const selected =
                    Math.abs(city.lat - value.lat) < 0.001 && Math.abs(city.lon - value.lon) < 0.001;
                  return (
                    <button
                      key={city.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => handleSelectCity(city)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-left flex items-center justify-between gap-2 hover:bg-[#FFF8F0] transition-colors cursor-pointer ${
                        selected ? 'bg-[#FFF8F0] text-[#E65100]' : 'text-stone-800'
                      }`}
                    >
                      <div className="min-w-0 flex items-center gap-2">
                        <MapPin
                          className={`w-3.5 h-3.5 shrink-0 ${
                            selected ? 'text-[#E65100]' : 'text-stone-400'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="truncate">
                          <span className="text-sm font-medium">
                            {lang === 'hi' ? city.nameHi : city.name}
                          </span>
                          <span className="text-xs text-stone-500 ml-1.5">
                            {lang === 'hi' ? city.stateHi : city.state}
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono tabular-nums text-stone-400 shrink-0">
                        {city.lat.toFixed(2)}°, {city.lon.toFixed(2)}°
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2.5 pt-0.5">
          <div>
            <label htmlFor={`${inputId}-lat`} className="block text-xs text-stone-600 mb-1">
              {t.latitude}
            </label>
            <input
              id={`${inputId}-lat`}
              type="number"
              step="0.0001"
              value={value.lat}
              onChange={(e) => handleManualField('lat', e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 bg-white border border-stone-300 rounded-xl text-sm font-mono tabular-nums text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100]"
            />
            {latError && <p className="mt-1 text-xs text-red-600">{latError}</p>}
          </div>
          <div>
            <label htmlFor={`${inputId}-lon`} className="block text-xs text-stone-600 mb-1">
              {t.longitude}
            </label>
            <input
              id={`${inputId}-lon`}
              type="number"
              step="0.0001"
              value={value.lon}
              onChange={(e) => handleManualField('lon', e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 bg-white border border-stone-300 rounded-xl text-sm font-mono tabular-nums text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100]"
            />
            {lonError && <p className="mt-1 text-xs text-red-600">{lonError}</p>}
          </div>
          <div>
            <label htmlFor={`${inputId}-tz`} className="block text-xs text-stone-600 mb-1">
              {t.timezone}
            </label>
            <input
              id={`${inputId}-tz`}
              type="number"
              step="0.5"
              min="-12"
              max="14"
              value={value.tz}
              onChange={(e) => handleManualField('tz', e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 bg-white border border-stone-300 rounded-xl text-sm font-mono tabular-nums text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#FF6F00]/25 focus:border-[#E65100]"
            />
          </div>
        </div>
      )}
    </div>
  );
};
