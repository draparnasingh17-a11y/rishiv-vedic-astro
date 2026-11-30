import * as AstronomyPkg from 'astronomy-engine';
import {
  KARANA_NAMES,
  NAKSHATRAS,
  PLANETS,
  RASHIS,
  TITHI_NAMES,
  VAAR_NAMES,
  YOGA_NAMES,
  type GanaType,
  type NadiType,
  type NakshatraInfo,
  type PlanetKey,
  type RashiInfo,
} from '../data/vedicConstants';

// Prefer window.Astronomy loaded from jsDelivr CDN in browser; fall back seamlessly to bundled module
function getAstronomy(): typeof AstronomyPkg {
  const globalAstro = (globalThis as unknown as { Astronomy?: typeof AstronomyPkg }).Astronomy;
  if (globalAstro && typeof globalAstro.MakeTime === 'function') {
    return globalAstro;
  }
  return AstronomyPkg;
}

export interface EphemerisAdapter {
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
    porphyryCusps: number[];
  };
}

let activeEphemeris: EphemerisAdapter | null = null;

export function setActiveEphemerisAdapter(adapter: EphemerisAdapter | null): void {
  activeEphemeris = adapter;
}

export function getActiveEngineName(): 'swisseph' | 'astronomy-engine' {
  return activeEphemeris ? 'swisseph' : 'astronomy-engine';
}

export type VedicHouseSystem = 'whole-sign' | 'sripati';

export interface GeoLocation {
  cityName: string;
  cityNameHi?: string;
  lat: number;
  lon: number;
  tz: number; // Hours offset from UTC, e.g. 5.5 for IST
}

export interface BirthDetails {
  name: string;
  date: string; // YYYY-MM-DD
  hour: number; // 1..12
  minute: number; // 0..59
  ampm: 'AM' | 'PM';
  location: GeoLocation;
  houseSystem?: VedicHouseSystem;
}

export interface PlanetPosition {
  key: PlanetKey;
  longitude: number; // Sidereal 0..360
  rashi: RashiInfo;
  degreeInSign: number; // 0..30
  formattedDegree: string;
  nakshatra: NakshatraInfo;
  pada: number; // 1..4
  house: number; // 1..12 (per selected house system)
  wholeSignHouse: number; // 1..12
  sripatiHouse: number; // 1..12
  d9Rashi: RashiInfo;
  d9House: number; // 1..12 in Navamsha chart
  moonHouse: number; // 1..12 from Chandra Rashi (Moon Chart)
  retrograde: boolean;
  combust: boolean;
}

export interface TithiInfo {
  index: number; // 0..29
  number: number; // 1..15
  paksha: 'Shukla' | 'Krishna';
  en: string;
  hi: string;
}

export interface ChartHouseSlot {
  houseNumber: number; // 1..12
  rashiNumber: number; // 1..12
  rashi: RashiInfo;
  planets: PlanetPosition[];
}

export interface AvakhadaInfo {
  varnaEn: string;
  varnaHi: string;
  vashyaEn: string;
  vashyaHi: string;
  gana: GanaType;
  ganaHi: string;
  nadi: NadiType;
  nadiHi: string;
  yoniEn: string;
  yoniHi: string;
  payaEn: string;
  payaHi: string;
  luckyGemEn: string;
  luckyGemHi: string;
  luckyColorEn: string;
  luckyColorHi: string;
  luckyNumbers: string;
  luckyDaysEn: string;
  luckyDaysHi: string;
}

export interface KaalsarpInfo {
  present: boolean;
  partial: boolean;
  typeEn: string;
  typeHi: string;
  rahuHouse: number;
  ketuHouse: number;
  planetsOutside: PlanetKey[];
}

export interface SadeSatiInfo {
  isActive: boolean;
  isDhaiya: boolean;
  phase: 'none' | 'rising' | 'peak' | 'setting' | 'dhaiya-4' | 'dhaiya-8';
  phaseLabelEn: string;
  phaseLabelHi: string;
  transitSaturnRashi: RashiInfo;
  houseFromMoon: number;
}

export interface DashaPeriod {
  lord: PlanetKey;
  startDate: Date;
  endDate: Date;
  durationYears: number;
  isCurrent: boolean;
}

export interface VimshottariDashaInfo {
  birthNakshatraLord: PlanetKey;
  balanceYearsAtBirth: number;
  mahadashas: DashaPeriod[];
  currentMahadasha: DashaPeriod;
  currentAntardasha: DashaPeriod;
}

export interface KundaliResult {
  name: string;
  birthUtc: Date;
  location: GeoLocation;
  engineUsed: 'swisseph' | 'astronomy-engine';
  houseSystem: VedicHouseSystem;
  ayanamsa: number;
  formattedAyanamsa: string;
  lagnaLongitude: number;
  lagnaRashi: RashiInfo;
  lagnaDegree: string;
  moonRashi: RashiInfo;
  moonNakshatra: NakshatraInfo;
  moonPada: number;
  tithi: TithiInfo;
  avakhada: AvakhadaInfo;
  planets: PlanetPosition[];
  houses: ChartHouseSlot[]; // D1 Lagna Chart houses (1..12)
  navamshaLagnaRashi: RashiInfo;
  navamshaHouses: ChartHouseSlot[]; // D9 Navamsha Chart houses (1..12)
  moonHouses: ChartHouseSlot[]; // Chandra Kundali houses (1..12 from Moon)
  dasha: VimshottariDashaInfo;
  kaalsarp: KaalsarpInfo;
  sadeSati: SadeSatiInfo;
  isManglik: boolean;
  isChandraManglik: boolean;
  marsHouse: number;
  marsHouseFromMoon: number;
}

export interface PanchangResult {
  dateStr: string;
  location: GeoLocation;
  engineUsed: 'swisseph' | 'astronomy-engine';
  vaar: (typeof VAAR_NAMES)[number];
  tithi: TithiInfo;
  nakshatra: NakshatraInfo;
  nakshatraPada: number;
  yoga: { index: number; en: string; hi: string };
  karana: { key: string; en: string; hi: string };
  sunrise: Date;
  sunset: Date;
  sunriseFormatted: string;
  sunsetFormatted: string;
  rahuKaalStart: Date;
  rahuKaalEnd: Date;
  rahuKaalFormatted: string;
  abhijitStart: Date;
  abhijitEnd: Date;
  abhijitFormatted: string;
  moonRashi: RashiInfo;
  ayanamsa: number;
}

export interface KootaItem {
  id: 'varna' | 'vashya' | 'tara' | 'yoni' | 'maitri' | 'gana' | 'bhakoot' | 'nadi';
  nameEn: string;
  nameHi: string;
  boyValueEn: string;
  boyValueHi: string;
  girlValueEn: string;
  girlValueHi: string;
  obtained: number;
  max: number;
}

export interface MilanResult {
  boy: KundaliResult;
  girl: KundaliResult;
  kootas: KootaItem[];
  totalScore: number;
  maxScore: 36;
  verdictKey: 'excellent' | 'good' | 'average' | 'low';
  verdictEn: string;
  verdictHi: string;
  verdictDescEn: string;
  verdictDescHi: string;
  boyManglik: boolean;
  girlManglik: boolean;
  boyMarsHouse: number;
  girlMarsHouse: number;
  manglikStatus: 'clear' | 'cancelled' | 'mismatch';
}

export const MANGLIK_HOUSES = new Set([1, 2, 4, 7, 8, 12]);

export const GANA_HI: Record<GanaType, string> = {
  Deva: 'देव',
  Manushya: 'मनुष्य',
  Rakshasa: 'राक्षस',
};

export const NADI_HI: Record<NadiType, string> = {
  Adi: 'आदि',
  Madhya: 'मध्य',
  Antya: 'अन्त्य',
};

export function normalizeAngle(deg: number): number {
  const res = deg % 360;
  return res < 0 ? res + 360 : res;
}

export function formatDegreesDMS(deg: number): string {
  const normalized = Math.abs(deg);
  const d = Math.floor(normalized);
  const mFloat = (normalized - d) * 60;
  const m = Math.floor(mFloat);
  const s = Math.round((mFloat - m) * 60);
  if (s === 60) {
    return `${d}° ${String(m + 1).padStart(2, '0')}' 00"`;
  }
  return `${d}° ${String(m).padStart(2, '0')}' ${String(s).padStart(2, '0')}"`;
}

export function formatLocalTime(date: Date, tzHours: number): string {
  const localMs = date.getTime() + tzHours * 3600 * 1000;
  const local = new Date(localMs);
  let hours = local.getUTCHours();
  const minutes = local.getUTCMinutes();
  const period = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  if (hours === 0) hours = 12;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
}

export function parseLocalDateTimeToUtc(
  dateStr: string,
  hour12: number,
  minute: number,
  ampm: 'AM' | 'PM',
  tzHours: number
): Date {
  const [yearStr, monthStr, dayStr] = dateStr.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  let hour24 = hour12 % 12;
  if (ampm === 'PM') hour24 += 12;

  const utcMs = Date.UTC(year, month - 1, day, hour24, minute, 0) - tzHours * 3600 * 1000;
  return new Date(utcMs);
}

/**
 * Standard Lahiri (Chitrapaksha) Ayanamsa in degrees for a given UTC Date.
 * Uses Swiss Ephemeris when initialized, with exact IAU/Indian Ephemeris fallback.
 */
export function calculateLahiriAyanamsa(date: Date): number {
  if (activeEphemeris) {
    return activeEphemeris.getAyanamsa(date);
  }
  const jd = date.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0;
  return 23.85709233 + 1.39697128 * T + 0.0003086 * T * T;
}

/**
 * True (Osculating) Ascending Lunar Node in Tropical Ecliptic of Date (Meeus Ch. 47).
 * Used in astronomy-engine fallback so True Rahu/Ketu matches Swiss Ephemeris TrueNode closely.
 */
function calculateTrueNodeTropicalFallback(date: Date): number {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0;
  const deg2rad = Math.PI / 180;

  const omegaMean = normalizeAngle(
    125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + (T * T * T) / 467441 - (T * T * T * T) / 60616000
  );
  // Fundamental lunar/solar arguments (Meeus)
  const D = normalizeAngle(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
  const M = normalizeAngle(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
  const Mp = normalizeAngle(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
  const F = normalizeAngle(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T);

  // Principal osculating node periodic corrections (degrees)
  const corr =
    -1.4979 * Math.sin(2 * (D - F) * deg2rad) -
    0.1500 * Math.sin(M * deg2rad) -
    0.1226 * Math.sin(2 * D * deg2rad) +
    0.1176 * Math.sin(2 * F * deg2rad) -
    0.0801 * Math.sin(2 * (Mp - F) * deg2rad);

  return normalizeAngle(omegaMean + corr);
}

/**
 * Computes apparent tropical ecliptic longitude (of date) via astronomy-engine fallback.
 */
function getTropicalLongitudeFallback(body: PlanetKey, date: Date): number {
  const Astro = getAstronomy();
  const time = Astro.MakeTime(date);

  if (body === 'Su') {
    return normalizeAngle(Astro.SunPosition(time).elon);
  }
  if (body === 'Mo') {
    return normalizeAngle(Astro.EclipticGeoMoon(time).lon);
  }
  if (body === 'Ra' || body === 'Ke') {
    const trueRahu = calculateTrueNodeTropicalFallback(date);
    return body === 'Ra' ? trueRahu : normalizeAngle(trueRahu + 180);
  }

  const bodyMap: Record<Exclude<PlanetKey, 'Su' | 'Mo' | 'Ra' | 'Ke'>, AstronomyPkg.Body> = {
    Ma: Astro.Body.Mars,
    Me: Astro.Body.Mercury,
    Ju: Astro.Body.Jupiter,
    Ve: Astro.Body.Venus,
    Sa: Astro.Body.Saturn,
  };

  const geoVecEqj = Astro.GeoVector(bodyMap[body], time, true);
  const rot = Astro.Rotation_EQJ_ECT(time);
  const ectVec = Astro.RotateVector(rot, geoVecEqj);
  const lonRad = Math.atan2(ectVec.y, ectVec.x);
  return normalizeAngle((lonRad * 180) / Math.PI);
}

/**
 * Computes sidereal planet longitude & retrograde flag using Swiss Ephemeris when available,
 * otherwise astronomy-engine + Lahiri Ayanamsa.
 */
function getSiderealPlanetPosition(
  body: PlanetKey,
  date: Date,
  ayanamsa: number
): { longitude: number; retrograde: boolean } {
  if (activeEphemeris) {
    const pos = activeEphemeris.getSiderealPlanet(body, date);
    return {
      longitude: normalizeAngle(pos.longitude),
      retrograde: body === 'Ra' || body === 'Ke' ? true : pos.speed < 0,
    };
  }

  const tropLon = getTropicalLongitudeFallback(body, date);
  const sidLon = normalizeAngle(tropLon - ayanamsa);
  if (body === 'Ra' || body === 'Ke') {
    return { longitude: sidLon, retrograde: true };
  }
  if (body === 'Su' || body === 'Mo') {
    return { longitude: sidLon, retrograde: false };
  }

  const dtNext = new Date(date.getTime() + 3600 * 1000);
  const nextAyan = calculateLahiriAyanamsa(dtNext);
  const nextSid = normalizeAngle(getTropicalLongitudeFallback(body, dtNext) - nextAyan);
  let delta = nextSid - sidLon;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  return { longitude: sidLon, retrograde: delta < 0 };
}

/**
 * Computes tropical Ascendant (Lagna) longitude in degrees (0..360) via spherical astronomy.
 */
export function calculateTropicalAscendant(date: Date, latDeg: number, lonDeg: number): number {
  const Astro = getAstronomy();
  const time = Astro.MakeTime(date);
  const gastHours = Astro.SiderealTime(time);
  const lstDeg = normalizeAngle(gastHours * 15 + lonDeg);
  const lstRad = (lstDeg * Math.PI) / 180;
  const latRad = (latDeg * Math.PI) / 180;

  const tilt = Astro.e_tilt(time);
  const oblRad = (tilt.tobl * Math.PI) / 180;

  const y = Math.cos(lstRad);
  const x = -(Math.sin(lstRad) * Math.cos(oblRad) + Math.tan(latRad) * Math.sin(oblRad));
  const ascRad = Math.atan2(y, x);
  return normalizeAngle((ascRad * 180) / Math.PI);
}

/**
 * Computes Tropical Midheaven (MC) longitude in degrees (0..360) for Porphyry / Sripati houses.
 */
function calculateTropicalMcFallback(date: Date, lonDeg: number): number {
  const Astro = getAstronomy();
  const time = Astro.MakeTime(date);
  const gastHours = Astro.SiderealTime(time);
  const lstDeg = normalizeAngle(gastHours * 15 + lonDeg);
  const lstRad = (lstDeg * Math.PI) / 180;
  const oblRad = (Astro.e_tilt(time).tobl * Math.PI) / 180;

  const mcRad = Math.atan2(Math.sin(lstRad), Math.cos(lstRad) * Math.cos(oblRad));
  return normalizeAngle((mcRad * 180) / Math.PI);
}

/**
 * Computes 12 Porphyry / Sripati Bhava Madhyas from sidereal Ascendant and MC.
 */
function buildPorphyryMidpoints(lagnaSid: number, mcSid: number): number[] {
  const icSid = normalizeAngle(mcSid + 180);
  const descSid = normalizeAngle(lagnaSid + 180);

  const arc1to4 = normalizeAngle(icSid - lagnaSid);
  const arc4to7 = normalizeAngle(descSid - icSid);
  const arc7to10 = normalizeAngle(mcSid - descSid);
  const arc10to1 = normalizeAngle(lagnaSid - mcSid);

  return [
    lagnaSid, // H1
    normalizeAngle(lagnaSid + arc1to4 / 3), // H2
    normalizeAngle(lagnaSid + (2 * arc1to4) / 3), // H3
    icSid, // H4
    normalizeAngle(icSid + arc4to7 / 3), // H5
    normalizeAngle(icSid + (2 * arc4to7) / 3), // H6
    descSid, // H7
    normalizeAngle(descSid + arc7to10 / 3), // H8
    normalizeAngle(descSid + (2 * arc7to10) / 3), // H9
    mcSid, // H10
    normalizeAngle(mcSid + arc10to1 / 3), // H11
    normalizeAngle(mcSid + (2 * arc10to1) / 3), // H12
  ];
}

/**
 * Determines which Sripati house (1..12) a sidereal longitude falls in,
 * given the 12 Bhava Madhyas (Porphyry cusps).
 */
export function getSripatiHouse(planetSidLon: number, bhavaMadhyas: number[]): number {
  const sandhis: number[] = [];
  for (let i = 0; i < 12; i++) {
    const prevMid = bhavaMadhyas[(i + 11) % 12];
    const currMid = bhavaMadhyas[i];
    const arc = normalizeAngle(currMid - prevMid);
    sandhis.push(normalizeAngle(prevMid + arc / 2));
  }

  for (let i = 0; i < 12; i++) {
    const start = sandhis[i];
    const end = sandhis[(i + 1) % 12];
    const span = normalizeAngle(end - start);
    const offset = normalizeAngle(planetSidLon - start);
    if (offset < span) {
      return i + 1;
    }
  }
  return 1;
}

/**
 * Classical Parashari Navamsha (D9) sign index (0..11) from any sidereal longitude (0..360).
 */
export function getNavamshaSignIndex(siderealLon: number): number {
  const norm = normalizeAngle(siderealLon);
  return Math.floor(norm / (30 / 9)) % 12;
}

export function getNakshatraAndPada(siderealLon: number): { nakshatra: NakshatraInfo; pada: number } {
  const norm = normalizeAngle(siderealLon);
  const nakSpan = 360 / 27;
  const padaSpan = 360 / 108;
  const idx = Math.floor(norm / nakSpan) % 27;
  const pada = (Math.floor((norm % nakSpan) / padaSpan) % 4) + 1;
  return { nakshatra: NAKSHATRAS[idx], pada };
}

export function getTithiFromLongitudes(sunLon: number, moonLon: number): TithiInfo {
  const diff = normalizeAngle(moonLon - sunLon);
  const index = Math.floor(diff / 12) % 30;
  const paksha: 'Shukla' | 'Krishna' = index < 15 ? 'Shukla' : 'Krishna';
  const number = (index % 15) + 1;
  let nameObj = TITHI_NAMES[number - 1];
  if (index === 14) nameObj = TITHI_NAMES[14]; // Purnima
  if (index === 29) nameObj = TITHI_NAMES[15]; // Amavasya
  return {
    index,
    number,
    paksha,
    en: nameObj.en,
    hi: nameObj.hi,
  };
}

// ---------- Vimshottari Mahadasha & Antardasha ----------

const VIMSHOTTARI_ORDER: { lord: PlanetKey; years: number }[] = [
  { lord: 'Ke', years: 7 },
  { lord: 'Ve', years: 20 },
  { lord: 'Su', years: 6 },
  { lord: 'Mo', years: 10 },
  { lord: 'Ma', years: 7 },
  { lord: 'Ra', years: 18 },
  { lord: 'Ju', years: 16 },
  { lord: 'Sa', years: 19 },
  { lord: 'Me', years: 17 },
];

const MS_PER_YEAR = 365.2425 * 24 * 3600 * 1000;

export function calculateVimshottariDasha(
  moonSiderealLon: number,
  birthUtc: Date,
  referenceDate: Date = new Date()
): VimshottariDashaInfo {
  const norm = normalizeAngle(moonSiderealLon);
  const nakSpan = 360 / 27;
  const nakIdx = Math.floor(norm / nakSpan) % 27;
  const fractionElapsed = (norm % nakSpan) / nakSpan;
  const fractionRemaining = 1 - fractionElapsed;

  const startLordIdx = nakIdx % 9;
  const birthLord = VIMSHOTTARI_ORDER[startLordIdx];
  const balanceYearsAtBirth = birthLord.years * fractionRemaining;

  // Build 120-year cycle starting from birth (with first Mahadasha remaining balance,
  // plus remaining portion at end if needed; compute actual start before birth for Antardasha accuracy)
  const firstFullStartMs = birthUtc.getTime() - birthLord.years * fractionElapsed * MS_PER_YEAR;
  const mahadashas: DashaPeriod[] = [];

  let cursorMs = birthUtc.getTime();
  for (let i = 0; i < 9; i++) {
    const entry = VIMSHOTTARI_ORDER[(startLordIdx + i) % 9];
    const durationYears = i === 0 ? balanceYearsAtBirth : entry.years;
    const endMs = cursorMs + durationYears * MS_PER_YEAR;
    const isCurrent = referenceDate.getTime() >= cursorMs && referenceDate.getTime() < endMs;
    mahadashas.push({
      lord: entry.lord,
      startDate: new Date(cursorMs),
      endDate: new Date(endMs),
      durationYears,
      isCurrent,
    });
    cursorMs = endMs;
  }

  // Fallback if referenceDate is outside 0..120 years from birth
  const currentIdx = mahadashas.findIndex((m) => m.isCurrent);
  const activeIdx = currentIdx >= 0 ? currentIdx : 0;
  if (currentIdx < 0) {
    mahadashas[0].isCurrent = true;
  }
  const currentMahadasha = mahadashas[activeIdx];

  // Calculate Antardashas inside the active Mahadasha's full span
  const activeLordOrderIdx = VIMSHOTTARI_ORDER.findIndex((e) => e.lord === currentMahadasha.lord);
  const fullMahaYears = VIMSHOTTARI_ORDER[activeLordOrderIdx].years;
  const mahaFullStartMs =
    activeIdx === 0 ? firstFullStartMs : currentMahadasha.startDate.getTime();

  let antarCursorMs = mahaFullStartMs;
  let currentAntardasha: DashaPeriod = {
    lord: currentMahadasha.lord,
    startDate: currentMahadasha.startDate,
    endDate: currentMahadasha.endDate,
    durationYears: currentMahadasha.durationYears,
    isCurrent: true,
  };

  for (let j = 0; j < 9; j++) {
    const subEntry = VIMSHOTTARI_ORDER[(activeLordOrderIdx + j) % 9];
    const subYears = (fullMahaYears * subEntry.years) / 120;
    const subEndMs = antarCursorMs + subYears * MS_PER_YEAR;
    if (referenceDate.getTime() >= antarCursorMs && referenceDate.getTime() < subEndMs) {
      currentAntardasha = {
        lord: subEntry.lord,
        startDate: new Date(Math.max(antarCursorMs, birthUtc.getTime())),
        endDate: new Date(subEndMs),
        durationYears: subYears,
        isCurrent: true,
      };
      break;
    }
    antarCursorMs = subEndMs;
  }

  return {
    birthNakshatraLord: birthLord.lord,
    balanceYearsAtBirth,
    mahadashas,
    currentMahadasha,
    currentAntardasha,
  };
}

// ---------- Avakhada & Ashtakoot Attributes ----------

export function getVarna(signIdx: number): { rank: number; en: string; hi: string } {
  if (signIdx === 3 || signIdx === 7 || signIdx === 11) {
    return { rank: 4, en: 'Brahmin', hi: 'ब्राह्मण' };
  }
  if (signIdx === 0 || signIdx === 4 || signIdx === 8) {
    return { rank: 3, en: 'Kshatriya', hi: 'क्षत्रिय' };
  }
  if (signIdx === 1 || signIdx === 5 || signIdx === 9) {
    return { rank: 2, en: 'Vaishya', hi: 'वैश्य' };
  }
  return { rank: 1, en: 'Shudra', hi: 'शूद्र' };
}

export function getVashya(signIdx: number, degInSign: number): { idx: number; en: string; hi: string } {
  if (signIdx === 0 || signIdx === 1 || (signIdx === 8 && degInSign >= 15) || (signIdx === 9 && degInSign < 15)) {
    return { idx: 0, en: 'Chatushpada', hi: 'चतुष्पद' };
  }
  if (signIdx === 2 || signIdx === 5 || signIdx === 6 || (signIdx === 8 && degInSign < 15) || signIdx === 10) {
    return { idx: 1, en: 'Manava', hi: 'मानव' };
  }
  if (signIdx === 3 || (signIdx === 9 && degInSign >= 15) || signIdx === 11) {
    return { idx: 2, en: 'Jalachara', hi: 'जलचर' };
  }
  if (signIdx === 4) {
    return { idx: 3, en: 'Vanachara', hi: 'वनचर' };
  }
  return { idx: 4, en: 'Keeta', hi: 'कीट' };
}

export function getPayaFromMoonHouse(moonHouse: number): { en: string; hi: string } {
  if ([1, 6, 11].includes(moonHouse)) {
    return { en: 'Swarna (Gold)', hi: 'स्वर्ण (सोना)' };
  }
  if ([2, 5, 9].includes(moonHouse)) {
    return { en: 'Rajat (Silver)', hi: 'रजत (चांदी)' };
  }
  if ([3, 7, 10].includes(moonHouse)) {
    return { en: 'Tamra (Copper)', hi: 'ताम्र (तांबा)' };
  }
  return { en: 'Loha (Iron)', hi: 'लोहा' };
}

const LAGNA_LORD_LUCKY: Record<
  Exclude<PlanetKey, 'Ra' | 'Ke'>,
  {
    gemEn: string;
    gemHi: string;
    colorEn: string;
    colorHi: string;
    numbers: string;
    daysEn: string;
    daysHi: string;
  }
> = {
  Su: {
    gemEn: 'Ruby (Manikya)',
    gemHi: 'माणिक्य (Ruby)',
    colorEn: 'Saffron, Gold, Crimson',
    colorHi: 'केसरिया, सुनहरा, लाल',
    numbers: '1, 4, 9',
    daysEn: 'Sunday, Tuesday',
    daysHi: 'रविवार, मंगलवार',
  },
  Mo: {
    gemEn: 'Natural Pearl (Moti)',
    gemHi: 'मोती (Pearl)',
    colorEn: 'Pearl White, Cream, Silver',
    colorHi: 'श्वेत, क्रीम, चांदी जैसा',
    numbers: '2, 7, 9',
    daysEn: 'Monday, Thursday',
    daysHi: 'सोमवार, गुरुवार',
  },
  Ma: {
    gemEn: 'Red Coral (Moonga)',
    gemHi: 'मूंगा (Red Coral)',
    colorEn: 'Coral Red, Saffron, Rust',
    colorHi: 'लाल, केसरिया, सिंदूरी',
    numbers: '9, 1, 3',
    daysEn: 'Tuesday, Thursday, Sunday',
    daysHi: 'मंगलवार, गुरुवार, रविवार',
  },
  Me: {
    gemEn: 'Emerald (Panna)',
    gemHi: 'पन्ना (Emerald)',
    colorEn: 'Emerald Green, Mint, Cream',
    colorHi: 'हरा, हल्का हरा, क्रीम',
    numbers: '5, 3, 6',
    daysEn: 'Wednesday, Friday',
    daysHi: 'बुधवार, शुक्रवार',
  },
  Ju: {
    gemEn: 'Yellow Sapphire (Pukhraj)',
    gemHi: 'पुखराज (Yellow Sapphire)',
    colorEn: 'Saffron Yellow, Gold, Cream',
    colorHi: 'पीला, केसरिया, सुनहरा',
    numbers: '3, 1, 9',
    daysEn: 'Thursday, Sunday, Tuesday',
    daysHi: 'गुरुवार, रविवार, मंगलवार',
  },
  Ve: {
    gemEn: 'Diamond / White Opal (Heera / Opal)',
    gemHi: 'हीरा / ओपल (Diamond / Opal)',
    colorEn: 'Ivory White, Pastel Pink, Sky Blue',
    colorHi: 'सफेद, हल्का गुलाबी, आसमानी',
    numbers: '6, 5, 8',
    daysEn: 'Friday, Wednesday, Saturday',
    daysHi: 'शुक्रवार, बुधवार, शनिवार',
  },
  Sa: {
    gemEn: 'Blue Sapphire (Neelam)',
    gemHi: 'नीलम (Blue Sapphire)',
    colorEn: 'Royal Blue, Indigo, Charcoal',
    colorHi: 'नीला, जामुनी, गहरा स्लेटी',
    numbers: '8, 5, 6',
    daysEn: 'Saturday, Friday, Wednesday',
    daysHi: 'शनिवार, शुक्रवार, बुधवार',
  },
};

/**
 * Classical Surya Siddhanta / Parashari planetary combustion (Asta) check.
 */
export function isPlanetCombust(
  key: PlanetKey,
  planetSidLon: number,
  sunSidLon: number,
  retrograde: boolean
): boolean {
  if (key === 'Su' || key === 'Ra' || key === 'Ke') return false;
  let diff = Math.abs(normalizeAngle(planetSidLon) - normalizeAngle(sunSidLon));
  if (diff > 180) diff = 360 - diff;

  switch (key) {
    case 'Mo':
      return diff <= 12;
    case 'Ma':
      return diff <= 17;
    case 'Me':
      return diff <= (retrograde ? 12 : 14);
    case 'Ju':
      return diff <= 11;
    case 'Ve':
      return diff <= (retrograde ? 8 : 10);
    case 'Sa':
      return diff <= 15;
    default:
      return false;
  }
}

const KAALSARP_TYPES: { en: string; hi: string }[] = [
  { en: 'Anant Kaalsarp Yoga', hi: 'अनंत कालसर्प योग' },
  { en: 'Kulik Kaalsarp Yoga', hi: 'कुलिक कालसर्प योग' },
  { en: 'Vasuki Kaalsarp Yoga', hi: 'वासुकि कालसर्प योग' },
  { en: 'Shankhpal Kaalsarp Yoga', hi: 'शंखपाल कालसर्प योग' },
  { en: 'Padma Kaalsarp Yoga', hi: 'पद्म कालसर्प योग' },
  { en: 'Mahapadma Kaalsarp Yoga', hi: 'महापद्म कालसर्प योग' },
  { en: 'Takshak Kaalsarp Yoga', hi: 'तक्षक कालसर्प योग' },
  { en: 'Karkotak Kaalsarp Yoga', hi: 'कर्कोटक कालसर्प योग' },
  { en: 'Shankhachud Kaalsarp Yoga', hi: 'शंखचूड़ कालसर्प योग' },
  { en: 'Ghatak Kaalsarp Yoga', hi: 'घातक कालसर्प योग' },
  { en: 'Vishdhar Kaalsarp Yoga', hi: 'विषधर कालसर्प योग' },
  { en: 'Sheshnag Kaalsarp Yoga', hi: 'शेषनाग कालसर्प योग' },
];

/**
 * Checks whether all 7 visible planets are hemmed within one half of the Rahu–Ketu axis.
 */
export function checkKaalsarpDosha(planets: PlanetPosition[]): KaalsarpInfo {
  const rahu = planets.find((p) => p.key === 'Ra')!;
  const ketu = planets.find((p) => p.key === 'Ke')!;
  const visible = planets.filter((p) => p.key !== 'Ra' && p.key !== 'Ke');

  const rahuLon = normalizeAngle(rahu.longitude);
  // Arc 1: Rahu -> Ketu forward (0..180° ahead of Rahu)
  // Arc 2: Ketu -> Rahu forward (180..360° ahead of Rahu)
  const inArc1: PlanetKey[] = [];
  const inArc2: PlanetKey[] = [];

  for (const p of visible) {
    const offset = normalizeAngle(p.longitude - rahuLon);
    if (offset > 0 && offset < 180) {
      inArc1.push(p.key);
    } else if (offset > 180 && offset < 360) {
      inArc2.push(p.key);
    }
  }

  const allInOneHalf = inArc1.length === 0 || inArc2.length === 0;
  const partialHemmed = !allInOneHalf && (inArc1.length === 1 || inArc2.length === 1);
  const planetsOutside =
    allInOneHalf
      ? []
      : inArc1.length <= inArc2.length
        ? inArc1
        : inArc2;

  const typeInfo = KAALSARP_TYPES[(rahu.house - 1 + 12) % 12];
  return {
    present: allInOneHalf,
    partial: partialHemmed,
    typeEn: typeInfo.en,
    typeHi: typeInfo.hi,
    rahuHouse: rahu.house,
    ketuHouse: ketu.house,
    planetsOutside,
  };
}

/**
 * Computes current Shani Sade Sati / Dhaiya phase from Saturn's sidereal transit sign vs Natal Moon sign.
 */
export function calculateSadeSatiStatus(
  natalMoonSignIdx: number,
  referenceDate: Date = new Date()
): SadeSatiInfo {
  const refAyanamsa = calculateLahiriAyanamsa(referenceDate);
  const saturnTransit = getSiderealPlanetPosition('Sa', referenceDate, refAyanamsa);
  const satSignIdx = Math.floor(saturnTransit.longitude / 30) % 12;
  const transitSaturnRashi = RASHIS[satSignIdx];
  const houseFromMoon = ((satSignIdx - natalMoonSignIdx + 12) % 12) + 1;

  if (houseFromMoon === 12) {
    return {
      isActive: true,
      isDhaiya: false,
      phase: 'rising',
      phaseLabelEn: 'Active — 1st Phase (Rising / Udaya)',
      phaseLabelHi: 'सक्रिय — प्रथम चरण (उदय चरण)',
      transitSaturnRashi,
      houseFromMoon,
    };
  }
  if (houseFromMoon === 1) {
    return {
      isActive: true,
      isDhaiya: false,
      phase: 'peak',
      phaseLabelEn: 'Active — 2nd Phase (Peak / Shikhar)',
      phaseLabelHi: 'सक्रिय — द्वितीय चरण (शिखर चरण)',
      transitSaturnRashi,
      houseFromMoon,
    };
  }
  if (houseFromMoon === 2) {
    return {
      isActive: true,
      isDhaiya: false,
      phase: 'setting',
      phaseLabelEn: 'Active — 3rd Phase (Setting / Asta)',
      phaseLabelHi: 'सक्रिय — तृतीय चरण (अस्त चरण)',
      transitSaturnRashi,
      houseFromMoon,
    };
  }
  if (houseFromMoon === 4 || houseFromMoon === 8) {
    return {
      isActive: false,
      isDhaiya: true,
      phase: houseFromMoon === 4 ? 'dhaiya-4' : 'dhaiya-8',
      phaseLabelEn:
        houseFromMoon === 4
          ? 'No Sade Sati · Kantak Shani Dhaiya (4th from Moon)'
          : 'No Sade Sati · Ashtama Shani Dhaiya (8th from Moon)',
      phaseLabelHi:
        houseFromMoon === 4
          ? 'साढ़ेसाती नहीं · कंटक शनि ढैय्या (चंद्र से चतुर्थ)'
          : 'साढ़ेसाती नहीं · अष्टम शनि ढैय्या (चंद्र से अष्टम)',
      transitSaturnRashi,
      houseFromMoon,
    };
  }

  return {
    isActive: false,
    isDhaiya: false,
    phase: 'none',
    phaseLabelEn: 'Not Active (Free from Sade Sati)',
    phaseLabelHi: 'साढ़ेसाती नहीं है (शुभ गोचर स्थिति)',
    transitSaturnRashi,
    houseFromMoon,
  };
}

export function calculateJanamKundali(
  input: BirthDetails,
  referenceDate: Date = new Date()
): KundaliResult {
  const houseSystem: VedicHouseSystem = input.houseSystem ?? 'whole-sign';
  const birthUtc = parseLocalDateTimeToUtc(
    input.date,
    input.hour,
    input.minute,
    input.ampm,
    input.location.tz
  );
  const engineUsed = getActiveEngineName();
  const ayanamsa = calculateLahiriAyanamsa(birthUtc);

  let lagnaLongitude: number;
  let bhavaMadhyas: number[];

  if (activeEphemeris) {
    const h = activeEphemeris.getSiderealHouses(birthUtc, input.location.lat, input.location.lon);
    lagnaLongitude = h.lagna;
    bhavaMadhyas = h.porphyryCusps;
  } else {
    const tropicalAsc = calculateTropicalAscendant(birthUtc, input.location.lat, input.location.lon);
    const tropicalMc = calculateTropicalMcFallback(birthUtc, input.location.lon);
    lagnaLongitude = normalizeAngle(tropicalAsc - ayanamsa);
    const mcSid = normalizeAngle(tropicalMc - ayanamsa);
    bhavaMadhyas = buildPorphyryMidpoints(lagnaLongitude, mcSid);
  }

  const lagnaSignIdx = Math.floor(lagnaLongitude / 30) % 12;
  const lagnaRashi = RASHIS[lagnaSignIdx];
  const lagnaDegree = formatDegreesDMS(lagnaLongitude % 30);

  const navamshaLagnaSignIdx = getNavamshaSignIndex(lagnaLongitude);
  const navamshaLagnaRashi = RASHIS[navamshaLagnaSignIdx];

  const planetOrder: PlanetKey[] = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'Ra', 'Ke'];

  // Compute raw sidereal positions first so Sun & Moon longitudes are available for combustion & Moon chart
  const rawPositions = planetOrder.map((key) => ({
    key,
    ...getSiderealPlanetPosition(key, birthUtc, ayanamsa),
  }));
  const sunSidLon = rawPositions.find((p) => p.key === 'Su')!.longitude;
  const moonSidLon = rawPositions.find((p) => p.key === 'Mo')!.longitude;
  const moonSignIdx = Math.floor(moonSidLon / 30) % 12;

  const planets: PlanetPosition[] = rawPositions.map(({ key, longitude: sidLon, retrograde }) => {
    const signIdx = Math.floor(sidLon / 30) % 12;
    const degreeInSign = sidLon % 30;
    const { nakshatra, pada } = getNakshatraAndPada(sidLon);
    const wholeSignHouse = ((signIdx - lagnaSignIdx + 12) % 12) + 1;
    const sripatiHouse = getSripatiHouse(sidLon, bhavaMadhyas);
    const house = houseSystem === 'sripati' ? sripatiHouse : wholeSignHouse;

    const d9SignIdx = getNavamshaSignIndex(sidLon);
    const d9House = ((d9SignIdx - navamshaLagnaSignIdx + 12) % 12) + 1;
    const moonHouse = ((signIdx - moonSignIdx + 12) % 12) + 1;
    const combust = isPlanetCombust(key, sidLon, sunSidLon, retrograde);

    return {
      key,
      longitude: sidLon,
      rashi: RASHIS[signIdx],
      degreeInSign,
      formattedDegree: formatDegreesDMS(degreeInSign),
      nakshatra,
      pada,
      house,
      wholeSignHouse,
      sripatiHouse,
      d9Rashi: RASHIS[d9SignIdx],
      d9House,
      moonHouse,
      retrograde,
      combust,
    };
  });

  const sunPos = planets.find((p) => p.key === 'Su')!;
  const moonPos = planets.find((p) => p.key === 'Mo')!;
  const marsPos = planets.find((p) => p.key === 'Ma')!;
  const tithi = getTithiFromLongitudes(sunPos.longitude, moonPos.longitude);

  const varna = getVarna(moonPos.rashi.index);
  const vashya = getVashya(moonPos.rashi.index, moonPos.degreeInSign);
  const paya = getPayaFromMoonHouse(moonPos.wholeSignHouse);
  const lucky = LAGNA_LORD_LUCKY[lagnaRashi.lord as Exclude<PlanetKey, 'Ra' | 'Ke'>];

  const avakhada: AvakhadaInfo = {
    varnaEn: varna.en,
    varnaHi: varna.hi,
    vashyaEn: vashya.en,
    vashyaHi: vashya.hi,
    gana: moonPos.nakshatra.gana,
    ganaHi: GANA_HI[moonPos.nakshatra.gana],
    nadi: moonPos.nakshatra.nadi,
    nadiHi: NADI_HI[moonPos.nakshatra.nadi],
    yoniEn: moonPos.nakshatra.yoniEn,
    yoniHi: moonPos.nakshatra.yoniHi,
    payaEn: paya.en,
    payaHi: paya.hi,
    luckyGemEn: lucky.gemEn,
    luckyGemHi: lucky.gemHi,
    luckyColorEn: lucky.colorEn,
    luckyColorHi: lucky.colorHi,
    luckyNumbers: lucky.numbers,
    luckyDaysEn: lucky.daysEn,
    luckyDaysHi: lucky.daysHi,
  };

  const houses: ChartHouseSlot[] = Array.from({ length: 12 }, (_, idx) => {
    const houseNumber = idx + 1;
    const rashiIdx = (lagnaSignIdx + idx) % 12;
    return {
      houseNumber,
      rashiNumber: rashiIdx + 1,
      rashi: RASHIS[rashiIdx],
      planets: planets.filter((p) => p.house === houseNumber),
    };
  });

  const navamshaHouses: ChartHouseSlot[] = Array.from({ length: 12 }, (_, idx) => {
    const houseNumber = idx + 1;
    const rashiIdx = (navamshaLagnaSignIdx + idx) % 12;
    return {
      houseNumber,
      rashiNumber: rashiIdx + 1,
      rashi: RASHIS[rashiIdx],
      planets: planets.filter((p) => p.d9House === houseNumber),
    };
  });

  const moonHouses: ChartHouseSlot[] = Array.from({ length: 12 }, (_, idx) => {
    const houseNumber = idx + 1;
    const rashiIdx = (moonSignIdx + idx) % 12;
    return {
      houseNumber,
      rashiNumber: rashiIdx + 1,
      rashi: RASHIS[rashiIdx],
      planets: planets.filter((p) => p.moonHouse === houseNumber),
    };
  });

  const dasha = calculateVimshottariDasha(moonPos.longitude, birthUtc, referenceDate);
  const kaalsarp = checkKaalsarpDosha(planets);
  const sadeSati = calculateSadeSatiStatus(moonPos.rashi.index, referenceDate);
  const marsHouseFromMoon = ((marsPos.rashi.index - moonPos.rashi.index + 12) % 12) + 1;

  return {
    name: input.name.trim(),
    birthUtc,
    location: input.location,
    engineUsed,
    houseSystem,
    ayanamsa,
    formattedAyanamsa: formatDegreesDMS(ayanamsa),
    lagnaLongitude,
    lagnaRashi,
    lagnaDegree,
    moonRashi: moonPos.rashi,
    moonNakshatra: moonPos.nakshatra,
    moonPada: moonPos.pada,
    tithi,
    avakhada,
    planets,
    houses,
    navamshaLagnaRashi,
    navamshaHouses,
    moonHouses,
    dasha,
    kaalsarp,
    sadeSati,
    isManglik: MANGLIK_HOUSES.has(marsPos.house),
    isChandraManglik: MANGLIK_HOUSES.has(marsHouseFromMoon),
    marsHouse: marsPos.house,
    marsHouseFromMoon,
  };
}

/**
 * Daily Panchang for a date (YYYY-MM-DD) and location.
 */
export function calculateDailyPanchang(dateStr: string, location: GeoLocation): PanchangResult {
  const Astro = getAstronomy();
  const [year, month, day] = dateStr.split('-').map(Number);

  const startOfDayUtc = new Date(Date.UTC(year, month - 1, day, 0, 0, 0) - location.tz * 3600 * 1000);
  const observer = new Astro.Observer(location.lat, location.lon, 0);

  const sunriseResult = Astro.SearchRiseSet(Astro.Body.Sun, observer, +1, Astro.MakeTime(startOfDayUtc), 1);
  const sunrise = sunriseResult
    ? sunriseResult.date
    : new Date(startOfDayUtc.getTime() + 6 * 3600 * 1000);

  const sunsetResult = Astro.SearchRiseSet(Astro.Body.Sun, observer, -1, Astro.MakeTime(sunrise), 1);
  const sunset = sunsetResult
    ? sunsetResult.date
    : new Date(startOfDayUtc.getTime() + 18 * 3600 * 1000);

  const engineUsed = getActiveEngineName();
  const ayanamsa = calculateLahiriAyanamsa(sunrise);
  const sunSid = getSiderealPlanetPosition('Su', sunrise, ayanamsa).longitude;
  const moonSid = getSiderealPlanetPosition('Mo', sunrise, ayanamsa).longitude;

  const dayOfWeek = new Date(Date.UTC(year, month - 1, day, 12, 0, 0)).getUTCDay();
  const vaar = VAAR_NAMES[dayOfWeek];
  const tithi = getTithiFromLongitudes(sunSid, moonSid);
  const { nakshatra, pada: nakshatraPada } = getNakshatraAndPada(moonSid);

  const yogaIdx = Math.floor(normalizeAngle(sunSid + moonSid) / (360 / 27)) % 27;
  const yoga = { index: yogaIdx, ...YOGA_NAMES[yogaIdx] };

  const diff = normalizeAngle(moonSid - sunSid);
  const karanaNum = Math.floor(diff / 6) % 60;
  const movableKaranas = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Garaja', 'Vanija', 'Vishti'];
  let karanaKey = 'Bava';
  if (karanaNum === 0) karanaKey = 'Kimstughna';
  else if (karanaNum >= 1 && karanaNum <= 56) karanaKey = movableKaranas[(karanaNum - 1) % 7];
  else if (karanaNum === 57) karanaKey = 'Shakuni';
  else if (karanaNum === 58) karanaKey = 'Chatushpada';
  else karanaKey = 'Nagava';

  const karana = { key: karanaKey, ...KARANA_NAMES[karanaKey] };

  const rahuSegmentByDay = [7, 1, 6, 4, 5, 3, 2];
  const dayDurationMs = sunset.getTime() - sunrise.getTime();
  const segMs = dayDurationMs / 8;
  const rahuIdx = rahuSegmentByDay[dayOfWeek];
  const rahuKaalStart = new Date(sunrise.getTime() + rahuIdx * segMs);
  const rahuKaalEnd = new Date(sunrise.getTime() + (rahuIdx + 1) * segMs);

  const middayMs = (sunrise.getTime() + sunset.getTime()) / 2;
  const halfMuhurtaMs = dayDurationMs / 30;
  const abhijitStart = new Date(middayMs - halfMuhurtaMs);
  const abhijitEnd = new Date(middayMs + halfMuhurtaMs);

  const moonRashi = RASHIS[Math.floor(moonSid / 30) % 12];

  return {
    dateStr,
    location,
    engineUsed,
    vaar,
    tithi,
    nakshatra,
    nakshatraPada,
    yoga,
    karana,
    sunrise,
    sunset,
    sunriseFormatted: formatLocalTime(sunrise, location.tz),
    sunsetFormatted: formatLocalTime(sunset, location.tz),
    rahuKaalStart,
    rahuKaalEnd,
    rahuKaalFormatted: `${formatLocalTime(rahuKaalStart, location.tz)} – ${formatLocalTime(rahuKaalEnd, location.tz)}`,
    abhijitStart,
    abhijitEnd,
    abhijitFormatted: `${formatLocalTime(abhijitStart, location.tz)} – ${formatLocalTime(abhijitEnd, location.tz)}`,
    moonRashi,
    ayanamsa,
  };
}

// ---------- Ashtakoot 36-Gun Milan Helpers ----------

const VASHYA_MATRIX: number[][] = [
  [2, 1, 1, 0.5, 1],
  [1, 2, 0.5, 0, 1],
  [1, 0.5, 2, 1, 1],
  [0.5, 0, 1, 2, 0],
  [1, 1, 1, 0, 2],
];

const YONI_MATRIX: number[][] = [
  [4, 2, 2, 3, 2, 2, 2, 1, 0, 1, 3, 3, 2, 1],
  [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0],
  [2, 3, 4, 2, 1, 2, 1, 3, 3, 1, 2, 0, 3, 1],
  [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2],
  [2, 2, 1, 2, 4, 2, 1, 2, 2, 1, 0, 2, 1, 1],
  [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 3, 3, 2, 1],
  [2, 2, 1, 1, 1, 0, 4, 2, 2, 2, 2, 2, 1, 2],
  [1, 2, 3, 1, 2, 2, 2, 4, 3, 0, 3, 2, 2, 1],
  [0, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1],
  [1, 1, 1, 2, 1, 1, 2, 0, 1, 4, 1, 1, 2, 1],
  [3, 2, 2, 2, 0, 3, 2, 3, 2, 1, 4, 2, 2, 1],
  [3, 3, 0, 2, 2, 3, 2, 2, 2, 1, 2, 4, 3, 2],
  [2, 2, 3, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 2],
  [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 4],
];

type Relation = 'friend' | 'neutral' | 'enemy';

const PLANET_RELATIONS: Record<
  Exclude<PlanetKey, 'Ra' | 'Ke'>,
  { friends: PlanetKey[]; neutral: PlanetKey[]; enemy: PlanetKey[] }
> = {
  Su: { friends: ['Mo', 'Ma', 'Ju'], neutral: ['Me'], enemy: ['Ve', 'Sa'] },
  Mo: { friends: ['Su', 'Me'], neutral: ['Ma', 'Ju', 'Ve', 'Sa'], enemy: [] },
  Ma: { friends: ['Su', 'Mo', 'Ju'], neutral: ['Ve', 'Sa'], enemy: ['Me'] },
  Me: { friends: ['Su', 'Ve'], neutral: ['Ma', 'Ju', 'Sa'], enemy: ['Mo'] },
  Ju: { friends: ['Su', 'Mo', 'Ma'], neutral: ['Sa'], enemy: ['Me', 'Ve'] },
  Ve: { friends: ['Me', 'Sa'], neutral: ['Ma', 'Ju'], enemy: ['Su', 'Mo'] },
  Sa: { friends: ['Me', 'Ve'], neutral: ['Ju'], enemy: ['Su', 'Mo', 'Ma'] },
};

function getRelation(lordA: PlanetKey, lordB: PlanetKey): Relation {
  if (lordA === lordB) return 'friend';
  const rel = PLANET_RELATIONS[lordA as Exclude<PlanetKey, 'Ra' | 'Ke'>];
  if (rel.friends.includes(lordB)) return 'friend';
  if (rel.neutral.includes(lordB)) return 'neutral';
  return 'enemy';
}

function getGrahaMaitriScore(lordA: PlanetKey, lordB: PlanetKey): number {
  if (lordA === lordB) return 5;
  const r1 = getRelation(lordA, lordB);
  const r2 = getRelation(lordB, lordA);
  if (r1 === 'friend' && r2 === 'friend') return 5;
  if ((r1 === 'friend' && r2 === 'neutral') || (r1 === 'neutral' && r2 === 'friend')) return 4;
  if (r1 === 'neutral' && r2 === 'neutral') return 3;
  if ((r1 === 'friend' && r2 === 'enemy') || (r1 === 'enemy' && r2 === 'friend')) return 1;
  if ((r1 === 'neutral' && r2 === 'enemy') || (r1 === 'enemy' && r2 === 'neutral')) return 0.5;
  return 0;
}

function getGanaScore(boyGana: GanaType, girlGana: GanaType): number {
  if (boyGana === girlGana) return 6;
  if (boyGana === 'Deva' && girlGana === 'Manushya') return 6;
  if (boyGana === 'Manushya' && girlGana === 'Deva') return 5;
  if (boyGana === 'Rakshasa' && girlGana === 'Deva') return 1;
  return 0;
}

const TARA_NAMES_EN = [
  'Janma',
  'Sampat',
  'Vipat',
  'Kshema',
  'Pratyak',
  'Sadhana',
  'Naidhana',
  'Mitra',
  'Ati-Mitra',
];
const TARA_NAMES_HI = [
  'जन्म',
  'सम्पत',
  'विपत',
  'क्षेम',
  'प्रत्यरि',
  'साधक',
  'वध',
  'मित्र',
  'अतिमित्र',
];

export function calculateKundaliMilan(boyDetails: BirthDetails, girlDetails: BirthDetails): MilanResult {
  const boy = calculateJanamKundali(boyDetails);
  const girl = calculateJanamKundali(girlDetails);

  const boyMoon = boy.planets.find((p) => p.key === 'Mo')!;
  const girlMoon = girl.planets.find((p) => p.key === 'Mo')!;

  const boyVarna = getVarna(boyMoon.rashi.index);
  const girlVarna = getVarna(girlMoon.rashi.index);
  const varnaPts = boyVarna.rank >= girlVarna.rank ? 1 : 0;

  const boyVashya = getVashya(boyMoon.rashi.index, boyMoon.degreeInSign);
  const girlVashya = getVashya(girlMoon.rashi.index, girlMoon.degreeInSign);
  const vashyaPts = VASHYA_MATRIX[boyVashya.idx][girlVashya.idx];

  const boyFromGirl = ((boyMoon.nakshatra.index - girlMoon.nakshatra.index + 27) % 27) + 1;
  const girlFromBoy = ((girlMoon.nakshatra.index - boyMoon.nakshatra.index + 27) % 27) + 1;
  const remBoy = ((boyFromGirl - 1) % 9) + 1;
  const remGirl = ((girlFromBoy - 1) % 9) + 1;
  const badTara = (r: number) => r === 3 || r === 5 || r === 7;
  const taraPts = (!badTara(remBoy) ? 1.5 : 0) + (!badTara(remGirl) ? 1.5 : 0);

  const yoniPts = YONI_MATRIX[boyMoon.nakshatra.yoniIndex][girlMoon.nakshatra.yoniIndex];

  const boyLord = boyMoon.rashi.lord;
  const girlLord = girlMoon.rashi.lord;
  const maitriPts = getGrahaMaitriScore(boyLord, girlLord);

  const ganaPts = getGanaScore(boyMoon.nakshatra.gana, girlMoon.nakshatra.gana);

  const rashiRel = ((boyMoon.rashi.index - girlMoon.rashi.index + 12) % 12) + 1;
  const goodBhakoot = new Set([1, 3, 4, 7, 10, 11]);
  const bhakootPts = goodBhakoot.has(rashiRel) ? 7 : 0;

  const nadiPts = boyMoon.nakshatra.nadi !== girlMoon.nakshatra.nadi ? 8 : 0;

  const kootas: KootaItem[] = [
    {
      id: 'varna',
      nameEn: 'Varna',
      nameHi: 'वर्ण',
      boyValueEn: boyVarna.en,
      boyValueHi: boyVarna.hi,
      girlValueEn: girlVarna.en,
      girlValueHi: girlVarna.hi,
      obtained: varnaPts,
      max: 1,
    },
    {
      id: 'vashya',
      nameEn: 'Vashya',
      nameHi: 'वश्य',
      boyValueEn: boyVashya.en,
      boyValueHi: boyVashya.hi,
      girlValueEn: girlVashya.en,
      girlValueHi: girlVashya.hi,
      obtained: vashyaPts,
      max: 2,
    },
    {
      id: 'tara',
      nameEn: 'Tara',
      nameHi: 'तारा',
      boyValueEn: TARA_NAMES_EN[remBoy - 1],
      boyValueHi: TARA_NAMES_HI[remBoy - 1],
      girlValueEn: TARA_NAMES_EN[remGirl - 1],
      girlValueHi: TARA_NAMES_HI[remGirl - 1],
      obtained: taraPts,
      max: 3,
    },
    {
      id: 'yoni',
      nameEn: 'Yoni',
      nameHi: 'योनि',
      boyValueEn: boyMoon.nakshatra.yoniEn,
      boyValueHi: boyMoon.nakshatra.yoniHi,
      girlValueEn: girlMoon.nakshatra.yoniEn,
      girlValueHi: girlMoon.nakshatra.yoniHi,
      obtained: yoniPts,
      max: 4,
    },
    {
      id: 'maitri',
      nameEn: 'Graha Maitri',
      nameHi: 'ग्रह मैत्री',
      boyValueEn: PLANETS[boyLord].en,
      boyValueHi: PLANETS[boyLord].hi,
      girlValueEn: PLANETS[girlLord].en,
      girlValueHi: PLANETS[girlLord].hi,
      obtained: maitriPts,
      max: 5,
    },
    {
      id: 'gana',
      nameEn: 'Gana',
      nameHi: 'गण',
      boyValueEn: boyMoon.nakshatra.gana,
      boyValueHi: GANA_HI[boyMoon.nakshatra.gana],
      girlValueEn: girlMoon.nakshatra.gana,
      girlValueHi: GANA_HI[girlMoon.nakshatra.gana],
      obtained: ganaPts,
      max: 6,
    },
    {
      id: 'bhakoot',
      nameEn: 'Bhakoot',
      nameHi: 'भकूट',
      boyValueEn: boyMoon.rashi.sanskrit,
      boyValueHi: boyMoon.rashi.hi,
      girlValueEn: girlMoon.rashi.sanskrit,
      girlValueHi: girlMoon.rashi.hi,
      obtained: bhakootPts,
      max: 7,
    },
    {
      id: 'nadi',
      nameEn: 'Nadi',
      nameHi: 'नाड़ी',
      boyValueEn: boyMoon.nakshatra.nadi,
      boyValueHi: NADI_HI[boyMoon.nakshatra.nadi],
      girlValueEn: girlMoon.nakshatra.nadi,
      girlValueHi: NADI_HI[girlMoon.nakshatra.nadi],
      obtained: nadiPts,
      max: 8,
    },
  ];

  const totalScore = kootas.reduce((sum, k) => sum + k.obtained, 0);

  let verdictKey: MilanResult['verdictKey'];
  let verdictEn: string;
  let verdictHi: string;
  let verdictDescEn: string;
  let verdictDescHi: string;

  if (totalScore >= 28) {
    verdictKey = 'excellent';
    verdictEn = 'Excellent Match (Auspicious)';
    verdictHi = 'विवाह के लिए अति शुभ (उत्तम मिलान)';
    verdictDescEn = 'Strong emotional, mental, and dharmic harmony across the Ashtakoot parameters.';
    verdictDescHi = 'अष्टकूट के सभी प्रमुख आधारों पर अत्यंत शुभ, सौहार्दपूर्ण और सुखद दांपत्य योग है।';
  } else if (totalScore >= 21) {
    verdictKey = 'good';
    verdictEn = 'Good Match (Auspicious)';
    verdictHi = 'विवाह के लिए शुभ (श्रेष्ठ मिलान)';
    verdictDescEn = 'Favorable compatibility with balanced mutual understanding and stability.';
    verdictDescHi = 'यह विवाह हेतु शुभ एवं संतुलित गुण मिलान है; आपसी प्रेम, सामंजस्य और स्थिरता बनी रहेगी।';
  } else if (totalScore >= 18) {
    verdictKey = 'average';
    verdictEn = 'Average Match (Moderate)';
    verdictHi = 'विवाह के लिए मध्यम मिलान';
    verdictDescEn = 'Acceptable baseline match; reviewing planetary charts and Bhakoot/Nadi details is helpful.';
    verdictDescHi = '18 से 20.5 के मध्य सामान्यतः स्वीकार्य मिलान है; विवाह से पूर्व ग्रह स्थिति एवं नाड़ी/भकूट का सूक्ष्म विचार उचित रहेगा।';
  } else {
    verdictKey = 'low';
    verdictEn = 'Not Recommended (Inauspicious)';
    verdictHi = 'विवाह के लिए अशुभ (अनुशंसित नहीं)';
    verdictDescEn = 'Below the traditional 18-point threshold; deeper Horoscope & Navamsha analysis is advised.';
    verdictDescHi = 'पारंपरिक 18 गुणों की न्यूनतम सीमा से कम अंक हैं; बिना योग्य ज्योतिषी के विस्तृत परीक्षण के विवाह अनुशंसित नहीं है।';
  }

  let manglikStatus: MilanResult['manglikStatus'] = 'clear';
  if (boy.isManglik && girl.isManglik) {
    manglikStatus = 'cancelled';
  } else if (boy.isManglik || girl.isManglik) {
    manglikStatus = 'mismatch';
  }

  return {
    boy,
    girl,
    kootas,
    totalScore,
    maxScore: 36,
    verdictKey,
    verdictEn,
    verdictHi,
    verdictDescEn,
    verdictDescHi,
    boyManglik: boy.isManglik,
    girlManglik: girl.isManglik,
    boyMarsHouse: boy.marsHouse,
    girlMarsHouse: girl.marsHouse,
    manglikStatus,
  };
}
