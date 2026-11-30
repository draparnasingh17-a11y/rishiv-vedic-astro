/**
 * Helpers for natural, warm Indian Pandit Ji name addressing (संबोधन)
 * in both Shuddh Hindi and warm conversational English.
 */

export interface AddressedName {
  raw: string;
  fullHi: string; // e.g. "आरव शर्मा जी"
  firstHi: string; // e.g. "आरव जी"
  fullEn: string; // e.g. "Aarav Sharma ji"
  firstEn: string; // e.g. "Aarav ji"
}

function appendJiHi(part: string): string {
  const cleaned = part.trim();
  if (!cleaned) return 'मित्र';
  if (/(?:जी|ji)$/i.test(cleaned)) {
    return cleaned;
  }
  return `${cleaned} जी`;
}

function appendJiEn(part: string): string {
  const cleaned = part.trim();
  if (!cleaned) return 'Friend';
  if (/(?:ji|जी)$/i.test(cleaned)) {
    return cleaned;
  }
  return `${cleaned} ji`;
}

export function formatPanditName(rawName: string): AddressedName {
  const cleaned = rawName.trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return {
      raw: '',
      fullHi: 'प्रिय मित्र',
      firstHi: 'मित्र',
      fullEn: 'Dear Friend',
      firstEn: 'Friend',
    };
  }

  const tokens = cleaned.split(' ');
  const firstToken = tokens[0];

  return {
    raw: cleaned,
    fullHi: appendJiHi(cleaned),
    firstHi: appendJiHi(firstToken),
    fullEn: appendJiEn(cleaned),
    firstEn: appendJiEn(firstToken),
  };
}
