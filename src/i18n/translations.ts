export type Language = 'en' | 'hi';

export interface Translations {
  brandTitle: string;
  brandSubtitle: string;
  navKundali: string;
  navPanchang: string;
  navMilan: string;
  langToggleLabel: string;

  // Kundali module
  kundaliHeading: string;
  kundaliDesc: string;
  fullName: string;
  fullNamePlaceholder: string;
  dateOfBirth: string;
  timeOfBirth: string;
  birthPlace: string;
  houseSystemLabel: string;
  wholeSignLabel: string;
  sripatiLabel: string;
  searchCityPlaceholder: string;
  manualCoordsToggle: string;
  useCityListToggle: string;
  latitude: string;
  longitude: string;
  timezone: string;
  generateKundali: string;
  resetForm: string;
  northIndianChartTitle: string;
  navamshaChartTitle: string;
  northIndianChartHint: string;
  navamshaChartHint: string;
  avakhadaTitle: string;
  lagnaLabel: string;
  moonSignLabel: string;
  nakshatraPadaLabel: string;
  tithiLabel: string;
  ganaLabel: string;
  nadiLabel: string;
  yoniLabel: string;
  varnaLabel: string;
  vashyaLabel: string;
  ayanamsaLabel: string;
  grahSthitiTitle: string;
  colPlanet: string;
  colSign: string;
  colDegree: string;
  colNakshatra: string;
  colHouse: string;
  detailedPhalitTitle: string;
  lagnaPhalitTitle: string;
  personalityLabel: string;
  healthLabel: string;
  moonPhalitTitle: string;
  mindLabel: string;
  nakshatraEffectLabel: string;
  keyYogasTitle: string;
  yogaPresentLabel: string;
  yogaAbsentLabel: string;
  currentDashaTitle: string;
  activeMahadashaLabel: string;
  activeAntardashaLabel: string;
  mahadashaTimelineLabel: string;
  vedicRemediesTitle: string;
  retrogradeShort: string;
  retrogradeLabel: string;
  combustLabel: string;
  colStatus: string;
  padaLabel: string;

  // Result screen & Sampoorna Janam Patrika
  patrikaTitle: string;
  milanReportTitle: string;
  backEditBtn: string;
  printPdfBtn: string;
  moonChartTitle: string;
  moonChartHint: string;
  payaLabel: string;
  luckyGemLabel: string;
  luckyColorLabel: string;
  luckyNumbersLabel: string;
  luckyDaysLabel: string;
  tabCharts: string;
  tabLife: string;
  tabPlanets: string;
  tabDoshaYoga: string;
  tabDasha: string;
  tabUpay: string;
  tabChat: string;
  lifePredictionsHeading: string;
  navagrahaHeading: string;
  doshaYogaHeading: string;
  shubhYogasHeading: string;
  upayHeading: string;
  mantrasHeading: string;
  daanaHeading: string;
  gemstoneHeading: string;
  dailyUpayHeading: string;
  gemSubstituteLabel: string;
  gemMetalLabel: string;
  gemFingerLabel: string;
  gemDayLabel: string;

  // Panchang module
  panchangHeading: string;
  panchangDesc: string;
  selectDate: string;
  selectCity: string;
  todayBtn: string;
  vaarLabel: string;
  dayLordLabel: string;
  pakshaLabel: string;
  shuklaPaksha: string;
  krishnaPaksha: string;
  yogaLabel: string;
  karanaLabel: string;
  sunriseLabel: string;
  sunsetLabel: string;
  rahuKaalLabel: string;
  rahuKaalNote: string;
  abhijitLabel: string;
  abhijitNote: string;
  daytimeTimingsTitle: string;
  panchangElementsTitle: string;

  // Milan module
  milanHeading: string;
  milanDesc: string;
  boyDetailsTitle: string;
  girlDetailsTitle: string;
  boyNamePlaceholder: string;
  girlNamePlaceholder: string;
  checkMatchBtn: string;
  ashtakootScoreTitle: string;
  outOf36: string;
  kootaBreakdownTitle: string;
  colKoota: string;
  colBoy: string;
  colGirl: string;
  colPoints: string;
  manglikCheckTitle: string;
  manglikYes: string;
  manglikNo: string;
  manglikHousePrefix: string;
  manglikCancelledNote: string;
  manglikMismatchNote: string;
  manglikClearNote: string;
  totalRow: string;

  // Validation
  errNameRequired: string;
  errDateRequired: string;
  errTimeInvalid: string;
  errLatInvalid: string;
  errLonInvalid: string;
  errBoyNameRequired: string;
  errGirlNameRequired: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  hi: {
    brandTitle: 'ऋषिव',
    brandSubtitle: 'वैदिक ज्योतिष',
    navKundali: 'जन्म कुंडली',
    navPanchang: 'दैनिक पंचांग',
    navMilan: 'कुंडली मिलान',
    langToggleLabel: 'English',

    kundaliHeading: 'निःशुल्क जन्म कुंडली',
    kundaliDesc:
      'लाहिड़ी (चित्रपक्ष) अयनांश एवं पाराशरी सिद्धांतों पर आधारित सटीक निरयण कुंडली, नवमांश चक्र व विस्तृत हिंदी फलित।',
    fullName: 'पूरा नाम',
    fullNamePlaceholder: 'उदा. आरव शर्मा',
    dateOfBirth: 'जन्म तिथि',
    timeOfBirth: 'जन्म समय',
    birthPlace: 'जन्म स्थान (शहर)',
    houseSystemLabel: 'भाव पद्धति',
    wholeSignLabel: 'पूर्ण राशि (Whole Sign)',
    sripatiLabel: 'श्रीपति भाव (Sripati)',
    searchCityPlaceholder: '170+ भारतीय शहर खोजें...',
    manualCoordsToggle: 'अक्षांश/देशांतर लिखें',
    useCityListToggle: 'शहर सूची से चुनें',
    latitude: 'अक्षांश (°उ)',
    longitude: 'देशांतर (°पू)',
    timezone: 'समय क्षेत्र (UTC+)',
    generateKundali: 'जन्म कुंडली बनाएं',
    resetForm: 'रीसेट',
    northIndianChartTitle: 'लग्न चक्र (D1)',
    navamshaChartTitle: 'नवमांश चक्र (D9)',
    northIndianChartHint: 'प्रथम भाव शीर्ष मध्य में है; अंक राशि (1–12) दर्शाते हैं।',
    navamshaChartHint: 'विवाह, भाग्य एवं ग्रहों के सूक्ष्म बल का नवमांश विश्लेषण।',
    avakhadaTitle: 'अवखड़ा चक्र एवं मूल विवरण',
    lagnaLabel: 'लग्न',
    moonSignLabel: 'चंद्र राशि',
    nakshatraPadaLabel: 'नक्षत्र एवं चरण',
    tithiLabel: 'जन्म तिथि (पंचांग)',
    ganaLabel: 'गण',
    nadiLabel: 'नाड़ी',
    yoniLabel: 'योनि',
    varnaLabel: 'वर्ण',
    vashyaLabel: 'वश्य',
    ayanamsaLabel: 'लाहिड़ी अयनांश',
    grahSthitiTitle: 'ग्रह स्थिति तालिका',
    colPlanet: 'ग्रह',
    colSign: 'राशि',
    colDegree: 'अंश (डिग्री)',
    colNakshatra: 'नक्षत्र एवं चरण',
    colHouse: 'भाव',
    detailedPhalitTitle: 'विस्तृत हिंदी फलित (पाराशरी विश्लेषण)',
    lagnaPhalitTitle: 'लग्न फलित — व्यक्तित्व और स्वास्थ्य',
    personalityLabel: 'व्यक्तित्व एवं जीवन दृष्टिकोण',
    healthLabel: 'स्वास्थ्य एवं जीवनशैली संकेत',
    moonPhalitTitle: 'चंद्र राशि एवं नक्षत्र फलित — मन और स्वभाव',
    mindLabel: 'मानसिक प्रवृत्ति एवं भावनाएँ',
    nakshatraEffectLabel: 'जन्म नक्षत्र का प्रभाव',
    keyYogasTitle: 'प्रमुख योग एवं मंगल दोष की जाँच',
    yogaPresentLabel: 'योग विद्यमान',
    yogaAbsentLabel: 'सामान्य स्थिति',
    currentDashaTitle: 'वर्तमान विंशोत्तरी महादशा का प्रभाव',
    activeMahadashaLabel: 'वर्तमान महादशा',
    activeAntardashaLabel: 'वर्तमान अंतर्दशा',
    mahadashaTimelineLabel: 'विंशोत्तरी महादशा क्रम',
    vedicRemediesTitle: 'सरल वैदिक उपाय',
    retrogradeShort: 'व',
    retrogradeLabel: 'वक्री',
    combustLabel: 'अस्त',
    colStatus: 'स्थिति',
    padaLabel: 'चरण',

    patrikaTitle: 'संपूर्ण जन्म पत्रिका',
    milanReportTitle: 'कुंडली मिलान रिपोर्ट',
    backEditBtn: 'वापस / विवरण बदलें',
    printPdfBtn: 'प्रिंट / PDF सहेजें',
    moonChartTitle: 'चंद्र कुंडली (Moon Chart)',
    moonChartHint: 'जन्म चंद्र राशि को प्रथम भाव मानकर मन व गोचर फलित का चक्र।',
    payaLabel: 'पाया',
    luckyGemLabel: 'भाग्य रत्न',
    luckyColorLabel: 'शुभ रंग',
    luckyNumbersLabel: 'शुभ अंक',
    luckyDaysLabel: 'शुभ दिन',
    tabCharts: 'कुंडली एवं अवखड़ा',
    tabLife: 'विस्तृत जीवन फलित',
    tabPlanets: 'नवग्रह भाव फल',
    tabDoshaYoga: 'योग एवं दोष',
    tabDasha: 'विंशोत्तरी महादशा',
    tabUpay: 'वैदिक उपाय एवं रत्न',
    tabChat: 'पंडित जी से पूछें',
    lifePredictionsHeading: 'विस्तृत जीवन फलित',
    navagrahaHeading: 'नवग्रह भाव फल (सभी 9 ग्रहों का विश्लेषण)',
    doshaYogaHeading: 'दोष विश्लेषण (मांगलिक, कालसर्प, साढ़ेसाती)',
    shubhYogasHeading: 'कुंडली के प्रमुख शुभ योग',
    upayHeading: 'वैदिक उपाय, मंत्र एवं रत्न सुझाव',
    mantrasHeading: 'व्यक्तिगत ग्रह बीज मंत्र',
    daanaHeading: 'शुभ दान (ग्रह शांति हेतु)',
    gemstoneHeading: 'लग्नेश एवं त्रिकोण रत्न सुझाव',
    dailyUpayHeading: 'सरल दैनिक आध्यात्मिक उपाय',
    gemSubstituteLabel: 'उपरत्न',
    gemMetalLabel: 'धातु',
    gemFingerLabel: 'अंगुली',
    gemDayLabel: 'धारण समय',

    panchangHeading: 'दैनिक पंचांग',
    panchangDesc: 'चयनित स्थान के सूर्योदय के अनुसार प्रामाणिक हिंदू पंचांग एवं शुभ-अशुभ मुहूर्त।',
    selectDate: 'तिथि चुनें',
    selectCity: 'स्थान (शहर)',
    todayBtn: 'आज',
    vaarLabel: 'वार',
    dayLordLabel: 'वार स्वामी',
    pakshaLabel: 'पक्ष',
    shuklaPaksha: 'शुक्ल पक्ष',
    krishnaPaksha: 'कृष्ण पक्ष',
    yogaLabel: 'योग',
    karanaLabel: 'करण',
    sunriseLabel: 'सूर्योदय',
    sunsetLabel: 'सूर्यास्त',
    rahuKaalLabel: 'राहु काल',
    rahuKaalNote: 'इस अवधि में नए शुभ कार्य आरंभ करने से बचें',
    abhijitLabel: 'अभिजीत मुहूर्त',
    abhijitNote: 'महत्वपूर्ण एवं शुभ कार्यों के लिए मध्याह्न का श्रेष्ठ समय',
    daytimeTimingsTitle: 'सूर्य एवं मुहूर्त समय',
    panchangElementsTitle: 'पंचांग के पाँच अंग',

    milanHeading: 'कुंडली मिलान (36 गुण मिलान)',
    milanDesc: 'शास्त्रीय अष्टकूट गुण मिलान, मांगलिक दोष विश्लेषण और स्पष्ट विवाह निष्कर्ष।',
    boyDetailsTitle: 'वर (लड़का) का जन्म विवरण',
    girlDetailsTitle: 'वधू (लड़की) का जन्म विवरण',
    boyNamePlaceholder: 'उदा. रोहन वर्मा',
    girlNamePlaceholder: 'उदा. अनन्या मिश्रा',
    checkMatchBtn: '36 गुण मिलान करें',
    ashtakootScoreTitle: 'कुल अष्टकूट स्कोर',
    outOf36: 'अष्टकूट गुण',
    kootaBreakdownTitle: 'अष्टकूट विस्तृत तालिका (8 कूट)',
    colKoota: 'कूट',
    colBoy: 'वर',
    colGirl: 'वधू',
    colPoints: 'प्राप्तांक',
    manglikCheckTitle: 'मांगलिक दोष मिलान',
    manglikYes: 'मांगलिक',
    manglikNo: 'अमांगलिक',
    manglikHousePrefix: 'मंगल भाव',
    manglikCancelledNote:
      'वर एवं वधू दोनों की कुंडलियों में मंगल दोष होने से शास्त्रीय मान्यता के अनुसार मांगलिक दोष स्वतः निरस्त (परिहार) हो जाता है।',
    manglikMismatchNote:
      'एक कुंडली में मांगलिक योग है तथा दूसरे में नहीं। विवाह पूर्व योग्य ज्योतिषाचार्य से मंगल दोष परिहार की पुष्टि अवश्य कराएं।',
    manglikClearNote: 'वर एवं वधू दोनों की जन्म कुंडलियों में लग्न से मांगलिक दोष नहीं है।',
    totalRow: 'कुल अष्टकूट योग',

    errNameRequired: 'कृपया पूरा नाम दर्ज करें।',
    errDateRequired: 'कृपया सही जन्म तिथि चुनें।',
    errTimeInvalid: 'कृपया सही घंटा (1–12) और मिनट (00–59) दर्ज करें।',
    errLatInvalid: 'अक्षांश -66 से 66 के बीच होना चाहिए।',
    errLonInvalid: 'देशांतर -180 से 180 के बीच होना चाहिए।',
    errBoyNameRequired: 'कृपया वर का नाम दर्ज करें।',
    errGirlNameRequired: 'कृपया वधू का नाम दर्ज करें।',
  },
  en: {
    brandTitle: 'RISHIV',
    brandSubtitle: 'Vedic Astrology',
    navKundali: 'Janam Kundali',
    navPanchang: 'Daily Panchang',
    navMilan: 'Kundali Milan',
    langToggleLabel: 'हिंदी',

    kundaliHeading: 'Free Janam Kundali',
    kundaliDesc:
      'High-precision Sidereal (Lahiri Ayanamsa) Lagna & Navamsha charts with Parashari Vedic analysis.',
    fullName: 'Full Name',
    fullNamePlaceholder: 'e.g. Aarav Sharma',
    dateOfBirth: 'Date of Birth',
    timeOfBirth: 'Time of Birth',
    birthPlace: 'Birth Place',
    houseSystemLabel: 'House System',
    wholeSignLabel: 'Whole Sign',
    sripatiLabel: 'Sripati Bhava',
    searchCityPlaceholder: 'Search 170+ Indian cities...',
    manualCoordsToggle: 'Enter manual Lat/Long',
    useCityListToggle: 'Choose from city list',
    latitude: 'Latitude (°N)',
    longitude: 'Longitude (°E)',
    timezone: 'Timezone (UTC+)',
    generateKundali: 'Generate Kundali',
    resetForm: 'Reset',
    northIndianChartTitle: 'Lagna Chart (D1)',
    navamshaChartTitle: 'Navamsha Chart (D9)',
    northIndianChartHint: 'House 1 starts at top center; numbers denote Rashi (1–12).',
    navamshaChartHint: 'Divisional chart reflecting planetary dignity, fortune, and marriage.',
    avakhadaTitle: 'Avakhada Chakra & Birth Summary',
    lagnaLabel: 'Lagna (Ascendant)',
    moonSignLabel: 'Moon Sign (Rashi)',
    nakshatraPadaLabel: 'Nakshatra & Pada',
    tithiLabel: 'Birth Tithi',
    ganaLabel: 'Gana',
    nadiLabel: 'Nadi',
    yoniLabel: 'Yoni',
    varnaLabel: 'Varna',
    vashyaLabel: 'Vashya',
    ayanamsaLabel: 'Lahiri Ayanamsa',
    grahSthitiTitle: 'Planetary Positions (Grah Sthiti)',
    colPlanet: 'Planet',
    colSign: 'Rashi (Sign)',
    colDegree: 'Degree',
    colNakshatra: 'Nakshatra & Pada',
    colHouse: 'House',
    detailedPhalitTitle: 'Detailed Parashari Jyotish Analysis',
    lagnaPhalitTitle: 'Lagna Analysis — Personality & Health',
    personalityLabel: 'Personality & Disposition',
    healthLabel: 'Health & Vitality Guidance',
    moonPhalitTitle: 'Moon Rashi & Nakshatra — Mind & Nature',
    mindLabel: 'Emotional & Mental Temperament',
    nakshatraEffectLabel: 'Birth Nakshatra Influence',
    keyYogasTitle: 'Key Yogas & Manglik Dosha Check',
    yogaPresentLabel: 'Present',
    yogaAbsentLabel: 'Not Formed',
    currentDashaTitle: 'Current Vimshottari Mahadasha Impact',
    activeMahadashaLabel: 'Current Mahadasha',
    activeAntardashaLabel: 'Current Antardasha',
    mahadashaTimelineLabel: 'Vimshottari Mahadasha Sequence',
    vedicRemediesTitle: 'Simple Vedic Remedies',
    retrogradeShort: 'R',
    retrogradeLabel: 'Retrograde',
    combustLabel: 'Combust',
    colStatus: 'Status',
    padaLabel: 'Pada',

    patrikaTitle: 'Sampoorna Janam Patrika',
    milanReportTitle: 'Kundali Milan Report',
    backEditBtn: 'Back / Edit Details',
    printPdfBtn: 'Print / Save PDF',
    moonChartTitle: 'Moon Chart (Chandra Kundali)',
    moonChartHint: 'Houses counted from natal Moon sign for emotional and transit perspective.',
    payaLabel: 'Paya (Foot)',
    luckyGemLabel: 'Lucky Gem',
    luckyColorLabel: 'Lucky Color',
    luckyNumbersLabel: 'Lucky Numbers',
    luckyDaysLabel: 'Lucky Days',
    tabCharts: 'Charts & Avakhada',
    tabLife: 'Life Predictions',
    tabPlanets: '9 Planets in Houses',
    tabDoshaYoga: 'Dosha & Yogas',
    tabDasha: 'Mahadasha',
    tabUpay: 'Remedies & Gems',
    tabChat: 'Ask Pandit Ji',
    lifePredictionsHeading: 'Detailed Life Predictions',
    navagrahaHeading: 'Planet-in-House Analysis (Navagraha Bhava Phal)',
    doshaYogaHeading: 'Dosha Analysis (Manglik, Kaalsarp & Sade Sati)',
    shubhYogasHeading: 'Auspicious Yogas in Your Chart',
    upayHeading: 'Vedic Upay, Beej Mantras & Gemstone Guide',
    mantrasHeading: 'Personalized Beej Mantras',
    daanaHeading: 'Recommended Daana (Charity)',
    gemstoneHeading: 'Gemstone Recommendations (Lagna & Trikona Lords)',
    dailyUpayHeading: 'Simple Daily Spiritual Remedies',
    gemSubstituteLabel: 'Substitute',
    gemMetalLabel: 'Metal',
    gemFingerLabel: 'Finger',
    gemDayLabel: 'Best Time',

    panchangHeading: 'Daily Panchang',
    panchangDesc: 'Authentic Hindu calendar timings calculated for sunrise at your chosen location.',
    selectDate: 'Date',
    selectCity: 'Location',
    todayBtn: 'Today',
    vaarLabel: 'Hindu Day (Vaar)',
    dayLordLabel: 'Day Lord (Swami)',
    pakshaLabel: 'Paksha',
    shuklaPaksha: 'Shukla Paksha',
    krishnaPaksha: 'Krishna Paksha',
    yogaLabel: 'Yoga',
    karanaLabel: 'Karana',
    sunriseLabel: 'Sunrise (Suryodaya)',
    sunsetLabel: 'Sunset (Suryast)',
    rahuKaalLabel: 'Rahu Kaal',
    rahuKaalNote: 'Avoid starting new auspicious ventures',
    abhijitLabel: 'Abhijit Muhurat',
    abhijitNote: 'Favorable midday window for important tasks',
    daytimeTimingsTitle: 'Solar & Muhurat Timings',
    panchangElementsTitle: 'Panchang Elements',

    milanHeading: 'Kundali Milan (36 Gun)',
    milanDesc: 'Classical Ashtakoot compatibility matching and Manglik Dosha evaluation.',
    boyDetailsTitle: "Boy's Birth Details (Var)",
    girlDetailsTitle: "Girl's Birth Details (Vadhu)",
    boyNamePlaceholder: 'e.g. Rohan Verma',
    girlNamePlaceholder: 'e.g. Ananya Mishra',
    checkMatchBtn: 'Calculate 36 Gun Match',
    ashtakootScoreTitle: 'Ashtakoot Compatibility Score',
    outOf36: 'Ashtakoot Gun',
    kootaBreakdownTitle: '8-Koota Breakdown',
    colKoota: 'Koota',
    colBoy: 'Boy',
    colGirl: 'Girl',
    colPoints: 'Points',
    manglikCheckTitle: 'Manglik Dosha Check',
    manglikYes: 'Manglik',
    manglikNo: 'Non-Manglik',
    manglikHousePrefix: 'Mars in House',
    manglikCancelledNote:
      'Both charts indicate Manglik placement, which classically neutralizes Manglik Dosha.',
    manglikMismatchNote:
      'One chart indicates Manglik placement. Consulting a Jyotish scholar for cancellation rules is advised.',
    manglikClearNote: 'Neither chart shows Manglik Dosha from Lagna Mars placement.',
    totalRow: 'Total Ashtakoot',

    errNameRequired: 'Please enter a full name.',
    errDateRequired: 'Please select a valid date of birth.',
    errTimeInvalid: 'Please enter a valid hour (1–12) and minute (00–59).',
    errLatInvalid: 'Latitude must be between -66 and 66.',
    errLonInvalid: 'Longitude must be between -180 and 180.',
    errBoyNameRequired: "Please enter the boy's name.",
    errGirlNameRequired: "Please enter the girl's name.",
  },
};
