import {
  CalculationFlag,
  HouseSystem,
  LunarPoint,
  Planet,
  SiderealMode,
  SwissEphemeris,
} from '@swisseph/browser';
import wasmUrl from '@swisseph/browser/dist/swisseph.wasm?url';
import type { PlanetKey } from '../data/vedicConstants';

export interface SwissEphemerisAdapter {
  readonly engine: 'swisseph';
  getAyanamsa(date: Date): number;
  getSiderealPlanet(key: PlanetKey, date: Date): { longitude: number; speed: number };
  getSiderealHouses(
    date: Date,
    lat: number,
    lon: number
  ): {
    lagna: number;
    mc: number;
    porphyryCusps: number[]; // 12 sidereal Bhava Madhyas (index 0..11 for House 1..12)
  };
}

let cachedAdapter: SwissEphemerisAdapter | null = null;
let initPromise: Promise<SwissEphemerisAdapter | null> | null = null;

function norm360(deg: number): number {
  const v = deg % 360;
  return v < 0 ? v + 360 : v;
}

const PLANET_TO_SWE: Record<Exclude<PlanetKey, 'Ke'>, Planet | LunarPoint> = {
  Su: Planet.Sun,
  Mo: Planet.Moon,
  Ma: Planet.Mars,
  Me: Planet.Mercury,
  Ju: Planet.Jupiter,
  Ve: Planet.Venus,
  Sa: Planet.Saturn,
  Ra: LunarPoint.TrueNode,
};

/**
 * Initializes @swisseph/browser WASM in the browser with Lahiri (Chitrapaksha) Ayanamsa.
 * If WebAssembly fails in any restricted browser/WebView, resolves safely to null so
 * vedicEngine automatically falls back to astronomy-engine with zero errors.
 */
export async function initSwissEphemeris(): Promise<SwissEphemerisAdapter | null> {
  if (cachedAdapter) return cachedAdapter;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      if (typeof WebAssembly === 'undefined') {
        return null;
      }
      const swe = new SwissEphemeris();
      await swe.init(wasmUrl);
      swe.setSiderealMode(SiderealMode.Lahiri);

      const flags =
        CalculationFlag.MoshierEphemeris |
        CalculationFlag.Sidereal |
        CalculationFlag.Speed;

      const adapter: SwissEphemerisAdapter = {
        engine: 'swisseph',
        getAyanamsa(date: Date): number {
          const jd = swe.dateToJulianDay(date);
          return swe.getAyanamsa(jd);
        },
        getSiderealPlanet(key: PlanetKey, date: Date): { longitude: number; speed: number } {
          const jd = swe.dateToJulianDay(date);
          if (key === 'Ke') {
            const rahu = swe.calculatePosition(jd, LunarPoint.TrueNode, flags);
            return {
              longitude: norm360(rahu.longitude + 180),
              speed: rahu.longitudeSpeed,
            };
          }
          const pos = swe.calculatePosition(jd, PLANET_TO_SWE[key], flags);
          return {
            longitude: norm360(pos.longitude),
            speed: pos.longitudeSpeed,
          };
        },
        getSiderealHouses(date: Date, lat: number, lon: number) {
          const jd = swe.dateToJulianDay(date);
          const ayanamsa = swe.getAyanamsa(jd);
          const h = swe.calculateHouses(jd, lat, lon, HouseSystem.Porphyrius);
          const lagna = norm360(h.ascendant - ayanamsa);
          const mc = norm360(h.mc - ayanamsa);
          // Swiss Ephemeris cusps array is 1-indexed (1..12) or 0-indexed depending on build;
          // normalize safely by inspecting length (13 => indices 1..12, 12 => indices 0..11)
          const rawCusps: number[] =
            h.cusps.length >= 13
              ? Array.from({ length: 12 }, (_, i) => h.cusps[i + 1])
              : Array.from({ length: 12 }, (_, i) => h.cusps[i]);
          const porphyryCusps = rawCusps.map((c) => norm360(c - ayanamsa));
          return { lagna, mc, porphyryCusps };
        },
      };

      cachedAdapter = adapter;
      return adapter;
    } catch {
      return null;
    }
  })();

  return initPromise;
}

export function getSwissEphemerisAdapter(): SwissEphemerisAdapter | null {
  return cachedAdapter;
}
