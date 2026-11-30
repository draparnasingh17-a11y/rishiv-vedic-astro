export type PlanetKey = 'Su' | 'Mo' | 'Ma' | 'Me' | 'Ju' | 'Ve' | 'Sa' | 'Ra' | 'Ke';

export interface RashiInfo {
  index: number; // 0..11
  number: number; // 1..12
  en: string;
  sanskrit: string;
  hi: string;
  lord: PlanetKey;
  elementEn: string;
  elementHi: string;
  lagnaInsightEn: string;
  lagnaInsightHi: string;
  moonInsightEn: string;
  moonInsightHi: string;
}

export const RASHIS: RashiInfo[] = [
  {
    index: 0,
    number: 1,
    en: 'Aries',
    sanskrit: 'Mesha',
    hi: 'मेष',
    lord: 'Ma',
    elementEn: 'Fire',
    elementHi: 'अग्नि',
    lagnaInsightEn:
      'Born with natural initiative and pioneering courage, you approach life directly and inspire action in those around you.',
    lagnaInsightHi:
      'आपमें स्वाभाविक नेतृत्व क्षमता और अदम्य साहस है। आप जीवन की चुनौतियों का सीधा सामना करते हैं और दूसरों को आगे बढ़ने की प्रेरणा देते हैं।',
    moonInsightEn:
      'Emotionally decisive and spirited, your mind thrives when channelled into purposeful goals and creative challenges.',
    moonInsightHi:
      'आपका मन ऊर्जावान और त्वरित निर्णय लेने वाला है। स्पष्ट लक्ष्य और रचनात्मक कार्यों में आपकी मानसिक शक्ति निखरती है।',
  },
  {
    index: 1,
    number: 2,
    en: 'Taurus',
    sanskrit: 'Vrishabha',
    hi: 'वृषभ',
    lord: 'Ve',
    elementEn: 'Earth',
    elementHi: 'पृथ्वी',
    lagnaInsightEn:
      'Grounded, patient, and appreciative of harmony, you build lasting foundations through steady dedication and refined taste.',
    lagnaInsightHi:
      'आप धैर्यवान, स्थिर और सौंदर्य प्रेमी स्वभाव के हैं। निरंतर परिश्रम और संतुलन से आप जीवन में स्थायी सफलता प्राप्त करते हैं।',
    moonInsightEn:
      'Your emotional nature is calm, loyal, and deeply reassuring, bringing warmth and reliability to family and friendships.',
    moonInsightHi:
      'भावनात्मक रूप से आप शांत, विश्वसनीय और निष्ठावान हैं। परिवार और मित्रों को आपसे सदैव सुरक्षा और स्नेह का अनुभव होता है।',
  },
  {
    index: 2,
    number: 3,
    en: 'Gemini',
    sanskrit: 'Mithuna',
    hi: 'मिथुन',
    lord: 'Me',
    elementEn: 'Air',
    elementHi: 'वायु',
    lagnaInsightEn:
      'Quick-witted, articulate, and endlessly curious, you connect ideas and people effortlessly across diverse walks of life.',
    lagnaInsightHi:
      'आप तीव्र बुद्धि, मधुर वाणी और जिज्ञासु प्रवृत्ति के धनी हैं। नए विचारों को सीखने और लोगों से जुड़ने की कला आपमें स्वाभाविक है।',
    moonInsightEn:
      'An agile and expressive mind keeps you adaptable; learning, writing, and meaningful dialogue nourish your inner peace.',
    moonInsightHi:
      'आपका मन चंचल और संवादप्रिय है। अध्ययन, लेखन और सार्थक विचारों का आदान-प्रदान आपको मानसिक संतोष प्रदान करता है।',
  },
  {
    index: 3,
    number: 4,
    en: 'Cancer',
    sanskrit: 'Karka',
    hi: 'कर्क',
    lord: 'Mo',
    elementEn: 'Water',
    elementHi: 'जल',
    lagnaInsightEn:
      'Intuitive, protective, and deeply compassionate, you lead with empathy and create nurturing spaces wherever you go.',
    lagnaInsightHi:
      'आप संवेदनशील, करुणामय और अंतर्ज्ञानी व्यक्तित्व के हैं। आप अपने स्नेह और संरक्षण से आसपास के वातावरण को सुखद बनाते हैं।',
    moonInsightEn:
      'With Moon in its own domain, your intuition and emotional memory are strong, guiding you toward heartfelt wisdom and devotion.',
    moonInsightHi:
      'चंद्रमा की स्वराशि में आपकी अंतर्दृष्टि और भावनात्मक गहराई अत्यंत प्रबल है, जो आपको भक्ति, विवेक और पारिवारिक सुख की ओर ले जाती है।',
  },
  {
    index: 4,
    number: 5,
    en: 'Leo',
    sanskrit: 'Simha',
    hi: 'सिंह',
    lord: 'Su',
    elementEn: 'Fire',
    elementHi: 'अग्नि',
    lagnaInsightEn:
      'Radiant, dignified, and generous at heart, you naturally carry leadership poise and uplift others through confidence.',
    lagnaInsightHi:
      'आप तेजस्वी, स्वाभिमानी और उदार हृदय के हैं। आपके व्यक्तित्व में स्वाभाविक नेतृत्व और आत्मविश्वास की आभा झलकती है।',
    moonInsightEn:
      'Warm-hearted and proud of your principles, you shine brightest when given room for creative expression and noble service.',
    moonInsightHi:
      'आप उच्च आदर्शों और दृढ़ संकल्प को महत्व देते हैं। रचनात्मक अभिव्यक्ति और सम्मानजनक कार्यों में आपका मन पूर्ण रूप से प्रफुल्लित रहता है।',
  },
  {
    index: 5,
    number: 6,
    en: 'Virgo',
    sanskrit: 'Kanya',
    hi: 'कन्या',
    lord: 'Me',
    elementEn: 'Earth',
    elementHi: 'पृथ्वी',
    lagnaInsightEn:
      'Observant, methodical, and sincerely helpful, you bring clarity and craftsmanship to complex problems with quiet grace.',
    lagnaInsightHi:
      'आप सूक्ष्मदर्शी, व्यवस्थित और सेवाभावी स्वभाव के हैं। जटिल विषयों को सरल और सटीक ढंग से हल करना आपकी विशेष योग्यता है।',
    moonInsightEn:
      'A discerning and thoughtful mind helps you stay practical and composed, finding fulfillment in mastery and mindful routines.',
    moonInsightHi:
      'आपका मन विश्लेषणात्मक और शांत है। अनुशासित दिनचर्या और निपुणता से किए गए कार्यों में आपको गहरा संतोष मिलता है।',
  },
  {
    index: 6,
    number: 7,
    en: 'Libra',
    sanskrit: 'Tula',
    hi: 'तुला',
    lord: 'Ve',
    elementEn: 'Air',
    elementHi: 'वायु',
    lagnaInsightEn:
      'Diplomatic, fair-minded, and aesthetically attuned, you seek balance in partnerships and bring harmony to every gathering.',
    lagnaInsightHi:
      'आप न्यायप्रिय, संतुलित और सौम्य व्यवहार के हैं। संबंधों में सामंजस्य और जीवन में सौंदर्य बनाए रखना आपकी स्वाभाविक प्रवृत्ति है।',
    moonInsightEn:
      'Your heart values mutual respect, peace, and beauty, making you a thoughtful companion and an impartial advisor.',
    moonInsightHi:
      'आप परस्पर सम्मान, शांति और सौहार्द को प्राथमिकता देते हैं। आपकी निष्पक्ष सोच आपको एक श्रेष्ठ मित्र और सलाहकार बनाती है।',
  },
  {
    index: 7,
    number: 8,
    en: 'Scorpio',
    sanskrit: 'Vrishchika',
    hi: 'वृश्चिक',
    lord: 'Ma',
    elementEn: 'Water',
    elementHi: 'जल',
    lagnaInsightEn:
      'Resilient, focused, and deeply perceptive, you possess quiet determination and the power to transform challenges into strength.',
    lagnaInsightHi:
      'आप दृढ़निश्चयी, गूढ़ चिंतक और अत्यंत साहसी हैं। कठिन परिस्थितियों को भी अपनी संकल्प शक्ति से अवसर में बदलने की क्षमता आपमें है।',
    moonInsightEn:
      'Intense devotion and keen insight define your inner world; spiritual study and research unlock your deepest potential.',
    moonInsightHi:
      'आपकी भावनाएँ गहरी और एकाग्र होती हैं। आध्यात्मिक चिंतन, शोध और गंभीर अध्ययन से आपकी आंतरिक प्रतिभा का विकास होता है।',
  },
  {
    index: 8,
    number: 9,
    en: 'Sagittarius',
    sanskrit: 'Dhanu',
    hi: 'धनु',
    lord: 'Ju',
    elementEn: 'Fire',
    elementHi: 'अग्नि',
    lagnaInsightEn:
      'Optimistic, philosophical, and truth-seeking, you walk life with a broad vision guided by dharma, learning, and honesty.',
    lagnaInsightHi:
      'आप आशावादी, दार्शनिक और धर्मपरायण दृष्टिकोण रखते हैं। ज्ञान की खोज, सत्यनिष्ठा और उदार विचार आपके जीवन के मार्गदर्शक हैं।',
    moonInsightEn:
      'Your spirit delights in wisdom, travel, and higher ideals, maintaining cheerful resilience even through shifting seasons.',
    moonInsightHi:
      'आपका मन उच्च आदर्शों, ज्ञानार्जन और यात्राओं में आनंद प्राप्त करता है। प्रत्येक परिस्थिति में आपका सकारात्मक दृष्टिकोण बना रहता है।',
  },
  {
    index: 9,
    number: 10,
    en: 'Capricorn',
    sanskrit: 'Makara',
    hi: 'मकर',
    lord: 'Sa',
    elementEn: 'Earth',
    elementHi: 'पृथ्वी',
    lagnaInsightEn:
      'Disciplined, pragmatic, and steadfast, you rise steadily through patience, responsibility, and enduring commitment to your craft.',
    lagnaInsightHi:
      'आप अनुशासित, कर्मठ और व्यावहारिक सोच वाले व्यक्ति हैं। धैर्य और उत्तरदायित्व के साथ आप जीवन में ऊँचे शिखर प्राप्त करते हैं।',
    moonInsightEn:
      'Composed and resourceful under pressure, your quiet perseverance builds long-term respect and lasting material security.',
    moonInsightHi:
      'आपका मन गंभीर और धैर्यशील है। विषम परिस्थितियों में भी आप संयम बनाए रखते हैं और निरंतर प्रयास से मान-सम्मान अर्जित करते हैं।',
  },
  {
    index: 10,
    number: 11,
    en: 'Aquarius',
    sanskrit: 'Kumbha',
    hi: 'कुंभ',
    lord: 'Sa',
    elementEn: 'Air',
    elementHi: 'वायु',
    lagnaInsightEn:
      'Independent, visionary, and humanitarian, you look beyond convention to contribute original ideas for collective wellbeing.',
    lagnaInsightHi:
      'आप स्वतंत्र विचारक, दूरदर्शी और परोपकारी स्वभाव के हैं। परंपरा से आगे बढ़कर समाज के हित में नवीन विचार प्रस्तुत करना आपकी विशेषता है।',
    moonInsightEn:
      'Thoughtful and forward-looking, you value intellectual freedom, sincere friendships, and purposeful community impact.',
    moonInsightHi:
      'आपका मन विवेकशील और प्रगतिकामी है। वैचारिक स्वतंत्रता, सच्ची मित्रता और लोक-कल्याण के कार्यों में आपको प्रसन्नता मिलती है।',
  },
  {
    index: 11,
    number: 12,
    en: 'Pisces',
    sanskrit: 'Meena',
    hi: 'मीन',
    lord: 'Ju',
    elementEn: 'Water',
    elementHi: 'जल',
    lagnaInsightEn:
      'Gentle, imaginative, and spiritually attuned, you carry deep empathy and a natural receptivity to higher wisdom and art.',
    lagnaInsightHi:
      'आप सौम्य, कल्पनाशील और आध्यात्मिक रुचि वाले व्यक्तित्व हैं। करुणा, कला और उच्च ज्ञान के प्रति आपका स्वाभाविक आकर्षण रहता है।',
    moonInsightEn:
      'Reflective and compassionate, your serene intuition guides you toward healing, creativity, and inner tranquility.',
    moonInsightHi:
      'आपका मन शांत, दयालु और अंतर्दृष्टि से युक्त है। ध्यान, सृजन और सेवा भाव से आपको असीम मानसिक शांति प्राप्त होती है।',
  },
];

export interface PlanetMeta {
  key: PlanetKey;
  abbrEn: string;
  abbrHi: string;
  en: string;
  sanskrit: string;
  hi: string;
}

export const PLANETS: Record<PlanetKey, PlanetMeta> = {
  Su: { key: 'Su', abbrEn: 'Su', abbrHi: 'सू', en: 'Sun', sanskrit: 'Surya', hi: 'सूर्य' },
  Mo: { key: 'Mo', abbrEn: 'Mo', abbrHi: 'चं', en: 'Moon', sanskrit: 'Chandra', hi: 'चंद्र' },
  Ma: { key: 'Ma', abbrEn: 'Ma', abbrHi: 'मं', en: 'Mars', sanskrit: 'Mangal', hi: 'मंगल' },
  Me: { key: 'Me', abbrEn: 'Me', abbrHi: 'बु', en: 'Mercury', sanskrit: 'Budha', hi: 'बुध' },
  Ju: { key: 'Ju', abbrEn: 'Ju', abbrHi: 'गु', en: 'Jupiter', sanskrit: 'Guru', hi: 'गुरु' },
  Ve: { key: 'Ve', abbrEn: 'Ve', abbrHi: 'शु', en: 'Venus', sanskrit: 'Shukra', hi: 'शुक्र' },
  Sa: { key: 'Sa', abbrEn: 'Sa', abbrHi: 'श', en: 'Saturn', sanskrit: 'Shani', hi: 'शनि' },
  Ra: { key: 'Ra', abbrEn: 'Ra', abbrHi: 'रा', en: 'Rahu', sanskrit: 'Rahu', hi: 'राहु' },
  Ke: { key: 'Ke', abbrEn: 'Ke', abbrHi: 'के', en: 'Ketu', sanskrit: 'Ketu', hi: 'केतु' },
};

export type GanaType = 'Deva' | 'Manushya' | 'Rakshasa';
export type NadiType = 'Adi' | 'Madhya' | 'Antya';

export interface NakshatraInfo {
  index: number; // 0..26
  en: string;
  hi: string;
  lord: PlanetKey;
  gana: GanaType;
  nadi: NadiType;
  yoniIndex: number; // 0..13
  yoniEn: string;
  yoniHi: string;
}

export const NAKSHATRAS: NakshatraInfo[] = [
  { index: 0, en: 'Ashwini', hi: 'अश्विनी', lord: 'Ke', gana: 'Deva', nadi: 'Adi', yoniIndex: 0, yoniEn: 'Horse', yoniHi: 'अश्व' },
  { index: 1, en: 'Bharani', hi: 'भरणी', lord: 'Ve', gana: 'Manushya', nadi: 'Madhya', yoniIndex: 1, yoniEn: 'Elephant', yoniHi: 'गज' },
  { index: 2, en: 'Krittika', hi: 'कृत्तिका', lord: 'Su', gana: 'Rakshasa', nadi: 'Antya', yoniIndex: 2, yoniEn: 'Sheep', yoniHi: 'मेष' },
  { index: 3, en: 'Rohini', hi: 'रोहिणी', lord: 'Mo', gana: 'Manushya', nadi: 'Antya', yoniIndex: 3, yoniEn: 'Serpent', yoniHi: 'सर्प' },
  { index: 4, en: 'Mrigashira', hi: 'मृगशिरा', lord: 'Ma', gana: 'Deva', nadi: 'Madhya', yoniIndex: 3, yoniEn: 'Serpent', yoniHi: 'सर्प' },
  { index: 5, en: 'Ardra', hi: 'आर्द्रा', lord: 'Ra', gana: 'Manushya', nadi: 'Adi', yoniIndex: 4, yoniEn: 'Dog', yoniHi: 'श्वान' },
  { index: 6, en: 'Punarvasu', hi: 'पुनर्वसु', lord: 'Ju', gana: 'Deva', nadi: 'Adi', yoniIndex: 5, yoniEn: 'Cat', yoniHi: 'मार्जार' },
  { index: 7, en: 'Pushya', hi: 'पुष्य', lord: 'Sa', gana: 'Deva', nadi: 'Madhya', yoniIndex: 2, yoniEn: 'Sheep', yoniHi: 'मेष' },
  { index: 8, en: 'Ashlesha', hi: 'आश्लेषा', lord: 'Me', gana: 'Rakshasa', nadi: 'Antya', yoniIndex: 5, yoniEn: 'Cat', yoniHi: 'मार्जार' },
  { index: 9, en: 'Magha', hi: 'मघा', lord: 'Ke', gana: 'Rakshasa', nadi: 'Antya', yoniIndex: 6, yoniEn: 'Rat', yoniHi: 'मूषक' },
  { index: 10, en: 'Purva Phalguni', hi: 'पूर्वा फाल्गुनी', lord: 'Ve', gana: 'Manushya', nadi: 'Madhya', yoniIndex: 6, yoniEn: 'Rat', yoniHi: 'मूषक' },
  { index: 11, en: 'Uttara Phalguni', hi: 'उत्तरा फाल्गुनी', lord: 'Su', gana: 'Manushya', nadi: 'Adi', yoniIndex: 7, yoniEn: 'Cow', yoniHi: 'गौ' },
  { index: 12, en: 'Hasta', hi: 'हस्त', lord: 'Mo', gana: 'Deva', nadi: 'Adi', yoniIndex: 8, yoniEn: 'Buffalo', yoniHi: 'महिष' },
  { index: 13, en: 'Chitra', hi: 'चित्रा', lord: 'Ma', gana: 'Rakshasa', nadi: 'Madhya', yoniIndex: 9, yoniEn: 'Tiger', yoniHi: 'व्याघ्र' },
  { index: 14, en: 'Swati', hi: 'स्वाति', lord: 'Ra', gana: 'Deva', nadi: 'Antya', yoniIndex: 8, yoniEn: 'Buffalo', yoniHi: 'महिष' },
  { index: 15, en: 'Vishakha', hi: 'विशाखा', lord: 'Ju', gana: 'Rakshasa', nadi: 'Antya', yoniIndex: 9, yoniEn: 'Tiger', yoniHi: 'व्याघ्र' },
  { index: 16, en: 'Anuradha', hi: 'अनुराधा', lord: 'Sa', gana: 'Deva', nadi: 'Madhya', yoniIndex: 10, yoniEn: 'Deer', yoniHi: 'मृग' },
  { index: 17, en: 'Jyeshtha', hi: 'ज्येष्ठा', lord: 'Me', gana: 'Rakshasa', nadi: 'Adi', yoniIndex: 10, yoniEn: 'Deer', yoniHi: 'मृग' },
  { index: 18, en: 'Mula', hi: 'मूल', lord: 'Ke', gana: 'Rakshasa', nadi: 'Adi', yoniIndex: 4, yoniEn: 'Dog', yoniHi: 'श्वान' },
  { index: 19, en: 'Purva Ashadha', hi: 'पूर्वाषाढ़ा', lord: 'Ve', gana: 'Manushya', nadi: 'Madhya', yoniIndex: 11, yoniEn: 'Monkey', yoniHi: 'वानर' },
  { index: 20, en: 'Uttara Ashadha', hi: 'उत्तराषाढ़ा', lord: 'Su', gana: 'Manushya', nadi: 'Antya', yoniIndex: 12, yoniEn: 'Mongoose', yoniHi: 'नकुल' },
  { index: 21, en: 'Shravana', hi: 'श्रवण', lord: 'Mo', gana: 'Deva', nadi: 'Antya', yoniIndex: 11, yoniEn: 'Monkey', yoniHi: 'वानर' },
  { index: 22, en: 'Dhanishta', hi: 'धनिष्ठा', lord: 'Ma', gana: 'Rakshasa', nadi: 'Madhya', yoniIndex: 13, yoniEn: 'Lion', yoniHi: 'सिंह' },
  { index: 23, en: 'Shatabhisha', hi: 'शतभिषा', lord: 'Ra', gana: 'Rakshasa', nadi: 'Adi', yoniIndex: 0, yoniEn: 'Horse', yoniHi: 'अश्व' },
  { index: 24, en: 'Purva Bhadrapada', hi: 'पूर्व भाद्रपद', lord: 'Ju', gana: 'Manushya', nadi: 'Adi', yoniIndex: 13, yoniEn: 'Lion', yoniHi: 'सिंह' },
  { index: 25, en: 'Uttara Bhadrapada', hi: 'उत्तर भाद्रपद', lord: 'Sa', gana: 'Manushya', nadi: 'Madhya', yoniIndex: 7, yoniEn: 'Cow', yoniHi: 'गौ' },
  { index: 26, en: 'Revati', hi: 'रेवती', lord: 'Me', gana: 'Deva', nadi: 'Antya', yoniIndex: 1, yoniEn: 'Elephant', yoniHi: 'गज' },
];

export const TITHI_NAMES: { en: string; hi: string }[] = [
  { en: 'Pratipada', hi: 'प्रतिपदा' },
  { en: 'Dwitiya', hi: 'द्वितीया' },
  { en: 'Tritiya', hi: 'तृतीया' },
  { en: 'Chaturthi', hi: 'चतुर्थी' },
  { en: 'Panchami', hi: 'पंचमी' },
  { en: 'Shashthi', hi: 'षष्ठी' },
  { en: 'Saptami', hi: 'सप्तमी' },
  { en: 'Ashtami', hi: 'अष्टमी' },
  { en: 'Navami', hi: 'नवमी' },
  { en: 'Dashami', hi: 'दशमी' },
  { en: 'Ekadashi', hi: 'एकादशी' },
  { en: 'Dwadashi', hi: 'द्वादशी' },
  { en: 'Trayodashi', hi: 'त्रयोदशी' },
  { en: 'Chaturdashi', hi: 'चतुर्दशी' },
  { en: 'Purnima', hi: 'पूर्णिमा' },
  { en: 'Amavasya', hi: 'अमावस्या' },
];

export const YOGA_NAMES: { en: string; hi: string }[] = [
  { en: 'Vishkumbha', hi: 'विष्कुम्भ' },
  { en: 'Priti', hi: 'प्रीति' },
  { en: 'Ayushman', hi: 'आयुष्मान' },
  { en: 'Saubhagya', hi: 'सौभाग्य' },
  { en: 'Shobhana', hi: 'शोभन' },
  { en: 'Atiganda', hi: 'अतिगण्ड' },
  { en: 'Sukarma', hi: 'सुकर्मा' },
  { en: 'Dhriti', hi: 'धृति' },
  { en: 'Shula', hi: 'शूल' },
  { en: 'Ganda', hi: 'गण्ड' },
  { en: 'Vriddhi', hi: 'वृद्धि' },
  { en: 'Dhruva', hi: 'ध्रुव' },
  { en: 'Vyaghata', hi: 'व्याघात' },
  { en: 'Harshana', hi: 'हर्षण' },
  { en: 'Vajra', hi: 'वज्र' },
  { en: 'Siddhi', hi: 'सिद्धि' },
  { en: 'Vyatipata', hi: 'व्यतीपात' },
  { en: 'Variyana', hi: 'वरीयान' },
  { en: 'Parigha', hi: 'परिघ' },
  { en: 'Shiva', hi: 'शिव' },
  { en: 'Siddha', hi: 'सिद्ध' },
  { en: 'Sadhya', hi: 'साध्य' },
  { en: 'Shubha', hi: 'शुभ' },
  { en: 'Shukla', hi: 'शुक्ल' },
  { en: 'Brahma', hi: 'ब्रह्म' },
  { en: 'Indra', hi: 'इन्द्र' },
  { en: 'Vaidhriti', hi: 'वैधृति' },
];

export const KARANA_NAMES: Record<string, { en: string; hi: string }> = {
  Kimstughna: { en: 'Kimstughna', hi: 'किंस्तुघ्न' },
  Bava: { en: 'Bava', hi: 'बव' },
  Balava: { en: 'Balava', hi: 'बालव' },
  Kaulava: { en: 'Kaulava', hi: 'कौलव' },
  Taitila: { en: 'Taitila', hi: 'तैतिल' },
  Garaja: { en: 'Garaja', hi: 'गरज' },
  Vanija: { en: 'Vanija', hi: 'वणिज' },
  Vishti: { en: 'Vishti (Bhadra)', hi: 'विष्टि (भद्रा)' },
  Shakuni: { en: 'Shakuni', hi: 'शकुनि' },
  Chatushpada: { en: 'Chatushpada', hi: 'चतुष्पद' },
  Nagava: { en: 'Nagava', hi: 'नागव' },
};

export const VAAR_NAMES: { en: string; vedicEn: string; hi: string; lordEn: string; lordHi: string }[] = [
  { en: 'Sunday', vedicEn: 'Ravivaar', hi: 'रविवार', lordEn: 'Sun (Surya)', lordHi: 'सूर्य' },
  { en: 'Monday', vedicEn: 'Somvaar', hi: 'सोमवार', lordEn: 'Moon (Chandra)', lordHi: 'चंद्र' },
  { en: 'Tuesday', vedicEn: 'Mangalvaar', hi: 'मंगलवार', lordEn: 'Mars (Mangal)', lordHi: 'मंगल' },
  { en: 'Wednesday', vedicEn: 'Budhvaar', hi: 'बुधवार', lordEn: 'Mercury (Budha)', lordHi: 'बुध' },
  { en: 'Thursday', vedicEn: 'Guruvaar', hi: 'गुरुवार', lordEn: 'Jupiter (Guru)', lordHi: 'गुरु' },
  { en: 'Friday', vedicEn: 'Shukravaar', hi: 'शुक्रवार', lordEn: 'Venus (Shukra)', lordHi: 'शुक्र' },
  { en: 'Saturday', vedicEn: 'Shanivaar', hi: 'शनिवार', lordEn: 'Saturn (Shani)', lordHi: 'शनि' },
];
