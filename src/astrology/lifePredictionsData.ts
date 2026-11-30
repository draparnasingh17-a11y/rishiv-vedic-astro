import { PLANETS, RASHIS, type PlanetKey } from '../data/vedicConstants';
import { formatPanditName } from './panditVoice';
import type { KundaliResult } from './vedicEngine';

export interface LifePredictionSection {
  id: 'personality' | 'career' | 'wealth' | 'marriage' | 'health';
  titleHi: string;
  titleEn: string;
  subtitleHi: string;
  subtitleEn: string;
  paragraphsHi: string[];
  paragraphsEn: string[];
}

// Lagna-based core career, wealth, marriage, and Ayurvedic constitution profiles (0=Aries .. 11=Pisces)
interface LagnaDeepProfile {
  personalityExtHi: string;
  personalityExtEn: string;
  careerFieldsHi: string;
  careerFieldsEn: string;
  businessVsJobHi: string;
  businessVsJobEn: string;
  wealthStyleHi: string;
  wealthStyleEn: string;
  marriageStyleHi: string;
  marriageStyleEn: string;
  marriageTimingHi: string;
  marriageTimingEn: string;
  constitutionHi: string;
  constitutionEn: string;
  healthCareHi: string;
  healthCareEn: string;
}

const LAGNA_PROFILES: LagnaDeepProfile[] = [
  // 0: Aries (Mesha)
  {
    personalityExtHi: 'मेष लग्न के स्वामी मंगल के प्रभाव से आपके स्वभाव में त्वरित निर्णय लेने की शक्ति, स्पष्टवादिता और स्वाभाविक नेतृत्व झलकता है। आप जटिल परिस्थितियों में पीछे हटने के बजाय स्वयं आगे बढ़कर समाधान खोजते हैं। जीवन में स्वाभिमान और स्वतंत्रता आपके लिए सर्वोपरि रहती है, और जब आप अपने उत्साह को धैर्य के साथ जोड़ते हैं, तब समाज में अद्वितीय सम्मान अर्जित करते हैं।',
    personalityExtEn: 'Ruled by Mars, Aries Lagna infuses your character with directness, pioneering drive, and decisive leadership. Rather than waiting on the sidelines, you naturally step forward to solve challenges first-hand. Independence and self-respect guide your choices, and when your enthusiasm is paired with patience, your achievements command wide admiration.',
    careerFieldsHi: 'प्रशासन, इंजीनियरिंग, रक्षा-पुलिस सेवा, शल्य-चिकित्सा, खेल, रियल एस्टेट, स्टार्टअप नेतृत्व और तकनीकी प्रबंधन आपके लिए अत्यंत अनुकूल कार्यक्षेत्र हैं।',
    careerFieldsEn: 'Administration, engineering, defense or civil services, surgery, athletics, real estate, entrepreneurship, and technical leadership suit your strengths naturally.',
    businessVsJobHi: 'आपमें स्वतंत्र उद्यम अथवा उच्च अधिकार वाले नेतृत्व पद दोनों में सफल होने की क्षमता है; जहाँ आपको निर्णय लेने की स्वायत्तता मिले, वहाँ आपकी प्रतिभा सर्वश्रेष्ठ रूप से खिलती है।',
    businessVsJobEn: 'You excel in either independent business or high-autonomy leadership roles—anywhere decisive ownership is rewarded over rigid routine.',
    wealthStyleHi: 'मेष लग्न के लिए द्वितीय भाव (वृषभ) के स्वामी शुक्र और एकादश भाव (कुंभ) के स्वामी शनि होते हैं, अतः आपकी आर्थिक उन्नति स्व-परिश्रम, भूमि-भवन निवेश और कला या तकनीक से जुड़े स्रोतों से होती है। प्रारंभिक वर्षों में व्यय अधिक हो सकता है, किंतु 28–32 वर्ष के बाद स्थायी संचय और अचल संपत्ति का सुदृढ़ आधार बनता है।',
    wealthStyleEn: 'With Venus governing your 2nd House of savings and Saturn ruling your 11th House of gains, prosperity builds through consistent effort, property assets, and enterprise. After age 28–32, compounding investments and real-estate holdings create strong financial security.',
    marriageStyleHi: 'सप्तम भाव में तुला राशि होने से आप सौम्य, संतुलित, कलाप्रेमी और समझदार जीवनसाथी की ओर आकर्षित होते हैं। दांपत्य जीवन में आप संरक्षक की भूमिका निभाते हैं; यदि संवाद में कोमलता और धैर्य रखा जाए तो वैवाहिक जीवन अत्यंत मधुर एवं दीर्घकालिक बनता है।',
    marriageStyleEn: 'With Libra on your 7th House, you are drawn to a graceful, diplomatic, and well-balanced life partner. You are deeply protective of family; keeping dialogue patient and collaborative nurtures an affectionate, enduring marriage.',
    marriageTimingHi: 'सामान्यतः 24 से 29 वर्ष की आयु के मध्य अथवा शुक्र/गुरु की शुभ दशा-अंतर्दशा में विवाह के प्रबल व सुखद योग बनते हैं।',
    marriageTimingEn: 'Favorable marriage windows commonly arise between ages 24 and 29, or during harmonious Venus and Jupiter Dasha-Antardasha periods.',
    constitutionHi: 'आपकी शारीरिक प्रकृति मुख्यतः पित्त-प्रधान एवं ऊर्जावान होती है, जिससे रोग-प्रतिरोधक क्षमता और कार्यशक्ति उत्तम रहती है।',
    constitutionEn: 'Your Ayurvedic constitution leans Pitta-dominant—energetic, warm, and resilient with strong physical stamina.',
    healthCareHi: 'सिरदर्द, अम्लता, रक्तचाप और अत्यधिक भागदौड़ से उत्पन्न थकान से बचने हेतु नियमित प्रातःकालीन प्राणायाम, पर्याप्त जल सेवन और समय पर विश्राम अत्यंत लाभकारी रहेगा।',
    healthCareEn: 'Guard against excess heat, acidity, tension headaches, or burnout by maintaining morning pranayama, cool hydration, and structured rest.',
  },
  // 1: Taurus (Vrishabha)
  {
    personalityExtHi: 'वृषभ लग्न के स्वामी शुक्र के कारण आपके व्यक्तित्व में सौम्यता, स्थिरता, कला-प्रेम और व्यवहारिक बुद्धिमत्ता का सुंदर संगम होता है। आप किसी भी निर्णय को भली-भांति परखकर लेते हैं और एक बार संकल्प कर लेने के बाद उसे पूर्ण करके ही विश्राम करते हैं। आपकी विश्वसनीयता और स्नेहपूर्ण व्यवहार परिवार व मित्रों का गहरा भरोसा अर्जित करता है।',
    personalityExtEn: 'Ruled by Venus, Taurus Lagna blends poised grace, artistic sensibility, and grounded practicality. You evaluate choices thoughtfully and display remarkable persistence once committed. People value your loyalty, calm temperament, and dependable presence.',
    careerFieldsHi: 'वित्त-बैंकिंग, वास्तुकला, आतिथ्य, फैशन-डिज़ाइन, संगीत-कला, कृषि-भूमि विकास, आभूषण व्यापार और कॉर्पोरेट प्रबंधन आपके लिए विशेष फलदायी हैं।',
    careerFieldsEn: 'Banking and finance, architecture, luxury hospitality, design, music and fine arts, real estate, and executive management align closely with your talents.',
    businessVsJobHi: 'स्थिर कॉर्पोरेट करियर तथा परिवार-आधारित या सौंदर्य-वित्त से जुड़े स्वतंत्र व्यवसाय—दोनों में आप दीर्घकालिक समृद्धि प्राप्त करते हैं।',
    businessVsJobEn: 'You prosper both in stable institutional leadership and in structured, asset-backed businesses where quality and trust compound over time.',
    wealthStyleHi: 'द्वितीय भाव (मिथुन) के स्वामी बुध और एकादश भाव (मीन) के स्वामी गुरु होने से आपकी कुंडली में धन-संचय का स्वाभाविक गुण विद्यमान है। आप विलासिता और बचत के बीच संतुलन साधना जानते हैं; अचल संपत्ति, सुरक्षित निवेश और व्यवसाय से मध्य जीवन में प्रचुर वैभव प्राप्त होता है।',
    wealthStyleEn: 'With Mercury governing your 2nd House and Jupiter ruling your 11th House of gains, financial intelligence comes naturally. You appreciate comfort yet build durable savings, real estate, and reliable income streams that blossom richly in mid-life.',
    marriageStyleHi: 'सप्तम भाव में वृश्चिक राशि होने से आप संबंधों में गहरी निष्ठा, भावनात्मक समर्पण और पारदर्शिता की अपेक्षा रखते हैं। जीवनसाथी दृढ़ संकल्प वाला और परिवार के प्रति पूर्ण समर्पित होता है; जिद से बचकर लचीलापन अपनाने से दांपत्य अत्यंत आनंदमय रहता है।',
    marriageStyleEn: 'With Scorpio on the 7th House, you value profound loyalty, emotional depth, and steadfast devotion in partnership. Flexibility and openhearted trust turn your home into a serene sanctuary.',
    marriageTimingHi: '25 से 30 वर्ष की आयु के बीच तथा मंगल, शुक्र या गुरु की अनुकूल दशा में विवाह के श्रेष्ठ योग बनते हैं।',
    marriageTimingEn: 'Auspicious marriage periods frequently open between ages 25 and 30, especially during supportive Venus, Mars, or Jupiter sub-periods.',
    constitutionHi: 'आपकी प्रकृति कफ-पृथ्वी तत्व प्रधान होती है, जो शरीर को सुदृढ़ सहनशक्ति और स्थिर ऊर्जा प्रदान करती है।',
    constitutionEn: 'Your constitution leans Kapha-earth—steady, enduring, and naturally strong when kept active.',
    healthCareHi: 'गले, थायरॉइड, कफ-सर्दी और मीठे आहार से वजन बढ़ने के प्रति सजग रहें। नियमित प्रातःकालीन भ्रमण, हल्का सात्विक रात्रि भोजन और प्राणायाम आपको आजीवन स्फूर्तिवान रखेंगे।',
    healthCareEn: 'Care for throat sensitivity, thyroid/metabolic balance, and sluggishness from overly rich foods; brisk morning walks and light evening meals keep energy vibrant.',
  },
  // 2: Gemini (Mithuna)
  {
    personalityExtHi: 'मिथुन लग्न के स्वामी बुध के प्रभाव से आप कुशाग्र बुद्धि, वाक्पटु, बहुमुखी प्रतिभाशाली और सदैव नया सीखने को उत्सुक रहते हैं। संवाद, लेखन और जटिल समस्याओं को सरलता से सुलझाने की अद्भुत कला आपमें होती है। जब आप अपनी बहुआयामी ऊर्जा को एक स्पष्ट लक्ष्य पर केंद्रित करते हैं, तो असाधारण उपलब्धियाँ अर्जित करते हैं।',
    personalityExtEn: 'Ruled by Mercury, Gemini Lagna endows you with sharp intellect, articulate charm, versatility, and lifelong curiosity. You connect people and complex ideas effortlessly. Channeling your many talents into focused priorities unlocks extraordinary success.',
    careerFieldsHi: 'आईटी-सॉफ्टवेयर, पत्रकारिता, डिजिटल मीडिया, शिक्षा, परामर्श, कानून, व्यापार-विपणन, लेखन और डेटा विश्लेषण आपके लिए श्रेष्ठ क्षेत्र हैं।',
    careerFieldsEn: 'Software and technology, media, publishing, education, consulting, law, marketing, trade, and data strategy fit your agile intellect.',
    businessVsJobHi: 'आप बौद्धिक व सेवा-आधारित व्यवसाय, परामर्श या आधुनिक कॉर्पोरेट भूमिकाओं में उत्कृष्ट प्रगति करते हैं जहाँ नवीनता और संवाद का महत्व हो।',
    businessVsJobEn: 'You flourish in knowledge-driven enterprises, consulting, or dynamic leadership roles that reward communication, innovation, and continuous learning.',
    wealthStyleHi: 'द्वितीय भाव के स्वामी चंद्रमा और एकादश भाव के स्वामी मंगल होने से आय के एक से अधिक स्रोत बनने के प्रबल योग रहते हैं। बौद्धिक कौशल, व्यापार और रणनीतिक निवेश से धन प्रवाह अच्छा रहता है; दीर्घकालिक बचत योजना अपनाने से आर्थिक स्थिरता और भी मजबूत होती है।',
    wealthStyleEn: 'With Moon ruling the 2nd House and Mars governing the 11th, multiple income channels often emerge through skill, trade, and enterprise. Automated long-term saving safeguards your natural earning agility.',
    marriageStyleHi: 'सप्तम भाव में धनु राशि होने से आपको ज्ञानी, उदार, सत्यनिष्ठ और आशावादी जीवनसाथी की प्राप्ति का सुंदर योग बनता है। मित्रता और बौद्धिक संवाद आपके वैवाहिक जीवन की नींव होते हैं, जिससे घर में आनंद और सकारात्मकता बनी रहती है।',
    marriageStyleEn: 'Sagittarius on the 7th House indicates a wise, optimistic, and principled spouse who becomes your finest friend and intellectual companion. Shared learning and travel keep marriage lively and harmonious.',
    marriageTimingHi: '24 से 29 वर्ष के मध्य तथा गुरु, बुध या शुक्र की शुभ अंतर्दशा में विवाह के अनुकूल अवसर बनते हैं।',
    marriageTimingEn: 'Favorable marriage timing often manifests between ages 24 and 29, particularly during Jupiter, Mercury, or Venus periods.',
    constitutionHi: 'वायु-तत्व प्रधान होने से आपका शरीर फुर्तीला और मन अत्यंत सक्रिय रहता है, जिसे नियमित विश्राम की आवश्यकता होती है।',
    constitutionEn: 'Your Vata-air constitution brings quick mental agility and lightness, thriving best on steady rhythm and rest.',
    healthCareHi: 'स्नायु तंत्र, श्वसन अंग, कंधों और अनिद्रा के प्रति विशेष ध्यान रखें। समयबद्ध भोजन, स्क्रीन से विराम और अनुलोम-विलोम प्राणायाम आपकी मानसिक स्पष्टता व स्वास्थ्य की रक्षा करेंगे।',
    healthCareEn: 'Protect nervous balance, respiratory channels, and restful sleep through regular meal times, breathwork, and mindful digital breaks.',
  },
  // 3: Cancer (Karka)
  {
    personalityExtHi: 'कर्क लग्न के स्वामी चंद्रमा के कारण आप अत्यंत संवेदनशील, करुणामय, अंतर्ज्ञानी और परिवार के प्रति समर्पित व्यक्तित्व के धनी हैं। आप दूसरों के अनकहे भावों को सहज ही समझ लेते हैं और अपने स्नेह से हर संबंध को सींचते हैं। भीतर से कोमल होते हुए भी अपने प्रियजनों और सिद्धांतों की रक्षा के समय आप चट्टान समान दृढ़ हो जाते हैं।',
    personalityExtEn: 'Ruled by the Moon, Cancer Lagna confers deep empathy, strong intuition, and devoted protective care for family and community. You sense unspoken feelings effortlessly; beneath your gentle exterior lies quiet, unshakeable resolve for those you love.',
    careerFieldsHi: 'चिकित्सा-स्वास्थ्य सेवा, शिक्षण, मनोविज्ञान, जनसेवा, आतिथ्य, रियल एस्टेट, प्रशासन, रचनात्मक कला और पारिवारिक व्यवसाय आपके लिए अत्यंत शुभ हैं।',
    careerFieldsEn: 'Healthcare, education, counseling, public service, hospitality, real estate, administration, and human-centered leadership suit you deeply.',
    businessVsJobHi: 'उच्च स्थिरता वाली सेवा, संस्थागत नेतृत्व अथवा आतिथ्य-संपत्ति से जुड़ा व्यवसाय आपको मानसिक संतोष और आर्थिक उन्नति दोनों देता है।',
    businessVsJobEn: 'You prosper in stable leadership careers or service/property-based enterprises where trust, care, and long-term relationships drive value.',
    wealthStyleHi: 'द्वितीय भाव (सिंह) के स्वामी सूर्य और एकादश भाव (वृषभ) के स्वामी शुक्र होने से आपकी कुंडली में सम्मानजनक आय, भूमि-भवन और पारिवारिक समृद्धि के प्रबल योग हैं। भावनात्मक खर्चों पर विवेक रखकर सुरक्षित संपत्ति में निवेश आपको आजीवन संपन्न रखता है।',
    wealthStyleEn: 'With Sun ruling your 2nd House and Venus governing your 11th, dignified earnings, property holdings, and steady prosperity are well-supported. Disciplined asset building ensures lasting material peace.',
    marriageStyleHi: 'सप्तम भाव में मकर राशि होने से आपका जीवनसाथी व्यवहारिक, जिम्मेदार, धैर्यशील और परिवार को स्थिरता देने वाला होता है। समय के साथ आपसी विश्वास और प्रेम अत्यंत गहरा होता जाता है, जिससे गृहस्थी सुदृढ़ बनती है।',
    marriageStyleEn: 'Capricorn on your 7th House points toward a steady, responsible, and devoted life partner who anchors your emotional world. Mutual loyalty deepens beautifully across the years.',
    marriageTimingHi: '25 से 30 वर्ष के मध्य अथवा शनि, गुरु या चंद्र की शुभ दशा में स्थायी एवं सुखद विवाह योग बनते हैं।',
    marriageTimingEn: 'Enduring marriage opportunities typically emerge between ages 25 and 30 or during favorable Jupiter, Venus, or Saturn cycles.',
    constitutionHi: 'जल-कफ प्रधान प्रकृति होने से आपकी शारीरिक ऊर्जा भावनात्मक शांति और पाचन संतुलन से सीधे जुड़ी रहती है।',
    constitutionEn: 'Your Kapha-water constitution ties physical vitality directly to emotional serenity and warm, steady digestion.',
    healthCareHi: 'पाचन तंत्र, छाती-कफ और अनावश्यक मानसिक चिंता से बचाव हेतु ताजा गर्म भोजन, प्रातःकालीन ध्यान और नियमित सैर आपके स्वास्थ्य को सर्वोत्तम बनाए रखेगी।',
    healthCareEn: 'Favor warm, freshly cooked meals, morning walks, and calming meditation to support digestion, respiratory ease, and emotional balance.',
  },
  // 4: Leo (Simha)
  {
    personalityExtHi: 'सिंह लग्न के स्वामी सूर्य होने से आपके व्यक्तित्व में राजसी गरिमा, उदार हृदय, आत्मविश्वास और स्वाभाविक नेतृत्व का तेज विद्यमान है। आप छोटे स्वार्थों से ऊपर उठकर बड़े लक्ष्य और लोक-कल्याण के बारे में सोचते हैं। सत्यनिष्ठा और वचनबद्धता आपको कार्यक्षेत्र एवं समाज में विशिष्ट सम्मान दिलाती है।',
    personalityExtEn: 'Ruled by the Sun, Leo Lagna bestows warm-hearted nobility, creative confidence, and unmistakable leadership stature. You think in generous, expansive terms and inspire loyalty through integrity and courage.',
    careerFieldsHi: 'प्रशासनिक सेवा, कॉर्पोरेट नेतृत्व, राजनीति, कानून, चिकित्सा, कला-मनोरंजन, उच्च शिक्षा और स्वतंत्र उद्यम आपके लिए सर्वाधिक उपयुक्त हैं।',
    careerFieldsEn: 'Executive leadership, government and civil administration, law, medicine, creative direction, education, and entrepreneurship fit your regal vitality.',
    businessVsJobHi: 'आप स्वयं के व्यवसाय अथवा किसी बड़े संस्थान के शीर्ष नेतृत्व पद पर सर्वश्रेष्ठ प्रदर्शन करते हैं; अधीनस्थ भूमिका की अपेक्षा स्वतंत्र अधिकार आपको अधिक रास आता है।',
    businessVsJobEn: 'You shine brightest at the helm of your own venture or in senior executive roles with clear visibility and creative authority.',
    wealthStyleHi: 'द्वितीय और एकादश दोनों धन-भावों के स्वामी बुध होने से आपकी बौद्धिक सूझबूझ, संवाद और प्रबंधन कला धन-सृजन का प्रमुख माध्यम बनती है। उचित वित्तीय योजना और अनावश्यक प्रतिष्ठा-व्यय पर नियंत्रण से जीवन में उत्तम कोष और संपत्ति एकत्र होती है।',
    wealthStyleEn: 'Mercury governs both your 2nd House of wealth and 11th House of gains, linking prosperity directly to strategic communication, commerce, and smart investments. Mindful budgeting transforms high earnings into lasting reserves.',
    marriageStyleHi: 'सप्तम भाव में कुंभ राशि होने से आपका जीवनसाथी स्वतंत्र विचारक, बुद्धिमान और सिद्धांतवादी होता है। दांपत्य जीवन में परस्पर सम्मान, उदारता और एक-दूसरे के विचारों को स्थान देने से गहरा सौहार्द और सुख प्राप्त होता है।',
    marriageStyleEn: 'Aquarius on the 7th House brings an independent, principled, and intellectually stimulating spouse. Mutual respect and generous appreciation keep your bond radiant and strong.',
    marriageTimingHi: '25 से 30 वर्ष की आयु के बीच तथा शनि, सूर्य या गुरु की अनुकूल दशा में शुभ विवाह योग निर्मित होते हैं।',
    marriageTimingEn: 'Supportive marriage periods often arrive between ages 25 and 30, particularly during favorable Jupiter, Venus, or Saturn cycles.',
    constitutionHi: 'अग्नि-पित्त प्रधान प्रकृति होने से आपमें उच्च जीवनी-शक्ति, तेजस्विता और शीघ्र स्वस्थ होने की क्षमता होती है।',
    constitutionEn: 'Your fiery Pitta constitution gives vigorous stamina, strong digestive fire, and swift recovery.',
    healthCareHi: 'हृदय, रीढ़, नेत्रों और पित्त संतुलन का विशेष ध्यान रखें। प्रातःकालीन सूर्य-नमस्कार, संतुलित आहार और क्रोध-तनाव से दूरी आपको दीर्घायु व स्वस्थ बनाएगी।',
    healthCareEn: 'Nurture heart health, spinal posture, and eyes through morning sunlight, moderate spices, and calm daily routines.',
  },
  // 5: Virgo (Kanya)
  {
    personalityExtHi: 'कन्या लग्न के स्वामी बुध के प्रभाव से आप सूक्ष्मदर्शी, व्यवस्थित, विवेकशील और कर्तव्यपरायण स्वभाव के होते हैं। आप प्रत्येक कार्य में पूर्णता, शुद्धता और तार्किक व्यवस्था पसंद करते हैं। आपकी विनम्र सेवाभावना और समस्या-समाधान कौशल आपको हर स्थान पर विश्वसनीय व अपरिहार्य बना देता है।',
    personalityExtEn: 'Ruled by Mercury, Virgo Lagna gifts you with discerning clarity, methodical craftsmanship, and sincere helpfulness. You notice crucial details others miss and bring calm order to complex challenges.',
    careerFieldsHi: 'चार्टर्ड अकाउंटेंसी, वित्त, डेटा साइंस, चिकित्सा-आयुर्वेद, कानून, अनुसंधान, शिक्षण, सॉफ्टवेयर इंजीनियरिंग और प्रबंधन परामर्श आपके लिए उत्तम हैं।',
    careerFieldsEn: 'Finance and auditing, data science, healthcare and wellness, law, research, software architecture, education, and advisory roles showcase your precision.',
    businessVsJobHi: 'विशेषज्ञता-प्रधान पेशेवर सेवा, कंसल्टिंग अथवा सुव्यवस्थित कॉर्पोरेट प्रबंधन—दोनों में आप निरंतर पदोन्नति और आर्थिक सुदृढ़ता प्राप्त करते हैं।',
    businessVsJobEn: 'You excel in specialized professional practices, consulting, or structured leadership where expertise and reliability are prized.',
    wealthStyleHi: 'द्वितीय भाव (तुला) के स्वामी शुक्र और एकादश भाव (कर्क) के स्वामी चंद्रमा होने से आपका धन-प्रवाह संतुलित और निरंतर रहता है। आप सोच-समझकर निवेश करते हैं और अनावश्यक जोखिम से बचते हैं, जिससे समय के साथ ठोस संपत्ति व बचत निर्मित होती है।',
    wealthStyleEn: 'With Venus ruling your 2nd House and Moon governing your 11th, financial growth is steady and well-managed. Your disciplined research and prudent saving build dependable long-term security.',
    marriageStyleHi: 'सप्तम भाव में मीन राशि होने से आपको कोमल हृदय, संवेदनशील, आध्यात्मिक और समर्पित जीवनसाथी प्राप्त होता है। अत्यधिक आलोचनात्मक होने के बजाय स्नेह व प्रशंसा व्यक्त करने से दांपत्य जीवन अत्यंत सुखमय बनता है।',
    marriageStyleEn: 'Pisces on the 7th House points toward a compassionate, gentle, and spiritually inclined partner. Expressing appreciation alongside practical care fills married life with tenderness.',
    marriageTimingHi: '24 से 29 वर्ष की आयु के मध्य अथवा गुरु, शुक्र या बुध की शुभ दशा में विवाह के श्रेष्ठ योग बनते हैं।',
    marriageTimingEn: 'Favorable marriage timing generally unfolds between ages 24 and 29, or during harmonious Jupiter and Venus periods.',
    constitutionHi: 'पृथ्वी-वायु संतुलित प्रकृति होने से आपका शरीर अनुशासित दिनचर्या और शुद्ध आहार के प्रति अत्यंत संवेदनशील रहता है।',
    constitutionEn: 'Your earthy, refined constitution thrives on clean nutrition, punctuality, and calm nervous balance.',
    healthCareHi: 'उदर, पाचन और अति-विचार (ओवरथिंकिंग) से बचना स्वास्थ्य की कुंजी है। रेशेयुक्त ताजा भोजन, समय पर निद्रा और नियमित योग आपको सदा स्वस्थ व एकाग्र रखेंगे।',
    healthCareEn: 'Prioritize digestive rhythm, whole foods, and mindful relaxation to prevent stress-related fatigue or over-analysis.',
  },
  // 6: Libra (Tula)
  {
    personalityExtHi: 'तुला लग्न के स्वामी शुक्र के कारण आपके व्यक्तित्व में अद्भुत संतुलन, सौंदर्यबोध, न्यायप्रियता और शिष्ट व्यवहार झलकता है। आप विवादों के बजाय सौहार्दपूर्ण संवाद से मार्ग निकालते हैं और सभी पक्षों को निष्पक्ष दृष्टि से देखते हैं। आपकी सुरुचिपूर्ण जीवनशैली और मिलनसार स्वभाव आपको समाज में अत्यंत लोकप्रिय बनाता है।',
    personalityExtEn: 'Ruled by Venus, Libra Lagna blesses you with diplomatic poise, fairness, refined aesthetic taste, and warm sociability. You resolve tension through harmony and see all perspectives clearly, earning genuine popularity.',
    careerFieldsHi: 'कानून-न्याय, डिज़ाइन, वास्तुकला, मीडिया, जनसंपर्क, मानव संसाधन, कूटनीति, लक्ज़री व्यापार और वित्तीय सलाहकारी आपके लिए श्रेष्ठ कार्यक्षेत्र हैं।',
    careerFieldsEn: 'Law and diplomacy, design, architecture, media, human resources, public relations, fine retail, and strategic advisory suit your balanced grace.',
    businessVsJobHi: 'साझेदारी आधारित व्यवसाय, ग्राहक-संबंध प्रधान उद्यम अथवा सम्मानजनक कॉर्पोरेट प्रबंधन में आप अपनी कूटनीति और सौम्यता से बड़ी सफलता पाते हैं।',
    businessVsJobEn: 'Collaborative businesses, client-centered practices, and diplomatic leadership roles allow your negotiation and aesthetic gifts to shine.',
    wealthStyleHi: 'द्वितीय भाव (वृश्चिक) के स्वामी मंगल और एकादश भाव (सिंह) के स्वामी सूर्य होने से आपकी आय प्रतिष्ठा, नेटवर्क और रणनीतिक साझेदारी से बढ़ती है। विलासिता के व्यय के साथ नियमित बचत का संतुलन आपको स्थायी आर्थिक समृद्धि प्रदान करता है।',
    wealthStyleEn: 'With Mars ruling the 2nd House and Sun governing the 11th, earnings rise through influential networks, leadership, and smart partnerships. Balancing refined lifestyle choices with disciplined savings builds durable affluence.',
    marriageStyleHi: 'सप्तम भाव में मेष राशि होने से आपका जीवनसाथी ऊर्जावान, स्पष्टवादी और सक्रिय स्वभाव का होता है। आप दोनों एक-दूसरे के पूरक बनते हैं—आपकी सौम्यता और साथी का उत्साह मिलकर एक जीवंत व सफल गृहस्थी का निर्माण करते हैं।',
    marriageStyleEn: 'Aries on the 7th House attracts an energetic, candid, and enterprising spouse who complements your poise. Together, your diplomacy and your partner’s drive form a vibrant team.',
    marriageTimingHi: '24 से 29 वर्ष के मध्य तथा शुक्र, मंगल या गुरु की शुभ अंतर्दशा में सुखद विवाह के प्रबल अवसर बनते हैं।',
    marriageTimingEn: 'Auspicious marriage windows frequently arise between ages 24 and 29, or during favorable Venus, Mars, or Jupiter cycles.',
    constitutionHi: 'वायु-संतुलित प्रकृति होने से शारीरिक व मानसिक समरसता आपकी ऊर्जा का प्रमुख आधार होती है।',
    constitutionEn: 'Your airy, harmony-seeking constitution flourishes when daily work, rest, and hydration stay evenly balanced.',
    healthCareHi: 'कमर, गुर्दे और शरीर के जल-संतुलन का ध्यान रखें। पर्याप्त स्वच्छ जल, हल्का योग-प्राणायाम और मीठे खाद्य पदार्थों में संयम आपको आजीवन स्फूर्तिवान रखेंगे।',
    healthCareEn: 'Care for lower back, kidneys, and hydration; steady water intake, gentle stretching, and moderation in sweets preserve lasting vitality.',
  },
  // 7: Scorpio (Vrishchika)
  {
    personalityExtHi: 'वृश्चिक लग्न के स्वामी मंगल के प्रभाव से आप गहन चिंतक, दृढ़निश्चयी, निर्भीक और अद्भुत अंतर्दृष्टि वाले व्यक्ति हैं। आप किसी भी विषय की सतह पर नहीं रुकते, बल्कि उसकी जड़ तक पहुँचते हैं। जीवन की चुनौतियाँ आपको तोड़ती नहीं, अपितु और अधिक सशक्त व परिपक्व बनाती हैं; आपकी निष्ठा और संकल्प शक्ति असाधारण होती है।',
    personalityExtEn: 'Ruled by Mars, Scorpio Lagna grants penetrating insight, quiet determination, and extraordinary emotional resilience. You look beneath surfaces to grasp root truths, transforming obstacles into deep personal mastery.',
    careerFieldsHi: 'अनुसंधान, चिकित्सा-शल्यक्रिया, साइबर सुरक्षा, वित्त-बीमा, विधि, मनोविज्ञान, अभियांत्रिकी, खनन-ऊर्जा और रणनीतिक प्रबंधन आपके लिए श्रेष्ठ क्षेत्र हैं।',
    careerFieldsEn: 'Research, medicine and surgery, cybersecurity, finance and analytics, law, psychology, engineering, and crisis leadership fit your focused depth.',
    businessVsJobHi: 'उच्च विशेषज्ञता वाली सेवा, शोध-प्रबंधन अथवा स्वतंत्र उद्यम—जहाँ गहन रणनीति और एकाग्रता की आवश्यकता हो—वहाँ आप अद्वितीय सफलता प्राप्त करते हैं।',
    businessVsJobEn: 'You excel wherever deep strategy, confidentiality, and resolute execution are essential, both in specialist careers and independent enterprises.',
    wealthStyleHi: 'द्वितीय भाव (धनु) के स्वामी गुरु और एकादश भाव (कन्या) के स्वामी बुध होने से आपकी आर्थिक बुद्धि अत्यंत परिपक्व होती है। शोध-आधारित निवेश, संपत्ति और धैर्यपूर्ण वित्तीय योजना से जीवन में सुदृढ़ धन-संचय व सम्मान प्राप्त होता है।',
    wealthStyleEn: 'With Jupiter ruling your 2nd House and Mercury governing your 11th, financial judgment is sharp and strategic. Research-backed investments and steady wealth planning create strong material independence.',
    marriageStyleHi: 'सप्तम भाव में वृषभ राशि होने से आपको निष्ठावान, धैर्यशील, सौम्य और परिवार-प्रेमी जीवनसाथी का शुभ योग मिलता है। आप संबंधों में पूर्ण समर्पण रखते हैं; संशय से दूर रहकर विश्वास व स्नेह बनाए रखने से दांपत्य अत्यंत स्थायी व मधुर रहता है।',
    marriageStyleEn: 'Taurus on the 7th House blesses you with a loyal, calming, and affectionate spouse who anchors your intense nature. Open trust and gentle expression foster a deeply enduring union.',
    marriageTimingHi: '25 से 30 वर्ष के मध्य तथा शुक्र, गुरु या चंद्र की शुभ दशा में विवाह के उत्तम योग बनते हैं।',
    marriageTimingEn: 'Favorable marriage periods typically open between ages 25 and 30, especially during Venus, Jupiter, or Moon sub-periods.',
    constitutionHi: 'जल-अग्नि के संयोग से आपकी सहनशक्ति और पुनरुत्थान क्षमता अत्यंत प्रबल होती है।',
    constitutionEn: 'Your deep water-Mars constitution confers intense stamina and remarkable recovery power.',
    healthCareHi: 'भीतर दबे तनाव, क्रोध और पित्त से बचाव हेतु नियमित ध्यान, तैराकी या प्रातःकालीन भ्रमण तथा शीतल सात्विक आहार अत्यंत उपयोगी सिद्ध होता है।',
    healthCareEn: 'Release bottled stress through meditation, brisk walking, and cooling wholesome foods to protect long-term vitality.',
  },
  // 8: Sagittarius (Dhanu)
  {
    personalityExtHi: 'धनु लग्न के स्वामी बृहस्पति (गुरु) होने से आप आशावादी, सत्यनिष्ठ, उदार हृदय और उच्च दार्शनिक दृष्टिकोण के धनी हैं। ज्ञानार्जन, धर्म, यात्रा और नए क्षितिजों की खोज आपके जीवन को सदैव सार्थक बनाए रखती है। आपकी स्पष्टवादिता और प्रेरक सोच लोगों में सकारात्मक ऊर्जा का संचार करती है।',
    personalityExtEn: 'Ruled by Jupiter, Sagittarius Lagna blesses you with expansive optimism, ethical integrity, generosity, and love of wisdom. Higher learning, travel, and purposeful ideals keep your spirit vibrant and inspiring.',
    careerFieldsHi: 'उच्च शिक्षा, कानून-न्याय, बैंकिंग, प्रबंधन परामर्श, प्रकाशन, प्रशासन, अंतर्राष्ट्रीय व्यापार, पर्यटन और आध्यात्मिक-सामाजिक नेतृत्व आपके लिए अत्यंत शुभ हैं।',
    careerFieldsEn: 'Higher education, law, banking, executive consulting, publishing, civil administration, global trade, and mentorship roles align naturally with your vision.',
    businessVsJobHi: 'ज्ञान, परामर्श, शिक्षा या अंतर्राष्ट्रीय संपर्क से जुड़ा व्यवसाय तथा वरिष्ठ मार्गदर्शक पद दोनों में आप उत्कृष्ट कीर्ति अर्जित करते हैं।',
    businessVsJobEn: 'You thrive in advisory, educational, or global enterprises as well as senior leadership roles that honor vision and integrity.',
    wealthStyleHi: 'द्वितीय भाव (मकर) के स्वामी शनि और एकादश भाव (तुला) के स्वामी शुक्र होने से आपकी आर्थिक समृद्धि अनुशासन, साझेदारी और समय के साथ बढ़ती प्रतिष्ठा से सुदृढ़ होती है। दीर्घकालिक संपत्ति व नैतिक निवेश आपको स्थायी संपन्नता देते हैं।',
    wealthStyleEn: 'With Saturn ruling your 2nd House and Venus governing your 11th, wealth compounds steadily through discipline, high-trust alliances, and long-term asset growth.',
    marriageStyleHi: 'सप्तम भाव में मिथुन राशि होने से आपका जीवनसाथी बुद्धिमान, संवादशील, चतुर और मित्रवत स्वभाव का होता है। आपसी विचारों का आदान-प्रदान, यात्राएँ और साझा लक्ष्य दांपत्य जीवन को सदैव युवा व आनंदमय बनाए रखते हैं।',
    marriageStyleEn: 'Gemini on your 7th House indicates a bright, communicative, and adaptable life partner. Lively conversation, shared curiosity, and mutual respect keep your home joyful.',
    marriageTimingHi: '24 से 29 वर्ष की आयु के बीच अथवा बुध, गुरु या शुक्र की अनुकूल दशा में शुभ विवाह योग बनते हैं।',
    marriageTimingEn: 'Auspicious marriage windows often appear between ages 24 and 29, especially during Mercury, Jupiter, or Venus cycles.',
    constitutionHi: 'अग्नि-सत्व प्रधान प्रकृति होने से आपमें प्राकृतिक स्फूर्ति, उत्साह और सकारात्मक जीवनी-शक्ति विद्यमान रहती है।',
    constitutionEn: 'Your expansive fire-Jupiter constitution radiates vitality, enthusiasm, and strong recovery.',
    healthCareHi: 'यकृत, जांघों और चयापचय को स्वस्थ रखने हेतु नियमित व्यायाम, प्रातःकालीन भ्रमण तथा अधिक मीठे व गरिष्ठ भोजन में संयम अत्यंत हितकारी है।',
    healthCareEn: 'Support liver and metabolic wellness with outdoor movement, morning walks, and moderation in rich or sweet foods.',
  },
  // 9: Capricorn (Makara)
  {
    personalityExtHi: 'मकर लग्न के स्वामी शनि होने से आप कर्मठ, धैर्यशील, व्यावहारिक और उच्च उत्तरदायित्व निभाने वाले व्यक्तित्व हैं। आप क्षणिक सफलता के बजाय स्थायी और ठोस निर्माण में विश्वास रखते हैं। प्रारंभिक संघर्षों को आप अपनी अनुशासन शक्ति से सीढ़ी बना लेते हैं और जीवन के मध्य व उत्तरार्ध में अत्यंत प्रतिष्ठित स्थान प्राप्त करते हैं।',
    personalityExtEn: 'Ruled by Saturn, Capricorn Lagna shapes a resilient, pragmatic, and deeply dependable character. You favor durable mastery over fleeting shortcuts, turning patient effort into enduring stature and authority.',
    careerFieldsHi: 'प्रशासन, अभियांत्रिकी, निर्माण-रियल एस्टेट, वित्त, विधि, उद्योग प्रबंधन, तकनीक और लोक-सेवा आपके लिए सर्वोत्तम कार्यक्षेत्र हैं।',
    careerFieldsEn: 'Administration, engineering, infrastructure and real estate, finance, law, industrial management, and technology leadership showcase your dependability.',
    businessVsJobHi: 'आप संगठनात्मक शीर्ष नेतृत्व और दीर्घकालिक उद्योग या संपत्ति आधारित व्यवसाय—दोनों में अनुशासित रणनीति से बड़ा साम्राज्य खड़ा कर सकते हैं।',
    businessVsJobEn: 'You succeed remarkably in both executive leadership and structured, long-horizon businesses built on operational rigor.',
    wealthStyleHi: 'द्वितीय भाव (कुंभ) के स्वामी शनि और एकादश भाव (वृश्चिक) के स्वामी मंगल होने से आपकी आर्थिक स्थिति परिश्रम, अचल संपत्ति और रणनीतिक बचत से अत्यंत मजबूत बनती है। आयु बढ़ने के साथ आपकी संपत्ति और आर्थिक सुरक्षा निरंतर बढ़ती जाती है।',
    wealthStyleEn: 'With Saturn governing the 2nd House and Mars ruling the 11th, wealth accrues steadily through perseverance, real estate, and disciplined strategy, growing strongest with maturity.',
    marriageStyleHi: 'सप्तम भाव में कर्क राशि होने से आपका जीवनसाथी स्नेही, संवेदनशील और परिवार को भावनात्मक ऊष्मा देने वाला होता है। कार्य की व्यस्तता के बीच परिवार को समय व स्नेह देने से दांपत्य जीवन अत्यंत सुखद और संतोषप्रद बनता है।',
    marriageStyleEn: 'Cancer on the 7th House brings a warm, nurturing, and family-devoted partner who softens your serious discipline. Balancing career duty with heartfelt presence makes married life deeply fulfilling.',
    marriageTimingHi: '25 से 31 वर्ष के मध्य तथा चंद्र, शुक्र या गुरु की शुभ अंतर्दशा में सुदृढ़ विवाह योग निर्मित होते हैं।',
    marriageTimingEn: 'Stable marriage periods commonly arise between ages 25 and 31, particularly during Moon, Venus, or Jupiter sub-periods.',
    constitutionHi: 'पृथ्वी-वात प्रधान प्रकृति होने से आपकी शारीरिक सहनशक्ति दीर्घकालिक होती है, जिसे नियमित गतिशीलता से पोषित रखना चाहिए।',
    constitutionEn: 'Your earthy Vata-Saturn constitution offers enduring stamina when nourished with warmth and steady mobility.',
    healthCareHi: 'घुटनों, जोड़ों, हड्डियों और त्वचा के पोषण हेतु प्रातःकालीन धूप, कैल्शियम युक्त सात्विक आहार, हल्की स्ट्रेचिंग और कार्य के बीच पर्याप्त विश्राम आवश्यक है।',
    healthCareEn: 'Care for joints, knees, and bones with daily stretching, morning sunlight, warm nourishing meals, and avoiding chronic overwork.',
  },
  // 10: Aquarius (Kumbha)
  {
    personalityExtHi: 'कुंभ लग्न के स्वामी शनि होने से आप दूरदर्शी, स्वतंत्र विचारक, मानवीय दृष्टिकोण वाले और बौद्धिक रूप से अत्यंत परिपक्व होते हैं। आप परंपरा से आगे बढ़कर समाज व विज्ञान के लिए नवीन मार्ग सोचते हैं। आपकी निष्पक्षता, सच्ची मित्रता और शांत संकल्प शक्ति लोगों को गहराई से प्रभावित करती है।',
    personalityExtEn: 'Ruled by Saturn, Aquarius Lagna endows you with visionary intellect, independence, and humanitarian clarity. You look beyond convention to build meaningful progress, inspiring respect through fairness and quiet resolve.',
    careerFieldsHi: 'विज्ञान-अनुसंधान, सूचना प्रौद्योगिकी, सामाजिक उद्यम, वित्त, विधि, वास्तुकला, प्रशासन और उच्च स्तरीय परामर्श आपके लिए अत्यंत अनुकूल हैं।',
    careerFieldsEn: 'Science and research, technology, social enterprise, finance, law, architecture, public policy, and strategic consulting suit your forward-looking mind.',
    businessVsJobHi: 'नवीन तकनीक या सामाजिक उपयोगिता से जुड़ा स्वतंत्र उद्यम तथा स्वायत्त विशेषज्ञ पद—दोनों में आप उल्लेखनीय सफलता प्राप्त करते हैं।',
    businessVsJobEn: 'You flourish in innovative ventures or autonomous specialist leadership where originality and long-term impact matter most.',
    wealthStyleHi: 'द्वितीय और एकादश दोनों धन-भावों के स्वामी बृहस्पति (गुरु) होने से आपकी कुंडली में नैतिक व बौद्धिक स्रोतों से उत्तम धन-लाभ के प्रबल योग हैं। ज्ञान, नेटवर्क और दीर्घकालिक निवेश से आपकी आर्थिक स्थिति समय के साथ अत्यंत समृद्ध होती जाती है।',
    wealthStyleEn: 'Jupiter governs both your 2nd House of savings and 11th House of gains, granting strong capacity for ethical wealth through expertise, networks, and patient long-term investing.',
    marriageStyleHi: 'सप्तम भाव में सिंह राशि होने से आपका जीवनसाथी आत्मविश्वासी, तेजस्वी और स्पष्ट व्यक्तित्व वाला होता है। परस्पर सम्मान, स्वतंत्रता और खुले संवाद से आपका दांपत्य जीवन गौरवपूर्ण एवं सुखमय बनता है।',
    marriageStyleEn: 'Leo on your 7th House attracts a confident, warm-hearted, and dignified spouse. Honoring each other’s individuality while celebrating shared ideals creates a proud, harmonious partnership.',
    marriageTimingHi: '25 से 30 वर्ष के मध्य तथा सूर्य, शुक्र या गुरु की शुभ दशा में अनुकूल विवाह योग बनते हैं।',
    marriageTimingEn: 'Favorable marriage periods typically open between ages 25 and 30, or during supportive Sun, Venus, or Jupiter periods.',
    constitutionHi: 'वायु-तत्व प्रधान होने से आपकी मानसिक सक्रियता उच्च रहती है; शरीर में रक्त-संचार व ऊर्जा प्रवाह को नियमित रखना लाभकारी है।',
    constitutionEn: 'Your Vata-air constitution brings high mental energy that thrives on consistent physical movement and calm rest.',
    healthCareHi: 'रक्त-संचार, पिंडलियों, टखनों और निद्रा-चक्र का ध्यान रखें। नियमित टहलना, प्राणायाम और संतुलित दिनचर्या आपको दीर्घकाल तक स्वस्थ व ऊर्जावान रखेगी।',
    healthCareEn: 'Support circulation, calves/ankles, and nervous calm through brisk daily walks, pranayama, and consistent sleep schedules.',
  },
  // 11: Pisces (Meena)
  {
    personalityExtHi: 'मीन लग्न के स्वामी बृहस्पति (गुरु) होने से आप सौम्य, करुणामय, कल्पनाशील और गहन आध्यात्मिक अंतर्दृष्टि वाले व्यक्तित्व हैं। आपमें कला, संवेदना और उच्च ज्ञान के प्रति स्वाभाविक अनुराग होता है। आपकी दयालुता, क्षमाशीलता और सहज विवेक आपको समाज में आदरणीय और सबका प्रिय बना देता है।',
    personalityExtEn: 'Ruled by Jupiter, Pisces Lagna confers gentle wisdom, creative imagination, empathy, and natural spiritual depth. Your compassion and intuitive clarity quietly uplift everyone you encounter.',
    careerFieldsHi: 'शिक्षण, चिकित्सा-उपचार, कला-संगीत, लेखन, मनोविज्ञान, वित्त, परामर्श, आध्यात्मिक मार्गदर्शन और अंतर्राष्ट्रीय सेवा कार्य आपके लिए अत्यंत शुभ हैं।',
    careerFieldsEn: 'Education, healing and healthcare, music and creative arts, writing, counseling, finance, and international humanitarian work align deeply with your gifts.',
    businessVsJobHi: 'ज्ञान, उपचार, रचनात्मक सेवा या परामर्श आधारित करियर एवं स्वतंत्र अभ्यास दोनों में आपको मान-सम्मान और आत्मिक संतोष मिलता है।',
    businessVsJobEn: 'You prosper in advisory, educational, healing, or creative professions—either in respected institutions or independent practice.',
    wealthStyleHi: 'द्वितीय भाव (मेष) के स्वामी मंगल और एकादश भाव (मकर) के स्वामी शनि होने से आपका आर्थिक आधार धैर्य, परिश्रम और संपत्ति निवेश से सुदृढ़ होता है। उदारता के साथ-साथ व्यवस्थित वित्तीय बचत करने से जीवन भर सुख-समृद्धि बनी रहती है।',
    wealthStyleEn: 'With Mars ruling your 2nd House and Saturn governing your 11th, financial security builds solidly through initiative, real estate, and disciplined saving. Pairing generosity with clear budgeting ensures lasting abundance.',
    marriageStyleHi: 'सप्तम भाव में कन्या राशि होने से आपका जीवनसाथी व्यावहारिक, सुव्यवस्थित, बुद्धिमान और जीवन के दैनिक कार्यों में आपका श्रेष्ठ पूरक होता है। आपकी संवेदनशीलता और साथी की व्यावहारिकता मिलकर संतुलित व सुखद गृहस्थी रचती है।',
    marriageStyleEn: 'Virgo on the 7th House brings a thoughtful, practical, and attentive spouse who grounds your imaginative spirit. Together, empathy and organization create a peaceful, supportive home.',
    marriageTimingHi: '24 से 29 वर्ष के बीच तथा बुध, गुरु या शुक्र की शुभ दशा में सुखद विवाह के प्रबल योग बनते हैं।',
    marriageTimingEn: 'Favorable marriage timing frequently opens between ages 24 and 29, or during harmonious Mercury, Jupiter, and Venus cycles.',
    constitutionHi: 'जल-सत्व प्रधान प्रकृति होने से आपकी जीवनी-शक्ति शांति, पर्याप्त विश्राम और भावनात्मक संतुलन से प्रबल होती है।',
    constitutionEn: 'Your sensitive water-Jupiter constitution flourishes on tranquility, restorative sleep, and gentle daily rhythm.',
    healthCareHi: 'पैरों, निद्रा, कफ-संतुलन और रोग-प्रतिरोधक क्षमता पर ध्यान दें। हल्का रात्रि भोजन, योग-निद्रा, ध्यान और प्रातःकालीन भ्रमण आपके स्वास्थ्य की श्रेष्ठ रक्षा करेंगे।',
    healthCareEn: 'Nurture restorative sleep, foot care, and immune balance through light dinners, yoga nidra, and gentle morning walks.',
  },
];

function getHouseLord(lagnaIdx: number, houseNum: number): { signIdx: number; lord: PlanetKey } {
  const signIdx = (lagnaIdx + houseNum - 1) % 12;
  return { signIdx, lord: RASHIS[signIdx].lord };
}

function getHousePlacementTheme(houseNum: number): { hi: string; en: string } {
  if ([1, 4, 7, 10].includes(houseNum)) {
    return {
      hi: 'यह केंद्र का बहुत ही मजबूत स्थान है—इसका मतलब यह हुआ कि यह ग्रह आपको जीवन में सीधी, ठोस और सबको दिखाई देने वाली सफलता देने की पूरी क्षमता रखता है',
      en: 'this is a strong angular Kendra placement, meaning this planet gives you direct, visible strength and solid stability in life',
    };
  }
  if ([5, 9].includes(houseNum)) {
    return {
      hi: 'त्रिकोण जैसा अत्यंत शुभ स्थान मिलना अपने आप में पूर्व-पुण्य और ईश्वर-कृपा का सुंदर संकेत है—सही समय पर भाग्य खुद आपका साथ देने आगे आ जाता है',
      en: 'sitting in an auspicious Trikona house is a wonderful sign of past-life grace—fortune tends to open doors for you right when it matters most',
    };
  }
  if ([2, 11].includes(houseNum)) {
    return {
      hi: 'धन और लाभ के भाव से जुड़ा होने के कारण यह ग्रह आपकी मेहनत को सीधी आर्थिक समृद्धि और भौतिक सुख में बदलने में मदद करता है',
      en: 'because it connects directly with wealth and gains, this planet turns your sincere effort into tangible prosperity and comfort',
    };
  }
  if ([3].includes(houseNum)) {
    return {
      hi: 'पराक्रम भाव में बैठकर यह ग्रह बताता है कि आप अपने दम पर, अपने साहस और हुनर के बल पर जीवन में आगे बढ़ने वाले व्यक्ति हैं',
      en: 'placed in the 3rd House of courage, it shows that your biggest breakthroughs come through your own initiative, grit, and communication skills',
    };
  }
  return {
    hi: 'चूँकि यह ग्रह छठे, आठवें या बारहवें भाव में है, इसलिए यह आपको जल्दी नहीं बल्कि धैर्य, अनुभव, सेवा अथवा जन्मस्थान से दूर जुड़कर बहुत परिपक्व और टिकाऊ फल देता है',
    en: 'positioned in a deeper transformative house (6th, 8th, or 12th), it matures with patience—rewarding quiet perseverance, research, service, or distant opportunities',
  };
}

export function generateDetailedLifePredictions(kundali: KundaliResult): LifePredictionSection[] {
  const lagnaIdx = kundali.lagnaRashi.index;
  const profile = LAGNA_PROFILES[lagnaIdx];
  const person = formatPanditName(kundali.name);

  const findPlanet = (key: PlanetKey) => kundali.planets.find((p) => p.key === key)!;

  const lagnaLordKey = kundali.lagnaRashi.lord;
  const lagnaLordPos = findPlanet(lagnaLordKey);
  const lagnaLordMeta = PLANETS[lagnaLordKey];

  const lord2 = getHouseLord(lagnaIdx, 2);
  const lord2Pos = findPlanet(lord2.lord);
  const lord5 = getHouseLord(lagnaIdx, 5);
  const lord5Pos = findPlanet(lord5.lord);
  const lord7 = getHouseLord(lagnaIdx, 7);
  const lord7Pos = findPlanet(lord7.lord);
  const lord10 = getHouseLord(lagnaIdx, 10);
  const lord10Pos = findPlanet(lord10.lord);
  const lord11 = getHouseLord(lagnaIdx, 11);
  const lord11Pos = findPlanet(lord11.lord);

  const moonPos = findPlanet('Mo');
  const venusPos = findPlanet('Ve');
  const jupiterPos = findPlanet('Ju');
  const saturnPos = findPlanet('Sa');

  const lagnaTheme = getHousePlacementTheme(lagnaLordPos.house);
  const tenthTheme = getHousePlacementTheme(lord10Pos.house);
  const wealthTheme = getHousePlacementTheme(lord2Pos.house);
  const marriageTheme = getHousePlacementTheme(lord7Pos.house);

  return [
    {
      id: 'personality',
      titleHi: 'व्यक्तित्व एवं स्वभाव',
      titleEn: 'Personality & Nature',
      subtitleHi: `${kundali.lagnaRashi.hi} लग्न · ${kundali.moonRashi.hi} राशि · ${kundali.moonNakshatra.hi} नक्षत्र`,
      subtitleEn: `${kundali.lagnaRashi.en} Lagna · ${kundali.moonRashi.en} Moon · ${kundali.moonNakshatra.en}`,
      paragraphsHi: [
        `प्रिय ${person.fullHi}, जब हम आपकी जन्म पत्रिका खोलकर देखते हैं, तो सबसे पहले आपका ${kundali.lagnaRashi.hi} लग्न आपके पूरे व्यक्तित्व की कहानी बयां कर देता है। ${kundali.lagnaRashi.lagnaInsightHi} ${profile.personalityExtHi}`,
        `देखिए ${person.firstHi}, आपकी कुंडली के मुख्य स्वामी यानी लग्नेश ${lagnaLordMeta.hi} इस समय ${lagnaLordPos.rashi.hi} राशि में बैठकर ${lagnaLordPos.house}वें भाव को सँभाल रहे हैं। ${lagnaTheme.hi}। यही कारण है कि जीवन में जब भी कोई बड़ा मोड़ आता है, आपका आत्मबल और सही निर्णय लेने की समझ आपको भीड़ से अलग खड़ा कर देती है।`,
        `जहाँ तक आपके मन और दिल की बात है ${person.firstHi}, तो आपका चंद्रमा ${kundali.moonRashi.hi} राशि और ${kundali.moonNakshatra.hi} नक्षत्र (चरण ${kundali.moonPada}) में विराजमान है। ${kundali.moonRashi.moonInsightHi} सच कहूँ तो बाहर से आप जितने संयत और समझदार दिखते हैं, भीतर से उतने ही संवेदनशील और अपनों की परवाह करने वाले इंसान हैं—यही संतुलन आपकी सबसे बड़ी खूबी है।`,
      ],
      paragraphsEn: [
        `Dear ${person.fullEn}, the moment we open your birth chart, your ${kundali.lagnaRashi.en} Lagna speaks warmly about who you are at heart. ${kundali.lagnaRashi.lagnaInsightEn} ${profile.personalityExtEn}`,
        `Looking closely at your chart, ${person.firstEn}, your Lagna Lord ${lagnaLordMeta.en} sits in ${lagnaLordPos.rashi.en} in the ${lagnaLordPos.house}th House—${lagnaTheme.en}. Because of this, whenever life reaches a turning point, your inner confidence and practical judgment naturally set you apart.`,
        `On the emotional side, ${person.firstEn}, your Moon rests in ${kundali.moonRashi.en} within ${kundali.moonNakshatra.en} Nakshatra (Pada ${kundali.moonPada}). ${kundali.moonRashi.moonInsightEn} Put simply, you carry a rare blend of outward composure and deep care for the people you love—and that warmth is your quiet superpower.`,
      ],
    },
    {
      id: 'career',
      titleHi: 'शिक्षा एवं करियर',
      titleEn: 'Education & Career',
      subtitleHi: `पंचमेश ${PLANETS[lord5.lord].hi} (भाव ${lord5Pos.house}) · दशमेश ${PLANETS[lord10.lord].hi} (भाव ${lord10Pos.house})`,
      subtitleEn: `5th Lord ${PLANETS[lord5.lord].en} (H${lord5Pos.house}) · 10th Lord ${PLANETS[lord10.lord].en} (H${lord10Pos.house})`,
      paragraphsHi: [
        `अब बात करते हैं ${person.firstHi}, आपकी शिक्षा, हुनर और करियर की। आपकी कुंडली में विद्या और बुद्धि के पंचम भाव के स्वामी ${PLANETS[lord5.lord].hi} ${lord5Pos.house}वें भाव (${lord5Pos.rashi.hi} राशि) में बैठे हैं—जो दर्शाते हैं कि आप केवल किताबी बातें रटने वाले नहीं, बल्कि चीज़ों को गहराई से समझकर काम में उतारने वाले व्यक्ति हैं। ${profile.careerFieldsHi}`,
        `आपके कर्मस्थान यानी दशम भाव के स्वामी ${PLANETS[lord10.lord].hi} कुंडली के ${lord10Pos.house}वें भाव में विराजमान हैं। ${tenthTheme.hi}। ${profile.businessVsJobHi}`,
        `${person.firstHi}, एक अनुभवी सलाह यही रहेगी कि करियर में असली उछाल और बड़ी पहचान आपको विशेष रूप से ${PLANETS[lord10.lord].hi}, ${lagnaLordMeta.hi} तथा अभी चल रही ${PLANETS[kundali.dasha.currentMahadasha.lord].hi} महादशा के शुभ गोचर में देखने को मिलेगी। बस अपने हुनर को निखारते रहिए और अच्छे लोगों के साथ जुड़कर चलिए—कामयाबी खुद आपके कदम चूमेगी।`,
      ],
      paragraphsEn: [
        `Now let us look at your education and career path, ${person.firstEn}. Your 5th Lord of learning, ${PLANETS[lord5.lord].en}, occupies the ${lord5Pos.house}th House (${lord5Pos.rashi.en}), showing that you learn best when you truly understand how things work in the real world. ${profile.careerFieldsEn}`,
        `Your 10th Lord of profession, ${PLANETS[lord10.lord].en}, is placed in the ${lord10Pos.house}th House—${tenthTheme.en}. ${profile.businessVsJobEn}`,
        `From a practical Pandit's perspective, ${person.firstEn}, your most rewarding career milestones unfold during supportive phases of ${PLANETS[lord10.lord].en}, ${lagnaLordMeta.en}, and your current ${PLANETS[kundali.dasha.currentMahadasha.lord].en} Mahadasha. Keep honing your craft with patience, and steady leadership will naturally come your way.`,
      ],
    },
    {
      id: 'wealth',
      titleHi: 'धन एवं संपत्ति',
      titleEn: 'Wealth & Finance',
      subtitleHi: `धनेश ${PLANETS[lord2.lord].hi} (भाव ${lord2Pos.house}) · लाभेश ${PLANETS[lord11.lord].hi} (भाव ${lord11Pos.house})`,
      subtitleEn: `2nd Lord ${PLANETS[lord2.lord].en} (H${lord2Pos.house}) · 11th Lord ${PLANETS[lord11.lord].en} (H${lord11Pos.house})`,
      paragraphsHi: [
        `जहाँ तक धन, बचत और घर-संपत्ति की बात है ${person.firstHi}, आपकी कुंडली बहुत ही उम्मीद जगाने वाली तस्वीर दिखाती है। ${profile.wealthStyleHi}`,
        `देखिए ${person.firstHi}, आपके धन भाव के स्वामी ${PLANETS[lord2.lord].hi} कुंडली के ${lord2Pos.house}वें भाव (${lord2Pos.rashi.hi} राशि) में हैं—${wealthTheme.hi}। साथ ही, आय और लाभ के एकादशेश ${PLANETS[lord11.lord].hi} ${lord11Pos.house}वें भाव में बैठकर आपकी आमदनी के रास्तों को लगातार गति दे रहे हैं।`,
        `अच्छी बात यह है कि धन और बरकत के कारक देवगुरु बृहस्पति आपकी पत्रिका में ${jupiterPos.house}वें भाव (${jupiterPos.rashi.hi}) में स्थित हैं। ${person.firstHi}, मेरा सीधा सुझाव यही रहेगा कि जल्दी अमीर बनने वाले जोखिम या शॉर्टकट से दूर रहिए; सुरक्षित बचत और भूमि-भवन जैसे ठोस निवेश आपको जीवन में कभी पैसे की तंगी नहीं देखने देंगे।`,
      ],
      paragraphsEn: [
        `Turning to your finances, savings, and property, ${person.firstEn}, your horoscope shows a reassuring picture of steady growth. ${profile.wealthStyleEn}`,
        `Specifically, ${person.firstEn}, your 2nd Lord of wealth ${PLANETS[lord2.lord].en} sits in the ${lord2Pos.house}th House (${lord2Pos.rashi.en})—${wealthTheme.en}. Meanwhile, 11th Lord ${PLANETS[lord11.lord].en} in the ${lord11Pos.house}th House shapes how opportunities and steady income flow into your life.`,
        `With Jupiter, the natural giver of abundance, placed in your ${jupiterPos.house}th House (${jupiterPos.rashi.en}), my warm advice to you, ${person.firstEn}, is simple: steer clear of impulsive speculation and favor patient compounding or solid property investments—they will build lasting peace and family prosperity.`,
      ],
    },
    {
      id: 'marriage',
      titleHi: 'प्रेम एवं वैवाहिक जीवन',
      titleEn: 'Love, Marriage & Family',
      subtitleHi: `सप्तमेश ${PLANETS[lord7.lord].hi} (भाव ${lord7Pos.house}) · शुक्र (भाव ${venusPos.house})`,
      subtitleEn: `7th Lord ${PLANETS[lord7.lord].en} (H${lord7Pos.house}) · Venus (H${venusPos.house})`,
      paragraphsHi: [
        `${person.firstHi}, अब आपके प्रेम, जीवनसाथी और पारिवारिक सुख के विषय में बात करते हैं। ${profile.marriageStyleHi}`,
        `आपकी जन्म पत्रिका में विवाह भाव के स्वामी ${PLANETS[lord7.lord].hi} ${lord7Pos.house}वें भाव (${lord7Pos.rashi.hi} राशि) में विराजमान हैं—${marriageTheme.hi}। वहीं प्रेम और दांपत्य की मिठास देने वाले शुक्र देव ${venusPos.house}वें भाव (${venusPos.rashi.hi}) में बैठकर आपके रिश्तों में अपनापन और स्नेह भर रहे हैं।`,
        `${profile.marriageTimingHi} ${kundali.isManglik ? `${person.firstHi}, चूँकि आपकी लग्न कुंडली में मंगल ${kundali.marsHouse}वें भाव में बैठे हैं, इसलिए विवाह तय करते समय अच्छे से कुंडली मिलान और मंगल संतुलन देख लेना समझदारी रहेगी—बिल्कुल घबराएं नहीं, सही मिलान से दांपत्य जीवन बहुत सुखद चलता है।` : `एक और सुकून देने वाली बात यह है ${person.firstHi} कि आपकी लग्न कुंडली मंगल दोष से पूरी तरह मुक्त है, जो खुशहाल और शांत गृहस्थी के लिए बहुत अच्छा संकेत है।`}`,
      ],
      paragraphsEn: [
        `Now let us speak warmly about love, marriage, and family harmony, ${person.firstEn}. ${profile.marriageStyleEn}`,
        `In your chart, ${person.firstEn}, 7th Lord ${PLANETS[lord7.lord].en} sits in the ${lord7Pos.house}th House (${lord7Pos.rashi.en})—${marriageTheme.en}. Alongside this, Venus in the ${venusPos.house}th House (${venusPos.rashi.en}) brings affection, warmth, and aesthetic comfort into your closest relationships.`,
        `${profile.marriageTimingEn} ${kundali.isManglik ? `Because Mars occupies your ${kundali.marsHouse}th House, ${person.firstEn}, checking Ashtakoot and Manglik compatibility thoughtfully before marriage is wise—nothing to fear, as a well-matched chart brings deep, enduring happiness.` : `Reassuringly, ${person.firstEn}, your Lagna chart is completely free from Manglik Dosha, which naturally supports a peaceful and affectionate married life.`}`,
      ],
    },
    {
      id: 'health',
      titleHi: 'स्वास्थ्य एवं आयु',
      titleEn: 'Health & Well-being',
      subtitleHi: `लग्न तत्व: ${kundali.lagnaRashi.elementHi} · शनि (भाव ${saturnPos.house})`,
      subtitleEn: `Lagna Element: ${kundali.lagnaRashi.elementEn} · Saturn (H${saturnPos.house})`,
      paragraphsHi: [
        `अंत में ${person.firstHi}, आपके स्वास्थ्य और दीर्घायु पर ध्यान देते हैं—क्योंकि हमारे बड़े-बुजुर्ग हमेशा कहते आए हैं कि पहला सुख निरोगी काया ही है। ${profile.constitutionHi} ${profile.healthCareHi}`,
        `आपकी कुंडली में आयु और सहनशक्ति के स्वामी शनि देव ${saturnPos.house}वें भाव (${saturnPos.rashi.hi} राशि) में और मन के स्वामी चंद्रमा ${moonPos.house}वें भाव में हैं। सीधे शब्दों में कहूँ ${person.firstHi}, तो आपका शरीर दवाइयों से ज्यादा आपकी दिनचर्या और मन की शांति से स्वस्थ रहता है—जब मन प्रसन्न होता है, तो आपकी ऊर्जा दोगुनी हो जाती है।`,
        `मेरी यही स्नेहभरी सलाह है ${person.firstHi} कि सुबह समय पर उठना, ताजा और हल्का घर का भोजन करना, रोज़ 20–30 मिनट टहलना या प्राणायाम करना अपनी आदत बना लीजिए। ईश्वर कृपा से आपका स्वास्थ्य और कार्य-ऊर्जा लंबे समय तक आपका भरपूर साथ देंगे।`,
      ],
      paragraphsEn: [
        `Finally, ${person.firstEn}, let us care for your health and longevity—for good health is truly life's greatest blessing. ${profile.constitutionEn} ${profile.healthCareEn}`,
        `With Saturn, the planet of endurance, in your ${saturnPos.house}th House (${saturnPos.rashi.en}) and the Moon in your ${moonPos.house}th House, your vitality responds directly to daily rhythm and emotional peace, ${person.firstEn}. When your mind feels calm, your physical stamina naturally flourishes.`,
        `My affectionate advice to you, ${person.firstEn}, is to keep life simple and rhythmic: wake with the morning light, enjoy fresh home-cooked meals, and set aside 20–30 minutes daily for walking or gentle pranayama. These small habits will guard your wellness for decades to come.`,
      ],
    },
  ];
}
