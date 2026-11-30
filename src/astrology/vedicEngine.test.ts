import test from 'node:test';
import assert from 'node:assert/strict';
import * as Astronomy from 'astronomy-engine';
import {
  calculateDailyPanchang,
  calculateJanamKundali,
  calculateKundaliMilan,
  calculateLahiriAyanamsa,
  calculateSadeSatiStatus,
  calculateTropicalAscendant,
  calculateVimshottariDasha,
  checkKaalsarpDosha,
  getNavamshaSignIndex,
  isPlanetCombust,
  MANGLIK_HOUSES,
  normalizeAngle,
  parseLocalDateTimeToUtc,
  type BirthDetails,
  type PlanetPosition,
} from './vedicEngine';
import { formatPanditName } from './panditVoice';
import { generateParashariAnalysis } from './parashariRules';
import {
  buildKundaliChatContext,
  buildPanditChatWelcome,
  KUNDALI_SUGGESTED_QUESTIONS,
  parseInlineBold,
} from './kundaliChatContext';
import { getDefaultCity, INDIAN_CITIES, searchCities } from '../data/indianCities';

const VARANASI = {
  cityName: 'Varanasi',
  cityNameHi: 'वाराणसी',
  lat: 25.3176,
  lon: 82.9739,
  tz: 5.5,
};

test('Indian cities dataset contains 150+ cities with Varanasi as default', () => {
  assert.ok(INDIAN_CITIES.length >= 150, `Expected >= 150 cities, got ${INDIAN_CITIES.length}`);
  assert.equal(getDefaultCity().name, 'Varanasi');
  assert.equal(searchCities('mumbai')[0].name, 'Mumbai');
  assert.equal(searchCities('वाराणसी')[0].name, 'Varanasi');
  assert.equal(searchCities('mirzapur')[0].name, 'Mirzapur');
});

test('Lahiri Ayanamsa matches official Indian Ephemeris epochs', () => {
  const ayan2000 = calculateLahiriAyanamsa(new Date(Date.UTC(2000, 0, 1, 12, 0, 0)));
  assert.ok(Math.abs(ayan2000 - 23.857) < 0.01, `J2000 ayanamsa expected ~23.857, got ${ayan2000}`);

  const ayan2026 = calculateLahiriAyanamsa(new Date(Date.UTC(2026, 10, 19, 0, 0, 0)));
  assert.ok(ayan2026 > 24.2 && ayan2026 < 24.26, `2026 ayanamsa expected ~24.23, got ${ayan2026}`);
});

test('Tropical Ascendant aligns with Sun longitude at Varanasi sunrise', () => {
  const panchang = calculateDailyPanchang('2026-11-19', VARANASI);
  const sunrise = panchang.sunrise;
  const sunTrop = normalizeAngle(Astronomy.SunPosition(Astronomy.MakeTime(sunrise)).elon);
  const ascTrop = calculateTropicalAscendant(sunrise, VARANASI.lat, VARANASI.lon);

  let diff = Math.abs(ascTrop - sunTrop);
  if (diff > 180) diff = 360 - diff;
  assert.ok(diff < 1.5, `At sunrise, Ascendant (${ascTrop.toFixed(2)}°) should match Sun (${sunTrop.toFixed(2)}°), diff=${diff.toFixed(2)}°`);
});

test('Navamsha (D9) follows classical Parashari Fire/Earth/Air/Water starting signs', () => {
  assert.equal(getNavamshaSignIndex(1.0), 0); // 1° Aries -> Aries (0)
  assert.equal(getNavamshaSignIndex(31.0), 9); // 1° Taurus -> Capricorn (9)
  assert.equal(getNavamshaSignIndex(61.0), 6); // 1° Gemini -> Libra (6)
  assert.equal(getNavamshaSignIndex(91.0), 3); // 1° Cancer -> Cancer (3)
  assert.equal(getNavamshaSignIndex(121.0), 0); // 1° Leo -> Aries (0)
  assert.equal(getNavamshaSignIndex(359.5), 11); // 29.5° Pisces -> Pisces (11)
});

test('Janam Kundali computes D1, Navamsha D9, Moon Chart, Extended Avakhada, Sripati houses, and True Rahu/Ketu', () => {
  const details: BirthDetails = {
    name: 'आरव शर्मा',
    date: '1996-05-15',
    hour: 7,
    minute: 30,
    ampm: 'AM',
    location: VARANASI,
    houseSystem: 'whole-sign',
  };

  const result = calculateJanamKundali(details, new Date('2026-11-20T00:00:00Z'));
  assert.equal(result.planets.length, 9);
  assert.equal(result.houses.length, 12);
  assert.equal(result.navamshaHouses.length, 12);
  assert.equal(result.moonHouses.length, 12);

  // Moon Chart (Chandra Kundali) places Moon in House 1 with Moon Rashi
  assert.equal(result.moonHouses[0].rashiNumber, result.moonRashi.index + 1);
  assert.ok(result.moonHouses[0].planets.some((p) => p.key === 'Mo'));

  // Avakhada extended attributes populated (Paya, Lucky Gem/Color/Numbers/Days)
  assert.ok(result.avakhada.ganaHi.length > 0);
  assert.ok(result.avakhada.nadiHi.length > 0);
  assert.ok(result.avakhada.yoniHi.length > 0);
  assert.ok(result.avakhada.payaHi.length > 0 && result.avakhada.payaEn.length > 0);
  assert.ok(result.avakhada.luckyGemHi.length > 0 && result.avakhada.luckyGemEn.length > 0);
  assert.ok(result.avakhada.luckyColorHi.length > 0 && result.avakhada.luckyColorEn.length > 0);
  assert.ok(result.avakhada.luckyNumbers.length > 0);
  assert.ok(result.avakhada.luckyDaysHi.length > 0 && result.avakhada.luckyDaysEn.length > 0);

  // Every planet placed consistently in D1, D9 & Moon Chart
  for (const p of result.planets) {
    assert.ok(p.house >= 1 && p.house <= 12);
    assert.ok(p.sripatiHouse >= 1 && p.sripatiHouse <= 12);
    assert.ok(p.d9House >= 1 && p.d9House <= 12);
    assert.ok(p.moonHouse >= 1 && p.moonHouse <= 12);
    assert.equal(typeof p.combust, 'boolean');
    const expectedD9House = ((p.d9Rashi.index - result.navamshaLagnaRashi.index + 12) % 12) + 1;
    assert.equal(p.d9House, expectedD9House);
    const expectedMoonHouse = ((p.rashi.index - result.moonRashi.index + 12) % 12) + 1;
    assert.equal(p.moonHouse, expectedMoonHouse);
  }

  // True Rahu and Ketu must be exactly 180 degrees apart
  const rahu = result.planets.find((p) => p.key === 'Ra')!;
  const ketu = result.planets.find((p) => p.key === 'Ke')!;
  const rkDiff = Math.abs(normalizeAngle(ketu.longitude - rahu.longitude) - 180);
  assert.ok(rkDiff < 0.001, `True Rahu-Ketu opposition error: ${rkDiff}`);

  // Sripati house system runs cleanly
  const sripatiRes = calculateJanamKundali({ ...details, houseSystem: 'sripati' });
  assert.equal(sripatiRes.houseSystem, 'sripati');
  assert.equal(sripatiRes.planets.length, 9);
});

test('isPlanetCombust follows classical Surya Siddhanta orbs including retrograde adjustments', () => {
  assert.equal(isPlanetCombust('Su', 100, 100, false), false);
  assert.equal(isPlanetCombust('Ra', 100, 100, true), false);
  assert.equal(isPlanetCombust('Ke', 100, 100, true), false);

  assert.equal(isPlanetCombust('Mo', 110, 100, false), true);
  assert.equal(isPlanetCombust('Mo', 115, 100, false), false);

  assert.equal(isPlanetCombust('Me', 113, 100, false), true); // direct orb 14°
  assert.equal(isPlanetCombust('Me', 113, 100, true), false); // retrograde orb 12°

  assert.equal(isPlanetCombust('Ve', 9, 0, false), true); // direct orb 10°
  assert.equal(isPlanetCombust('Ve', 9, 0, true), false); // retrograde orb 8°

  // Wrap-around across 360°/0° boundary
  assert.equal(isPlanetCombust('Ma', 355, 5, false), true); // 10° apart <= 17°
  assert.equal(isPlanetCombust('Sa', 340, 5, false), false); // 25° apart > 15°
});

test('checkKaalsarpDosha accurately detects full, partial, and absent Kaalsarp formations', () => {
  const base = calculateJanamKundali({
    name: 'Test',
    date: '1996-05-15',
    hour: 7,
    minute: 30,
    ampm: 'AM',
    location: VARANASI,
  });

  const makeSynthetic = (lons: Record<PlanetPosition['key'], number>, rahuHouse = 1): PlanetPosition[] =>
    base.planets.map((p) => ({
      ...p,
      longitude: lons[p.key],
      house: p.key === 'Ra' ? rahuHouse : p.key === 'Ke' ? ((rahuHouse + 5) % 12) + 1 : p.house,
    }));

  // All 7 planets between Rahu (10°) and Ketu (190°) -> Full Anant Kaalsarp
  const full = checkKaalsarpDosha(
    makeSynthetic({ Ra: 10, Ke: 190, Su: 30, Mo: 45, Ma: 60, Me: 75, Ju: 110, Ve: 140, Sa: 170 }, 1)
  );
  assert.equal(full.present, true);
  assert.equal(full.partial, false);
  assert.equal(full.typeEn, 'Anant Kaalsarp Yoga');
  assert.equal(full.planetsOutside.length, 0);

  // 6 planets in Arc 1, 1 planet (Sa) in Arc 2 -> Partial Kaalsarp
  const partial = checkKaalsarpDosha(
    makeSynthetic({ Ra: 10, Ke: 190, Su: 30, Mo: 45, Ma: 60, Me: 75, Ju: 110, Ve: 140, Sa: 260 }, 2)
  );
  assert.equal(partial.present, false);
  assert.equal(partial.partial, true);
  assert.deepEqual(partial.planetsOutside, ['Sa']);

  // Well-distributed planets across both halves -> No Kaalsarp
  const none = checkKaalsarpDosha(
    makeSynthetic({ Ra: 10, Ke: 190, Su: 30, Mo: 45, Ma: 220, Me: 250, Ju: 110, Ve: 300, Sa: 340 }, 3)
  );
  assert.equal(none.present, false);
  assert.equal(none.partial, false);
});

test('calculateSadeSatiStatus accurately computes Rising, Peak, Setting, Dhaiya, and Free phases', () => {
  const ref = new Date('2026-11-20T00:00:00Z');
  const probe = calculateSadeSatiStatus(0, ref);
  const satIdx = probe.transitSaturnRashi.index;

  const peak = calculateSadeSatiStatus(satIdx, ref);
  assert.equal(peak.isActive, true);
  assert.equal(peak.phase, 'peak');

  const rising = calculateSadeSatiStatus((satIdx + 1) % 12, ref);
  assert.equal(rising.isActive, true);
  assert.equal(rising.phase, 'rising');

  const setting = calculateSadeSatiStatus((satIdx + 11) % 12, ref);
  assert.equal(setting.isActive, true);
  assert.equal(setting.phase, 'setting');

  const dhaiya4 = calculateSadeSatiStatus((satIdx + 9) % 12, ref);
  assert.equal(dhaiya4.isActive, false);
  assert.equal(dhaiya4.isDhaiya, true);
  assert.equal(dhaiya4.phase, 'dhaiya-4');

  const dhaiya8 = calculateSadeSatiStatus((satIdx + 5) % 12, ref);
  assert.equal(dhaiya8.isActive, false);
  assert.equal(dhaiya8.isDhaiya, true);
  assert.equal(dhaiya8.phase, 'dhaiya-8');

  const free = calculateSadeSatiStatus((satIdx + 3) % 12, ref);
  assert.equal(free.isActive, false);
  assert.equal(free.isDhaiya, false);
  assert.equal(free.phase, 'none');
});

test('Vimshottari Mahadasha and Antardasha compute valid active period for reference date', () => {
  const birth = new Date('1996-05-15T02:00:00Z');
  const ref = new Date('2026-11-20T00:00:00Z');
  const dasha = calculateVimshottariDasha(2.17, birth, ref); // Early Ashwini (Ketu lord)

  assert.equal(dasha.birthNakshatraLord, 'Ke');
  assert.equal(dasha.mahadashas.length, 9);
  assert.ok(dasha.balanceYearsAtBirth > 5 && dasha.balanceYearsAtBirth < 7);
  assert.ok(dasha.currentMahadasha.startDate.getTime() <= ref.getTime());
  assert.ok(dasha.currentMahadasha.endDate.getTime() >= ref.getTime());
  assert.ok(dasha.currentAntardasha.startDate.getTime() <= ref.getTime());
  assert.ok(dasha.currentAntardasha.endDate.getTime() >= ref.getTime());
});

test('Parashari Vedic Rules Engine produces complete Pandit-style Patrika chapters in Shuddh Hindi & English', () => {
  const result = calculateJanamKundali(
    {
      name: 'आरव शर्मा',
      date: '1996-05-15',
      hour: 7,
      minute: 30,
      ampm: 'AM',
      location: VARANASI,
    },
    new Date('2026-11-20T00:00:00Z')
  );

  const analysis = generateParashariAnalysis(result);
  assert.ok(analysis.lagnaPersonalityHi.length > 20);
  assert.ok(analysis.lagnaHealthHi.length > 20);
  assert.ok(analysis.moonMindHi.length > 20);
  assert.ok(analysis.nakshatraNatureHi.length > 20);
  assert.ok(analysis.dashaEffectHi.includes('महादशा'));
  assert.ok(analysis.remedies.length >= 2);

  // 5 long-form Life Prediction domains with multi-paragraph Hindi & English copy
  assert.equal(analysis.lifePredictions.length, 5);
  for (const section of analysis.lifePredictions) {
    assert.ok(section.paragraphsHi.length >= 2, `${section.id} should have >=2 Hindi paragraphs`);
    assert.ok(section.paragraphsEn.length >= 2, `${section.id} should have >=2 English paragraphs`);
    assert.ok(section.paragraphsHi[0].length > 80);
    assert.ok(section.paragraphsEn[0].length > 80);
  }

  // 9 Navagraha Planet-in-House cards (Sun through Ketu)
  assert.equal(analysis.planetInHouse.length, 9);
  for (const card of analysis.planetInHouse) {
    assert.ok(card.summaryHi.length > 60);
    assert.ok(card.summaryEn.length > 60);
    assert.ok(card.planet.house >= 1 && card.planet.house <= 12);
    assert.ok(card.dignityHi.length > 0 && card.dignityEn.length > 0);
  }

  // Detailed Doshas (Manglik, Kaalsarp, Sade Sati) + Shubh Yogas
  assert.equal(analysis.manglikAnalysis.id, 'manglik');
  assert.equal(analysis.kaalsarpAnalysis.id, 'kaalsarp');
  assert.equal(analysis.sadeSatiAnalysis.id, 'sadesati');
  assert.ok(analysis.shubhYogas.length >= 4);

  // Detailed active Mahadasha narrative
  assert.ok(analysis.dashaDetailedHi.length >= 2);
  assert.ok(analysis.dashaDetailedEn.length >= 2);

  // Personalized Vedic Upay package (Mantras, Daana, Gemstones, Daily Remedies)
  assert.ok(analysis.upayPackage.mantras.length >= 2);
  assert.ok(analysis.upayPackage.daana.length >= 2);
  assert.ok(analysis.upayPackage.gemstones.length >= 2);
  assert.ok(analysis.upayPackage.dailyRemedies.length >= 3);

  // Must always include Gajakesari, Budhaditya, and Manglik checks
  const ids = analysis.yogas.map((y) => y.id);
  assert.ok(ids.includes('gajakesari'));
  assert.ok(ids.includes('budhaditya'));
  assert.ok(ids.includes('manglik'));

  // For 1996-05-15, Sun and Mercury are both in Taurus -> Budhaditya Yoga must be present!
  const budhaditya = analysis.yogas.find((y) => y.id === 'budhaditya')!;
  assert.equal(budhaditya.present, true);
});

test('Daily Panchang computes valid timings, Rahu Kaal, and Abhijit Muhurat', () => {
  const panchang = calculateDailyPanchang('2026-11-19', VARANASI);
  assert.equal(panchang.vaar.en, 'Thursday');
  assert.equal(panchang.vaar.hi, 'गुरुवार');
  assert.ok(panchang.sunrise.getTime() < panchang.sunset.getTime());
  assert.ok(panchang.abhijitStart.getTime() > panchang.sunrise.getTime());
  assert.ok(panchang.abhijitEnd.getTime() < panchang.sunset.getTime());
  assert.ok(panchang.rahuKaalStart.getTime() >= panchang.sunrise.getTime());
  assert.ok(panchang.rahuKaalEnd.getTime() <= panchang.sunset.getTime());
});

test('Kundali Milan sums all 8 Kootas accurately and checks Nadi & Manglik logic', () => {
  const boy: BirthDetails = {
    name: 'रोहन वर्मा',
    date: '1994-08-22',
    hour: 9,
    minute: 15,
    ampm: 'AM',
    location: VARANASI,
  };
  const girl: BirthDetails = {
    name: 'अनन्या मिश्रा',
    date: '1996-02-14',
    hour: 6,
    minute: 45,
    ampm: 'PM',
    location: { cityName: 'Lucknow', cityNameHi: 'लखनऊ', lat: 26.8467, lon: 80.9462, tz: 5.5 },
  };

  const milan = calculateKundaliMilan(boy, girl);
  assert.equal(milan.kootas.length, 8);
  assert.equal(milan.kootas.reduce((acc, k) => acc + k.max, 0), 36);
  assert.equal(milan.totalScore, milan.kootas.reduce((acc, k) => acc + k.obtained, 0));

  const selfMatch = calculateKundaliMilan(boy, boy);
  assert.equal(selfMatch.kootas.find((k) => k.id === 'nadi')!.obtained, 0);
  const mars = selfMatch.boy.planets.find((p) => p.key === 'Ma')!;
  assert.equal(selfMatch.boyManglik, MANGLIK_HOUSES.has(mars.house));
});

test('parseLocalDateTimeToUtc handles 12 AM and 12 PM correctly for IST (+5:30)', () => {
  const midnightIst = parseLocalDateTimeToUtc('2026-11-19', 12, 0, 'AM', 5.5);
  assert.equal(midnightIst.toISOString(), '2026-11-18T18:30:00.000Z');
  const noonIst = parseLocalDateTimeToUtc('2026-11-19', 12, 0, 'PM', 5.5);
  assert.equal(noonIst.toISOString(), '2026-11-19T06:30:00.000Z');
});

test('formatPanditName appends ji/जी gracefully without duplicating existing honorifics', () => {
  const hi = formatPanditName('  आरव   शर्मा ');
  assert.equal(hi.fullHi, 'आरव शर्मा जी');
  assert.equal(hi.firstHi, 'आरव जी');

  const alreadyJiHi = formatPanditName('प्रिया जी');
  assert.equal(alreadyJiHi.fullHi, 'प्रिया जी');

  const en = formatPanditName('Rahul Verma');
  assert.equal(en.fullEn, 'Rahul Verma ji');
  assert.equal(en.firstEn, 'Rahul ji');

  const alreadyJiEn = formatPanditName('Suresh ji');
  assert.equal(alreadyJiEn.fullEn, 'Suresh ji');
});

test('Generated Sampoorna Patrika addresses the user naturally by name across every chapter', () => {
  const kundali = calculateJanamKundali(
    {
      name: 'आरव शर्मा',
      date: '1996-05-15',
      hour: 7,
      minute: 30,
      ampm: 'AM',
      location: VARANASI,
    },
    new Date('2026-11-20T00:00:00Z')
  );

  const analysis = generateParashariAnalysis(kundali);

  // Pandit Ji opening & closing blessing address user by full name
  assert.ok(analysis.panditIntroHi.join(' ').includes('आरव शर्मा जी'));
  assert.ok(analysis.panditIntroEn.join(' ').includes('आरव शर्मा ji'));
  assert.ok(analysis.panditBlessingHi.includes('आरव शर्मा जी'));
  assert.ok(analysis.panditBlessingEn.includes('आरव शर्मा ji'));

  // All 5 life prediction sections address user by name in both Hindi & English
  for (const section of analysis.lifePredictions) {
    assert.ok(section.paragraphsHi.join(' ').includes('आरव'), `${section.id} Hindi missing user name`);
    assert.ok(section.paragraphsEn.join(' ').includes('आरव'), `${section.id} English missing user name`);
  }

  // All 9 Navagraha cards address user by name and avoid cold third-person "जातक"
  for (const card of analysis.planetInHouse) {
    assert.ok(card.summaryHi.includes('आरव जी'), `${card.planet.key} Hindi missing user name`);
    assert.ok(card.summaryEn.includes('आरव ji'), `${card.planet.key} English missing user name`);
    assert.ok(!card.summaryHi.includes('जातक'), `${card.planet.key} still contains impersonal जातक`);
  }

  // Dosha cards & Mahadasha address user by name
  assert.ok(analysis.manglikAnalysis.summaryHi.includes('आरव जी'));
  assert.ok(analysis.kaalsarpAnalysis.summaryHi.includes('आरव जी'));
  assert.ok(analysis.sadeSatiAnalysis.summaryHi.includes('आरव जी'));
  assert.ok(analysis.dashaDetailedHi.join(' ').includes('आरव शर्मा जी'));
});

test('buildKundaliChatContext serializes complete chart dossier within server budget', () => {
  const details: BirthDetails = {
    name: 'रोहित त्रिपाठी',
    date: '1996-05-15',
    hour: 7,
    minute: 30,
    ampm: 'AM',
    location: VARANASI,
  };
  const kundali = calculateJanamKundali(details, new Date('2026-11-20T00:00:00Z'));
  const analysis = generateParashariAnalysis(kundali);

  const summary = buildKundaliChatContext(kundali, details, analysis);
  assert.ok(summary.length > 500 && summary.length <= 8000, `Unexpected summary length: ${summary.length}`);
  assert.ok(summary.includes('Name: रोहित त्रिपाठी'));
  assert.ok(summary.includes(`Lagna (Ascendant): ${kundali.lagnaRashi.en}`));
  assert.ok(summary.includes(`Moon Sign (Rashi): ${kundali.moonRashi.en}`));
  assert.ok(summary.includes('Manglik:'));
  assert.ok(summary.includes('Kaalsarp:'));
  assert.ok(summary.includes('Shani Sade Sati'));
  assert.ok(summary.includes('Current Running Vimshottari Dasha:'));

  // All 9 planets must appear in the dossier
  for (const label of ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu']) {
    assert.ok(summary.includes(`- ${label} (`), `Missing planet ${label} in chat context`);
  }
});

test('buildPanditChatWelcome personalizes greeting with user name and active Dasha', () => {
  const details: BirthDetails = {
    name: 'रोहित त्रिपाठी',
    date: '1996-05-15',
    hour: 7,
    minute: 30,
    ampm: 'AM',
    location: VARANASI,
  };
  const kundali = calculateJanamKundali(details, new Date('2026-11-20T00:00:00Z'));

  const hiWelcome = buildPanditChatWelcome(kundali, 'hi');
  assert.ok(hiWelcome.includes('रोहित त्रिपाठी जी'));
  assert.ok(hiWelcome.includes(kundali.lagnaRashi.hi));
  assert.ok(hiWelcome.includes(kundali.moonRashi.hi));

  const enWelcome = buildPanditChatWelcome(kundali, 'en');
  assert.ok(enWelcome.includes('रोहित त्रिपाठी ji'));
  assert.ok(enWelcome.includes(kundali.lagnaRashi.en));
  assert.ok(enWelcome.includes(kundali.moonRashi.en));

  assert.equal(KUNDALI_SUGGESTED_QUESTIONS.length, 5);
});

test('parseInlineBold splits **bold** tokens cleanly without raw HTML', () => {
  const parsed = parseInlineBold('आपका **वृषभ लग्न** और **शनि महादशा** शुभ है।');
  assert.deepEqual(parsed, [
    { text: 'आपका ', bold: false },
    { text: 'वृषभ लग्न', bold: true },
    { text: ' और ', bold: false },
    { text: 'शनि महादशा', bold: true },
    { text: ' शुभ है।', bold: false },
  ]);

  const plain = parseInlineBold('No markdown here');
  assert.deepEqual(plain, [{ text: 'No markdown here', bold: false }]);
});


