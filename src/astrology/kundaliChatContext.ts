import { PLANETS } from '../data/vedicConstants';
import type { ParashariAnalysis } from './parashariRules';
import { formatPanditName } from './panditVoice';
import type { BirthDetails, KundaliResult } from './vedicEngine';

export interface SuggestedQuestion {
  id: string;
  hi: string;
  en: string;
}

export const KUNDALI_SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  {
    id: 'career',
    hi: 'मेरा करियर और नौकरी या व्यापार कैसा रहेगा?',
    en: 'How will my career, job, or business grow?',
  },
  {
    id: 'marriage',
    hi: 'मेरी शादी कब और कैसे जीवनसाथी से होगी?',
    en: 'When will I marry and what will my partner be like?',
  },
  {
    id: 'dasha',
    hi: 'अभी चल रही महादशा और आने वाला साल कैसा रहेगा?',
    en: 'How will my current Mahadasha and upcoming year unfold?',
  },
  {
    id: 'wealth',
    hi: 'मेरी आर्थिक स्थिति, बचत और घर-संपत्ति के योग कैसे हैं?',
    en: 'What do my wealth, savings, and property yogas show?',
  },
  {
    id: 'upay',
    hi: 'मेरी कुंडली के हिसाब से सबसे सरल और असरदार उपाय क्या हैं?',
    en: 'What are the simplest and most effective remedies for my chart?',
  },
];

function fmtIsoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/**
 * Serializes the exact calculated Kundali into a clean, compact dossier
 * sent to the server-side Pandit Ji chat model so every answer is grounded in real calculations.
 */
export function buildKundaliChatContext(
  kundali: KundaliResult,
  details: BirthDetails,
  analysis: ParashariAnalysis
): string {
  const planetsLines = kundali.planets.map((p) => {
    const meta = PLANETS[p.key];
    const flags: string[] = [];
    if (p.retrograde) flags.push('Retrograde/वक्री');
    if (p.combust) flags.push('Combust/अस्त');
    const flagStr = flags.length > 0 ? ` [${flags.join(', ')}]` : '';
    return `- ${meta.en} (${meta.hi}): ${p.rashi.en}/${p.rashi.hi} ${p.formattedDegree}, Lagna House ${p.house}, Moon House ${p.moonHouse}, D9 ${p.d9Rashi.en} (D9 H${p.d9House}), ${p.nakshatra.en} Pada ${p.pada}${flagStr}`;
  });

  const activeShubh = analysis.shubhYogas
    .filter((y) => y.present)
    .map((y) => `${y.nameEn} (${y.nameHi})`);

  const maha = kundali.dasha.currentMahadasha;
  const antar = kundali.dasha.currentAntardasha;

  const dashaTimeline = kundali.dasha.mahadashas
    .map(
      (d) =>
        `${PLANETS[d.lord].en} (${fmtIsoDate(d.startDate)} to ${fmtIsoDate(d.endDate)})${d.isCurrent ? ' [CURRENT]' : ''}`
    )
    .join('; ');

  return [
    `Name: ${kundali.name}`,
    `Birth: ${details.date} at ${String(details.hour).padStart(2, '0')}:${String(details.minute).padStart(2, '0')} ${details.ampm}, Place: ${kundali.location.cityName} (${kundali.location.lat.toFixed(2)}N, ${kundali.location.lon.toFixed(2)}E, UTC+${kundali.location.tz})`,
    `House System: ${kundali.houseSystem}, Lahiri Ayanamsa: ${kundali.formattedAyanamsa}`,
    `Lagna (Ascendant): ${kundali.lagnaRashi.en} (${kundali.lagnaRashi.hi}) at ${kundali.lagnaDegree}, Lagna Lord: ${PLANETS[kundali.lagnaRashi.lord].en}`,
    `Navamsha (D9) Lagna: ${kundali.navamshaLagnaRashi.en} (${kundali.navamshaLagnaRashi.hi})`,
    `Moon Sign (Rashi): ${kundali.moonRashi.en} (${kundali.moonRashi.hi}), Nakshatra: ${kundali.moonNakshatra.en} (${kundali.moonNakshatra.hi}) Pada ${kundali.moonPada}`,
    `Tithi: ${kundali.tithi.paksha} ${kundali.tithi.en} (${kundali.tithi.hi})`,
    `Avakhada: Varna=${kundali.avakhada.varnaEn}, Vashya=${kundali.avakhada.vashyaEn}, Yoni=${kundali.avakhada.yoniEn}, Gana=${kundali.avakhada.gana}, Nadi=${kundali.avakhada.nadi}, Paya=${kundali.avakhada.payaEn}, Lucky Gem=${kundali.avakhada.luckyGemEn}, Lucky Color=${kundali.avakhada.luckyColorEn}, Lucky Numbers=${kundali.avakhada.luckyNumbers}, Lucky Days=${kundali.avakhada.luckyDaysEn}`,
    'Planetary Positions:',
    ...planetsLines,
    `Dosha Status:`,
    `- Manglik: ${analysis.manglikAnalysis.statusLabelEn} (Mars in Lagna H${kundali.marsHouse}, Moon H${kundali.marsHouseFromMoon})`,
    `- Kaalsarp: ${analysis.kaalsarpAnalysis.statusLabelEn} (Rahu H${kundali.kaalsarp.rahuHouse}, Ketu H${kundali.kaalsarp.ketuHouse})`,
    `- Shani Sade Sati (Live Transit): ${analysis.sadeSatiAnalysis.statusLabelEn} (Saturn transiting ${kundali.sadeSati.transitSaturnRashi.en}, ${kundali.sadeSati.houseFromMoon}th from Natal Moon)`,
    `Active Shubh Yogas: ${activeShubh.length > 0 ? activeShubh.join(', ') : 'None of the major named yogas; balanced native house placements'}`,
    `Current Running Vimshottari Dasha: ${PLANETS[maha.lord].en} (${PLANETS[maha.lord].hi}) Mahadasha (${fmtIsoDate(maha.startDate)} to ${fmtIsoDate(maha.endDate)}) / ${PLANETS[antar.lord].en} (${PLANETS[antar.lord].hi}) Antardasha (${fmtIsoDate(antar.startDate)} to ${fmtIsoDate(antar.endDate)})`,
    `Mahadasha Timeline: ${dashaTimeline}`,
    `Recommended Gemstones: ${analysis.upayPackage.gemstones.map((g) => `${g.roleEn}: ${g.gemEn}`).join('; ')}`,
  ].join('\n');
}

export const GENERAL_SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  {
    id: 'general-career',
    hi: 'नौकरी या व्यापार में तरक्की के लिए कौन से ग्रह और उपाय सहायक होते हैं?',
    en: 'Which planets and simple remedies support career or business growth?',
  },
  {
    id: 'general-manglik',
    hi: 'मांगलिक दोष क्या होता है और इसका सही समाधान क्या है?',
    en: 'What is Manglik Dosha and how is it balanced peacefully?',
  },
  {
    id: 'general-sadesati',
    hi: 'शनि की साढ़ेसाती में किन बातों का ध्यान रखना चाहिए?',
    en: 'What precautions and remedies help during Shani Sade Sati?',
  },
  {
    id: 'general-muhurat',
    hi: 'दैनिक जीवन में शुभ मुहूर्त और राहु काल कैसे देखें?',
    en: 'How should I use Abhijit Muhurat and avoid Rahu Kaal daily?',
  },
];

export function buildGeneralPanditChatContext(lang: 'hi' | 'en'): string {
  return [
    'Consultation Mode: General Vedic Astrology (Jyotish) Q&A — the user has not yet linked a personal birth chart in this session.',
    `Preferred UI Language: ${lang === 'hi' ? 'Hindi (Devanagari)' : 'English'}`,
    'Instructions:',
    '- Answer any general Vedic astrology, Kundali concept, Dosha (Manglik, Kaalsarp, Sade Sati), Mahadasha, Gemstone, Panchang, Muhurat, or simple Vedic Upay question warmly like an experienced Kashi Pandit Ji.',
    '- If the user asks a personal timing question that requires their exact Lagna/Dasha (such as exact marriage year or current Mahadasha) and has not provided birth details in the message, answer the principle clearly and warmly invite them to generate their free Janam Kundali in the app (or share their birth date, time, and city) for exact personalized dates.',
  ].join('\n');
}

export function buildGeneralPanditWelcome(lang: 'hi' | 'en'): string {
  if (lang === 'hi') {
    return 'नमस्कार जी! मैं ऋषिव वैदिक पंडित जी हूँ। आप कुंडली, ग्रह-दशा, मांगलिक दोष, साढ़ेसाती, विवाह, करियर या सरल वैदिक उपायों से जुड़ा कोई भी प्रश्न हिंदी, Hinglish या English में पूछ सकते हैं। अपनी कुंडली के अनुसार सटीक व्यक्तिगत फलादेश के लिए ऊपर "जन्म कुंडली बनाएं" से अपना विवरण भी जोड़ सकते हैं।';
  }
  return 'Namaskar! I am RISHIV Pandit Ji. Feel free to ask any question about Vedic astrology, planets, Mahadasha, Doshas, marriage, career, or simple remedies in English, Hindi, or Hinglish. For exact personalized predictions based on your chart, you can also generate your free Janam Kundali anytime.';
}

export function buildPanditChatWelcome(kundali: KundaliResult, lang: 'hi' | 'en'): string {
  const person = formatPanditName(kundali.name);
  const maha = PLANETS[kundali.dasha.currentMahadasha.lord];
  const antar = PLANETS[kundali.dasha.currentAntardasha.lord];

  if (lang === 'hi') {
    return `नमस्कार ${person.fullHi}! मैंने आपकी पूरी जन्म कुंडली (${kundali.lagnaRashi.hi} लग्न, ${kundali.moonRashi.hi} राशि, ${kundali.moonNakshatra.hi} नक्षत्र और वर्तमान ${maha.hi}/${antar.hi} दशा) ध्यान से देख ली है। करियर, विवाह, धन, स्वास्थ्य, संतान, उपाय या जीवन से जुड़ा कोई भी प्रश्न आप यहाँ हिंदी, Hinglish या English में बेझिझक पूछ सकते हैं—मैं आपकी कुंडली के अनुसार सरल भाषा में मार्गदर्शन करूँगा।`;
  }

  return `Namaskar, dear ${person.fullEn}! I have reviewed your complete Janam Kundali (${kundali.lagnaRashi.en} Lagna, ${kundali.moonRashi.en} Moon, ${kundali.moonNakshatra.en} Nakshatra, and your active ${maha.en}/${antar.en} Dasha). Feel free to ask any question about your career, marriage, finances, health, timing, or remedies in English, Hindi, or Hinglish—I will guide you personally based on your chart.`;
}

export interface FormattedSegment {
  text: string;
  bold: boolean;
}

/**
 * Safe lightweight inline bold (**text**) splitter for rendering AI replies
 * cleanly in React JSX without ever using dangerouslySetInnerHTML.
 */
export function parseInlineBold(line: string): FormattedSegment[] {
  const parts: FormattedSegment[] = [];
  const regex = /\*\*(.+?)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = regex.exec(line);

  while (match !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: line.slice(lastIndex, match.index), bold: false });
    }
    parts.push({ text: match[1], bold: true });
    lastIndex = match.index + match[0].length;
    match = regex.exec(line);
  }

  if (lastIndex < line.length) {
    parts.push({ text: line.slice(lastIndex), bold: false });
  }

  return parts.length > 0 ? parts : [{ text: line, bold: false }];
}
