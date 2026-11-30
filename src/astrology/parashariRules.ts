import { PLANETS, RASHIS, type PlanetKey } from '../data/vedicConstants';
import {
  generateDetailedLifePredictions,
  type LifePredictionSection,
} from './lifePredictionsData';
import { formatPanditName } from './panditVoice';
import {
  generateNavagrahaHousePhalit,
  type PlanetHousePhalitItem,
} from './planetHousePhalit';
import type { KundaliResult } from './vedicEngine';

export interface YogaFinding {
  id: string;
  nameHi: string;
  nameEn: string;
  present: boolean;
  tone: 'auspicious' | 'caution' | 'neutral';
  detailHi: string;
  detailEn: string;
}

export interface DetailedDoshaAnalysis {
  id: 'manglik' | 'kaalsarp' | 'sadesati';
  titleHi: string;
  titleEn: string;
  status: 'yes' | 'anshik' | 'no';
  statusLabelHi: string;
  statusLabelEn: string;
  summaryHi: string;
  summaryEn: string;
  pointsHi: string[];
  pointsEn: string[];
}

export interface RemedyItem {
  titleHi: string;
  titleEn: string;
  detailHi: string;
  detailEn: string;
}

export interface MantraSuggestion {
  planet: PlanetKey;
  reasonHi: string;
  reasonEn: string;
  mantraHi: string;
  mantraEn: string;
  countHi: string;
  countEn: string;
}

export interface DaanaSuggestion {
  planet: PlanetKey;
  dayHi: string;
  dayEn: string;
  itemsHi: string;
  itemsEn: string;
}

export interface GemstoneSuggestion {
  roleHi: string;
  roleEn: string;
  planet: PlanetKey;
  gemHi: string;
  gemEn: string;
  substituteHi: string;
  substituteEn: string;
  metalHi: string;
  metalEn: string;
  fingerHi: string;
  fingerEn: string;
  dayHi: string;
  dayEn: string;
  benefitHi: string;
  benefitEn: string;
}

export interface VedicUpayPackage {
  mantras: MantraSuggestion[];
  daana: DaanaSuggestion[];
  gemstones: GemstoneSuggestion[];
  dailyRemedies: RemedyItem[];
}

export interface ParashariAnalysis {
  panditIntroHi: string[];
  panditIntroEn: string[];
  panditBlessingHi: string;
  panditBlessingEn: string;
  lagnaPersonalityHi: string;
  lagnaPersonalityEn: string;
  lagnaHealthHi: string;
  lagnaHealthEn: string;
  moonMindHi: string;
  moonMindEn: string;
  nakshatraNatureHi: string;
  nakshatraNatureEn: string;
  yogas: YogaFinding[];
  shubhYogas: YogaFinding[];
  manglikAnalysis: DetailedDoshaAnalysis;
  kaalsarpAnalysis: DetailedDoshaAnalysis;
  sadeSatiAnalysis: DetailedDoshaAnalysis;
  lifePredictions: LifePredictionSection[];
  planetInHouse: PlanetHousePhalitItem[];
  dashaEffectHi: string;
  dashaEffectEn: string;
  dashaDetailedHi: string[];
  dashaDetailedEn: string[];
  remedies: RemedyItem[];
  upayPackage: VedicUpayPackage;
}

// ---------- Lagna Personality & Health (12 Rashis) ----------

const LAGNA_HEALTH: { hi: string; en: string }[] = [
  {
    hi: 'शारीरिक ऊर्जा उत्तम रहती है, किंतु पित्त, सिरदर्द और अत्यधिक भागदौड़ से थकान के प्रति सजग रहें। प्रातःकालीन प्राणायाम और पर्याप्त जल सेवन लाभकारी है।',
    en: 'Physical vitality is strong; stay mindful of excess heat (Pitta), headaches, or overexertion. Morning pranayama and hydration sustain balance.',
  },
  {
    hi: 'रोग-प्रतिरोधक क्षमता स्थिर होती है। गले, थायरॉइड और कफ संबंधी संवेदनशीलता से बचाव हेतु संतुलित सात्विक आहार और नियमित व्यायाम उपयोगी रहेगा।',
    en: 'Steady constitution with good endurance. Protect throat and metabolic balance through light, wholesome meals and consistent daily movement.',
  },
  {
    hi: 'तंत्रिका तंत्र और श्वसन अंग संवेदनशील हो सकते हैं। मानसिक विश्राम, समय पर निद्रा और अनुलोम-विलोम अभ्यास से स्वास्थ्य उत्तम बना रहेगा।',
    en: 'Nervous system and respiratory channels need gentle care. Restful sleep, calm routines, and breathwork preserve clarity and wellness.',
  },
  {
    hi: 'पाचन तंत्र और भावनात्मक संतुलन सीधे स्वास्थ्य को प्रभावित करते हैं। ताजा गर्म भोजन, ध्यान और अनावश्यक चिंता से दूरी शरीर को स्वस्थ रखेगी।',
    en: 'Digestion closely mirrors emotional peace. Warm, freshly prepared food and mindful relaxation keep vitality resilient.',
  },
  {
    hi: 'हृदय, रीढ़ और पाचन अग्नि प्रमुख क्षेत्र हैं। सूर्य-नमस्कार, नियमित दिनचर्या और अधिक तैलीय-मसालेदार भोजन से संयम उत्तम स्वास्थ्य प्रदान करेगा।',
    en: 'Heart, spine, and digestive vitality are central. Regular sunlight, structured routines, and moderate spices support lasting strength.',
  },
  {
    hi: 'उदर और पाचन के प्रति विशेष सावधानी लाभदायक है। रेशेयुक्त सादा आहार, समयबद्ध भोजन और तनाव-मुक्ति आपकी कार्यक्षमता को बढ़ाएगी।',
    en: 'Digestive health thrives on punctuality and simplicity. Fiber-rich meals and mindful breaks prevent stress-related fatigue.',
  },
  {
    hi: 'कमर, गुर्दे और शरीर के जल-संतुलन का ध्यान रखना उपयोगी है। पर्याप्त जल, हल्का योग और जीवनशैली में संतुलन दीर्घायु व स्फूर्ति देगा।',
    en: 'Lower back and hydration balance deserve attention. Clean water intake, gentle stretching, and balanced rest support vitality.',
  },
  {
    hi: 'सहनशक्ति और पुनरुत्थान क्षमता प्रबल होती है। क्रोध और भीतर दबा तनाव कम करने हेतु ध्यान, सैर और शीतल आहार अत्यंत सहायक रहेगा।',
    en: 'Deep resilience and recovery strength; releasing bottled stress through meditation, walking, and cooling foods protects long-term health.',
  },
  {
    hi: 'यकृत, जांघों और चयापचय का ध्यान रखें। प्रातःकालीन भ्रमण, योग और मीठे-गरिष्ठ भोजन में संयम से शरीर सदैव ऊर्जावान रहेगा।',
    en: 'Liver and metabolic vigor benefit from brisk morning walks, outdoor activity, and moderation in rich or sweet foods.',
  },
  {
    hi: 'जोड़ों, घुटनों और हड्डियों के पोषण हेतु धूप, कैल्शियम युक्त आहार और नियमित स्ट्रेचिंग आवश्यक है। कार्य के साथ विश्राम का संतुलन बनाए रखें।',
    en: 'Joints, knees, and bones benefit from gentle daily mobility, sunlight, and avoiding chronic overwork.',
  },
  {
    hi: 'रक्त-संचार, पिंडलियों और स्नायु तंत्र को सुदृढ़ रखने हेतु नियमित टहलना, प्राणायाम और पर्याप्त विश्राम श्रेष्ठ फलदायी सिद्ध होगा।',
    en: 'Circulation and nervous tone flourish with regular walking, pranayama, and steady sleep schedules.',
  },
  {
    hi: 'पैरों, निद्रा और कफ संतुलन पर ध्यान देना शुभ है। जल-तत्व प्रधान होने से ध्यान, योग-निद्रा और हल्का रात्रि भोजन स्वास्थ्य की रक्षा करेगा।',
    en: 'Restorative sleep, foot care, and lightness in evening meals keep energy serene and immune strength steady.',
  },
];

// ---------- 27 Nakshatra Temperament & Nature ----------

const NAKSHATRA_NATURE: { hi: string; en: string }[] = [
  { hi: 'अश्विनी नक्षत्र के प्रभाव से आप त्वरित निर्णय, सेवाभाव, स्फूर्ति और नए आरंभ के प्रति उत्साही रहते हैं।', en: 'Ashwini bestows swift initiative, healing instincts, and zest for fresh beginnings.' },
  { hi: 'भरणी नक्षत्र आपको दृढ़ संकल्प, सृजनशीलता और कठिन उत्तरदायित्व निभाने की अद्भुत शक्ति देता है।', en: 'Bharani grants creative endurance, sincerity, and strength to carry responsibility.' },
  { hi: 'कृत्तिका नक्षत्र तेजस्विता, स्पष्टवादिता और सत्य के प्रति अडिग निष्ठा का परिचायक है।', en: 'Krittika brings sharp focus, honesty, and purifying determination.' },
  { hi: 'रोहिणी नक्षत्र सौंदर्य, कला, मधुर वाणी और भौतिक-पारिवारिक समृद्धि की स्वाभाविक आभा प्रदान करता है।', en: 'Rohini nurtures artistic grace, warmth, and steady material abundance.' },
  { hi: 'मृगशिरा नक्षत्र जिज्ञासु मन, कोमल हृदय और निरंतर ज्ञान की खोज की प्रेरणा देता है।', en: 'Mrigashira awakens gentle curiosity, adaptability, and lifelong learning.' },
  { hi: 'आर्द्रा नक्षत्र गहन चिंतन, संवेदनशीलता और अनुभव से परिपक्व होने की विलक्षण क्षमता देता है।', en: 'Ardra gives analytical depth, empathy, and transformative resilience.' },
  { hi: 'पुनर्वसु नक्षत्र आशावाद, उदारता, आध्यात्मिक रुचि और प्रत्येक चुनौती के बाद पुनः उत्थान का वरदान देता है।', en: 'Punarvasu blesses you with optimism, generosity, and renewal.' },
  { hi: 'पुष्य नक्षत्र अत्यंत शुभ माना जाता है; यह धैर्य, परोपकार, धर्मनिष्ठा और परिवार के पोषण की प्रवृत्ति देता है।', en: 'Pushya fosters patience, nourishment, ethical grounding, and quiet wisdom.' },
  { hi: 'आश्लेषा नक्षत्र सूक्ष्म अंतर्दृष्टि, कूटनीतिक बुद्धि और गूढ़ विषयों को समझने की गहरी क्षमता देता है।', en: 'Ashlesha confers sharp intuition, strategic insight, and psychological perception.' },
  { hi: 'मघा नक्षत्र स्वाभिमान, परंपरा के प्रति सम्मान और स्वाभाविक नेतृत्व गुण प्रदान करता है।', en: 'Magha imparts dignity, respect for heritage, and natural leadership poise.' },
  { hi: 'पूर्वा फाल्गुनी नक्षत्र मिलनसार स्वभाव, कला-प्रेम और जीवन में सौहार्द व आनंद की अभिलाषा देता है।', en: 'Purva Phalguni brings warmth, artistic appreciation, and joyful sociability.' },
  { hi: 'उत्तरा फाल्गुनी नक्षत्र कर्तव्यनिष्ठा, विश्वसनीयता और वचन पालन की दृढ़ भावना प्रदान करता है।', en: 'Uttara Phalguni strengthens reliability, helpfulness, and noble commitments.' },
  { hi: 'हस्त नक्षत्र कौशल, हस्तशिल्प, हास्य-विनोद और व्यावहारिक बुद्धिमत्ता का द्योतक है।', en: 'Hasta grants manual skill, resourcefulness, wit, and practical mastery.' },
  { hi: 'चित्रा नक्षत्र आकर्षक व्यक्तित्व, वास्तु-कला दृष्टि और पूर्णता की चाह प्रदान करता है।', en: 'Chitra inspires design sensibility, charisma, and craftsmanship.' },
  { hi: 'स्वाति नक्षत्र स्वतंत्रता, नम्र व्यवहार और परिस्थितियों के अनुरूप लचीलेपन की शक्ति देता है।', en: 'Swati encourages independence, courtesy, and poised flexibility.' },
  { hi: 'विशाखा नक्षत्र लक्ष्य के प्रति एकाग्रता, महत्वाकांक्षा और सतत प्रगति की ऊर्जा प्रदान करता है।', en: 'Vishakha fuels single-pointed ambition, courage, and perseverance.' },
  { hi: 'अनुराधा नक्षत्र सच्ची मित्रता, भक्तिभाव और विपरीत परिस्थितियों में भी धैर्य बनाए रखने की कला देता है।', en: 'Anuradha fosters devotion, loyal friendship, and calm composure.' },
  { hi: 'ज्येष्ठा नक्षत्र संरक्षण भाव, परिपक्व निर्णय शक्ति और उत्तरदायित्व संभालने का सामर्थ्य देता है।', en: 'Jyeshtha bestows protective instincts, maturity, and executive strength.' },
  { hi: 'मूल नक्षत्र किसी भी विषय की जड़ तक पहुँचने की शोध-प्रवृत्ति और निर्भीक सत्यनिष्ठा देता है।', en: 'Mula drives root-level inquiry, philosophical courage, and independence.' },
  { hi: 'पूर्वाषाढ़ा नक्षत्र अजेय उत्साह, प्रभावशाली वाणी और आत्मविश्वास से परिपूर्ण स्वभाव देता है।', en: 'Purva Ashadha radiates persuasion, enthusiasm, and invincible hope.' },
  { hi: 'उत्तराषाढ़ा नक्षत्र स्थायी सफलता, न्यायप्रियता और धैर्यपूर्वक लक्ष्य सिद्धि का वरदान देता है।', en: 'Uttara Ashadha grants principled integrity, patience, and enduring achievement.' },
  { hi: 'श्रवण नक्षत्र उत्तम श्रवण शक्ति, विद्या-प्रेम, विनम्रता और सुसंस्कृत आचरण प्रदान करता है।', en: 'Shravana cultivates deep listening, scholarship, humility, and grace.' },
  { hi: 'धनिष्ठा नक्षत्र संगीत-लय, सक्रियता, साहस और सामूहिक कार्यों में अग्रणी भूमिका देता है।', en: 'Dhanishta brings rhythm, ambition, adaptability, and generous prosperity.' },
  { hi: 'शतभिषा नक्षत्र स्वतंत्र चिंतन, चिकित्सा व विज्ञान में रुचि और गहन सत्य-अन्वेषण की क्षमता देता है।', en: 'Shatabhisha fosters independent thought, healing insight, and clarity.' },
  { hi: 'पूर्व भाद्रपद नक्षत्र उच्च आदर्श, आध्यात्मिक गहराई और प्रबल संकल्प शक्ति प्रदान करता है।', en: 'Purva Bhadrapada awakens idealism, spiritual depth, and quiet determination.' },
  { hi: 'उत्तर भाद्रपद नक्षत्र गंभीर विवेक, संयम, करुणा और दीर्घकालिक स्थिरता का आशीर्वाद देता है।', en: 'Uttara Bhadrapada bestows wisdom, compassion, self-control, and steadiness.' },
  { hi: 'रेवती नक्षत्र कोमल हृदय, रचनात्मक कल्पना, दयालुता और मार्गदर्शक स्वभाव प्रदान करता है।', en: 'Revati nurtures gentleness, imagination, empathy, and safe guidance.' },
];

// ---------- Vimshottari Mahadasha Interpretations (9 Lords) ----------

const MAHADASHA_EFFECTS: Record<
  PlanetKey,
  { hi: string; en: string; guidanceHi: string; guidanceEn: string }
> = {
  Su: {
    hi: 'सूर्य महादशा आत्मविश्वास, मान-सम्मान, प्रशासनिक प्रगति और नेतृत्व के अवसर बढ़ाती है। पिता एवं वरिष्ठजनों का आशीर्वाद लाभकारी रहेगा; अहंकार से बचकर विनम्रता बनाए रखें।',
    en: 'Sun Mahadasha elevates self-confidence, authority, career visibility, and clarity of purpose. Stay humble and honor mentors.',
    guidanceHi: 'इस 6-वर्षीय अवधि में राजकीय कार्य, पदोन्नति और सामाजिक नेतृत्व के सुअवसर आते हैं। प्रातःकाल सूर्योदय के साथ कार्य आरंभ करना और वाणी में सौम्यता रखना विशेष उन्नति देगा।',
    guidanceEn: 'During this 6-year cycle, focus on principled leadership, visible achievements, and disciplined morning routines while keeping ego balanced.',
  },
  Mo: {
    hi: 'चंद्र महादशा मानसिक संवेदनशीलता, पारिवारिक सुख, रचनात्मकता और जनसंपर्क में वृद्धि करती है। मन को शांत और एकाग्र रखने से इस काल में विशेष यश और समृद्धि प्राप्त होती है।',
    en: 'Moon Mahadasha deepens emotional fulfillment, family harmony, creativity, and public goodwill when the mind stays calm.',
    guidanceHi: 'इस 10-वर्षीय काल में गृहस्थ सुख, यात्राएँ, जनसंपर्क और रचनात्मक विस्तार प्रमुख रहते हैं। अनावश्यक भावुक निर्णय से बचकर ध्यान व पारिवारिक संवाद को प्राथमिकता दें।',
    guidanceEn: 'Across this 10-year cycle, home, family wellbeing, public connections, and creative flow blossom—ground decisions with calm clarity.',
  },
  Ma: {
    hi: 'मंगल महादशा पराक्रम, भूमि-भवन संबंधी प्रगति और त्वरित कर्मशक्ति प्रदान करती है। ऊर्जा को अनुशासित लक्ष्यों में लगाएं तथा वाणी व निर्णय में शीघ्रता से बचें।',
    en: 'Mars Mahadasha amplifies courage, property/career momentum, and decisive action; channel energy with patience.',
    guidanceHi: 'इस 7-वर्षीय अवधि में अचल संपत्ति, करियर में निर्णायक छलांग और प्रतिस्पर्धात्मक विजय के सुंदर योग बनते हैं। नियमित व्यायाम और क्रोध पर संयम इस दशा को अत्यंत शुभ बनाता है।',
    guidanceEn: 'This 7-year period energizes real estate, bold career pivots, and competitive success; disciplined exercise and calm speech maximize gains.',
  },
  Me: {
    hi: 'बुध महादशा विद्या, व्यापार, संवाद-कौशल, लेखन और बौद्धिक उन्नति का श्रेष्ठ समय है। नवीन कौशल सीखने और योजनाबद्ध निवेश के लिए यह अवधि अत्यंत अनुकूल रहती है।',
    en: 'Mercury Mahadasha favors education, business growth, communication, and analytical progress through structured planning.',
    guidanceHi: 'यह 17-वर्षीय काल व्यवसाय विस्तार, उच्च शिक्षा, तकनीक, लेखन और आर्थिक सुदृढ़ता के लिए अत्यंत फलदायी है। स्पष्ट दस्तावेजीकरण और निरंतर ज्ञान-अर्जन से दीर्घकालिक लाभ मिलेगा।',
    guidanceEn: 'Spanning 17 years, this cycle rewards commerce, technology, communication, and higher learning—stay organized and prioritize steady skill mastery.',
  },
  Ju: {
    hi: 'गुरु (बृहस्पति) महादशा ज्ञान, धर्म, संतान सुख, आर्थिक समृद्धि और सामाजिक प्रतिष्ठा में वृद्धि करती है। सद्कर्म, अध्ययन और गुरुजनों के मार्गदर्शन से दीर्घकालिक उन्नति मिलती है।',
    en: 'Jupiter Mahadasha expands wisdom, dharma, financial growth, and auspicious opportunities through ethical conduct.',
    guidanceHi: 'यह 16-वर्षीय महादशा जीवन के सर्वाधिक मंगलकारी चरणों में गिनी जाती है—इसमें विवाह, संतान, उच्च पद, संपत्ति और आध्यात्मिक उत्थान के श्रेष्ठ संयोग बनते हैं।',
    guidanceEn: 'Widely honored as one of life’s most auspicious 16-year cycles, it favors marriage, children, asset growth, respected mentorship, and dharmic elevation.',
  },
  Ve: {
    hi: 'शुक्र महादशा सुख-समृद्धि, कला, दांपत्य सौहार्द, वाहन एवं जीवन-स्तर में उन्नति प्रदान करती है। संतुलन और मर्यादा के साथ भौतिक व रचनात्मक प्रगति का पूर्ण आनंद प्राप्त होता है।',
    en: 'Venus Mahadasha brings harmony, artistic expression, material comfort, and relationship warmth when lived with balance.',
    guidanceHi: 'इस 20-वर्षीय दीर्घ महादशा में गृह-वाहन सुख, रचनात्मक कीर्ति, दांपत्य आनंद और समृद्ध जीवनशैली के प्रबल योग बनते हैं। संयम व नियमित बचत से वैभव स्थायी रहता है।',
    guidanceEn: 'This 20-year cycle unfolds comfort, artistic refinement, partnerships, and material abundance—keep indulgence balanced with long-term savings.',
  },
  Sa: {
    hi: 'शनि महादशा अनुशासन, धैर्य और सतत परिश्रम की कसौटी के बाद स्थायी व ठोस सफलता देती है। ईमानदारी, नियमित कर्म और सेवाभाव से इस अवधि में दीर्घकालिक पद-प्रतिष्ठा प्राप्त होती है।',
    en: 'Saturn Mahadasha rewards discipline, integrity, and steady perseverance with durable career and material foundations.',
    guidanceHi: '19 वर्षों की यह कर्म-प्रधान महादशा जीवन को स्थायी नींव प्रदान करती है। शॉर्टकट के बजाय धैर्य, सत्यनिष्ठा और सेवाभाव अपनाने पर उत्तरार्ध में अद्वितीय अधिकार व संपत्ति मिलती है।',
    guidanceEn: 'Over 19 years, Saturn builds unshakeable foundations through patience, ethics, and duty—avoid shortcuts and your steady work yields enduring authority.',
  },
  Ra: {
    hi: 'राहु महादशा नवीन अवसर, तकनीक, विदेश-संबंध या अचानक उन्नति के द्वार खोलती है। भ्रम और जल्दबाजी से बचकर स्पष्ट नीति व विवेक के साथ कदम बढ़ाने से बड़ा लाभ मिलता है।',
    en: 'Rahu Mahadasha sparks ambition, innovation, and unconventional breakthroughs; stay grounded and avoid impulsive shortcuts.',
    guidanceHi: 'इस 18-वर्षीय काल में आधुनिक तकनीक, विदेश यात्रा, बड़े नेटवर्क और असाधारण करियर उत्थान के योग बनते हैं। विश्वसनीय सलाह और स्पष्ट वित्तीय योजना भ्रम से बचाकर बड़ी सफलता दिलाती है।',
    guidanceEn: 'During these 18 years, global horizons, modern technology, and bold ambition expand rapidly—pair vision with grounded counsel and transparent finances.',
  },
  Ke: {
    hi: 'केतु महादशा आत्मचिंतन, आध्यात्मिक जागृति, शोध और आंतरिक स्पष्टता का काल है। मोह-अपेक्षा से ऊपर उठकर कर्तव्य निभाने से मानसिक शांति और गूढ़ ज्ञान की प्राप्ति होती है।',
    en: 'Ketu Mahadasha invites spiritual clarity, detachment from noise, research insight, and quiet inner mastery.',
    guidanceHi: 'इस 7-वर्षीय अवधि में जीवन के अनावश्यक बोझ दूर होते हैं और शोध, ध्यान, तीर्थ-यात्रा तथा आध्यात्मिक विवेक की गहन अनुभूति होती है। निष्काम कर्मभाव से अद्भुत शांति मिलती है।',
    guidanceEn: 'This 7-year phase clears superficial distractions and deepens research insight, intuition, and spiritual peace through detached, sincere duty.',
  },
};

// ---------- Planetary Remedies, Beej Mantras, Daana & Gemstones ----------

const PLANET_REMEDIES: Record<PlanetKey, RemedyItem> = {
  Su: {
    titleHi: 'सूर्य देव अर्घ्य एवं मंत्र',
    titleEn: 'Morning Surya Arghya',
    detailHi: 'प्रातःकाल तांबे के लोटे से उगते सूर्य को जल अर्पित करें और "ॐ घृणि सूर्याय नमः" का 11 बार जप करें।',
    detailEn: 'Offer water to the rising Sun from a copper vessel and chant "Om Ghrini Suryaya Namah" 11 times.',
  },
  Mo: {
    titleHi: 'चंद्र शांति एवं शिव उपासना',
    titleEn: 'Lunar Calm & Shiva Worship',
    detailHi: 'सोमवार को शिवलिंग पर जल या कच्चा दूध अर्पित करें और "ॐ सों सोमाय नमः" का जप कर मन को शांत रखें।',
    detailEn: 'Offer water on Mondays to Lord Shiva and practice quiet meditation with "Om Som Somaya Namah".',
  },
  Ma: {
    titleHi: 'मंगल संतुलन एवं हनुमान आराधना',
    titleEn: 'Mars Harmony & Hanuman Chalisa',
    detailHi: 'मंगलवार को हनुमान चालीसा का पाठ करें तथा मसूर दाल या गुड़ का यथाशक्ति दान करें।',
    detailEn: 'Recite Hanuman Chalisa on Tuesdays and share jaggery or red lentils in charity.',
  },
  Me: {
    titleHi: 'बुध अनुकूलता एवं गणेश वंदना',
    titleEn: 'Mercury Balance & Ganesha Prayer',
    detailHi: 'बुधवार को भगवान गणेश को दूर्वा अर्पित करें, हरी मूंग का दान करें और वाणी में मधुरता रखें।',
    detailEn: 'Offer Durva grass to Lord Ganesha on Wednesdays and practice mindful, kind speech.',
  },
  Ju: {
    titleHi: 'गुरु कृपा एवं ज्ञान-सेवा',
    titleEn: 'Jupiter Blessings & Wisdom Charity',
    detailHi: 'गुरुवार को हल्दी या केसर का तिलक लगाएं, "ॐ बृं बृहस्पतये नमः" जपें और विद्यार्थियों या गुरुजनों की सेवा करें।',
    detailEn: 'Apply a light turmeric/saffron tilak on Thursdays, chant "Om Brim Brihaspataye Namah", and support learning.',
  },
  Ve: {
    titleHi: 'शुक्र सौहार्द एवं श्री सूक्त',
    titleEn: 'Venus Harmony & Gratitude',
    detailHi: 'शुक्रवार को स्वच्छ श्वेत वस्त्र धारण कर माता लक्ष्मी की आराधना करें और सफेद मिष्ठान या चावल का दान करें।',
    detailEn: 'Honor Goddess Lakshmi on Fridays, maintain clean surroundings, and donate rice or white sweets.',
  },
  Sa: {
    titleHi: 'शनि अनुग्रह एवं सेवाभाव',
    titleEn: 'Saturn Grace & Selfless Service',
    detailHi: 'शनिवार संध्या को पीपल के नीचे सरसों के तेल का दीपक जलाएं और जरूरतमंद श्रमिकों की सहायता करें।',
    detailEn: 'Light a sesame/mustard oil lamp on Saturday evenings and extend respect and help to hardworking people.',
  },
  Ra: {
    titleHi: 'राहु शांति एवं ध्यान',
    titleEn: 'Rahu Grounding & Clarity',
    detailHi: 'प्रतिदिन 10 मिनट शांत ध्यान करें, भगवान शिव या माता दुर्गा की उपासना करें तथा पक्षियों को दाना डालें।',
    detailEn: 'Practice 10 minutes of daily grounding meditation, honor Maa Durga or Shiva, and feed birds.',
  },
  Ke: {
    titleHi: 'केतु संतुलन एवं गणेश आराधना',
    titleEn: 'Ketu Balance & Ganesha Devotion',
    detailHi: 'भगवान श्री गणेश की नियमित स्तुति करें और निराश्रित श्वान अथवा जरूरतमंद को भोजन कराएं।',
    detailEn: 'Offer prayers to Lord Ganesha and practice quiet compassion by feeding stray animals or those in need.',
  },
};

const BEEJ_MANTRAS: Record<
  PlanetKey,
  { mantraHi: string; mantraEn: string; countHi: string; countEn: string }
> = {
  Su: {
    mantraHi: 'ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः',
    mantraEn: 'Om Hraam Hreem Hraum Sah Suryaya Namah',
    countHi: 'प्रातःकाल 108 बार (रविवार से आरंभ)',
    countEn: '108 times at sunrise (starting Sunday)',
  },
  Mo: {
    mantraHi: 'ॐ श्रां श्रीं श्रौं सः चन्द्रमसे नमः',
    mantraEn: 'Om Shraam Shreem Shraum Sah Chandramase Namah',
    countHi: 'संध्याकाल 108 बार (सोमवार से आरंभ)',
    countEn: '108 times in evening (starting Monday)',
  },
  Ma: {
    mantraHi: 'ॐ क्रां क्रीं क्रौं सः भौमाय नमः',
    mantraEn: 'Om Kraam Kreem Kraum Sah Bhaumaya Namah',
    countHi: 'प्रातः 108 बार (मंगलवार से आरंभ)',
    countEn: '108 times in morning (starting Tuesday)',
  },
  Me: {
    mantraHi: 'ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः',
    mantraEn: 'Om Braam Breem Braum Sah Budhaya Namah',
    countHi: 'प्रातः 108 बार (बुधवार से आरंभ)',
    countEn: '108 times in morning (starting Wednesday)',
  },
  Ju: {
    mantraHi: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः',
    mantraEn: 'Om Graam Greem Graum Sah Gurave Namah',
    countHi: 'प्रातः 108 बार (गुरुवार से आरंभ)',
    countEn: '108 times in morning (starting Thursday)',
  },
  Ve: {
    mantraHi: 'ॐ द्रां द्रीं द्रौं सः शुक्राय नमः',
    mantraEn: 'Om Draam Dreem Draum Sah Shukraya Namah',
    countHi: 'प्रातः 108 बार (शुक्रवार से आरंभ)',
    countEn: '108 times in morning (starting Friday)',
  },
  Sa: {
    mantraHi: 'ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः',
    mantraEn: 'Om Praam Preem Praum Sah Shanaishcharaya Namah',
    countHi: 'संध्या 108 बार (शनिवार से आरंभ)',
    countEn: '108 times at dusk (starting Saturday)',
  },
  Ra: {
    mantraHi: 'ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः',
    mantraEn: 'Om Bhraam Bhreem Bhraum Sah Rahave Namah',
    countHi: 'संध्या 108 बार (शनिवार या बुधवार)',
    countEn: '108 times at dusk (Saturday or Wednesday)',
  },
  Ke: {
    mantraHi: 'ॐ स्रां स्रीं स्रौं सः केतवे नमः',
    mantraEn: 'Om Sraam Sreem Sraum Sah Ketave Namah',
    countHi: 'संध्या 108 बार (मंगलवार या गुरुवार)',
    countEn: '108 times at dusk (Tuesday or Thursday)',
  },
};

const DAANA_GUIDE: Record<
  PlanetKey,
  { dayHi: string; dayEn: string; itemsHi: string; itemsEn: string }
> = {
  Su: {
    dayHi: 'रविवार (प्रातः)',
    dayEn: 'Sunday Morning',
    itemsHi: 'गेहूँ, गुड़, तांबे का पात्र या केसरिया वस्त्र का जरूरतमंद को दान करें।',
    itemsEn: 'Donate wheat, jaggery, copper items, or saffron cloth to those in need.',
  },
  Mo: {
    dayHi: 'सोमवार',
    dayEn: 'Monday',
    itemsHi: 'चावल, दूध, श्वेत मिष्ठान या सफेद वस्त्र का दान एवं जल-सेवा करें।',
    itemsEn: 'Donate rice, milk, white sweets, or clean drinking water in charity.',
  },
  Ma: {
    dayHi: 'मंगलवार',
    dayEn: 'Tuesday',
    itemsHi: 'लाल मसूर दाल, गुड़, तांबा या मिठाई का दान करें तथा बंदरों या जरूरतमंदों को फल दें।',
    itemsEn: 'Donate red lentils (masoor dal), jaggery, or sweet fruits on Tuesdays.',
  },
  Me: {
    dayHi: 'बुधवार',
    dayEn: 'Wednesday',
    itemsHi: 'साबुत हरी मूंग, हरे वस्त्र, पुस्तकें या गौशाला में हरा चारा दान करें।',
    itemsEn: 'Donate whole green moong, educational books, or green fodder to cows.',
  },
  Ju: {
    dayHi: 'गुरुवार',
    dayEn: 'Thursday',
    itemsHi: 'चने की दाल, हल्दी, पीले फल, केसरिया वस्त्र या विद्यार्थियों को अध्ययन सामग्री दान करें।',
    itemsEn: 'Donate chana dal, turmeric, yellow fruits, or study supplies to students.',
  },
  Ve: {
    dayHi: 'शुक्रवार',
    dayEn: 'Friday',
    itemsHi: 'सफेद चावल, चीनी, घी, इत्र या श्वेत वस्त्र का दान करें।',
    itemsEn: 'Donate rice, ghee, white garments, or sweets with gratitude.',
  },
  Sa: {
    dayHi: 'शनिवार (संध्या)',
    dayEn: 'Saturday Evening',
    itemsHi: 'काले तिल, सरसों का तेल, उड़द दाल, कंबल या श्रमिकों को भोजन-वस्त्र दान करें।',
    itemsEn: 'Donate black sesame seeds, mustard oil, urad dal, blankets, or meals to workers.',
  },
  Ra: {
    dayHi: 'शनिवार / बुधवार',
    dayEn: 'Saturday / Wednesday',
    itemsHi: 'सप्तधान्य (सात अनाज), कंबल या पक्षियों को दाना व निराश्रितों को भोजन कराएं।',
    itemsEn: 'Donate seven grains (saptadhanya), warm blankets, or feed birds and the needy.',
  },
  Ke: {
    dayHi: 'मंगलवार / गुरुवार',
    dayEn: 'Tuesday / Thursday',
    itemsHi: 'तिल के लड्डू, कंबल या निराश्रित पशुओं व मंदिर में अन्नदान करें।',
    itemsEn: 'Donate sesame sweets, warm blankets, or offer food to stray animals and temples.',
  },
};

const GEMSTONE_BY_PLANET: Record<
  Exclude<PlanetKey, 'Ra' | 'Ke'>,
  Omit<GemstoneSuggestion, 'roleHi' | 'roleEn' | 'planet' | 'benefitHi' | 'benefitEn'>
> = {
  Su: {
    gemHi: 'माणिक्य (Ruby)',
    gemEn: 'Natural Ruby (Manikya)',
    substituteHi: 'लाल तामड़ा (Red Garnet) / सूर्यकान्त',
    substituteEn: 'Red Garnet / Sunstone',
    metalHi: 'स्वर्ण (सोना) या तांबा',
    metalEn: 'Gold or Copper',
    fingerHi: 'अनामिका (Ring Finger)',
    fingerEn: 'Ring Finger (Right Hand)',
    dayHi: 'रविवार प्रातः सूर्योदय के 1 घंटे के भीतर',
    dayEn: 'Sunday morning within 1 hour of sunrise',
  },
  Mo: {
    gemHi: 'सच्चा मोती (Natural Pearl)',
    gemEn: 'Natural Pearl (Moti)',
    substituteHi: 'चंद्रकान्त मणि (Moonstone)',
    substituteEn: 'Moonstone',
    metalHi: 'चांदी (Silver)',
    metalEn: 'Silver',
    fingerHi: 'कनिष्ठा (Little Finger)',
    fingerEn: 'Little Finger',
    dayHi: 'शुक्ल पक्ष के सोमवार प्रातः',
    dayEn: 'Monday morning during Shukla Paksha',
  },
  Ma: {
    gemHi: 'लाल मूंगा (Red Coral)',
    gemEn: 'Natural Red Coral (Moonga)',
    substituteHi: 'लाल अकीक (Carnelian)',
    substituteEn: 'Red Carnelian',
    metalHi: 'तांबा या स्वर्ण (सोना)',
    metalEn: 'Copper or Gold',
    fingerHi: 'अनामिका (Ring Finger)',
    fingerEn: 'Ring Finger',
    dayHi: 'मंगलवार प्रातः',
    dayEn: 'Tuesday morning',
  },
  Me: {
    gemHi: 'पन्ना (Emerald)',
    gemEn: 'Natural Emerald (Panna)',
    substituteHi: 'पेरिडॉट (Peridot) / ओनेक्स',
    substituteEn: 'Peridot / Green Tourmaline',
    metalHi: 'स्वर्ण (सोना) या चांदी',
    metalEn: 'Gold or Silver',
    fingerHi: 'कनिष्ठा (Little Finger)',
    fingerEn: 'Little Finger',
    dayHi: 'बुधवार प्रातः',
    dayEn: 'Wednesday morning',
  },
  Ju: {
    gemHi: 'पुखराज (Yellow Sapphire)',
    gemEn: 'Yellow Sapphire (Pukhraj)',
    substituteHi: 'सुनहला (Citrine) / पीला पुखराज उपरत्न',
    substituteEn: 'Natural Citrine / Yellow Topaz',
    metalHi: 'स्वर्ण (सोना) या पंचधातु',
    metalEn: 'Gold or Panchdhatu',
    fingerHi: 'तर्जनी (Index Finger)',
    fingerEn: 'Index Finger',
    dayHi: 'शुक्ल पक्ष के गुरुवार प्रातः',
    dayEn: 'Thursday morning during Shukla Paksha',
  },
  Ve: {
    gemHi: 'हीरा / सफेद ओपल (Diamond / Opal)',
    gemEn: 'Diamond or White Opal',
    substituteHi: 'सफेद जरकन (White Zircon) / स्फटिक',
    substituteEn: 'White Zircon / Clear Quartz',
    metalHi: 'चांदी या प्लैटिनम / व्हाइट गोल्ड',
    metalEn: 'Silver, Platinum, or White Gold',
    fingerHi: 'अनामिका या मध्यमा',
    fingerEn: 'Ring or Middle Finger',
    dayHi: 'शुक्रवार प्रातः',
    dayEn: 'Friday morning',
  },
  Sa: {
    gemHi: 'नीलम (Blue Sapphire)',
    gemEn: 'Blue Sapphire (Neelam)',
    substituteHi: 'जमुनिया (Amethyst) / नीली (Iolite)',
    substituteEn: 'Amethyst / Iolite (Neeli)',
    metalHi: 'पंचधातु या चांदी',
    metalEn: 'Panchdhatu or Silver',
    fingerHi: 'मध्यमा (Middle Finger)',
    fingerEn: 'Middle Finger',
    dayHi: 'शनिवार संध्या (प्रयोग परीक्षण के उपरांत)',
    dayEn: 'Saturday evening (after a 3-day trial)',
  },
};

// Own & exalted signs for Panchamahapurusha Yogas (0=Aries .. 11=Pisces)
const PANCHAMAHAPURUSHA: {
  planet: PlanetKey;
  nameHi: string;
  nameEn: string;
  signs: number[];
  descHi: string;
  descEn: string;
}[] = [
  {
    planet: 'Ma',
    nameHi: 'रुचक महापुरुष योग',
    nameEn: 'Ruchaka Mahapurusha Yoga',
    signs: [0, 7, 9],
    descHi: 'मंगल केंद्र भाव में स्वराशि या उच्च राशि में स्थित है, जो अद्भुत साहस, नेतृत्व और पराक्रम प्रदान करता है।',
    descEn: 'Mars occupies an angular house in its own or exalted sign, conferring exceptional courage and command.',
  },
  {
    planet: 'Me',
    nameHi: 'भद्र महापुरुष योग',
    nameEn: 'Bhadra Mahapurusha Yoga',
    signs: [2, 5],
    descHi: 'बुध केंद्र भाव में स्वराशि या उच्च राशि में है, जो तीक्ष्ण बुद्धि, वाक्पटुता और व्यापारिक कुशलता देता है।',
    descEn: 'Mercury sits strong in a Kendra, bestowing sharp intellect, eloquence, and commercial acumen.',
  },
  {
    planet: 'Ju',
    nameHi: 'हंस महापुरुष योग',
    nameEn: 'Hamsa Mahapurusha Yoga',
    signs: [8, 11, 3],
    descHi: 'गुरु केंद्र भाव में स्वराशि या उच्च राशि में स्थित है, जो धर्म, ज्ञान, सम्मान और सात्विक समृद्धि देता है।',
    descEn: 'Jupiter sits dignified in a Kendra, blessing the chart with wisdom, grace, and enduring honor.',
  },
  {
    planet: 'Ve',
    nameHi: 'मालव्य महापुरुष योग',
    nameEn: 'Malavya Mahapurusha Yoga',
    signs: [1, 6, 11],
    descHi: 'शुक्र केंद्र भाव में स्वराशि या उच्च राशि में है, जो कला, वैभव, आकर्षण और सुखद पारिवारिक जीवन प्रदान करता है।',
    descEn: 'Venus is dignified in a Kendra, granting refinement, artistic joy, and harmonious prosperity.',
  },
  {
    planet: 'Sa',
    nameHi: 'शश महापुरुष योग',
    nameEn: 'Shasha Mahapurusha Yoga',
    signs: [9, 10, 6],
    descHi: 'शनि केंद्र भाव में स्वराशि या उच्च राशि में स्थित है, जो संगठन क्षमता, न्यायप्रियता और स्थायी अधिकार देता है।',
    descEn: 'Saturn is dignified in a Kendra, bestowing administrative strength, fairness, and lasting authority.',
  },
];

function buildManglikAnalysis(kundali: KundaliResult): DetailedDoshaAnalysis {
  const person = formatPanditName(kundali.name);
  const mars = kundali.planets.find((p) => p.key === 'Ma')!;
  const jupiter = kundali.planets.find((p) => p.key === 'Ju')!;
  const lagnaManglik = kundali.isManglik;
  const chandraManglik = kundali.isChandraManglik;

  const cancellationsHi: string[] = [];
  const cancellationsEn: string[] = [];

  if (lagnaManglik) {
    if ([0, 7, 9].includes(mars.rashi.index)) {
      cancellationsHi.push(
        `अच्छी बात यह है ${person.firstHi} कि मंगल अपनी ही स्वराशि या उच्च राशि (${mars.rashi.hi}) में विराजमान हैं, जिससे मंगल दोष का कठोर असर अपने आप शांत हो जाता है।`
      );
      cancellationsEn.push(
        `Encouragingly, ${person.firstEn}, Mars sits in its own or exalted sign (${mars.rashi.en}), which classically softens harsh Manglik intensity.`
      );
    }
    const marsFromJup = ((mars.rashi.index - jupiter.rashi.index + 12) % 12) + 1;
    if ([1, 5, 7, 9].includes(marsFromJup)) {
      cancellationsHi.push(
        `देवगुरु बृहस्पति की शुभ दृष्टि या युति मंगल पर पड़ रही है, जो किसी बड़े आशीर्वाद की तरह मंगल दोष का परिहार करती है।`
      );
      cancellationsEn.push(
        `Benefic Jupiter casts its protective grace on Mars, acting as a strong classical cancellation.`
      );
    }
    if ([0, 3, 6, 9].includes(mars.rashi.index)) {
      cancellationsHi.push(
        `मंगल चर राशि (${mars.rashi.hi}) में हैं, जिसे शास्त्रों में मंगल दोष को हल्का करने वाला शुभ संकेत माना गया है।`
      );
      cancellationsEn.push(
        `Mars placed in a movable (Chara) sign (${mars.rashi.en}) further mellows Manglik intensity.`
      );
    }
    if ([1, 4, 7, 10].includes(jupiter.wholeSignHouse)) {
      cancellationsHi.push(
        `केंद्र भाव (${jupiter.house}वें) में गुरु की मौजूदगी आपके गृहस्थ जीवन को मजबूत सुरक्षा कवच देती है।`
      );
      cancellationsEn.push(
        `Jupiter seated in an angular Kendra (House ${jupiter.house}) shields domestic peace and warmth.`
      );
    }
  }

  if (lagnaManglik && cancellationsHi.length === 0) {
    return {
      id: 'manglik',
      titleHi: 'मांगलिक दोष (मंगल दोष विचार)',
      titleEn: 'Manglik Dosha (Kuja Dosha)',
      status: 'yes',
      statusLabelHi: 'हाँ — मांगलिक (पूर्ण)',
      statusLabelEn: 'Yes — Manglik Present',
      summaryHi: `देखिए ${person.firstHi}, बिल्कुल घबराने या डरने की बात नहीं है—आपकी लग्न कुंडली में मंगल ${kundali.marsHouse}वें भाव (${mars.rashi.hi} राशि) में हैं, जिससे मांगलिक योग बन रहा है। मांगलिक होना कोई बुरी बात नहीं, बल्कि प्रबल ऊर्जा का संकेत है; विवाह के समय सम-मांगलिक कुंडली से मिलान करने पर यह पूरी तरह संतुलित हो जाता है।`,
      summaryEn: `First of all, ${person.firstEn}, please do not feel anxious about this word—Mars sits in House ${kundali.marsHouse} (${mars.rashi.en}) from your Lagna, forming Manglik Dosha. It simply signals strong drive and passion, and matching with a compatible Manglik chart balances it seamlessly.`,
      pointsHi: [
        `मंगल स्थिति: लग्न से ${kundali.marsHouse}वें भाव एवं चंद्र से ${kundali.marsHouseFromMoon}वें भाव में।`,
        `${person.firstHi}, मंगल साहस, ईमानदारी और सुरक्षा-भाव का ग्रह है; जीवनसाथी के साथ थोड़ी विनम्रता और धैर्य रखने से दांपत्य बहुत मजबूत चलता है।`,
        'मंगलवार को हनुमान चालीसा का पाठ करना और विवाह से पहले शांत मन से कुंडली मिलान कराना सबसे उत्तम उपाय है।',
      ],
      pointsEn: [
        `Mars placement: House ${kundali.marsHouse} from Lagna and House ${kundali.marsHouseFromMoon} from Moon.`,
        `${person.firstEn}, Mars brings loyalty and protective energy—pairing it with patient conversation builds a deeply devoted marriage.`,
        'Reciting Hanuman Chalisa on Tuesdays and checking Manglik harmony before marriage are simple, time-tested remedies.',
      ],
    };
  }

  if (lagnaManglik && cancellationsHi.length > 0) {
    return {
      id: 'manglik',
      titleHi: 'मांगलिक दोष (मंगल दोष विचार)',
      titleEn: 'Manglik Dosha (Kuja Dosha)',
      status: 'anshik',
      statusLabelHi: 'आंशिक मांगलिक (परिहार युक्त)',
      statusLabelEn: 'Anshik (Partially Cancelled)',
      summaryHi: `${person.firstHi}, आपके लिए राहत की बात यह है कि यद्यपि मंगल ${kundali.marsHouse}वें भाव (${mars.rashi.hi}) में हैं, लेकिन आपकी कुंडली में शास्त्रीय परिहार (दोष-भंग) के सुंदर नियम लग रहे हैं। इसलिए यह केवल हल्का आंशिक प्रभाव है—चिंता करने की बिल्कुल जरूरत नहीं।`,
      summaryEn: `Here is reassuring news for you, ${person.firstEn}: although Mars sits in House ${kundali.marsHouse} (${mars.rashi.en}), classical cancellation rules apply in your chart, softening it into a mild Anshik influence.`,
      pointsHi: cancellationsHi,
      pointsEn: cancellationsEn,
    };
  }

  if (chandraManglik) {
    return {
      id: 'manglik',
      titleHi: 'मांगलिक दोष (मंगल दोष विचार)',
      titleEn: 'Manglik Dosha (Kuja Dosha)',
      status: 'anshik',
      statusLabelHi: 'आंशिक (केवल चंद्र-मांगलिक)',
      statusLabelEn: 'Anshik (Chandra-Manglik Only)',
      summaryHi: `निश्चिंत रहिए ${person.firstHi}, आपकी मुख्य लग्न कुंडली में मंगल ${kundali.marsHouse}वें भाव में हैं—यानी आप लग्न-मांगलिक बिल्कुल नहीं हैं। केवल चंद्र कुंडली से मंगल ${kundali.marsHouseFromMoon}वें भाव में होने से बहुत हल्का आंशिक असर है, जो विवाह में कोई रुकावट नहीं डालता।`,
      summaryEn: `Rest easy, ${person.firstEn}: you are Non-Manglik from your primary Lagna (Mars in House ${kundali.marsHouse}). Only a mild Anshik note appears from the Moon (House ${kundali.marsHouseFromMoon}), which rarely creates any obstacle in marriage.`,
      pointsHi: [
        'आपकी मुख्य लग्न कुंडली मंगल दोष से पूरी तरह मुक्त है।',
        'सामान्य अष्टकूट गुण मिलान के साथ बहुत ही सुखद और मधुर वैवाहिक जीवन के योग हैं।',
      ],
      pointsEn: [
        'Your main Lagna chart is completely clear of Manglik Dosha.',
        'Standard Ashtakoot compatibility matching is more than enough for a joyful married life.',
      ],
    };
  }

  return {
    id: 'manglik',
    titleHi: 'मांगलिक दोष (मंगल दोष विचार)',
    titleEn: 'Manglik Dosha (Kuja Dosha)',
    status: 'no',
    statusLabelHi: 'नहीं — अमांगलिक (दोष मुक्त)',
    statusLabelEn: 'No — Free from Manglik Dosha',
    summaryHi: `${person.firstHi}, आपके लिए बहुत ही सुखद और निश्चिंत करने वाली बात है—आपकी जन्म कुंडली मांगलिक दोष से पूरी तरह मुक्त है। मंगल लग्न से ${kundali.marsHouse}वें भाव (${mars.rashi.hi} राशि) और चंद्र से ${kundali.marsHouseFromMoon}वें भाव में शुभ संतुलन के साथ बैठे हैं।`,
    summaryEn: `Good news, ${person.firstEn}—your horoscope is completely free from Manglik Dosha. Mars occupies House ${kundali.marsHouse} (${mars.rashi.en}) from your Lagna and House ${kundali.marsHouseFromMoon} from your Moon in healthy balance.`,
    pointsHi: [
      'विवाह के संबंध में मांगलिक दोष जैसी किसी भी अड़चन की कोई आशंका नहीं है।',
      'मंगल देव आपको सही दिशा में साहस, आत्मबल और कर्मशक्ति प्रदान कर रहे हैं।',
    ],
    pointsEn: [
      'No Manglik Dosha restrictions apply when considering marriage compatibility.',
      'Mars channels healthy courage, initiative, and vitality into your daily life.',
    ],
  };
}

function buildKaalsarpAnalysis(kundali: KundaliResult): DetailedDoshaAnalysis {
  const person = formatPanditName(kundali.name);
  const ks = kundali.kaalsarp;
  if (ks.present) {
    return {
      id: 'kaalsarp',
      titleHi: 'कालसर्प दोष विश्लेषण',
      titleEn: 'Kaalsarp Dosha Analysis',
      status: 'yes',
      statusLabelHi: `हाँ — ${ks.typeHi}`,
      statusLabelEn: `Present — ${ks.typeEn}`,
      summaryHi: `सुनिए ${person.firstHi}, इस नाम से बिल्कुल भयभीत मत होइएगा। आपकी कुंडली में सूर्य से शनि तक सभी सात ग्रह राहु (${ks.rahuHouse}वें भाव) और केतु (${ks.ketuHouse}वें भाव) के एक तरफ आ गए हैं, जिसे शास्त्रों में ${ks.typeHi} कहा जाता है। सच बताऊँ तो अनेक बड़े सफल और संघर्षशील लोगों की कुंडली में यह योग पाया जाता है।`,
      summaryEn: `Please do not be frightened by the name, ${person.firstEn}. All seven visible planets sit on one side of your Rahu (House ${ks.rahuHouse}) – Ketu (House ${ks.ketuHouse}) axis, forming ${ks.typeEn}. In real life, many deeply driven and successful people carry this exact formation.`,
      pointsHi: [
        `${person.firstHi}, यह योग आपको शुरुआती परिश्रम जरूर कराता है, लेकिन एक बार दिशा पकड़ लेने पर साधारण लोगों से कहीं अधिक ऊँचाई और सम्मान भी दिलाता है।`,
        'प्रतिदिन या सोमवार को भगवान शिव का स्मरण व "ॐ नमः शिवाय" का शांत जप इस योग को अत्यंत शुभ बना देता है।',
      ],
      pointsEn: [
        `${person.firstEn}, while it asks for patient effort early on, once you find your stride it often lifts you to remarkable achievements.`,
        'Simple devotion to Lord Shiva and calmly chanting "Om Namah Shivaya" harmonizes this nodal axis beautifully.',
      ],
    };
  }

  if (ks.partial) {
    const outsideNamesHi = ks.planetsOutside.map((k) => PLANETS[k].hi).join(', ');
    const outsideNamesEn = ks.planetsOutside.map((k) => PLANETS[k].en).join(', ');
    return {
      id: 'kaalsarp',
      titleHi: 'कालसर्प दोष विश्लेषण',
      titleEn: 'Kaalsarp Dosha Analysis',
      status: 'anshik',
      statusLabelHi: 'आंशिक प्रभाव (पूर्ण दोष नहीं)',
      statusLabelEn: 'Partial Axis Influence (Not Full)',
      summaryHi: `निश्चिंत रहिए ${person.firstHi}, आपकी कुंडली में पूर्ण कालसर्प दोष नहीं बन रहा है! चूँकि ${outsideNamesHi} राहु-केतु की परिधि से बाहर विराजमान हैं, इसलिए यह अक्ष टूट गया है और केवल हल्का आंशिक प्रभाव ही शेष है।`,
      summaryEn: `Rest assured, ${person.firstEn}, you do NOT have a full Kaalsarp Dosha. Because ${outsideNamesEn} stands outside the Rahu–Ketu hemisphere, the enclosure is broken and only a mild partial alignment remains.`,
      pointsHi: [
        `राहु भाव ${ks.rahuHouse} और केतु भाव ${ks.ketuHouse} में हैं, लेकिन ${outsideNamesHi} के बाहर होने से कोई बड़ी बाधा नहीं बनती।`,
        'सोमवार को शिवलिंग पर जल चढ़ाना और शांत मन से ध्यान लगाना आपके लिए पर्याप्त व अत्यंत शुभ रहेगा।',
      ],
      pointsEn: [
        `With ${outsideNamesEn} breaking the Rahu (House ${ks.rahuHouse}) – Ketu (House ${ks.ketuHouse}) line, your path remains open.`,
        'Simple Monday mindfulness and Shiva prayers keep your mind clear and steady.',
      ],
    };
  }

  return {
    id: 'kaalsarp',
    titleHi: 'कालसर्प दोष विश्लेषण',
    titleEn: 'Kaalsarp Dosha Analysis',
    status: 'no',
    statusLabelHi: 'नहीं — कालसर्प दोष मुक्त',
    statusLabelEn: 'No — Free from Kaalsarp Dosha',
    summaryHi: `बहुत ही अच्छी खबर है ${person.firstHi}—आपकी जन्म पत्रिका कालसर्प दोष से पूरी तरह मुक्त है। आपके सभी ग्रह राहु (${ks.rahuHouse}वें भाव) और केतु (${ks.ketuHouse}वें भाव) के दोनों तरफ खुले और संतुलित रूप से फैले हुए हैं।`,
    summaryEn: `Wonderful news, ${person.firstEn}—your horoscope is completely free from Kaalsarp Dosha. Your planets are freely balanced across both halves of the Rahu (House ${ks.rahuHouse}) – Ketu (House ${ks.ketuHouse}) axis.`,
    pointsHi: [
      'ग्रहों का यह खुला संतुलन आपको स्वतंत्र सोच और बिना अनावश्यक बंधन के आगे बढ़ने की शक्ति देता है।',
      'इसके लिए किसी भी तरह की विशेष शांति पूजा या खर्च की कोई आवश्यकता नहीं है।',
    ],
    pointsEn: [
      'This open balance allows your efforts and decisions to flow freely without nodal restriction.',
      'No special Kaalsarp rituals or costly remedies are needed at all.',
    ],
  };
}

function buildSadeSatiAnalysis(kundali: KundaliResult): DetailedDoshaAnalysis {
  const person = formatPanditName(kundali.name);
  const ss = kundali.sadeSati;
  const moonSignHi = kundali.moonRashi.hi;
  const moonSignEn = kundali.moonRashi.en;
  const satSignHi = ss.transitSaturnRashi.hi;
  const satSignEn = ss.transitSaturnRashi.en;

  if (ss.isActive) {
    const phaseGuidanceHi =
      ss.phase === 'rising'
        ? `इस पहले (उदय) चरण में ${person.firstHi}, फिजूलखर्ची और जल्दबाजी से बचकर शांति से भविष्य की नींव तैयार करना सबसे समझदारी भरा कदम रहेगा।`
        : ss.phase === 'peak'
          ? `यह दूसरा (शिखर) चरण है ${person.firstHi}—शनि देव इस समय आपको तपाकर सोना बना रहे हैं। ईमानदारी से मेहनत करते रहिए, आने वाले वर्षों की सबसे बड़ी कामयाबी का बीज अभी बोया जा रहा है।`
          : `यह अंतिम (उतरता) चरण है ${person.firstHi}—यानी राहत का समय शुरू हो चुका है! पिछले वर्षों में आपने जो धैर्य और मेहनत दिखाई, अब शनि देव उसका मीठा फल देने जा रहे हैं।`;

    const phaseGuidanceEn =
      ss.phase === 'rising'
        ? `In this 1st (Rising) phase, ${person.firstEn}, steady budgeting and calm long-term planning serve you far better than rushed choices.`
        : ss.phase === 'peak'
          ? `In this 2nd (Peak) phase, ${person.firstEn}, Saturn is refining your discipline like gold in fire—stay honest and patient, for the seeds of lasting authority are being planted right now.`
          : `In this final (Setting) phase, ${person.firstEn}, pressure is lifting and Saturn begins rewarding the sincere resilience you showed over recent years.`;

    return {
      id: 'sadesati',
      titleHi: 'शनि साढ़ेसाती (वर्तमान गोचर)',
      titleEn: 'Shani Sade Sati (Current Transit)',
      status: 'yes',
      statusLabelHi: ss.phaseLabelHi,
      statusLabelEn: ss.phaseLabelEn,
      summaryHi: `${person.firstHi}, वर्तमान गोचर में शनि देव ${satSignHi} राशि में चल रहे हैं, जो आपकी जन्म चंद्र राशि (${moonSignHi}) से ${ss.houseFromMoon}वें स्थान पर है। इस समय आपकी शनि साढ़ेसाती चल रही है—पर याद रखिए, शनि देव कभी अकारण कष्ट नहीं देते, वे केवल सही कर्म और अनुशासन का मार्ग दिखाते हैं।`,
      summaryEn: `${person.firstEn}, transiting Saturn is currently in ${satSignEn} (${ss.houseFromMoon}th sign from your natal Moon in ${moonSignEn}), so your Shani Sade Sati is active right now. Remember, Saturn is not an enemy—he is a fair teacher who rewards patience and integrity.`,
      pointsHi: [
        phaseGuidanceHi,
        'शनिवार की शाम पीपल के नीचे सरसों के तेल का एक छोटा दीपक जलाना, हनुमान चालीसा पढ़ना और मेहनतकश लोगों का सम्मान करना शनि देव को अत्यंत प्रसन्न करता है।',
      ],
      pointsEn: [
        phaseGuidanceEn,
        'Lighting a simple sesame or mustard oil lamp on Saturday evenings, reciting Hanuman Chalisa, and treating elders and workers with kindness bring Saturn’s warm blessings.',
      ],
    };
  }

  if (ss.isDhaiya) {
    return {
      id: 'sadesati',
      titleHi: 'शनि साढ़ेसाती (वर्तमान गोचर)',
      titleEn: 'Shani Sade Sati (Current Transit)',
      status: 'anshik',
      statusLabelHi: ss.phaseLabelHi,
      statusLabelEn: ss.phaseLabelEn,
      summaryHi: `${person.firstHi}, इस समय आप पर शनि की साढ़ेसाती बिल्कुल नहीं है। हाँ, गोचर शनि ${satSignHi} राशि में होकर आपकी चंद्र राशि (${moonSignHi}) से ${ss.houseFromMoon}वें भाव में हैं, जिससे ढाई वर्ष की लघु शनि ढैय्या चल रही है—धैर्य और साफ नीयत से यह समय भी आसानी से और लाभ देकर गुजर जाएगा।`,
      summaryEn: `Good news first, ${person.firstEn}: you are not in Sade Sati right now. Saturn transiting ${satSignEn} (${ss.houseFromMoon}th from your natal Moon in ${moonSignEn}) brings a gentle 2.5-year Shani Dhaiya—with steady habits, this phase becomes constructive and grounding.`,
      pointsHi: [
        'कामकाज और परिवार के निर्णयों में धैर्य व स्पष्टता रखें; किसी से व्यर्थ बहस में न उलझें।',
        'शनिवार को मन ही मन "ॐ शं शनैश्चराय नमः" का जप और किसी जरूरतमंद की थोड़ी मदद करना बहुत सुकून देगा।',
      ],
      pointsEn: [
        'Keep work and family decisions transparent, patient, and free from unnecessary arguments.',
        'Chanting "Om Sham Shanaishcharaya Namah" on Saturdays and offering quiet charity keep your journey smooth.',
      ],
    };
  }

  return {
    id: 'sadesati',
    titleHi: 'शनि साढ़ेसाती (वर्तमान गोचर)',
    titleEn: 'Shani Sade Sati (Current Transit)',
    status: 'no',
    statusLabelHi: ss.phaseLabelHi,
    statusLabelEn: ss.phaseLabelEn,
    summaryHi: `ईश्वर कृपा से ${person.firstHi}, इस समय आप शनि की साढ़ेसाती और ढैय्या—दोनों से पूरी तरह मुक्त हैं! वर्तमान में शनि देव ${satSignHi} राशि में हैं, जो आपकी चंद्र राशि (${moonSignHi}) से ${ss.houseFromMoon}वें स्थान पर होकर अनुकूल गोचर दे रहे हैं।`,
    summaryEn: `Thankfully, ${person.firstEn}, you are completely free from both Shani Sade Sati and Dhaiya right now! Saturn is currently transiting ${satSignEn} (${ss.houseFromMoon}th from your natal Moon in ${moonSignEn}), giving you clear skies ahead.`,
    pointsHi: [
      `${person.firstHi}, नए काम शुरू करने, बचत बढ़ाने और अपने बड़े सपनों पर कदम बढ़ाने के लिए यह बहुत ही अनुकूल समय है।`,
      'बस अपनी ईमानदारी और अनुशासन बनाए रखिए—शनि देव आपकी मेहनत का पूरा फल देते रहेंगे।',
    ],
    pointsEn: [
      `${person.firstEn}, this is an encouraging window to expand new initiatives, strengthen savings, and step confidently toward long-term goals.`,
      'Steady ethics and consistent effort keep Saturn’s quiet support firmly on your side.',
    ],
  };
}

export function generateParashariAnalysis(kundali: KundaliResult): ParashariAnalysis {
  const person = formatPanditName(kundali.name);
  const lagnaIdx = kundali.lagnaRashi.index;
  const nakIdx = kundali.moonNakshatra.index;

  const sun = kundali.planets.find((p) => p.key === 'Su')!;
  const moon = kundali.planets.find((p) => p.key === 'Mo')!;
  const mars = kundali.planets.find((p) => p.key === 'Ma')!;
  const mercury = kundali.planets.find((p) => p.key === 'Me')!;
  const jupiter = kundali.planets.find((p) => p.key === 'Ju')!;

  const yogas: YogaFinding[] = [];
  const shubhYogas: YogaFinding[] = [];

  // 1. Gajakesari Yoga: Jupiter in Kendra (1, 4, 7, 10) from Moon
  const jupFromMoon = ((jupiter.rashi.index - moon.rashi.index + 12) % 12) + 1;
  const hasGajakesari = [1, 4, 7, 10].includes(jupFromMoon);
  const gajakesari: YogaFinding = {
    id: 'gajakesari',
    nameHi: 'गजकेसरी योग',
    nameEn: 'Gajakesari Yoga',
    present: hasGajakesari,
    tone: hasGajakesari ? 'auspicious' : 'neutral',
    detailHi: hasGajakesari
      ? `${person.firstHi}, आपकी कुंडली में बहुत ही श्रेष्ठ गजकेसरी योग बन रहा है (चंद्र से गुरु ${jupFromMoon}वें भाव में हैं)। यह योग आपको समाज में मान-सम्मान, अच्छी सूझबूझ और कठिन घड़ी में ईश्वर का अद्भुत संरक्षण देता है।`
      : `${person.firstHi}, चंद्रमा से गुरु ${jupFromMoon}वें भाव में होने से सीधा गजकेसरी योग नहीं बन रहा, फिर भी गुरु देव अपनी दृष्टि से आपको सही समय पर विवेक और मार्गदर्शन देते रहेंगे।`,
    detailEn: hasGajakesari
      ? `A wonderful blessing for you, ${person.firstEn}: Jupiter sits in the ${jupFromMoon}th sign from your Moon, forming Gajakesari Yoga for wisdom, quiet respect, and lasting prosperity.`
      : `Not directly formed (Jupiter is in the ${jupFromMoon}th sign from Moon), ${person.firstEn}, yet Jupiter still extends calm ethical guidance from its natal house.`,
  };
  yogas.push(gajakesari);
  shubhYogas.push(gajakesari);

  // 2. Budhaditya Yoga: Sun and Mercury in same Rashi/House
  const hasBudhaditya = sun.rashi.index === mercury.rashi.index;
  const budhaditya: YogaFinding = {
    id: 'budhaditya',
    nameHi: 'बुधादित्य योग',
    nameEn: 'Budhaditya Yoga',
    present: hasBudhaditya,
    tone: hasBudhaditya ? 'auspicious' : 'neutral',
    detailHi: hasBudhaditya
      ? `बधाई हो ${person.firstHi}! ${sun.rashi.hi} राशि (भाव ${sun.house}) में सूर्य और बुध एक साथ बैठकर सुंदर बुधादित्य योग बना रहे हैं—यह आपकी तेज बुद्धि, प्रभावशाली बातचीत और कामकाज में अलग पहचान का प्रतीक है।`
      : `सूर्य (${sun.rashi.hi}) और बुध (${mercury.rashi.hi}) अलग-अलग राशियों में हैं, इसलिए सीधा बुधादित्य योग नहीं बन रहा; दोनों ग्रह स्वतंत्र रूप से अपने भावों का बढ़िया फल दे रहे हैं।`,
    detailEn: hasBudhaditya
      ? `A bright highlight in your chart, ${person.firstEn}: Sun and Mercury conjoin in ${sun.rashi.en} (House ${sun.house}), forming Budhaditya Yoga for sharp intellect, articulate speech, and professional respect.`
      : `Not formed here, ${person.firstEn}—Sun (${sun.rashi.en}) and Mercury (${mercury.rashi.en}) occupy separate signs and each work independently for you.`,
  };
  yogas.push(budhaditya);
  shubhYogas.push(budhaditya);

  // 3. Kendra-Trikona Raj Yoga check
  const kendraLords = [1, 4, 7, 10].map((h) => RASHIS[(lagnaIdx + h - 1) % 12].lord);
  const trikonaLords = [1, 5, 9].map((h) => RASHIS[(lagnaIdx + h - 1) % 12].lord);
  let rajYogaFound: { kLord: PlanetKey; tLord: PlanetKey; house: number } | null = null;
  for (const kLord of kendraLords) {
    for (const tLord of trikonaLords) {
      if (kLord === tLord) continue;
      const kp = kundali.planets.find((p) => p.key === kLord)!;
      const tp = kundali.planets.find((p) => p.key === tLord)!;
      if (kp.rashi.index === tp.rashi.index) {
        rajYogaFound = { kLord, tLord, house: kp.house };
        break;
      }
    }
    if (rajYogaFound) break;
  }
  const rajYoga: YogaFinding = {
    id: 'raj-yoga',
    nameHi: 'केंद्र-त्रिकोण राजयोग',
    nameEn: 'Kendra–Trikona Raj Yoga',
    present: Boolean(rajYogaFound),
    tone: rajYogaFound ? 'auspicious' : 'neutral',
    detailHi: rajYogaFound
      ? `ईश्वर कृपा से ${person.firstHi}, आपकी कुंडली के ${rajYogaFound.house}वें भाव में केंद्र स्वामी ${PLANETS[rajYogaFound.kLord].hi} और त्रिकोण स्वामी ${PLANETS[rajYogaFound.tLord].hi} की युति से अत्यंत शुभ पाराशरी राजयोग बन रहा है—यह जीवन में ऊँचा मुकाम, सम्मान और उत्तरोत्तर भाग्योदय का प्रबल संकेत है।`
      : `${person.firstHi}, केंद्र और त्रिकोण स्वामियों की सीधी युति भले न हो, लेकिन आपके लग्नेश और भाग्येश की दशाएँ आपको अपनी मेहनत के दम पर पूरा मान-सम्मान और ऊँचाई दिलाएँगी।`,
    detailEn: rajYogaFound
      ? `Truly auspicious, ${person.firstEn}: Kendra Lord ${PLANETS[rajYogaFound.kLord].en} and Trikona Lord ${PLANETS[rajYogaFound.tLord].en} unite in House ${rajYogaFound.house}, creating a classic Parashari Raj Yoga for stature and rising fortune.`
      : `No direct Kendra–Trikona conjunction appears, ${person.firstEn}; even so, your Lagna Lord and 9th Lord periods steadily reward your hard work with respect and advancement.`,
  };
  shubhYogas.push(rajYoga);

  // 4. Dhan Yoga check
  const lord2 = RASHIS[(lagnaIdx + 1) % 12].lord;
  const lord11 = RASHIS[(lagnaIdx + 10) % 12].lord;
  const p2 = kundali.planets.find((p) => p.key === lord2)!;
  const p11 = kundali.planets.find((p) => p.key === lord11)!;
  const dhanConnected =
    p2.rashi.index === p11.rashi.index ||
    ((p2.rashi.index - p11.rashi.index + 12) % 12) === 6 ||
    ([2, 11, 5, 9, 1].includes(p2.wholeSignHouse) && [2, 11, 5, 9, 1].includes(p11.wholeSignHouse));
  shubhYogas.push({
    id: 'dhan-yoga',
    nameHi: 'धन योग (समृद्धि योग)',
    nameEn: 'Dhan Yoga (Wealth Combination)',
    present: dhanConnected,
    tone: dhanConnected ? 'auspicious' : 'neutral',
    detailHi: dhanConnected
      ? `${person.firstHi}, आपके धनेश ${PLANETS[lord2].hi} (भाव ${p2.house}) और लाभेश ${PLANETS[lord11].hi} (भाव ${p11.house}) के सुंदर तालमेल से कुंडली में धन योग बन रहा है—यानी जीवन में कमाई और स्थायी बचत दोनों में अच्छी बरकत रहेगी।`
      : `आपके धनेश ${PLANETS[lord2].hi} भाव ${p2.house} में और लाभेश ${PLANETS[lord11].hi} भाव ${p11.house} में हैं; ${person.firstHi}, अनुशासित बचत और समझदारी भरे निवेश से आपकी आर्थिक स्थिति लगातार मजबूत होती जाएगी।`,
    detailEn: dhanConnected
      ? `A reassuring sign for you, ${person.firstEn}: wealth lords ${PLANETS[lord2].en} (House ${p2.house}) and ${PLANETS[lord11].en} (House ${p11.house}) form a favorable Dhan alignment supporting strong earnings and lasting reserves.`
      : `2nd Lord ${PLANETS[lord2].en} (House ${p2.house}) and 11th Lord ${PLANETS[lord11].en} (House ${p11.house}) operate independently—disciplined saving and steady enterprise will reliably build your prosperity, ${person.firstEn}.`,
  });

  // 5. Legacy Manglik entry in yogas array
  const lagnaManglik = kundali.isManglik;
  const chandraManglik = kundali.isChandraManglik;
  yogas.push({
    id: 'manglik',
    nameHi: 'मंगल दोष (मांगलिक विचार)',
    nameEn: 'Manglik Dosha Check',
    present: lagnaManglik,
    tone: lagnaManglik ? 'caution' : 'auspicious',
    detailHi: lagnaManglik
      ? `${person.firstHi}, लग्न कुंडली में मंगल ${kundali.marsHouse}वें भाव (${mars.rashi.hi} राशि) में हैं, जिससे मांगलिक योग बन रहा है। घबराएं नहीं—विवाह के समय सम-मांगलिक मिलान से यह सहज ही संतुलित हो जाता है।`
      : chandraManglik
        ? `${person.firstHi}, आप लग्न से मांगलिक नहीं हैं (मंगल भाव ${kundali.marsHouse} में हैं); केवल चंद्र कुंडली से हल्का आंशिक प्रभाव है, जो विवाह में बाधक नहीं होता।`
        : `${person.firstHi}, आपकी कुंडली मांगलिक दोष से पूरी तरह मुक्त है—मंगल ${kundali.marsHouse}वें भाव (${mars.rashi.hi} राशि) में शुभ संतुलन में हैं।`,
    detailEn: lagnaManglik
      ? `${person.firstEn}, Mars occupies House ${kundali.marsHouse} (${mars.rashi.en}), forming Manglik placement—easily balanced with a compatible match before marriage.`
      : chandraManglik
        ? `${person.firstEn}, you are Non-Manglik from Lagna (Mars in House ${kundali.marsHouse}), with only a gentle Chandra-Manglik note from Moon (House ${kundali.marsHouseFromMoon}).`
        : `${person.firstEn}, your horoscope is completely free from Lagna Manglik Dosha (Mars in House ${kundali.marsHouse}, ${mars.rashi.en}).`,
  });

  // 6. Chandra-Mangal Yoga (if present)
  const marsMoonRel = ((mars.rashi.index - moon.rashi.index + 12) % 12) + 1;
  if (marsMoonRel === 1 || marsMoonRel === 7) {
    const cmYoga: YogaFinding = {
      id: 'chandra-mangal',
      nameHi: 'चंद्र-मंगल योग',
      nameEn: 'Chandra-Mangal Yoga',
      present: true,
      tone: 'auspicious',
      detailHi: `${person.firstHi}, आपकी कुंडली में चंद्र और मंगल का शुभ संबंध चंद्र-मंगल योग बना रहा है—जो अपने परिश्रम और हिम्मत से अच्छा धन कमाने की शानदार क्षमता देता है।`,
      detailEn: `A strong asset for you, ${person.firstEn}: Moon and Mars form Chandra-Mangal Yoga (${marsMoonRel === 1 ? 'conjunction' : 'mutual aspect'}), strengthening enterprise and self-made financial drive.`,
    };
    yogas.push(cmYoga);
    shubhYogas.push(cmYoga);
  }

  // 7. Panchamahapurusha Yogas
  for (const pm of PANCHAMAHAPURUSHA) {
    const p = kundali.planets.find((x) => x.key === pm.planet)!;
    if ([1, 4, 7, 10].includes(p.wholeSignHouse) && pm.signs.includes(p.rashi.index)) {
      const pmYoga: YogaFinding = {
        id: `pm-${pm.planet}`,
        nameHi: pm.nameHi,
        nameEn: pm.nameEn,
        present: true,
        tone: 'auspicious',
        detailHi: `अत्यंत सौभाग्य की बात है ${person.firstHi}! ${pm.descHi}`,
        detailEn: `A truly rare blessing in your chart, ${person.firstEn}: ${pm.descEn}`,
      };
      yogas.push(pmYoga);
      shubhYogas.push(pmYoga);
    }
  }

  // Detailed Dosha Cards
  const manglikAnalysis = buildManglikAnalysis(kundali);
  const kaalsarpAnalysis = buildKaalsarpAnalysis(kundali);
  const sadeSatiAnalysis = buildSadeSatiAnalysis(kundali);

  // Current Vimshottari Mahadasha + Antardasha commentary
  const mahaLord = kundali.dasha.currentMahadasha.lord;
  const antarLord = kundali.dasha.currentAntardasha.lord;
  const mahaMeta = PLANETS[mahaLord];
  const antarMeta = PLANETS[antarLord];
  const mahaPos = kundali.planets.find((p) => p.key === mahaLord)!;
  const antarPos = kundali.planets.find((p) => p.key === antarLord)!;

  const dashaEffectHi = `प्रिय ${person.fullHi}, इस समय आपके जीवन में ${mahaMeta.hi} महादशा के भीतर ${antarMeta.hi} अंतर्दशा चल रही है। ${MAHADASHA_EFFECTS[mahaLord].hi}`;
  const dashaEffectEn = `Dear ${person.fullEn}, you are currently walking through ${mahaMeta.en} Mahadasha with ${antarMeta.en} Antardasha. ${MAHADASHA_EFFECTS[mahaLord].en}`;

  const dashaDetailedHi = [
    dashaEffectHi,
    `देखिए ${person.firstHi}, आपकी जन्म कुंडली में महादशा स्वामी ${mahaMeta.hi} ${mahaPos.house}वें भाव (${mahaPos.rashi.hi} राशि) में और अंतर्दशा स्वामी ${antarMeta.hi} ${antarPos.house}वें भाव (${antarPos.rashi.hi} राशि) में विराजमान हैं। आसान शब्दों में कहूँ तो इन दिनों आपके जीवन की प्रमुख हलचल, अवसर और अनुभव इन्हीं दोनों भावों (${mahaPos.house}वें एवं ${antarPos.house}वें) से जुड़े रहेंगे।`,
    `${person.firstHi}, इस समय का सबसे अच्छा उपयोग कैसे करें? ${MAHADASHA_EFFECTS[mahaLord].guidanceHi}`,
  ];
  const dashaDetailedEn = [
    dashaEffectEn,
    `Looking at how this plays out for you personally, ${person.firstEn}: your Mahadasha lord ${mahaMeta.en} occupies House ${mahaPos.house} (${mahaPos.rashi.en}), while Antardasha lord ${antarMeta.en} sits in House ${antarPos.house} (${antarPos.rashi.en}). Simply put, the key opportunities and lessons of this chapter center around Houses ${mahaPos.house} and ${antarPos.house}.`,
    `Here is my warm guidance for making the most of this period, ${person.firstEn}: ${MAHADASHA_EFFECTS[mahaLord].guidanceEn}`,
  ];

  // Personalized Vedic Upay & Gemstone Package
  const lagnaLord = kundali.lagnaRashi.lord as Exclude<PlanetKey, 'Ra' | 'Ke'>;
  const lord5 = RASHIS[(lagnaIdx + 4) % 12].lord as Exclude<PlanetKey, 'Ra' | 'Ke'>;
  const lord9 = RASHIS[(lagnaIdx + 8) % 12].lord as Exclude<PlanetKey, 'Ra' | 'Ke'>;

  const mantraKeys: { key: PlanetKey; reasonHi: string; reasonEn: string }[] = [
    {
      key: lagnaLord,
      reasonHi: `लग्नेश (${PLANETS[lagnaLord].hi}) — स्वास्थ्य, आत्मबल एवं जीवन-रक्षा हेतु`,
      reasonEn: `Lagna Lord (${PLANETS[lagnaLord].en}) — For vitality, confidence & overall protection`,
    },
  ];
  if (mahaLord !== lagnaLord) {
    mantraKeys.push({
      key: mahaLord,
      reasonHi: `वर्तमान महादशा स्वामी (${mahaMeta.hi}) — वर्तमान समय को अनुकूल बनाने हेतु`,
      reasonEn: `Current Mahadasha Lord (${mahaMeta.en}) — To harmonize your active life chapter`,
    });
  }
  const thirdKey: PlanetKey = kundali.sadeSati.isActive
    ? 'Sa'
    : kundali.isManglik
      ? 'Ma'
      : kundali.moonRashi.lord;
  if (!mantraKeys.some((m) => m.key === thirdKey)) {
    mantraKeys.push({
      key: thirdKey,
      reasonHi: kundali.sadeSati.isActive
        ? 'शनि शांति एवं साढ़ेसाती अनुकूलता हेतु'
        : kundali.isManglik
          ? 'मंगल संतुलन एवं दांपत्य सौहार्द हेतु'
          : `राशि स्वामी (${PLANETS[thirdKey].hi}) — मानसिक शांति हेतु`,
      reasonEn: kundali.sadeSati.isActive
        ? 'For Saturn grace during Sade Sati'
        : kundali.isManglik
          ? 'For Mars balance and domestic harmony'
          : `Moon Sign Lord (${PLANETS[thirdKey].en}) — For emotional clarity`,
    });
  }

  const mantras: MantraSuggestion[] = mantraKeys.map((entry) => ({
    planet: entry.key,
    reasonHi: entry.reasonHi,
    reasonEn: entry.reasonEn,
    ...BEEJ_MANTRAS[entry.key],
  }));

  const daana: DaanaSuggestion[] = mantraKeys.map((entry) => ({
    planet: entry.key,
    ...DAANA_GUIDE[entry.key],
  }));

  // Gemstones based on Lagna Lord (Life Stone), 9th Lord (Lucky/Bhagya Stone), 5th Lord (Vidya/Putra Stone)
  const gemConfigs: {
    planet: Exclude<PlanetKey, 'Ra' | 'Ke'>;
    roleHi: string;
    roleEn: string;
    benefitHi: string;
    benefitEn: string;
  }[] = [
    {
      planet: lagnaLord,
      roleHi: 'जीवन रत्न (लग्नेश रत्न)',
      roleEn: 'Life Stone (Lagna Lord)',
      benefitHi: 'आत्मविश्वास, शारीरिक स्वास्थ्य, तेज और जीवन की समग्र स्थिरता में वृद्धि करता है।',
      benefitEn: 'Strengthens physical vitality, confidence, immunity, and overall life stability.',
    },
    {
      planet: lord9,
      roleHi: 'भाग्य रत्न (नवमेश रत्न)',
      roleEn: 'Lucky Stone (9th Trikona Lord)',
      benefitHi: 'भाग्योदय, उच्च सफलता, गुरु-कृपा और जीवन के बड़े अवसरों को आकर्षित करता है।',
      benefitEn: 'Activates good fortune, higher breakthroughs, mentorship, and auspicious opportunities.',
    },
    {
      planet: lord5,
      roleHi: 'विद्या एवं लाभ रत्न (पंचमेश रत्न)',
      roleEn: 'Wisdom Stone (5th Trikona Lord)',
      benefitHi: 'बुद्धि, निर्णय-क्षमता, शिक्षा, रचनात्मकता और संतान सुख को प्रबल करता है।',
      benefitEn: 'Supports clear judgment, education, creative intellect, and wise investments.',
    },
  ];

  // Deduplicate if two trikonas share the same lord (e.g. Aries has Mars for 1st, Leo has Sun for 1st)
  const seenGemPlanets = new Set<PlanetKey>();
  const gemstones: GemstoneSuggestion[] = [];
  for (const cfg of gemConfigs) {
    if (seenGemPlanets.has(cfg.planet)) continue;
    seenGemPlanets.add(cfg.planet);
    gemstones.push({
      ...cfg,
      ...GEMSTONE_BY_PLANET[cfg.planet],
    });
  }

  // Simple daily remedies
  const remedyKeys: PlanetKey[] = [];
  const addUnique = (k: PlanetKey) => {
    if (!remedyKeys.includes(k)) remedyKeys.push(k);
  };
  addUnique(lagnaLord);
  addUnique(mahaLord);
  if (lagnaManglik) addUnique('Ma');
  if (kundali.sadeSati.isActive) addUnique('Sa');
  addUnique(kundali.moonRashi.lord);
  addUnique('Su');

  const remedies = remedyKeys.slice(0, 3).map((k) => PLANET_REMEDIES[k]);
  const dailyRemedies = remedyKeys.slice(0, 4).map((k) => PLANET_REMEDIES[k]);

  // Warm Pandit Ji Opening Overview & Final Blessing addressing the user by name
  const joinNatural = (items: string[], conj: string): string => {
    if (items.length <= 1) return items[0] ?? '';
    if (items.length === 2) return `${items[0]} ${conj} ${items[1]}`;
    return `${items.slice(0, -1).join(', ')} ${conj} ${items[items.length - 1]}`;
  };
  const activeShubh = shubhYogas.filter((y) => y.present);
  const shubhSummaryHi =
    activeShubh.length > 0
      ? `आपकी कुंडली की सबसे सुंदर बात यह है कि इसमें ${joinNatural(activeShubh.map((y) => y.nameHi), 'और')} जैसे शुभ योग बन रहे हैं, जो जीवन में आगे बढ़ने के लिए बड़ा संबल देते हैं।`
      : `आपकी कुंडली में ग्रहों का संतुलन यह बताता है कि आप अपने परिश्रम, साफ नीयत और धैर्य के दम पर जीवन में स्थायी ऊँचाई प्राप्त करने वाले व्यक्ति हैं।`;
  const shubhSummaryEn =
    activeShubh.length > 0
      ? `One of the brightest highlights in your chart is the presence of ${joinNatural(activeShubh.map((y) => y.nameEn), 'and')}, giving you a strong foundation of grace and advancement.`
      : `The steady balance of planets in your chart shows someone who builds lasting respect and success through sincerity, patience, and honest effort.`;

  const panditIntroHi = [
    `नमस्कार ${person.fullHi}! आपकी जन्म पत्रिका का ध्यानपूर्वक अवलोकन करने पर आपका ${kundali.lagnaRashi.hi} लग्न, ${kundali.moonRashi.hi} राशि और ${kundali.moonNakshatra.hi} नक्षत्र (चरण ${kundali.moonPada}) एक बहुत ही सार्थक और प्रभावशाली व्यक्तित्व की झलक दिखाते हैं।`,
    `${shubhSummaryHi} इस समय आपकी ${mahaMeta.hi} महादशा में ${antarMeta.hi} अंतर्दशा चल रही है—नीचे दिए गए हर अध्याय को आराम से पढ़िए ${person.firstHi}, ताकि आप अपने जीवन, करियर, परिवार और सरल उपायों को स्पष्ट रूप से समझ सकें।`,
  ];

  const panditIntroEn = [
    `Namaskar, dear ${person.fullEn}! Reading through your birth horoscope carefully, your ${kundali.lagnaRashi.en} Lagna, ${kundali.moonRashi.en} Moon sign, and ${kundali.moonNakshatra.en} Nakshatra (Pada ${kundali.moonPada}) reveal a thoughtful and purposeful life path.`,
    `${shubhSummaryEn} Right now you are in ${mahaMeta.en} Mahadasha with ${antarMeta.en} Antardasha—take your time exploring each chapter below, ${person.firstEn}, for clear, practical guidance on your life, career, relationships, and gentle remedies.`,
  ];

  const panditBlessingHi = `ईश्वर से यही मंगल प्रार्थना है कि प्रिय ${person.fullHi}, आपके जीवन में सदैव उत्तम स्वास्थ्य, मन की शांति, परिवार का स्नेह और निरंतर उन्नति बनी रहे। आपका मार्ग मंगलमय हो—शुभमस्तु!`;
  const panditBlessingEn = `May Divine grace bless you, dear ${person.fullEn}, with vibrant health, peace of mind, loving family harmony, and steady growth at every step of your journey. Shubhamastu!`;

  return {
    panditIntroHi,
    panditIntroEn,
    panditBlessingHi,
    panditBlessingEn,
    lagnaPersonalityHi: kundali.lagnaRashi.lagnaInsightHi,
    lagnaPersonalityEn: kundali.lagnaRashi.lagnaInsightEn,
    lagnaHealthHi: LAGNA_HEALTH[lagnaIdx].hi,
    lagnaHealthEn: LAGNA_HEALTH[lagnaIdx].en,
    moonMindHi: kundali.moonRashi.moonInsightHi,
    moonMindEn: kundali.moonRashi.moonInsightEn,
    nakshatraNatureHi: NAKSHATRA_NATURE[nakIdx].hi,
    nakshatraNatureEn: NAKSHATRA_NATURE[nakIdx].en,
    yogas,
    shubhYogas,
    manglikAnalysis,
    kaalsarpAnalysis,
    sadeSatiAnalysis,
    lifePredictions: generateDetailedLifePredictions(kundali),
    planetInHouse: generateNavagrahaHousePhalit(kundali),
    dashaEffectHi,
    dashaEffectEn,
    dashaDetailedHi,
    dashaDetailedEn,
    remedies,
    upayPackage: {
      mantras,
      daana,
      gemstones,
      dailyRemedies,
    },
  };
}

