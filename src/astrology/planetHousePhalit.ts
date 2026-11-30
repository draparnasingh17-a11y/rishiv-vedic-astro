import { PLANETS, type PlanetKey } from '../data/vedicConstants';
import { formatPanditName } from './panditVoice';
import type { KundaliResult, PlanetPosition } from './vedicEngine';

export interface PlanetHousePhalitItem {
  planet: PlanetPosition;
  titleHi: string;
  titleEn: string;
  dignityHi: string;
  dignityEn: string;
  summaryHi: string;
  summaryEn: string;
}

const ORDINAL_EN = [
  '1st', '2nd', '3rd', '4th', '5th', '6th',
  '7th', '8th', '9th', '10th', '11th', '12th',
];

const HOUSE_HI = [
  'प्रथम (लग्न)', 'द्वितीय (धन)', 'तृतीय (पराक्रम)', 'चतुर्थ (सुख)',
  'पंचम (विद्या-संतान)', 'षष्ठ (रोग-शत्रु)', 'सप्तम (विवाह)', 'अष्टम (आयु-गूढ़)',
  'नवम (भाग्य)', 'दशम (कर्म)', 'एकादश (लाभ)', 'द्वादश (व्यय-मोक्ष)',
];

// Own, Exalted, and Debilitated Rashi indices (0=Aries .. 11=Pisces)
const DIGNITY_RULES: Record<PlanetKey, { own: number[]; exalted: number[]; debilitated: number[] }> = {
  Su: { own: [4], exalted: [0], debilitated: [6] },
  Mo: { own: [3], exalted: [1], debilitated: [7] },
  Ma: { own: [0, 7], exalted: [9], debilitated: [3] },
  Me: { own: [2, 5], exalted: [5], debilitated: [11] },
  Ju: { own: [8, 11], exalted: [3], debilitated: [9] },
  Ve: { own: [1, 6], exalted: [11], debilitated: [5] },
  Sa: { own: [9, 10], exalted: [6], debilitated: [0] },
  Ra: { own: [10], exalted: [1, 2], debilitated: [7, 8] },
  Ke: { own: [7], exalted: [7, 8], debilitated: [1, 2] },
};

function getPlanetDignity(planet: PlanetPosition): {
  tagHi: string;
  tagEn: string;
  noteHi: string;
  noteEn: string;
} {
  const rule = DIGNITY_RULES[planet.key];
  const rIdx = planet.rashi.index;
  if (rule.exalted.includes(rIdx)) {
    return {
      tagHi: 'उच्च राशि',
      tagEn: 'Exalted',
      noteHi: `बहुत ही शुभ बात यह है कि ${planet.rashi.hi} राशि में उच्च के होने से यह ग्रह आपको अपना सबसे प्रबल और चमकदार फल देने के लिए तत्पर है।`,
      noteEn: `Wonderfully, being exalted in ${planet.rashi.en}, this planet is eager to deliver its brightest and most rewarding blessings.`,
    };
  }
  if (rule.own.includes(rIdx)) {
    return {
      tagHi: 'स्वराशि',
      tagEn: 'Own Sign',
      noteHi: `अच्छी बात यह है कि अपने ही घर (${planet.rashi.hi} राशि) में बैठकर यह ग्रह पूरे आत्मविश्वास से आपको स्थिर और भरोसेमंद साथ दे रहा है।`,
      noteEn: `Comfortingly, sitting in its own home sign of ${planet.rashi.en}, it supports you with steady strength and natural dignity.`,
    };
  }
  if (rule.debilitated.includes(rIdx)) {
    return {
      tagHi: 'नीच राशि',
      tagEn: 'Debilitated',
      noteHi: `${planet.rashi.hi} राशि में नीच के होने से बिल्कुल चिंता न करें—बस इस क्षेत्र में थोड़ा धैर्य और सरल उपाय रखने से यही ग्रह आपको बहुत परिपक्व परिणाम देगा।`,
      noteEn: `Though placed softly in ${planet.rashi.en}, there is no reason to worry—with patience and simple devotion, this planet matures into steady wisdom.`,
    };
  }
  return {
    tagHi: 'सामान्य बली',
    tagEn: 'Balanced',
    noteHi: `${planet.rashi.hi} राशि में बैठकर यह ग्रह संतुलित ढंग से काम कर रहा है और अपनी दशा-अंतर्दशा में आपको साफ-साफ फल देता रहेगा।`,
    noteEn: `Moving smoothly through ${planet.rashi.en}, it brings balanced results that become especially noticeable during its Dasha and Antardasha phases.`,
  };
}

// Classical Parashari effects for all 9 planets across all 12 houses (index 0 = House 1 .. index 11 = House 12)
const PLANET_HOUSE_TEXT: Record<PlanetKey, { hi: string; en: string }[]> = {
  Su: [
    {
      hi: 'लग्न में सूर्य का होना व्यक्ति को तेजस्वी, स्वाभिमानी और जन्मजात नेतृत्व क्षमता से युक्त बनाता है। आपके विचारों में स्पष्टता और कार्यशैली में आत्मविश्वास झलकता है। पिता एवं वरिष्ठों से प्रेरणा मिलती है, किंतु वाणी में अहंकार और पित्त-प्रकोप से बचना उत्तम रहेगा।',
      en: 'The Sun in the 1st House grants radiant self-assurance, dignity, and natural leadership presence. You prefer standing on your own merit and inspire trust in group settings. Guarding against impatience or excess body heat keeps your charisma harmonious.',
    },
    {
      hi: 'द्वितीय भाव का सूर्य वाणी में प्रभाव, पैतृक मान-सम्मान और आत्मबल से धन अर्जन की क्षमता देता है। आप परिवार के संरक्षक की भूमिका निभाते हैं और वित्तीय अनुशासन पसंद करते हैं। संवाद में कोमलता रखने से कौटुंबिक सुख व संचय में निरंतर वृद्धि होती है।',
      en: 'Sun in the 2nd House lends authority to your voice and a strong sense of family honor and financial self-reliance. You build wealth through principled effort and clear communication. Practicing gentle speech deepens domestic harmony and savings.',
    },
    {
      hi: 'तृतीय भाव में सूर्य अत्यंत बलवान माना गया है; यह अद्भुत पराक्रम, साहस और स्वयं के पुरुषार्थ से शिखर छूने की शक्ति देता है। लेखन, मीडिया, प्रशासन और यात्राओं से विशेष यश प्राप्त होता है। भाई-बहनों व सहकर्मियों के साथ सौहार्द बनाए रखने से भाग्योदय शीघ्र होता है।',
      en: 'Sun in the 3rd House is a classic placement for courage, initiative, and self-made success. It sharpens willpower and favors communication, strategy, and independent enterprise. Harmonious ties with siblings and peers amplify your achievements.',
    },
    {
      hi: 'चतुर्थ भाव का सूर्य भूमि, भवन और राजकीय क्षेत्रों से लाभ तथा माता के प्रति गहरे उत्तरदायित्व का भाव देता है। आप घर के वातावरण में अनुशासन और गरिमा बनाए रखना चाहते हैं। हृदय को शांत रखकर कार्य व गृहस्थी में संतुलन साधने से अपार सुख मिलता है।',
      en: 'Sun in the 4th House focuses your drive toward creating a proud, stable home, property assets, and respected social standing. You carry deep responsibility toward family foundations. Cultivating emotional rest balances ambition with inner peace.',
    },
    {
      hi: 'पंचम भाव में सूर्य तीक्ष्ण बुद्धि, उच्च विद्या, नीति-निर्माण और रचनात्मक नेतृत्व का वरदान देता है। संतान पक्ष से गौरव और प्रशासनिक अथवा सलाहकार भूमिका में विशेष सफलता मिलती है। प्रेम और निर्णय में उदारता बनाए रखने से बौद्धिक कीर्ति दूर तक फैलती है।',
      en: 'Sun in the 5th House illuminates intelligence, creative leadership, and principled judgment. It favors higher education, mentoring, governance, and pride in children or creative legacy. Warmth and generosity keep personal bonds joyful.',
    },
    {
      hi: 'षष्ठ भाव का सूर्य शत्रुओं और प्रतिस्पर्धा पर विजय दिलाने वाला श्रेष्ठ योग बनाता है। आप कठिन चुनौतियों, कानून, चिकित्सा या सेवा क्षेत्र में अद्वितीय धैर्य व कार्यकुशलता दिखाते हैं। नियमित दिनचर्या और पाचन की देखभाल से रोग-प्रतिरोधक क्षमता सुदृढ़ रहती है।',
      en: 'Sun in the 6th House is celebrated in Parashari Jyotish for overcoming obstacles, rivals, and competitive hurdles. You excel in problem-solving, service, medicine, law, or management. Disciplined routines keep vitality resilient.',
    },
    {
      hi: 'सप्तम भाव का सूर्य स्वाभिमानी, प्रभावशाली और कर्मठ जीवनसाथी तथा प्रतिष्ठित साझेदारी की ओर संकेत करता है। जनसंपर्क और व्यापारिक नेतृत्व में आपकी छवि सम्मानजनक रहती है। दांपत्य जीवन में परस्पर सम्मान और विनम्र संवाद से मधुरता सदैव बनी रहती है।',
      en: 'Sun in the 7th House attracts a capable, dignified partner and brings public visibility in collaborations or business. Relationships thrive when mutual respect replaces ego clashes. Balanced compromise turns partnerships into pillars of strength.',
    },
    {
      hi: 'अष्टम भाव का सूर्य शोध, गूढ़ विद्या, वित्त प्रबंधन और विषम परिस्थितियों से उबरने की अद्भुत अंतर्दृष्टि देता है। जीवन में कई महत्वपूर्ण परिवर्तन आपको भीतर से अत्यंत परिपक्व बनाते हैं। पिता के स्वास्थ्य का ध्यान रखना और धैर्यपूर्ण निवेश करना श्रेयस्कर है।',
      en: 'Sun in the 8th House awakens deep investigative talent, resilience during life transitions, and interest in hidden knowledge or taxation/finance. Challenges refine your inner strength. Steady health habits and patient financial planning bring lasting security.',
    },
    {
      hi: 'नवम भाव में सूर्य धर्म, सत्यनिष्ठा, उच्च शिक्षा और गुरुजनों के आशीर्वाद से भाग्योदय कराता है। लंबी यात्राएँ, उच्च पद और सामाजिक प्रतिष्ठा जीवन में उत्तरोत्तर बढ़ती जाती है। पिता व आध्यात्मिक मूल्यों का सम्मान आपके भाग्य को प्रबल करता है।',
      en: 'Sun in the 9th House bestows dharmic vision, higher learning, respected mentors, and fortunate long-distance opportunities. Ethical leadership naturally elevates your status over time. Honoring elders and philosophical study strengthens fortune.',
    },
    {
      hi: 'दशम भाव में सूर्य को पूर्ण दिग्बल प्राप्त होता है, जो इसे करियर और प्रतिष्ठा के लिए सर्वोच्च स्थिति बनाता है। प्रशासन, नेतृत्व, सरकारी सेवा या स्वतंत्र उद्यम में आप स्थायी कीर्ति अर्जित करते हैं। आपकी कर्मठता और ईमानदारी समाज में आदर्श स्थापित करती है।',
      en: 'Sun attains full Digbala (directional strength) in the 10th House, marking strong career authority, public recognition, and leadership stature. You thrive in roles with clear accountability and impact. Integrity ensures enduring professional respect.',
    },
    {
      hi: 'एकादश भाव का सूर्य आय के विविध स्रोत, प्रभावशाली मित्र-मंडली और महत्वाकांक्षाओं की पूर्ति का प्रबल कारक है। वरिष्ठ अधिकारियों और सामाजिक नेटवर्क से आपको जीवन में समय-समय पर बड़ा सहयोग मिलता है। परोपकार की भावना आपकी समृद्धि को स्थायी बनाती है।',
      en: 'Sun in the 11th House is highly auspicious for sustained income, influential friendships, and fulfilling long-term ambitions. Senior patrons and community networks support your ascent. Sharing success generously sustains abundance.',
    },
    {
      hi: 'द्वादश भाव का सूर्य विदेश संपर्क, आध्यात्मिक उन्नति, एकांत चिंतन और बड़े संस्थानों से जुड़कर कार्य करने का योग बनाता है। आप दिखावे के बजाय सार्थक सेवा और आंतरिक शांति को महत्व देते हैं। नेत्रों व निद्रा का ध्यान तथा नियंत्रित व्यय आपके लिए विशेष शुभ है।',
      en: 'Sun in the 12th House favors foreign connections, spiritual depth, charitable institutions, and behind-the-scenes leadership. Quiet reflection restores your energy far better than crowds. Caring for eyesight, sleep, and structured budgets brings peace.',
    },
  ],
  Mo: [
    {
      hi: 'लग्न में चंद्रमा जातक को सौम्य, संवेदनशील, कल्पनाशील और अत्यंत आकर्षक व्यक्तित्व प्रदान करता है। आप दूसरों की भावनाओं को शीघ्र समझ लेते हैं और जनप्रिय होते हैं। मन की चंचलता को ध्यान व नियमित दिनचर्या से साधकर आप असाधारण सफलता पाते हैं।',
      en: 'Moon in the 1st House confers a warm, empathetic, and magnetic personality with vivid imagination. People feel naturally comforted in your company. Anchoring emotional tides through steady routines unlocks deep confidence.',
    },
    {
      hi: 'द्वितीय भाव का चंद्रमा मधुर वाणी, पारिवारिक स्नेह और सौंदर्यपूर्ण जीवनशैली का परिचायक है। भोजन, आतिथ्य, वित्त या कला से जुड़े क्षेत्रों में उत्तम आर्थिक लाभ होता है। मन शांत रहने पर धन-संचय और पारिवारिक सौहार्द निरंतर बढ़ता है।',
      en: 'Moon in the 2nd House blesses you with gentle, persuasive speech, strong family affection, and refined tastes. Wealth flows well through hospitality, counseling, finance, or creative services. Emotional calm supports consistent savings.',
    },
    {
      hi: 'तृतीय भाव में चंद्रमा रचनात्मक अभिव्यक्ति, संवाद-कला, छोटी यात्राओं और संगीत-साहित्य में रुचि जगाता है। आप परिस्थिति के अनुसार स्वयं को ढालने में निपुण होते हैं। मन में स्थिर संकल्प रखने से आपके प्रयास शीघ्र फलदायी होते हैं।',
      en: 'Moon in the 3rd House inspires artistic communication, curiosity, writing, and frequent meaningful short journeys. Your adaptable mind connects easily with diverse circles. Focused follow-through turns creative sparks into tangible wins.',
    },
    {
      hi: 'चतुर्थ भाव में चंद्रमा को दिग्बल प्राप्त होता है, जो माता का असीम स्नेह, सुखद गृहस्थी और भूमि-वाहन सुख प्रदान करता है। आपका हृदय करुणामय है और घर ही आपकी सबसे बड़ी ऊर्जा का केंद्र होता है। जनसेवा और पारिवारिक सद्भाव से आपको विशेष शांति मिलती है।',
      en: 'Moon gains Digbala in the 4th House, symbolizing emotional richness, maternal blessings, comfortable home life, and property fulfillment. Your nurturing nature creates a sanctuary for loved ones. Inner contentment fuels outer success.',
    },
    {
      hi: 'पंचम भाव का चंद्रमा उत्कृष्ट कल्पनाशक्ति, काव्य-कला, शिक्षा और संतान के प्रति गहरे प्रेम का संकेत देता है। आपकी अंतर्दृष्टि और स्मरण शक्ति प्रबल होती है। रचनात्मक निर्णय और सात्विक चिंतन से जीवन में मान-सम्मान और सौभाग्य बढ़ता है।',
      en: 'Moon in the 5th House enhances intuition, creative brilliance, refined taste in arts, and affectionate bonds with children. Your emotional intelligence guides wise counsel and teaching. Avoid speculative stress and trust measured creativity.',
    },
    {
      hi: 'षष्ठ भाव में चंद्रमा सेवाभाव, चिकित्सा-सहायता और सूक्ष्म देखभाल करने की प्रवृत्ति प्रदान करता है। मन में अनावश्यक चिंता और पेट या कफ संबंधी संवेदनशीलता से बचना आवश्यक है। सात्विक भोजन, प्राणायाम और शांत दिनचर्या से आप हर चुनौती पर विजय पाते हैं।',
      en: 'Moon in the 6th House channels empathy into healing, service, caregiving, and thoughtful day-to-day problem-solving. Watch against overthinking or stress-induced digestive sensitivity. Calm evening habits keep mind and health balanced.',
    },
    {
      hi: 'सप्तम भाव का चंद्रमा आकर्षक, स्नेही और भावनात्मक रूप से समर्पित जीवनसाथी का शुभ योग बनाता है। जनसंपर्क, परामर्श, व्यापार और साझेदारी के कार्यों में आपकी लोकप्रियता बढ़ती है। विवाह में संवेदनशील संवाद और पारदर्शिता से गहरा सुख मिलता है।',
      en: 'Moon in the 7th House points toward a caring, graceful partner and natural rapport in client-facing work or partnerships. Emotional reciprocity is central to your happiness. Openhearted communication keeps marriage serene and enduring.',
    },
    {
      hi: 'अष्टम भाव का चंद्रमा गहरी अंतर्दृष्टि, मनोवैज्ञानिक समझ और गूढ़ विषयों के प्रति आकर्षण देता है। आप संकट के समय भीतर से अद्भुत धैर्य अर्जित करते हैं। मन को भय या संशय से दूर रखकर ध्यान व शिव उपासना करने से मानसिक शांति सदैव बनी रहती है।',
      en: 'Moon in the 8th House confers profound intuition, psychological insight, and sensitivity to life’s deeper currents. Transformative experiences build remarkable inner wisdom. Grounding meditation and emotional boundaries protect mental peace.',
    },
    {
      hi: 'नवम भाव में चंद्रमा धर्मनिष्ठा, तीर्थ-यात्रा, उच्च अध्ययन और उदार मानवीय दृष्टिकोण का कारक है। भाग्य समय-समय पर शुभ अवसर और योग्य मार्गदर्शक प्रदान करता है। माता-पिता व गुरुजनों के आशीर्वाद से जीवन में निरंतर उन्नति होती है।',
      en: 'Moon in the 9th House nurtures devotion, philosophical curiosity, love of travel, and compassionate wisdom. Fortune tends to favor you through mentors, higher study, and ethical pursuits. Faith and optimism open auspicious doors.',
    },
    {
      hi: 'दशम भाव का चंद्रमा जनप्रिय करियर, सेवा-प्रधान नेतृत्व और सामाजिक प्रतिष्ठा प्रदान करता है। आप अपने कार्यक्षेत्र में लोगों की आवश्यकताओं को समझकर विश्वास अर्जित करते हैं। करियर में धैर्य और निरंतरता बनाए रखने से दीर्घकालिक यश मिलता है।',
      en: 'Moon in the 10th House brings public goodwill, adaptable career growth, and success in roles serving people, education, design, or commerce. Your reputation grows through empathy and reliability. Staying steady through seasonal shifts yields high honor.',
    },
    {
      hi: 'एकादश भाव का चंद्रमा श्रेष्ठ लाभ, सहयोगी मित्र-समूह और जीवन में निरंतर आर्थिक प्रवाह का सूचक है। बड़े भाई-बहनों और समाज के प्रतिष्ठित व्यक्तियों से स्नेह व सहायता प्राप्त होती है। आपकी मनोकामनाएँ समय के साथ सहज रूप से पूर्ण होती हैं।',
      en: 'Moon in the 11th House is deeply favorable for steady gains, loyal friendships, and supportive social circles. Collaborative ventures and community endeavors reward you generously. Wishes mature smoothly through heartfelt networks.',
    },
    {
      hi: 'द्वादश भाव का चंद्रमा गहन कल्पनाशीलता, करुणा, आध्यात्मिक शांति और विदेश अथवा दूरस्थ स्थानों से लाभ का योग बनाता है। एकांत अध्ययन, ध्यान और कलात्मक सृजन आपको मानसिक ऊर्जा देते हैं। पर्याप्त निद्रा और अनावश्यक चिंता से मुक्ति सर्वोत्तम उपाय है।',
      en: 'Moon in the 12th House awakens poetic imagination, compassion, spiritual reflection, and meaningful ties with distant lands. Solitude, music, and meditation replenish your spirit. Guarding restful sleep and mindful spending preserves serenity.',
    },
  ],
  Ma: [
    {
      hi: 'लग्न में मंगल अदम्य साहस, शारीरिक ऊर्जा, स्पष्टवादिता और कठिन लक्ष्यों को भेदने की क्षमता देता है। आप स्वतंत्र रूप से कार्य करना पसंद करते हैं और चुनौतियों से घबराते नहीं। क्रोध और जल्दबाजी पर संयम रखकर आप उच्च नेतृत्व प्राप्त करते हैं।',
      en: 'Mars in the 1st House gives dynamic vitality, fearless initiative, and direct, action-oriented charisma. You thrive when leading projects from the front. Channeling passion with patience turns raw drive into respected leadership.',
    },
    {
      hi: 'द्वितीय भाव का मंगल स्वावलंबन से धन अर्जन, निर्भीक वाणी और परिवार की रक्षा की प्रबल भावना देता है। भूमि, तकनीक या व्यापार से आर्थिक लाभ संभव है। बोलचाल में संयम व मधुरता रखने से पारिवारिक सौहार्द और संचय दोनों बढ़ते हैं।',
      en: 'Mars in the 2nd House energizes financial ambition, decisive speech, and fierce protection of family resources. Real estate, technical skills, or enterprise generate strong earnings. Softening tone during disagreements preserves domestic warmth.',
    },
    {
      hi: 'तृतीय भाव में मंगल अत्यंत शुभ माना जाता है; यह श्रेष्ठ पराक्रम, खेल-कौशल, तकनीकी दक्षता और अडिग संकल्प शक्ति प्रदान करता है। प्रतिस्पर्धाओं में आप आगे रहते हैं और स्व-परिश्रम से उन्नति करते हैं। साहसिक निर्णय सोच-समझकर लेने से अपार यश मिलता है।',
      en: 'Mars excels in the 3rd House, conferring high courage, athletic or technical mastery, and persistent willpower. You excel in competitive environments and self-built ventures. Pairing boldness with strategic planning brings swift milestones.',
    },
    {
      hi: 'चतुर्थ भाव का मंगल भूमि, अचल संपत्ति और गृह निर्माण का प्रबल योग बनाता है। आप परिवार के प्रति निष्ठावान रहते हैं, किंतु घर के भीतर अधिक कठोरता या जल्दबाजी से बचना चाहिए। शांत संवाद और योग-अभ्यास से पारिवारिक सुख अत्यंत मधुर रहता है।',
      en: 'Mars in the 4th House strongly supports acquiring land, real estate, and durable home assets through determination. You are deeply protective of home life; keeping domestic communication calm prevents unnecessary friction and nurtures peace.',
    },
    {
      hi: 'पंचम भाव में मंगल तीव्र विश्लेषण शक्ति, इंजीनियरिंग-प्रबंधन कौशल और प्रतिस्पर्धी परीक्षाओं में सफलता देता है। आपकी बुद्धि तेज और निर्णायक होती है। संतान एवं प्रेम संबंधों में धैर्य और स्नेह रखने से अत्यंत सुखद परिणाम मिलते हैं।',
      en: 'Mars in the 5th House sharpens strategic intellect, technical/analytical mastery, and competitive drive in academics or enterprise. Passion runs strong in romance and creative pursuits. Cultivating patience elevates joy with children and loved ones.',
    },
    {
      hi: 'षष्ठ भाव में मंगल अत्यंत बली और शुभफलदायी होता है; यह विरोधियों, ऋण और बाधाओं को परास्त करने की शक्ति देता है। चिकित्सा, कानून, प्रशासन, रक्षा या प्रतिस्पर्धी क्षेत्रों में उत्कृष्ट प्रगति होती है। नियमित व्यायाम से शारीरिक स्फूर्ति उत्तम रहती है।',
      en: 'Mars in the 6th House is a classic Upachaya powerhouse, conquering debts, competition, and daily obstacles with grit. It favors medicine, law, engineering, defense, and operations leadership. Regular exercise keeps high energy constructively grounded.',
    },
    {
      hi: 'सप्तम भाव का मंगल ऊर्जावान और कर्मठ जीवनसाथी तथा स्वतंत्र व्यापारिक क्षमता का संकेत देता है। चूँकि यह भाव वैवाहिक साझेदारी का है, अतः संबंधों में प्रभुत्व के बजाय समानता और धैर्य अपनाना अत्यंत लाभकारी रहता है। सम-मांगलिक मिलान से दांपत्य सुदृढ़ होता है।',
      en: 'Mars in the 7th House brings vitality to partnerships and attracts an active, driven spouse or entrepreneurial collaborator. Practicing patience and mutual respect prevents power struggles and fosters a loyal, passionate union.',
    },
    {
      hi: 'अष्टम भाव का मंगल गहन शोध, शल्य-चिकित्सा, बीमा-वित्त और संकट प्रबंधन में विलक्षण सामर्थ्य प्रदान करता है। आकस्मिक निर्णय व वाहन चलाते समय सावधानी रखना सदैव उचित है। धैर्य, नियमित व्यायाम और हनुमान आराधना से जीवन सुरक्षित व सफल रहता है।',
      en: 'Mars in the 8th House bestows investigative rigor, surgical or crisis-management precision, and extraordinary endurance. Avoiding impulsive risks and practicing careful driving are wise habits. Grounded spiritual discipline channels intense energy constructively.',
    },
    {
      hi: 'नवम भाव में मंगल अपने सिद्धांतों के प्रति अडिग निष्ठा, उच्च तकनीकी शिक्षा और दूरस्थ यात्राओं से भाग्योदय देता है। आप धर्म और न्याय के पक्ष में निर्भीक होकर खड़े होते हैं। गुरुजनों व पिता के साथ सौहार्दपूर्ण संवाद से भाग्य निरंतर प्रबल होता है।',
      en: 'Mars in the 9th House fuels conviction, higher technical or legal learning, and bold long-distance growth. You defend truth and fairness wholeheartedly. Respectful dialogue with elders and mentors accelerates good fortune.',
    },
    {
      hi: 'दशम भाव में मंगल को पूर्ण दिग्बल प्राप्त होता है, जिसे ज्योतिष में अत्यंत श्रेष्ठ राजयोग समान माना गया है। आप कार्यक्षेत्र में अद्भुत पहल, प्रशासनिक नियंत्रण और लक्ष्य-सिद्धि के लिए जाने जाते हैं। इंजीनियरिंग, प्रबंधन, सैन्य, भूमि या नेतृत्व क्षेत्र में विशेष शिखर मिलता है।',
      en: 'Mars attains full Digbala in the 10th House, one of the strongest career placements in Vedic astrology. It drives executive command, engineering or operational excellence, and decisive goal execution. Your work ethic earns prominent authority.',
    },
    {
      hi: 'एकादश भाव में मंगल प्रबल आर्थिक लाभ, भूमि-संपत्ति से आय और बड़े लक्ष्यों की पूर्ति का योग बनाता है। साहसी और सक्रिय मित्रों का सहयोग मिलता है। अपने संसाधनों का अनुशासित निवेश करने से दीर्घकालिक संपन्नता प्राप्त होती है।',
      en: 'Mars in the 11th House vigorously multiplies earnings, property gains, and ambitious achievements. You connect with energetic allies and turn bold plans into measurable income. Disciplined reinvestment cements long-term prosperity.',
    },
    {
      hi: 'द्वादश भाव का मंगल विदेश कार्य, अनुसंधान, आश्रम-सेवा और पर्दे के पीछे से बड़े अभियानों के संचालन की शक्ति देता है। अनावश्यक खर्च और अनिद्रा से बचने हेतु नियमित प्राणायाम व बजट अनुशासन उपयोगी है। सही दिशा में ऊर्जा लगाने पर विदेश से उत्तम लाभ मिलता है।',
      en: 'Mars in the 12th House supports foreign careers, research labs, hospitals, or dedicated behind-the-scenes work. Managing impulsive expenses and calming the mind before sleep preserves vitality. Constructive service turns hidden effort into breakthroughs.',
    },
  ],
  Me: [
    {
      hi: 'लग्न में बुध को पूर्ण दिग्बल प्राप्त होता है; यह आपको कुशाग्र बुद्धि, हास्य-विनोद, मधुर वाणी और चिरयुवा आकर्षण प्रदान करता है। आप जटिल विषयों को सरलता से समझकर दूसरों को समझा लेते हैं। शिक्षा, व्यवसाय, तकनीक और परामर्श में उत्कृष्ट सफलता मिलती है।',
      en: 'Mercury attains full Digbala in the 1st House, bestowing quick intellect, articulate speech, wit, and youthful poise. You learn rapidly and translate complex ideas clearly. Commerce, writing, technology, and consulting suit you exceptionally well.',
    },
    {
      hi: 'द्वितीय भाव का बुध प्रभावशाली वाणी, लेखन-भाषण कौशल और सूझबूझ से धन-संचय करने की कला देता है। बैंकिंग, लेखा, व्यापार और पारिवारिक व्यवसाय में विशेष लाभ होता है। आपकी मधुर व तर्कसंगत बातचीत लोगों का विश्वास शीघ्र जीत लेती है।',
      en: 'Mercury in the 2nd House grants eloquent speech, commercial intelligence, and skill in financial stewardship. Banking, accounting, trade, or communication-led professions bring steady prosperity. Thoughtful words elevate family harmony.',
    },
    {
      hi: 'तृतीय भाव में बुध लेखन, पत्रकारिता, डिजिटल मीडिया, विपणन और संवाद कौशल में अद्भुत निपुणता प्रदान करता है। आप नए कौशल सीखने में सदैव अग्रणी रहते हैं और छोटी यात्राओं से लाभ उठाते हैं। भाई-बहनों व मित्रों के साथ बौद्धिक तालमेल उत्तम रहता है।',
      en: 'Mercury in the 3rd House excels in writing, media, marketing, sales, coding, and nimble communication. Curiosity keeps your skillset fresh and marketable. Short travels and collaborative networks continually bring promising opportunities.',
    },
    {
      hi: 'चतुर्थ भाव का बुध सुशिक्षित पारिवारिक परिवेश, उत्तम अकादमिक आधार और घर में बौद्धिक सौहार्द प्रदान करता है। भूमि, वाहन और शिक्षा-संस्थानों से लाभ के योग बनते हैं। आपका मन व्यवहारिक और संतुलित रहता है, जिससे गृहस्थी सुव्यवस्थित चलती है।',
      en: 'Mercury in the 4th House supports strong foundational education, a lively intellectual home, and practical planning around real estate and vehicles. Your calm, analytical approach keeps domestic affairs well-organized and peaceful.',
    },
    {
      hi: 'पंचम भाव में बुध श्रेष्ठ मेधा, गणित-विज्ञान, साहित्य, निवेश-विवेक और परामर्श क्षमता प्रदान करता है। आप अपनी मौलिक सोच और योजनाबद्ध शिक्षा से विशेष सम्मान पाते हैं। संतान भी बुद्धिमान एवं प्रतिभाशाली होने का शुभ संकेत मिलता है।',
      en: 'Mercury in the 5th House illuminates analytical brilliance, scholarship, strategic investing, and creative problem-solving. You excel in education, advisory roles, and structured arts. Joyful intellectual rapport enriches bonds with children.',
    },
    {
      hi: 'षष्ठ भाव का बुध सूक्ष्म विश्लेषण, विधि, लेखा, चिकित्सा-शोध और डेटा प्रबंधन में उत्कृष्ट दक्षता देता है। आप तर्क और धैर्य से कठिन विवाद सुलझा लेते हैं। अत्यधिक मानसिक श्रम के बीच विश्राम लेने से स्नायु तंत्र और पाचन स्वस्थ रहता है।',
      en: 'Mercury in the 6th House sharpens precision in audit, law, healthcare analytics, software debugging, and operations. You resolve disputes through reason rather than friction. Scheduled mental rest protects digestion and nervous calm.',
    },
    {
      hi: 'सप्तम भाव में बुध समझदार, संवादशील और व्यापार-कुशल जीवनसाथी का शुभ संकेत देता है। साझेदारी, अनुबंध, परामर्श और ग्राहक-संबंधों में आपकी चतुराई से उत्तम प्रगति होती है। दांपत्य जीवन में मित्रवत संवाद और हास्य-विनोद प्रेम को प्रगाढ़ करता है।',
      en: 'Mercury in the 7th House favors an intelligent, communicative spouse and thriving commercial partnerships or advisory practices. Mutual dialogue and friendship form the bedrock of a joyful, adaptable marriage.',
    },
    {
      hi: 'अष्टम भाव का बुध अनुसंधान, गुप्त विद्या, वित्त-विश्लेषण, कर-नियोजन और गूढ़ शास्त्रों में असाधारण गहराई देता है। आप सतह के नीचे छिपे सत्य को शीघ्र भांप लेते हैं। स्पष्ट और पारदर्शी संवाद अपनाने से अचानक लाभ व सम्मान प्राप्त होता है।',
      en: 'Mercury in the 8th House fosters deep research, forensic analysis, actuarial/tax expertise, and insight into occult or psychological subjects. You uncover hidden patterns effortlessly. Clear, transparent communication turns change into opportunity.',
    },
    {
      hi: 'नवम भाव में बुध उच्च शिक्षा, प्रकाशन, बहुभाषी कौशल, विधि और दार्शनिक चिंतन में विशेष सफलता देता है। विदेश यात्राओं और विद्वानों के सान्निध्य से आपका ज्ञान व भाग्य दोनों बढ़ते हैं। सत्यनिष्ठ परामर्श से समाज में प्रतिष्ठा मिलती है।',
      en: 'Mercury in the 9th House blesses higher learning, publishing, law, languages, and international academic or commercial exchanges. Mentors and philosophical study broaden your fortune and public credibility.',
    },
    {
      hi: 'दशम भाव का बुध व्यवसाय, तकनीक, प्रबंधन, शिक्षा और संवाद-आधारित करियर में उल्लेखनीय उन्नति कराता है। आप बहुमुखी प्रतिभा के बल पर एक साथ कई उत्तरदायित्व कुशलता से निभाते हैं। कार्यक्षेत्र में आपकी बुद्धिमत्ता व विश्वसनीयता की सर्वत्र प्रशंसा होती है।',
      en: 'Mercury in the 10th House drives versatile success across business, technology, finance, teaching, and executive communications. Your adaptability and structured thinking help you manage complex portfolios with ease and distinction.',
    },
    {
      hi: 'एकादश भाव का बुध अनेक स्रोतों से आय, व्यापारिक नेटवर्क और बुद्धिमान मित्रों के सहयोग का श्रेष्ठ कारक है। लेखन, तकनीक या वाणिज्यिक निर्णयों से निरंतर आर्थिक लाभ मिलता है। आपके संपर्क और सूझबूझ महत्वाकांक्षाओं को यथार्थ में बदलते हैं।',
      en: 'Mercury in the 11th House promotes diversified income streams, commercial networking, and gains through smart alliances and technology. Thoughtful friends and professional communities help realize your long-range goals.',
    },
    {
      hi: 'द्वादश भाव का बुध सूक्ष्म कल्पना, विदेश व्यापार, एकांत लेखन, शोध और आध्यात्मिक अध्ययन में निपुणता प्रदान करता है। आप भीड़ से दूर रहकर गहन विचार करना पसंद करते हैं। वित्तीय लेखा-जोखा स्पष्ट रखने और नियमित निद्रा से मानसिक स्पष्टता बनी रहती है।',
      en: 'Mercury in the 12th House supports foreign trade, creative writing, behind-the-scenes strategy, and contemplative study. Quiet environments unlock your best ideas. Clear financial tracking and restful sleep keep the mind sharp.',
    },
  ],
  Ju: [
    {
      hi: 'लग्न में गुरु को पूर्ण दिग्बल प्राप्त होता है, जो कुंडली के अनेक दोषों का स्वतः शमन कर देता है। यह आपको सात्विक विवेक, उदार हृदय, दीर्घायु और समाज में स्वाभाविक सम्मान प्रदान करता है। ज्ञान, धर्म और सन्मार्ग पर चलते हुए आप जीवन में ऊँचा पद प्राप्त करते हैं।',
      en: 'Jupiter attains full Digbala in the 1st House—one of the most protective placements in Jyotish. It radiates wisdom, ethical stature, generosity, and natural grace. People seek your counsel, and integrity steadily elevates your life path.',
    },
    {
      hi: 'द्वितीय भाव में गुरु धन-वृद्धि, सत्य-मधुर वाणी और सुसंस्कृत पारिवारिक परंपरा का अद्भुत वरदान देता है। आपकी वाणी में प्रभाव और विश्वास होता है, जिससे शिक्षण, वित्त या परामर्श में बड़ी समृद्धि मिलती है। पारिवारिक सुख व संचय जीवन भर सुदृढ़ रहते हैं।',
      en: 'Jupiter in the 2nd House blesses wealth accumulation, truthful and uplifting speech, and cherished family values. Teaching, finance, advisory, or family enterprises flourish steadily. Generosity multiplies your material stability.',
    },
    {
      hi: 'तृतीय भाव का गुरु नैतिक साहस, लेखन-प्रकाशन, ज्ञान-यात्रा और भाई-बहनों के प्रति उदार सहयोग का परिचायक है। आप किसी भी कार्य को धैर्य और विवेकपूर्ण योजना से सफल बनाते हैं। निरंतर प्रयास व स्व-विश्वास से मध्य आयु में बड़ी उन्नति होती है।',
      en: 'Jupiter in the 3rd House inspires principled courage, thoughtful writing, educational travel, and supportive ties with siblings. Consistent self-effort guided by ethics brings steady progress and lasting respect.',
    },
    {
      hi: 'चतुर्थ भाव में गुरु सुखद आवास, वाहन, उच्च शिक्षा और माता-पिता के आशीर्वाद से परिपूर्ण गृहस्थी प्रदान करता है। आपका अंतःकरण शांत, दयालु और संतोष से भरा होता है। अचल संपत्ति और सामाजिक प्रतिष्ठा में समय के साथ सुंदर वृद्धि होती है।',
      en: 'Jupiter in the 4th House grants domestic peace, educational blessings, spacious home comforts, and deep inner contentment. Family roots remain nurturing, and real-estate or asset stability grows gracefully over time.',
    },
    {
      hi: 'पंचम भाव का गुरु उच्च ज्ञान, मंत्र-विद्या, नैतिक निर्णय क्षमता और योग्य संतान सुख का श्रेष्ठ कारक है। शिक्षा, शोध, प्रबंधन और न्याय के क्षेत्र में आपको विशेष ख्याति मिलती है। पूर्व-पुण्य के बल से कठिन मोड़ पर भी शुभ मार्गदर्शन प्राप्त होता है।',
      en: 'Jupiter in the 5th House confers deep scholarship, sound judgment, spiritual merit, and pride in children or creative mentorship. It favors academia, leadership, law, and ethical investing, bringing timely grace at key crossroads.',
    },
    {
      hi: 'षष्ठ भाव में गुरु सेवा, चिकित्सा, विधि और समस्या-समाधान में नैतिक दृढ़ता प्रदान करता है। आप विरोधियों को भी अपनी सौम्यता और नीति से शांत कर देते हैं। मीठे-गरिष्ठ भोजन में संयम और नियमित भ्रमण से यकृत व चयापचय उत्तम रहता है।',
      en: 'Jupiter in the 6th House brings wisdom and fairness to service, healthcare, legal mediation, and structured problem-solving. You disarm opposition through integrity. Moderating rich foods and staying active supports metabolic health.',
    },
    {
      hi: 'सप्तम भाव का गुरु सुशील, ज्ञानी और धर्मपरायण जीवनसाथी तथा विश्वसनीय साझेदारी का परम शुभ योग बनाता है। विवाह के पश्चात् भाग्योदय और सामाजिक प्रतिष्ठा में उल्लेखनीय वृद्धि होती है। परस्पर विश्वास व सम्मान दांपत्य को अत्यंत सुखद बनाते हैं।',
      en: 'Jupiter in the 7th House is deeply auspicious for marriage and partnerships, indicating a wise, loyal, and principled spouse. Marriage often catalyzes good fortune and social growth, anchored in mutual respect and shared values.',
    },
    {
      hi: 'अष्टम भाव का गुरु दीर्घायु, आकस्मिक संरक्षण, पैतृक लाभ और अध्यात्म-दर्शन में गहन अंतर्दृष्टि प्रदान करता है। जीवन के संकटों से आप सदैव किसी न किसी शुभ संयोग से सुरक्षित निकल आते हैं। शोध, बीमा या गूढ़ शास्त्रों में विशेष सफलता मिलती है।',
      en: 'Jupiter in the 8th House offers quiet protection during crises, longevity, research depth, and possible inheritance or joint-finance gains. Spiritual inquiry and philosophical reflection bring remarkable inner peace.',
    },
    {
      hi: 'नवम भाव में गुरु अपने कारक स्थान में स्थित होकर प्रचंड भाग्योदय, धर्मनिष्ठा और उच्च यश प्रदान करता है। गुरुजनों का सान्निध्य, उच्च शिक्षा, तीर्थ व विदेश यात्राओं से जीवन समृद्ध होता है। आपका आदर्श आचरण समाज के लिए प्रेरणा बनता है।',
      en: 'Jupiter in the 9th House sits in its natural domain of dharma and fortune, blessing higher education, respected teachers, meaningful travel, and expanding prosperity. Living by your ideals brings abundant grace and honor.',
    },
    {
      hi: 'दशम भाव का गुरु कर्मक्षेत्र में सम्मान, उच्च प्रशासनिक या सलाहकार पद और नैतिक नेतृत्व प्रदान करता है। शिक्षण, न्याय, बैंकिंग, प्रबंधन या लोक-सेवा में आप स्थायी प्रतिष्ठा अर्जित करते हैं। ईमानदारी से किया गया कर्म आपको उच्चतम शिखर पर ले जाता है।',
      en: 'Jupiter in the 10th House elevates career reputation through ethical leadership, mentoring, finance, law, or institutional service. Recognition builds steadily and endures because your work genuinely benefits others.',
    },
    {
      hi: 'एकादश भाव में गुरु अत्यंत शुभ आर्थिक लाभ, श्रेष्ठ मित्रों का साथ और दीर्घकालिक मनोकामनाओं की पूर्ति कराता है। एक से अधिक सम्मानजनक स्रोतों से आय और संपत्ति में निरंतर बढ़ोतरी होती है। परोपकार और ज्ञान-दान से आपकी समृद्धि और अधिक बढ़ती है।',
      en: 'Jupiter in the 11th House is a classic indicator of expanding prosperity, wise friends, and fulfilling aspirations. Income grows smoothly through ethical networks and long-term investments, enriched further by generosity.',
    },
    {
      hi: 'द्वादश भाव का गुरु आध्यात्मिक उन्नति, तीर्थ-सेवा, विदेश में सम्मान और शुभ कार्यों पर सार्थक व्यय का योग बनाता है। आप भीतर से शांत, उदार और मोक्ष-चिंतक प्रवृत्ति के होते हैं। ध्यान और सेवाभाव से जीवन में गहन शांति व संरक्षण मिलता है।',
      en: 'Jupiter in the 12th House nurtures spiritual growth, charitable grace, restful solitude, and fortunate connections with foreign lands or global institutions. Mindful giving and meditation bring deep serenity and invisible protection.',
    },
  ],
  Ve: [
    {
      hi: 'लग्न में शुक्र आकर्षक व्यक्तित्व, कला-सौंदर्य बोध, मधुर व्यवहार और सुसंस्कृत जीवनशैली प्रदान करता है। आप अपने सौम्य स्वभाव से शीघ्र ही लोगों का मन मोह लेते हैं। रचनात्मक क्षेत्रों, डिज़ाइन, संगीत या जनसंपर्क में विशेष सफलता मिलती है।',
      en: 'Venus in the 1st House imparts charm, aesthetic refinement, warmth, and an approachable, graceful presence. You appreciate harmony and excel in creative arts, design, diplomacy, or hospitality. Balance keeps enjoyment wholesome.',
    },
    {
      hi: 'द्वितीय भाव का शुक्र मधुर कंठ, सुस्वादु भोजन, धन-समृद्धि और स्नेहपूर्ण पारिवारिक जीवन का श्रेष्ठ कारक है। कला, वस्त्र, आभूषण, वित्त या सौंदर्य व्यवसाय से उत्तम आर्थिक लाभ होता है। परिवार के साथ आनंदमय वातावरण आपकी ऊर्जा बढ़ाता है।',
      en: 'Venus in the 2nd House blesses melodious speech, financial comfort, and affectionate family bonds. Wealth flows well through finance, fine arts, fashion, hospitality, or consulting. Cultivating gratitude sustains material elegance.',
    },
    {
      hi: 'तृतीय भाव में शुक्र कलात्मक लेखन, संगीत, मीडिया, सौंदर्यपूर्ण संवाद और आनंददायक यात्राओं का योग बनाता है। भाई-बहनों व मित्रों के साथ आपके संबंध अत्यंत स्नेहपूर्ण रहते हैं। अपनी रचनात्मक प्रतिभा को नियमित अभ्यास से आप उच्च स्तर पर ले जाते हैं।',
      en: 'Venus in the 3rd House inspires artistic communication, music, design, and enjoyable short travels. Relations with siblings and neighbors are warm and cooperative. Consistent craft turns creative hobbies into rewarding avenues.',
    },
    {
      hi: 'चतुर्थ भाव में शुक्र को पूर्ण दिग्बल प्राप्त होता है, जो सुंदर आवास, वाहन सुख, पारिवारिक प्रेम और विलासितापूर्ण सुविधाओं का वरदान देता है। आपका घर सौंदर्य, शांति और आतिथ्य का केंद्र रहता है। माता से स्नेह व संपत्ति सुख जीवन भर बना रहता है।',
      en: 'Venus attains full Digbala in the 4th House, bestowing a beautiful, harmonious home, comfortable vehicles, and deep emotional warmth. Your living space reflects elegance and hospitality, anchoring lifelong domestic happiness.',
    },
    {
      hi: 'पंचम भाव का शुक्र गहन रचनात्मकता, कला-प्रेम, रोमांटिक संवेदनशीलता और बुद्धिमान संतान का शुभ सूचक है। सिनेमा, साहित्य, डिज़ाइन, शिक्षा या निवेश के क्षेत्र में उत्कृष्ट प्रतिभा निखरती है। प्रेम और मित्रता में निष्ठा आपको अपार आनंद देती है।',
      en: 'Venus in the 5th House sparks rich artistic creativity, joyful romance, refined taste, and affectionate bonds with children. Careers in design, media, education, or curated advisory flourish through your imaginative touch.',
    },
    {
      hi: 'षष्ठ भाव में शुक्र सेवा-कौशल, सौहार्दपूर्ण कार्यस्थल और कूटनीति से विवाद सुलझाने की कला देता है। सुख-सुविधाओं और मीठे आहार में संतुलन रखना स्वास्थ्य के लिए हितकारी है। रिश्तों में व्यावहारिक अपेक्षाएँ रखने से मानसिक शांति बनी रहती है।',
      en: 'Venus in the 6th House brings grace and diplomacy to daily work, client service, and resolving workplace tensions peacefully. Maintaining moderation in indulgences and practical boundaries in relationships protects vitality and joy.',
    },
    {
      hi: 'सप्तम भाव में शुक्र स्नेही, आकर्षक और कलाप्रेमी जीवनसाथी तथा सफल साझेदारी का श्रेष्ठ योग बनाता है। व्यापार, जनसंपर्क और सामाजिक जीवन में आपकी छवि अत्यंत लोकप्रिय रहती है। दांपत्य जीवन में परस्पर सम्मान और समर्पण से चिरस्थायी सुख मिलता है।',
      en: 'Venus in the 7th House favors an affectionate, charming spouse and harmonious business partnerships. Public appeal and diplomacy open doors effortlessly. Deep loyalty and shared aesthetic joy sustain a flourishing marriage.',
    },
    {
      hi: 'अष्टम भाव का शुक्र जीवनसाथी के माध्यम से आर्थिक सहयोग, गुप्त कला-रुचि और आरामदायक संसाधनों का संकेत देता है। आप भावनात्मक गहराई और निष्ठा को महत्व देते हैं। स्वास्थ्य और पारदर्शी वित्तीय योजना पर ध्यान देने से समृद्धि स्थिर रहती है।',
      en: 'Venus in the 8th House supports shared financial gains, partner resources, and refined appreciation for mystery, psychology, or heritage arts. Emotional fidelity and transparent joint financial planning ensure lasting ease.',
    },
    {
      hi: 'नवम भाव में शुक्र कला, संस्कृति, उच्च शिक्षा, लंबी सुखद यात्राओं और सौभाग्य की वृद्धि करता है। धर्म के प्रति आपका दृष्टिकोण सौम्य, भक्तिपूर्ण और उदार रहता है। गुरुजनों और सज्जनों के सहयोग से जीवन में वैभव व यश बढ़ता है।',
      en: 'Venus in the 9th House brings grace to higher learning, cultural travel, refined philosophy, and fortunate partnerships abroad. Your spiritual outlook is devotional and joyful, attracting auspicious mentors and prosperity.',
    },
    {
      hi: 'दशम भाव का शुक्र कार्यक्षेत्र में सौंदर्यबोध, जनप्रियता और रचनात्मक अथवा प्रबंधन नेतृत्व प्रदान करता है। कला, फैशन, वास्तुकला, आतिथ्य, वित्त या मीडिया में विशेष प्रतिष्ठा प्राप्त होती है। आपका विनम्र व आकर्षक व्यवहार करियर में निरंतर प्रगति दिलाता है।',
      en: 'Venus in the 10th House brings polish, public favor, and creative authority to your profession. Architecture, finance, luxury hospitality, design, media, and leadership thrive under your gracious style and diplomatic skill.',
    },
    {
      hi: 'एकादश भाव में शुक्र प्रचुर आर्थिक लाभ, कलात्मक मित्रों का साथ और जीवन की सभी सुख-सुविधाओं की प्राप्ति कराता है। सामाजिक मंडली में आपका सम्मान बढ़ता है और आय के सुगम स्रोत बनते हैं। कृतज्ञता और सौहार्द से समृद्धि दीर्घकाल तक टिकती है।',
      en: 'Venus in the 11th House is highly rewarding for financial abundance, cultured friendships, and fulfilling material comforts. Social goodwill and creative collaborations generate steady gains and joyful milestones.',
    },
    {
      hi: 'द्वादश भाव में शुक्र को अत्यंत शुभ माना जाता है; यह उत्तम शयन-सुख, विदेश यात्रा, कला-आनंद और उदार जीवनशैली प्रदान करता है। आप सुंदर परिवेश और आध्यात्मिक शांति दोनों का आनंद लेते हैं। विलासिता के व्यय पर संतुलन रखने से समृद्धि सदैव बनी रहती है।',
      en: 'Venus is traditionally celebrated in the 12th House for serene comforts, artistic imagination, foreign enjoyment, and restful sleep. Balancing generous lifestyle spending with savings allows you to enjoy both material grace and spiritual peace.',
    },
  ],
  Sa: [
    {
      hi: 'लग्न में शनि जातक को गंभीर, धैर्यशील, अनुशासित और अत्यंत उत्तरदायी व्यक्तित्व प्रदान करता है। प्रारंभिक जीवन में परिश्रम अधिक हो सकता है, किंतु आयु बढ़ने के साथ आपकी प्रतिष्ठा और स्थिरता अद्वितीय होती जाती है। नियमित दिनचर्या व विनम्रता आपकी सबसे बड़ी शक्ति है।',
      en: 'Saturn in the 1st House shapes a composed, disciplined, and deeply reliable character. Early efforts build formidable resilience, and your stature matures richly with time. Steady habits, integrity, and patience yield lasting distinction.',
    },
    {
      hi: 'द्वितीय भाव का शनि मितव्ययी स्वभाव, संभलकर बोलने की आदत और धीरे-धीरे किंतु स्थायी धन-संचय का योग बनाता है। आप अनावश्यक दिखावे से दूर रहकर ठोस संपत्ति निर्माण में विश्वास रखते हैं। परिवार के प्रति कर्तव्यनिष्ठा दीर्घकाल में सम्मान व समृद्धि देती है।',
      en: 'Saturn in the 2nd House instills measured speech, financial prudence, and durable long-term wealth building. Rather than chasing quick gains, you construct solid family security through steady discipline and wise savings.',
    },
    {
      hi: 'तृतीय भाव में शनि अत्यंत शुभफलदायी होता है; यह अटूट धैर्य, परिश्रम और स्व-बल पर बड़ी सफलता अर्जित करने की शक्ति देता है। आप किसी भी लक्ष्य को अधूरा नहीं छोड़ते और निरंतर अभ्यास से विशेषज्ञता पाते हैं। कठिन परिस्थितियों में आपका संयम आपको विजयी बनाता है।',
      en: 'Saturn thrives in the 3rd House, granting extraordinary perseverance, strategic focus, and self-made mastery. You finish what you start with quiet grit, steadily outlasting impatient competitors to reach high milestones.',
    },
    {
      hi: 'चतुर्थ भाव का शनि अचल संपत्ति, पुराने मकान या भूमि के रखरखाव और घर के प्रति गंभीर उत्तरदायित्व का संकेत देता है। आप पारिवारिक सुरक्षा के लिए सतत परिश्रम करते हैं। कार्य के बोझ के बीच मन को हल्का रखने और माता के स्वास्थ्य का ध्यान रखने से सुख बढ़ता है।',
      en: 'Saturn in the 4th House brings serious commitment to building durable property, real estate, and family stability over time. Remembering to balance duty with emotional warmth and leisure keeps home life deeply fulfilling.',
    },
    {
      hi: 'पंचम भाव का शनि गंभीर अध्ययन, गहन विश्लेषण, अनुसंधान और सुव्यवस्थित बुद्धि का परिचायक है। आप सतही मनोरंजन के बजाय ठोस ज्ञान व दीर्घकालिक निवेश को प्राथमिकता देते हैं। धैर्य और स्नेह रखने से शिक्षा व संतान पक्ष से स्थायी संतोष प्राप्त होता है।',
      en: 'Saturn in the 5th House confers disciplined scholarship, deep analytical concentration, and conservative, well-researched judgment. Patience in creative work, romance, and parenting matures into enduring pride and wisdom.',
    },
    {
      hi: 'षष्ठ भाव में शनि अत्यंत शक्तिशाली राजयोग समान फल देता है; यह शत्रुओं, ऋण और कठिन चुनौतियों पर स्थायी विजय दिलाता है। विधि, प्रशासन, उद्योग, चिकित्सा या सेवा क्षेत्र में आप अडिग परिश्रम से शिखर छूते हैं। नियमित व्यायाम और अनुशासन से स्वास्थ्य सुदृढ़ रहता है।',
      en: 'Saturn excels in the 6th House, decisively mastering rivals, debt, and complex operational hurdles through methodical effort. Law, administration, engineering, and structured service reward your resilience with remarkable stability.',
    },
    {
      hi: 'सप्तम भाव में शनि को पूर्ण दिग्बल प्राप्त होता है, जो परिपक्व, निष्ठावान और दीर्घकालिक वैवाहिक एवं व्यापारिक साझेदारी का सूचक है। विवाह में थोड़ा धैर्य या परिपक्व आयु के बाद अत्यंत स्थिर व विश्वसनीय संबंध बनता है। न्यायप्रियता और वचनबद्धता आपकी पहचान होती है।',
      en: 'Saturn gains full Digbala in the 7th House, favoring mature, faithful marriage and enduring business alliances. Partnerships may take time to solidify, yet once built on shared duty and honesty, they stand remarkably strong.',
    },
    {
      hi: 'अष्टम भाव में शनि दीर्घायु, गहन शोध क्षमता और कठिन परिस्थितियों में अद्भुत सहनशक्ति प्रदान करता है। आप विरासत, बीमा, खनन, विज्ञान या गूढ़ चिंतन में गंभीर सफलता पा सकते हैं। धैर्यपूर्वक निवेश करने और जोड़ों व दिनचर्या का ध्यान रखने से जीवन सुरक्षित रहता है।',
      en: 'Saturn in the 8th House is classically linked with longevity, deep research endurance, and calm steadiness during major life shifts. Methodical planning around joint finances and mindful health routines ensure lasting security.',
    },
    {
      hi: 'नवम भाव का शनि पारंपरिक मूल्यों, न्यायप्रिय दर्शन, उच्च अनुसंधान और कर्म के माध्यम से भाग्योदय का प्रतीक है। आपका भाग्य शॉर्टकट से नहीं, बल्कि ईमानदार परिश्रम और अनुभव से चमकता है। 30–36 वर्ष की आयु के पश्चात् विशेष उन्नति व प्रतिष्ठा मिलती है।',
      en: 'Saturn in the 9th House builds fortune through ethics, structured higher learning, law, and disciplined dedication to truth. Success ripens steadily with maturity, bringing respected authority and lasting philosophical clarity.',
    },
    {
      hi: 'दशम भाव में शनि अपने कर्मस्थान में स्थित होकर उच्च प्रशासनिक अधिकार, संगठनात्मक नेतृत्व और स्थायी करियर निर्माण करता है। आप धीमी किंतु अडिग गति से शीर्ष पद तक पहुँचते हैं। ईमानदारी, समयबद्धता और सेवाभाव आपको आजीवन मान-सम्मान दिलाते हैं।',
      en: 'Saturn in the 10th House sits in its natural karma domain, forging durable career authority, institutional leadership, and lasting public respect. Step-by-step mastery and unwavering integrity carry you to enduring peaks.',
    },
    {
      hi: 'एकादश भाव में शनि सर्वाधिक शुभ माना जाता है; यह स्थायी आय, संपत्ति-वृद्धि, उद्योग और विश्वसनीय वरिष्ठ मित्रों से दीर्घकालिक लाभ देता है। जीवन के उत्तरार्ध में आर्थिक स्थिति अत्यंत सुदृढ़ रहती है। आपकी महत्वाकांक्षाएँ धैर्य व कर्मठता से अवश्य पूर्ण होती हैं।',
      en: 'Saturn in the 11th House is one of the finest wealth placements, delivering steady, compounding gains, industrial or organizational success, and loyal senior allies. Long-term ambitions crystallize reliably through patience.',
    },
    {
      hi: 'द्वादश भाव का शनि विदेश निवास, बड़े संस्थानों में सेवा, एकांत साधना और आध्यात्मिक परिपक्वता का योग बनाता है। आप अनावश्यक खर्च से बचते हुए सार्थक कार्यों में संसाधन लगाते हैं। पर्याप्त विश्राम, ध्यान और सेवाभाव से जीवन में शांति व संतुलन रहता है।',
      en: 'Saturn in the 12th House supports foreign work, institutional research, disciplined spiritual practice, and quiet mastery behind the scenes. Restful sleep, structured budgeting, and compassionate service bring profound inner stability.',
    },
  ],
  Ra: [
    {
      hi: 'लग्न में राहु जातक को अत्यंत महत्वाकांक्षी, आधुनिक सोच वाला, आकर्षक और लीक से हटकर सोचने वाला बनाता है। आप नवीन तकनीक, कूटनीति और तेज़ी से बदलते परिवेश में अवसर पहचान लेते हैं। धैर्य, सत्यनिष्ठा और स्पष्ट लक्ष्य रखने से असाधारण सफलता मिलती है।',
      en: 'Rahu in the 1st House grants magnetic presence, bold originality, and a drive to break conventional molds. You adapt swiftly to modern trends and emerging fields. Grounding ambition in clarity and ethics brings remarkable distinction.',
    },
    {
      hi: 'द्वितीय भाव का राहु प्रभावशाली व अनूठी वाणी, आधुनिक व्यवसाय और अचानक धन-वृद्धि के अवसर देता है। विदेश संपर्क या तकनीकी क्षेत्रों से आय के नए द्वार खुलते हैं। पारिवारिक संवाद में पारदर्शिता और खानपान में संयम रखना आपके लिए विशेष शुभ है।',
      en: 'Rahu in the 2nd House sparks unconventional income avenues, persuasive speech, and financial ambition through modern or cross-border channels. Clear family communication and mindful dietary habits keep wealth and harmony steady.',
    },
    {
      hi: 'तृतीय भाव में राहु अत्यंत बली और शुभ माना गया है; यह अद्भुत साहस, मीडिया-संचार कौशल और जोखिम लेकर बड़ी छलांग लगाने की क्षमता देता है। डिजिटल तकनीक, विपणन, यात्रा और स्वतंत्र उद्यम में तेज प्रगति होती है। आपकी पहल शक्ति विरोधियों को पीछे छोड़ देती है।',
      en: 'Rahu thrives in the 3rd House, energizing fearless initiative, media/digital communication mastery, and bold entrepreneurial leaps. Strategic risk-taking and modern networking propel rapid self-made advancement.',
    },
    {
      hi: 'चतुर्थ भाव का राहु आधुनिक सुविधाओं से युक्त घर, वाहन और जन्मस्थान से दूर अथवा विदेश में बसने की संभावना जगाता है। मन में सदैव और बेहतर करने की चाह रहती है। माता के प्रति स्नेह और ध्यान-प्राणायाम से आंतरिक शांति व गृहसुख बढ़ता है।',
      en: 'Rahu in the 4th House creates strong desire for modern home comforts, vehicles, and opportunities away from one’s birthplace. Cultivating stillness and emotional presence turns material achievements into genuine inner peace.',
    },
    {
      hi: 'पंचम भाव का राहु तीव्र मौलिक बुद्धि, शोध, तकनीक, सृजनशील कला और असाधारण विचारों का कारक है। आप परंपरा से हटकर नए समाधान खोजने में निपुण होते हैं। निवेश में जल्दबाजी से बचकर सोचे-समझे निर्णय लेने से उत्तम लाभ होता है।',
      en: 'Rahu in the 5th House fuels inventive intelligence, unconventional creativity, coding/research breakthroughs, and bold vision. Avoiding speculative shortcuts and nurturing patience in romance and academics turns originality into acclaim.',
    },
    {
      hi: 'षष्ठ भाव में राहु अत्यंत श्रेष्ठ फल देता है; यह विरोधियों, प्रतिस्पर्धा और कठिन संकटों पर निर्णायक विजय दिलाता है। चिकित्सा, विधि, तकनीक, राजनीति या बड़ी प्रतिस्पर्धाओं में आप अजेय प्रदर्शन करते हैं। स्वच्छ दिनचर्या से स्वास्थ्य उत्तम रहता है।',
      en: 'Rahu is powerfully auspicious in the 6th House, giving strategic edge in competition, litigation, medicine, technology, and crisis resolution. You outmaneuver obstacles swiftly while disciplined daily wellness keeps vitality strong.',
    },
    {
      hi: 'सप्तम भाव का राहु आकर्षक, आधुनिक या भिन्न सांस्कृतिक पृष्ठभूमि वाले जीवनसाथी तथा अंतर्राष्ट्रीय साझेदारी का योग बनाता है। व्यापार विस्तार और जनसंपर्क में आपकी सूझबूझ कारगर रहती है। संबंधों में विश्वास, स्पष्टता और धैर्य दांपत्य को सुदृढ़ रखता है।',
      en: 'Rahu in the 7th House often brings a distinctive, cosmopolitan spouse or unconventional, cross-cultural business partnerships. Transparency, mutual trust, and realistic expectations transform intense attraction into lasting partnership.',
    },
    {
      hi: 'अष्टम भाव का राहु गूढ़ विज्ञान, अनुसंधान, डेटा-विश्लेषण, बीमा और आकस्मिक परिवर्तनों की गहरी समझ देता है। जीवन के उतार-चढ़ाव आपको अत्यंत सूझबूझ वाला बना देते हैं। सुरक्षित निवेश, नियमित स्वास्थ्य जांच और शांत ध्यान से शुभता बनी रहती है।',
      en: 'Rahu in the 8th House awakens fascination with deep research, occult wisdom, analytics, and transformative reinvention. Careful risk management, routine wellness care, and spiritual grounding turn sudden shifts into breakthroughs.',
    },
    {
      hi: 'नवम भाव का राहु स्वतंत्र दार्शनिक दृष्टि, विदेश में उच्च शिक्षा और अंतर्राष्ट्रीय संपर्क से भाग्योदय कराता है। आप परंपरा को तर्क और अनुभव की कसौटी पर परखते हैं। गुरुजनों के सम्मान और सत्यनिष्ठ आचरण से दीर्घकालिक सौभाग्य मिलता है।',
      en: 'Rahu in the 9th House expands horizons through international education, cross-cultural travel, and questioning dogma to discover lived truth. Honoring genuine mentors and ethical principles anchors lasting good fortune.',
    },
    {
      hi: 'दशम भाव में राहु उच्च महत्वाकांक्षा, तेज़ करियर उत्थान, मीडिया-प्रौद्योगिकी या बहुराष्ट्रीय क्षेत्र में विशेष पहचान दिलाता है। आप बड़े मंच पर प्रभाव छोड़ने की क्षमता रखते हैं। नैतिक अनुशासन व स्पष्ट नीति के साथ आगे बढ़ने पर स्थायी शिखर प्राप्त होता है।',
      en: 'Rahu in the 10th House drives bold career ambition, public visibility, and rapid ascent in technology, media, diplomacy, or multinational leadership. Pairing visionary drive with ethical consistency ensures enduring stature.',
    },
    {
      hi: 'एकादश भाव में राहु को अत्यंत धनदायक और इच्छा-पूर्ति करने वाला माना गया है। बड़े नेटवर्क, आधुनिक व्यापार, तकनीक और विदेश संपर्क से प्रचुर आय के योग बनते हैं। विवेकपूर्ण मित्र-चयन और स्थिर योजना से आपकी समृद्धि निरंतर बढ़ती है।',
      en: 'Rahu in the 11th House is renowned for multiplying gains, expanding high-impact networks, and realizing ambitious material goals through modern or global channels. Discerning friendships and steady planning sustain lasting wealth.',
    },
    {
      hi: 'द्वादश भाव का राहु विदेश यात्रा, बहुराष्ट्रीय कार्य, आध्यात्मिक शोध और एकांत में सृजनात्मक कार्य के अवसर देता है। अनावश्यक खर्च और अनिद्रा से बचने के लिए नियमित ध्यान व वित्तीय योजना उपयोगी है। दूरस्थ भूमि से जुड़कर विशेष उन्नति संभव है।',
      en: 'Rahu in the 12th House opens pathways to foreign residence, global work, imaginative arts, and deep spiritual exploration. Structured budgets and peaceful evening meditation protect rest and turn distant connections into blessings.',
    },
  ],
  Ke: [
    {
      hi: 'लग्न में केतु जातक को अंतर्मुखी विवेक, आध्यात्मिक गहराई, सूक्ष्म अंतर्दृष्टि और दिखावे से दूर रहने वाला बनाता है। आप किसी भी विषय के मूल सार को शीघ्र समझ लेते हैं। आत्मविश्वास और व्यावहारिक लक्ष्य जोड़कर आप अद्भुत आंतरिक व बाह्य सफलता पाते हैं।',
      en: 'Ketu in the 1st House gives quiet self-awareness, spiritual sensitivity, and penetrating intuition free from superficiality. You see straight to the core of situations. Balancing introspection with active worldly engagement unlocks fulfillment.',
    },
    {
      hi: 'द्वितीय भाव का केतु संक्षिप्त किंतु सटीक वाणी, सादगीपूर्ण जीवनशैली और भौतिक मोह से ऊपर उठकर धन-प्रबंधन की प्रवृत्ति देता है। शोध, अध्यात्म, भाषा या विशेष कौशल से आय होती है। परिवार के साथ स्नेहपूर्ण संवाद बनाए रखने से गृहस्थी मधुर रहती है।',
      en: 'Ketu in the 2nd House favors concise, truthful speech, understated elegance, and a detached yet capable relationship with wealth. Expressing warmth openly with family enriches domestic closeness alongside steady savings.',
    },
    {
      hi: 'तृतीय भाव में केतु को अत्यंत शुभ माना जाता है; यह निर्भीक संकल्प, आध्यात्मिक लेखन, तकनीकी दक्षता और आंतरिक साहस प्रदान करता है। आप चुपचाप बड़े कार्य सिद्ध कर लेते हैं। अपनी मौलिक कला व कौशल को निरंतर निखारने से उत्कृष्ट यश मिलता है।',
      en: 'Ketu excels in the 3rd House, bestowing quiet fearlessness, specialized technical or literary craft, and self-reliant grit. You accomplish difficult goals without fanfare, earning deep admiration for authentic skill.',
    },
    {
      hi: 'चतुर्थ भाव का केतु शांत वातावरण, एकांत गृहसुख और आध्यात्मिक परिवेश के प्रति स्वाभाविक आकर्षण देता है। जन्मस्थान से दूर उन्नति के योग बनते हैं। हृदय में संतोष और परिवार के प्रति भावनात्मक अभिव्यक्ति से गृहस्थ जीवन अत्यंत सुखद रहता है।',
      en: 'Ketu in the 4th House draws you toward peaceful, minimalist living spaces and inner spiritual sanctuary, often flourishing away from your birthplace. Expressing affection openly nurtures warmth with family and home.',
    },
    {
      hi: 'पंचम भाव का केतु तीव्र अंतर्ज्ञान, मंत्र-शास्त्र, गणित-कोडिंग और गूढ़ विद्याओं में विलक्षण प्रतिभा प्रदान करता है। पूर्व-जन्म के संस्कारों से आप जटिल ज्ञान शीघ्र ग्रहण कर लेते हैं। प्रेम व संतान के प्रति सहज स्नेह और धैर्य शुभ फल बढ़ाता है।',
      en: 'Ketu in the 5th House awakens sharp intuitive brilliance in mathematics, software, spiritual philosophy, and subtle arts. Past-life aptitude helps you grasp complex systems quickly. Warmth and patience enrich romance and children.',
    },
    {
      hi: 'षष्ठ भाव में केतु अत्यंत शुभफलदायी है; यह विरोधियों, रोग और बाधाओं को चुपचाप समाप्त करने की अद्भुत शक्ति देता है। चिकित्सा, शोध, विश्लेषण और सेवा कार्य में आप अद्वितीय दक्षता दिखाते हैं। संतुलित दिनचर्या से जीवन बाधा-मुक्त रहता है।',
      en: 'Ketu in the 6th House is a quiet blessing that dissolves rivals, heals subtle challenges, and sharpens precision in medicine, diagnostics, or service. Steady daily habits protect health and deliver consistent victories.',
    },
    {
      hi: 'सप्तम भाव का केतु आध्यात्मिक, गंभीर और समझदार जीवनसाथी की ओर संकेत करता है। आप संबंधों में बाहरी दिखावे के बजाय आत्मिक जुड़ाव और सत्यनिष्ठा को महत्व देते हैं। संवाद में खुलापन व अपनापन बनाए रखने से दांपत्य अत्यंत शांत व स्थायी रहता है।',
      en: 'Ketu in the 7th House seeks soulful depth and sincerity in marriage over surface glamour. Partners are often perceptive or spiritually inclined. Practicing open communication and emotional presence keeps relationships deeply bonded.',
    },
    {
      hi: 'अष्टम भाव का केतु गहन शोध, ज्योतिष-अध्यात्म, चिकित्सा विज्ञान और जीवन के गूढ़ रहस्यों को समझने की विलक्षण क्षमता देता है। आपकी अंतर्दृष्टि संकट का पूर्वानुमान लगा लेती है। धैर्य, नियमित ध्यान और सुरक्षित जीवनशैली से दीर्घकालिक शांति मिलती है।',
      en: 'Ketu in the 8th House confers extraordinary intuition, research depth, and insight into psychology, healing, or mystical traditions. Grounded wellness routines and patient financial stewardship turn transformative phases into wisdom.',
    },
    {
      hi: 'नवम भाव में केतु उच्च आध्यात्मिक जिज्ञासा, तीर्थ-यात्रा, प्राचीन ज्ञान और निःस्वार्थ धर्मभाव जागृत करता है। आप सत्य के खोजी होते हैं और सद्गुरु की कृपा से जीवन में विशेष दिशा पाते हैं। पिता व परंपरा के प्रति आदर भाग्योदय में सहायक रहता है।',
      en: 'Ketu in the 9th House inspires sincere spiritual questing, sacred travel, and mastery of classical or philosophical wisdom. Guidance from wise teachers illuminates your path, rewarding ethical living with quiet grace.',
    },
    {
      hi: 'दशम भाव का केतु कार्यक्षेत्र में निपुणता, निष्काम कर्मयोग और विशेषज्ञता आधारित सम्मान प्रदान करता है। आप पद के अहंकार से ऊपर उठकर उत्कृष्ट गुणवत्ता का कार्य करते हैं। शोध, तकनीक, चिकित्सा, शिक्षा या आध्यात्मिक परामर्श में विशेष कीर्ति मिलती है।',
      en: 'Ketu in the 10th House channels karma yoga into career mastery, earning respect for authentic expertise rather than self-promotion. Research, technology, healing, teaching, and specialized consulting bring quiet, lasting prestige.',
    },
    {
      hi: 'एकादश भाव में केतु चुपचाप किंतु सार्थक आर्थिक लाभ, आध्यात्मिक-बुद्धिमान मित्रों का साथ और विशिष्ट क्षेत्रों से आय का योग बनाता है। आप सीमित किंतु सच्चे संबंधों को महत्व देते हैं। संतोष और विवेकपूर्ण निवेश से जीवन भर सुख-समृद्धि बनी रहती है।',
      en: 'Ketu in the 11th House brings understated yet steady gains, specialized income streams, and a small circle of deeply loyal, wise friends. Thoughtful investments and grounded contentment ensure enduring financial ease.',
    },
    {
      hi: 'द्वादश भाव को केतु का मोक्षकारक स्थान माना गया है; यह गहन ध्यान, आध्यात्मिक उन्नति, अंतर्ज्ञान और विदेश या एकांत साधना में विशेष सिद्धि देता है। आपका अंतःकरण करुणामय व शांत रहता है। सेवा, प्राणायाम और संतुलित दिनचर्या से परम मानसिक शांति प्राप्त होती है।',
      en: 'Ketu in the 12th House occupies its classical Moksha domain, bestowing deep meditative peace, intuitive clarity, and spiritual liberation. Charitable service, restful sleep, and quiet reflection bring profound inner fulfillment.',
    },
  ],
};

function personalizeHindiTone(text: string): string {
  return text
    .replace(/जातक को/g, 'आपको')
    .replace(/व्यक्ति को/g, 'आपको')
    .replace(/जातक के/g, 'आपके')
    .replace(/व्यक्ति के/g, 'आपके')
    .replace(/जातक की/g, 'आपकी')
    .replace(/जातक का/g, 'आपका')
    .replace(/जातक /g, 'आप ');
}

function getPanditPlanetLead(
  planetKey: PlanetKey,
  houseIdx: number,
  firstHi: string,
  firstEn: string
): { hi: string; en: string } {
  const houseHi = HOUSE_HI[houseIdx];
  const houseEn = ORDINAL_EN[houseIdx];
  switch (planetKey) {
    case 'Su':
      return {
        hi: `प्रिय ${firstHi}, आत्मा और मान-सम्मान के कारक सूर्य देव आपकी कुंडली के ${houseHi} भाव में विराजमान हैं।`,
        en: `Dear ${firstEn}, the Sun—giver of confidence and honor—graces your ${houseEn} House.`,
      };
    case 'Mo':
      return {
        hi: `${firstHi}, मन और भावनाओं के स्वामी चंद्रमा आपके ${houseHi} भाव में स्थित हैं।`,
        en: `${firstEn}, the Moon—keeper of your mind and emotional comfort—rests in your ${houseEn} House.`,
      };
    case 'Ma':
      return {
        hi: `देखिए ${firstHi}, साहस और कर्म-ऊर्जा के कारक मंगल देव आपके ${houseHi} भाव में बैठे हैं।`,
        en: `Looking at Mars, ${firstEn}, your planet of courage and drive sits in the ${houseEn} House.`,
      };
    case 'Me':
      return {
        hi: `${firstHi}, बुद्धि, वाणी और व्यापार के स्वामी बुध ग्रह आपके ${houseHi} भाव में विराजमान हैं।`,
        en: `${firstEn}, Mercury—guiding your intellect, speech, and commerce—occupies your ${houseEn} House.`,
      };
    case 'Ju':
      return {
        hi: `ईश्वर कृपा से ${firstHi}, ज्ञान, धर्म और बरकत के देवगुरु बृहस्पति आपके ${houseHi} भाव में हैं।`,
        en: `Thankfully, ${firstEn}, Jupiter—bringer of wisdom and grace—resides in your ${houseEn} House.`,
      };
    case 'Ve':
      return {
        hi: `${firstHi}, सुख, कला और दांपत्य की मिठास देने वाले शुक्र देव आपके ${houseHi} भाव में स्थित हैं।`,
        en: `${firstEn}, Venus—significator of love, harmony, and comforts—shines in your ${houseEn} House.`,
      };
    case 'Sa':
      return {
        hi: `अब कर्मफलदाता शनि देव की बात करें ${firstHi}—वे आपकी पत्रिका के ${houseHi} भाव में बैठे हैं।`,
        en: `Now let us see Saturn, ${firstEn}—the teacher of patience and lasting success sits in your ${houseEn} House.`,
      };
    case 'Ra':
      return {
        hi: `${firstHi}, बड़ी महत्वाकांक्षा और नए अवसरों के सूचक राहु देव आपके ${houseHi} भाव में हैं।`,
        en: `${firstEn}, Rahu—sparking bold ambition and modern breakthroughs—is positioned in your ${houseEn} House.`,
      };
    case 'Ke':
      return {
        hi: `और अंत में ${firstHi}, अंतर्ज्ञान व आध्यात्मिक समझ के कारक केतु आपकी कुंडली के ${houseHi} भाव में हैं।`,
        en: `Finally, ${firstEn}, Ketu—symbol of intuition and quiet spiritual clarity—occupies your ${houseEn} House.`,
      };
  }
}

export function generateNavagrahaHousePhalit(kundali: KundaliResult): PlanetHousePhalitItem[] {
  const person = formatPanditName(kundali.name);

  return kundali.planets.map((planet) => {
    const meta = PLANETS[planet.key];
    const houseIdx = Math.max(0, Math.min(11, planet.house - 1));
    const base = PLANET_HOUSE_TEXT[planet.key][houseIdx];
    const dignity = getPlanetDignity(planet);
    const lead = getPanditPlanetLead(planet.key, houseIdx, person.firstHi, person.firstEn);

    const statusModifiersHi: string[] = [];
    const statusModifiersEn: string[] = [];

    if (planet.retrograde && planet.key !== 'Ra' && planet.key !== 'Ke') {
      statusModifiersHi.push(
        `वक्री होने से बिल्कुल न घबराएं ${person.firstHi}—बल्कि वक्री ग्रह की आंतरिक शक्ति और बढ़ जाती है, जो अनुभव के साथ आपको बहुत ठोस फल देता है।`
      );
      statusModifiersEn.push(
        `Do not let the retrograde tag worry you, ${person.firstEn}—it actually deepens the planet's inner strength, bringing rich rewards after thoughtful reflection.`
      );
    }
    if (planet.combust) {
      statusModifiersHi.push(
        `सूर्य के अत्यंत करीब (अस्त) होने से इसका बाहरी असर थोड़ा कोमल है; नियमित मंत्र-स्मरण से यह ग्रह फिर से पूरा बल देने लगता है।`
      );
      statusModifiersEn.push(
        `Because it sits close to the Sun (combust), its outward expression is gentle; simple, regular prayer easily restores its full warmth.`
      );
    }

    const titleHi = `${meta.hi} — ${HOUSE_HI[houseIdx]} भाव में (${planet.rashi.hi} राशि)`;
    const titleEn = `${meta.en} in ${ORDINAL_EN[houseIdx]} House (${planet.rashi.en})`;

    const summaryHi = [lead.hi, personalizeHindiTone(base.hi), dignity.noteHi, ...statusModifiersHi].join(' ');
    const summaryEn = [lead.en, base.en, dignity.noteEn, ...statusModifiersEn].join(' ');

    return {
      planet,
      titleHi,
      titleEn,
      dignityHi: dignity.tagHi,
      dignityEn: dignity.tagEn,
      summaryHi,
      summaryEn,
    };
  });
}
