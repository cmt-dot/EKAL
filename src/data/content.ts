import type { FocusArea, NotificationItem, Project, StateImpact, UpdateItem } from '../types';
import { ASSETS } from './translations';

export const IMPACT_COUNTERS = {
  beneficiaries: '14,12,613+',
  villages: '17,951+',
  projects: '309+',
  nutritionalGardens: '22,597+',
  states: '25',
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'digital-literacy',
    title: { en: 'Digital Literacy', hi: 'डिजिटल साक्षरता' },
    description: {
      en: 'Bridging the digital divide in rural areas.',
      hi: 'ग्रामीण क्षेत्रों में डिजिटल दूरी को कम करना।',
    },
    icon: 'laptop',
    tone: 'primary',
    projectsCount: '84',
  },
  {
    id: 'women-empowerment',
    title: { en: 'Women Empowerment', hi: 'महिला सशक्तिकरण' },
    description: {
      en: 'Fostering leadership and independence.',
      hi: 'नेतृत्व और आर्थिक आत्मनिर्भरता को बढ़ावा देना।',
    },
    icon: 'users',
    tone: 'secondary',
    projectsCount: '62',
  },
  {
    id: 'agriculture',
    title: { en: 'Sustainable Agriculture', hi: 'टिकाऊ कृषि' },
    description: {
      en: 'Modern techniques for better yield.',
      hi: 'बेहतर उपज के लिए जैविक व आधुनिक तकनीकें।',
    },
    icon: 'sprout',
    tone: 'primary',
    projectsCount: '71',
  },
  {
    id: 'skill-development',
    title: { en: 'Skill Development', hi: 'कौशल विकास' },
    description: {
      en: 'Vocational training for self-reliance.',
      hi: 'आत्मनिर्भरता के लिए व्यावसायिक प्रशिक्षण।',
    },
    icon: 'wrench',
    tone: 'tertiary',
    projectsCount: '44',
  },
  {
    id: 'health-nutrition',
    title: { en: 'Health & Nutrition', hi: 'स्वास्थ्य और पोषण' },
    description: {
      en: 'Promoting wellness and organic food.',
      hi: 'स्वच्छता और जैविक पोषण को बढ़ावा।',
    },
    icon: 'heart-pulse',
    tone: 'error',
    projectsCount: '29',
  },
  {
    id: 'resource-centers',
    title: { en: 'Rural Entrepreneurship', hi: 'ग्रामीण उद्यमिता' },
    description: {
      en: 'Supporting local business initiatives.',
      hi: 'स्थानीय व्यवसाय और संसाधन केंद्रों को समर्थन।',
    },
    icon: 'store',
    tone: 'secondary',
    projectsCount: '19',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'ekal-on-wheels',
    title: { en: 'Ekal On Wheels', hi: 'एकल ऑन व्हील्स' },
    category: 'digital-literacy',
    categoryLabel: { en: 'Digital Literacy', hi: 'डिजिटल साक्षरता' },
    status: 'active',
    location: { en: 'Multiple States', hi: 'कई राज्य' },
    state: 'Rajasthan',
    description: {
      en: 'Solar-equipped mobile computer buses bringing hands-on digital education directly to remote villages.',
      hi: 'सौर ऊर्जा से सुसज्जित मोबाइल कंप्यूटर बसें दूरदराज के गांवों में व्यावहारिक डिजिटल शिक्षा पहुंचा रही हैं।',
    },
    longDescription: {
      en: 'Each Ekal On Wheels unit carries 12 networked laptops, local-language curriculum modules, and a village-based instructor. Over 2,000 youth and students gain foundational computing, financial literacy, and safe internet skills every quarter without leaving their home clusters.',
      hi: 'प्रत्येक एकल ऑन व्हील्स इकाई में 12 लैपटॉप, स्थानीय भाषा में पाठ्यक्रम और प्रशिक्षित ग्राम प्रशिक्षक होते हैं। हर तिमाही 2,000 से अधिक विद्यार्थी कंप्यूटर और डिजिटल बैंकिंग का कौशल सीखते हैं।',
    },
    beneficiariesCount: 48200,
    beneficiariesLabel: { en: '48,200+ learners', hi: '48,200+ विद्यार्थी' },
    villagesCount: 420,
    avatars: [ASSETS.projectDigitalLiteracy, ASSETS.storyJharkhandArtisan],
    extraCountLabel: '+2k',
    heroImage: ASSETS.projectDigitalLiteracy,
    accentTone: 'tertiary',
    milestones: [
      { en: '18 solar-powered mobile labs operating weekly routes', hi: '18 सौर ऊर्जा संचालित मोबाइल लैब नियमित रूप से सक्रिय' },
      { en: '68% female student enrollment across FY 2025–26', hi: 'वित्त वर्ष 2025–26 में 68% छात्राओं की भागीदारी' },
      { en: 'Local-language digital banking module launched in 5 states', hi: '5 राज्यों में स्थानीय भाषा में डिजिटल बैंकिंग प्रशिक्षण शुरू' },
    ],
    coordinator: 'Rajesh Kumar Sharma',
    startedYear: 2019,
  },
  {
    id: 'wec-up',
    title: {
      en: 'Women Empowerment Center (WEC)',
      hi: 'महिला सशक्तिकरण केंद्र (WEC)',
    },
    category: 'women-empowerment',
    categoryLabel: { en: 'Women Empowerment', hi: 'महिला सशक्तिकरण' },
    status: 'active',
    location: { en: 'Uttar Pradesh', hi: 'उत्तर प्रदेश' },
    state: 'Uttar Pradesh',
    description: {
      en: 'Tailoring, textile design, and micro-enterprise incubation hubs led by rural women collectives.',
      hi: 'ग्रामीण महिला समूहों द्वारा संचालित सिलाई, वस्त्र डिजाइन और लघु उद्यम प्रशिक्षण केंद्र।',
    },
    longDescription: {
      en: 'WEC centers train women across six-month cohorts in garment making, quality control, bookkeeping, and direct market linkage. Graduates form self-help groups that supply schools, clinics, and regional cooperatives, creating steady household income.',
      hi: 'महिला सशक्तिकरण केंद्र छह महीने के प्रशिक्षण के माध्यम से सिलाई, गुणवत्ता जांच, बहीखाता और बाज़ार से जुड़ाव सिखाते हैं। प्रशिक्षित महिलाएं स्वयं सहायता समूह बनाकर नियमित आय अर्जित करती हैं।',
    },
    beneficiariesCount: 18450,
    beneficiariesLabel: { en: '18,450+ women', hi: '18,450+ महिलाएं' },
    villagesCount: 195,
    avatars: [ASSETS.projectWomenSewing],
    extraCountLabel: '+500',
    heroImage: ASSETS.projectWomenSewing,
    accentTone: 'secondary',
    milestones: [
      { en: '520 sewing machines deployed across 26 village clusters', hi: '26 ग्राम समूहों में 520 सिलाई मशीनें वितरित' },
      { en: 'Average monthly income rose from ₹2,400 to ₹6,800', hi: 'औसत मासिक आय ₹2,400 से बढ़कर ₹6,800 हुई' },
      { en: '14 women-led stitching cooperatives registered', hi: '14 महिला संचालित सिलाई सहकारी समितियां पंजीकृत' },
    ],
    coordinator: 'Sunita Devi Verma',
    startedYear: 2020,
  },
  {
    id: 'grc-jharkhand',
    title: {
      en: 'Gramothan Resource Center (GRC)',
      hi: 'ग्रामोत्थान संसाधन केंद्र (GRC)',
    },
    category: 'resource-centers',
    categoryLabel: { en: 'Resource Centers', hi: 'संसाधन केंद्र' },
    status: 'completed',
    location: { en: 'Jharkhand', hi: 'झारखंड' },
    state: 'Jharkhand',
    description: {
      en: 'Integrated village hub combining organic farming demos, artisan tooling, and rural enterprise mentoring.',
      hi: 'जैविक खेती प्रदर्शन, कारीगर उपकरण और ग्रामीण उद्यम मार्गदर्शन का एकीकृत केंद्र।',
    },
    longDescription: {
      en: 'Built with community labor and regional partners in Gumla district, this resource center now operates fully under local gram committee governance. It houses seed banks, vermicompost demo pits, loom workshops, and digital kiosk services.',
      hi: 'गुमला जिले में सामुदायिक भागीदारी से निर्मित यह संसाधन केंद्र अब पूरी तरह स्थानीय ग्राम समिति द्वारा संचालित है। यहां बीज बैंक, केंचुआ खाद इकाई और हस्तकरघा कार्यशाला उपलब्ध है।',
    },
    beneficiariesCount: 9600,
    beneficiariesLabel: { en: '9,600+ residents', hi: '9,600+ निवासी' },
    villagesCount: 84,
    completedNote: { en: 'Successfully Handed Over', hi: 'सफलतापूर्वक हस्तांतरित' },
    heroImage: ASSETS.storyJharkhandArtisan,
    accentTone: 'primary',
    milestones: [
      { en: 'Community committee formally assumed operations in 2025', hi: '2025 में ग्राम समिति ने संचालन की ज़िम्मेदारी संभाली' },
      { en: '38 indigenous seed varieties conserved in the center bank', hi: 'बीज बैंक में 38 देसी बीज किस्में संरक्षित' },
      { en: 'Zero external maintenance funding needed since handover', hi: 'हस्तांतरण के बाद से पूरी तरह आत्मनिर्भर संचालन' },
    ],
    coordinator: 'Maheshwar Oraon',
    startedYear: 2018,
  },
  {
    id: 'poshan-vatika-odisha',
    title: {
      en: 'Nutritional Garden (Poshan Vatika)',
      hi: 'पोषण वाटिका कार्यक्रम',
    },
    category: 'agriculture',
    categoryLabel: { en: 'Sustainable Agriculture', hi: 'टिकाऊ कृषि' },
    status: 'active',
    location: { en: 'Odisha', hi: 'ओडिशा' },
    state: 'Odisha',
    description: {
      en: 'Chemical-free backyard kitchen gardens supplying seasonal vegetables and micronutrients to rural families.',
      hi: 'रसायन-मुक्त घरेलू पोषण वाटिकाएं जो ग्रामीण परिवारों को ताज़ी मौसमी सब्ज़ियां उपलब्ध कराती हैं।',
    },
    longDescription: {
      en: 'Poshan Vatika equips families with multi-layer organic seed kits, drip irrigation guidance, and composting instruction. Each plot grows 10–12 seasonal crops year-round, improving maternal and child nutrition while lowering household grocery expenses.',
      hi: 'पोषण वाटिका के अंतर्गत परिवारों को जैविक बीज किट, टपक सिंचाई और खाद निर्माण का प्रशिक्षण दिया जाता है। प्रत्येक वाटिका से वर्षभर 10–12 मौसमी सब्ज़ियां प्राप्त होती हैं।',
    },
    beneficiariesCount: 22597,
    beneficiariesLabel: { en: '22,597+ households', hi: '22,597+ परिवार' },
    villagesCount: 640,
    progress: 75,
    heroImage: ASSETS.heroHarvestField,
    accentTone: 'primary',
    milestones: [
      { en: '16,950 gardens actively producing across 11 districts', hi: '11 ज़िलों में 16,950 वाटिकाएं सक्रिय उत्पादन में' },
      { en: '42% drop in reported seasonal iron deficiency in children', hi: 'बच्चों में मौसमी आयरन की कमी में 42% सुधार' },
      { en: 'Surplus produce pooled into weekly haat markets', hi: 'अतिरिक्त उपज स्थानीय साप्ताहिक हाट में बेची जाती है' },
    ],
    coordinator: 'Pratima Mohanty',
    startedYear: 2021,
  },
  {
    id: 'kaushal-gram-mp',
    title: {
      en: 'Gramin Kaushal Kendra',
      hi: 'ग्रामीण कौशल केंद्र',
    },
    category: 'skill-development',
    categoryLabel: { en: 'Skill Development', hi: 'कौशल विकास' },
    status: 'active',
    location: { en: 'Madhya Pradesh', hi: 'मध्य प्रदेश' },
    state: 'Madhya Pradesh',
    description: {
      en: 'Hands-on solar maintenance, electrical repair, and plumbing certification for rural youth.',
      hi: 'ग्रामीण युवाओं के लिए सौर ऊर्जा रखरखाव, इलेक्ट्रिकल मरम्मत और प्लंबिंग प्रशिक्षण।',
    },
    longDescription: {
      en: 'Young adults receive 12 weeks of practical workshop training followed by local apprenticeship placement. Graduates support rural solar pump networks and start independent village repair enterprises.',
      hi: 'युवाओं को 12 सप्ताह के व्यावहारिक प्रशिक्षण के बाद स्थानीय प्रशिक्षुता से जोड़ा जाता है। प्रशिक्षित युवा ग्रामीण सौर पंप रखरखाव और मरम्मत केंद्र चलाते हैं।',
    },
    beneficiariesCount: 6400,
    beneficiariesLabel: { en: '6,400+ youth', hi: '6,400+ युवा' },
    villagesCount: 158,
    progress: 62,
    avatars: [ASSETS.projectDigitalLiteracy],
    extraCountLabel: '+340',
    heroImage: ASSETS.projectDigitalLiteracy,
    accentTone: 'tertiary',
    milestones: [
      { en: '1,180 youth placed in solar and rural utility roles', hi: '1,180 युवाओं को सौर और ग्रामीण सेवाओं में रोजगार' },
      { en: '84 micro-repair shops launched by program alumni', hi: 'पूर्व प्रशिक्षुओं द्वारा 84 स्थानीय मरम्मत केंद्र शुरू' },
    ],
    coordinator: 'Vikas Tiwari',
    startedYear: 2022,
  },
  {
    id: 'arogya-seva-assam',
    title: {
      en: 'Arogya & Maternal Wellness Drive',
      hi: 'आरोग्य और मातृ पोषण अभियान',
    },
    category: 'health-nutrition',
    categoryLabel: { en: 'Health & Nutrition', hi: 'स्वास्थ्य और पोषण' },
    status: 'active',
    location: { en: 'Assam', hi: 'असम' },
    state: 'Assam',
    description: {
      en: 'Preventive village health camps, clean water testing, and maternal nutrition workshops.',
      hi: 'ग्रामीण स्वास्थ्य शिविर, स्वच्छ जल परीक्षण और मातृ पोषण कार्यशालाएं।',
    },
    longDescription: {
      en: 'Trained community health ambassadors (Arogya Sevikas) conduct monthly screening camps, hygiene education in primary schools, and nutrition follow-ups linked with local Poshan Vatikas.',
      hi: 'प्रशिक्षित आरोग्य सेविकाएं मासिक स्वास्थ्य जांच शिविर, विद्यालय स्वच्छता जागरूकता और पोषण वाटिकाओं से जुड़ा मार्गदर्शन प्रदान करती हैं।',
    },
    beneficiariesCount: 14800,
    beneficiariesLabel: { en: '14,800+ families', hi: '14,800+ परिवार' },
    villagesCount: 230,
    progress: 84,
    avatars: [ASSETS.projectWomenSewing],
    extraCountLabel: '+800',
    heroImage: ASSETS.heroHarvestField,
    accentTone: 'error',
    milestones: [
      { en: '310 village water sources tested for iron and turbidity', hi: '310 ग्रामीण जल स्रोतों की गुणवत्ता जांच पूर्ण' },
      { en: '92% attendance across monthly maternal nutrition sessions', hi: 'मासिक मातृ पोषण सत्रों में 92% उपस्थिति' },
    ],
    coordinator: 'Ananya Borah',
    startedYear: 2021,
  },
];

export const VILLAGES_GROWTH_DATA = [
  { year: '2020', villages: 1200, beneficiariesK: 140 },
  { year: '2021', villages: 2500, beneficiariesK: 310 },
  { year: '2022', villages: 4800, beneficiariesK: 620 },
  { year: '2023', villages: 7500, beneficiariesK: 1020 },
  { year: '2024', villages: 10000, beneficiariesK: 1412 },
];

export const PROJECT_IMPACT_SPLIT = [
  { key: 'education', name: { en: 'Education', hi: 'शिक्षा' }, value: 45, color: '#006b2b' },
  { key: 'health', name: { en: 'Health', hi: 'स्वास्थ्य' }, value: 20, color: '#f97316' },
  { key: 'agriculture', name: { en: 'Agriculture', hi: 'कृषि' }, value: 25, color: '#fdc75a' },
  { key: 'skills', name: { en: 'Skills', hi: 'कौशल' }, value: 10, color: '#5660ff' },
];

export const STATE_REACH: StateImpact[] = [
  {
    code: 'JH',
    name: { en: 'Jharkhand', hi: 'झारखंड' },
    villages: 3240,
    beneficiaries: 268400,
    activeProjects: 64,
    flagshipProgram: { en: 'Gramothan Resource Centers', hi: 'ग्रामोत्थान संसाधन केंद्र' },
    coverageLevel: 'high',
  },
  {
    code: 'UP',
    name: { en: 'Uttar Pradesh', hi: 'उत्तर प्रदेश' },
    villages: 2980,
    beneficiaries: 245100,
    activeProjects: 58,
    flagshipProgram: { en: 'Women Empowerment Centers', hi: 'महिला सशक्तिकरण केंद्र' },
    coverageLevel: 'high',
  },
  {
    code: 'OD',
    name: { en: 'Odisha', hi: 'ओडिशा' },
    villages: 2410,
    beneficiaries: 196800,
    activeProjects: 49,
    flagshipProgram: { en: 'Poshan Vatika Gardens', hi: 'पोषण वाटिका अभियान' },
    coverageLevel: 'high',
  },
  {
    code: 'RJ',
    name: { en: 'Rajasthan', hi: 'राजस्थान' },
    villages: 2150,
    beneficiaries: 174200,
    activeProjects: 42,
    flagshipProgram: { en: 'Ekal On Wheels Labs', hi: 'एकल ऑन व्हील्स लैब' },
    coverageLevel: 'medium',
  },
  {
    code: 'MP',
    name: { en: 'Madhya Pradesh', hi: 'मध्य प्रदेश' },
    villages: 1890,
    beneficiaries: 152600,
    activeProjects: 37,
    flagshipProgram: { en: 'Gramin Kaushal Kendra', hi: 'ग्रामीण कौशल केंद्र' },
    coverageLevel: 'medium',
  },
  {
    code: 'AS',
    name: { en: 'Assam', hi: 'असम' },
    villages: 1240,
    beneficiaries: 98400,
    activeProjects: 25,
    flagshipProgram: { en: 'Arogya Wellness Drives', hi: 'आरोग्य स्वास्थ्य अभियान' },
    coverageLevel: 'growing',
  },
];

export const UPDATES: UpdateItem[] = [
  {
    id: 'jharkhand-artisans-story',
    type: 'story',
    title: {
      en: 'Empowering Artisans in Jharkhand',
      hi: 'झारखंड में कारीगरों का सशक्तिकरण',
    },
    summary: {
      en: 'How our skills training program transformed a local community of weavers, doubling their income.',
      hi: 'हमारे कौशल प्रशिक्षण कार्यक्रम ने बुनकरों के समुदाय की आय को दोगुना करने में कैसे मदद की।',
    },
    body: [
      {
        en: 'In 2022, forty-two women weavers across three villages in Gumla district depended on seasonal intermediaries who purchased handwoven shawls below cost. Working alongside the Gramothan Resource Center, they formed a shared design studio and learned natural vegetable dyeing, inventory planning, and direct invoicing.',
        hi: '2022 में गुमला जिले के तीन गांवों की 42 महिला बुनकर बिचौलियों पर निर्भर थीं। ग्रामोत्थान संसाधन केंद्र के साथ मिलकर उन्होंने साझा डिजाइन स्टूडियो शुरू किया और प्राकृतिक रंगाई तथा सीधी बिक्री सीखी।',
      },
      {
        en: 'Within eighteen months, the collective replaced single-color production with heritage geometric patterns sought by regional craft fairs and institutional buyers. Average household earnings more than doubled, enabling families to keep children enrolled through senior secondary school.',
        hi: 'अठारह महीनों के भीतर समूह ने पारंपरिक पैटर्न तैयार कर क्षेत्रीय मेलों और संस्थागत खरीदारों से सीधे जुड़ना शुरू किया। परिवारों की औसत आय दोगुनी से अधिक बढ़ी।',
      },
      {
        en: 'Today, senior weavers mentor incoming cohorts from neighboring blocks, ensuring the craft remains economically viable and community-owned.',
        hi: 'आज वरिष्ठ बुनकर आस-पास के गांवों की नई महिलाओं को प्रशिक्षण देकर इस कला को आत्मनिर्भर बनाए हुए हैं।',
      },
    ],
    date: { en: 'March 2026', hi: 'मार्च 2026' },
    readTime: { en: '4 min read', hi: '4 मिनट पढ़ें' },
    region: { en: 'Gumla, Jharkhand', hi: 'गुमला, झारखंड' },
    image: ASSETS.storyJharkhandArtisan,
    author: 'Kavita Munda',
    authorRole: { en: 'Field Correspondent · East Zone', hi: 'क्षेत्रीय संवाददाता · पूर्वी क्षेत्र' },
    impactHighlight: { en: '2.1× average weaver income in 18 months', hi: '18 महीनों में बुनकरों की आय 2.1 गुना बढ़ी' },
  },
  {
    id: 'annual-impact-report-2026',
    type: 'report',
    title: {
      en: 'Annual Impact Ledger 2025–26',
      hi: 'वार्षिक प्रभाव रिपोर्ट 2025–26',
    },
    summary: {
      en: 'Verified data across 17,951 villages, 22,597 nutritional gardens, and 309 running community projects.',
      hi: '17,951 गांवों, 22,597 पोषण वाटिकाओं और 309 सक्रिय परियोजनाओं का प्रमाणित विवरण।',
    },
    body: [
      {
        en: 'Over the past fiscal year, community-led governance expanded to 12 newly transitioned Gramothan Resource Centers while digital literacy labs crossed 120,000 cumulatively trained students.',
        hi: 'पिछले वित्त वर्ष में 12 नए ग्रामोत्थान संसाधन केंद्र स्थानीय समितियों को सौंपे गए और डिजिटल साक्षरता केंद्रों ने 1,20,000 प्रशिक्षित विद्यार्थियों का आंकड़ा पार किया।',
      },
      {
        en: 'Organic farming cohorts trained 15,000+ smallholders in zero-budget natural inputs, reducing chemical fertilizer expenses while strengthening soil moisture retention across drought-prone blocks.',
        hi: 'जैविक खेती प्रशिक्षण के तहत 15,000 से अधिक किसानों ने प्राकृतिक खाद अपनाकर लागत घटाई और मिट्टी की उर्वरता बढ़ाई।',
      },
    ],
    date: { en: 'February 2026', hi: 'फ़रवरी 2026' },
    readTime: { en: '6 min read', hi: '6 मिनट पढ़ें' },
    region: { en: 'National · 25 States', hi: 'राष्ट्रीय · 25 राज्य' },
    image: ASSETS.heroHarvestField,
    author: 'Monitoring & Evaluation Team',
    authorRole: { en: 'Ekal Gramothan Secretariat', hi: 'एकल ग्रामोत्थान सचिवालय' },
    impactHighlight: { en: '14,12,613+ total beneficiaries reached', hi: '14,12,613+ कुल लाभार्थी' },
  },
  {
    id: 'mobile-digital-camp-rajasthan',
    type: 'event',
    title: {
      en: 'Ekal On Wheels Spring Camp',
      hi: 'एकल ऑन व्हील्स वसंत शिविर',
    },
    summary: {
      en: 'Two-week digital literacy and safe banking workshop reaching 14 desert-edge villages in Barmer.',
      hi: 'बाड़मेर के 14 गांवों में डिजिटल साक्षरता और सुरक्षित बैंकिंग पर दो सप्ताह की कार्यशाला।',
    },
    body: [
      {
        en: 'Two newly fitted solar computer buses will rotate across 14 villages in Barmer, pairing school students in morning batches with women self-help groups in afternoon financial literacy clinics.',
        hi: 'दो नई सौर ऊर्जा संचालित कंप्यूटर बसें बाड़मेर के 14 गांवों में सुबह विद्यार्थियों और दोपहर में महिला समूहों को डिजिटल प्रशिक्षण देंगी।',
      },
      {
        en: 'Volunteers comfortable in Hindi or Marwari are invited to support session logistics and basic spreadsheet coaching.',
        hi: 'हिन्दी या मारवाड़ी जानने वाले स्वयंसेवक इस शिविर में प्रशिक्षण सहयोग के लिए जुड़ सकते हैं।',
      },
    ],
    date: { en: 'April 2026', hi: 'अप्रैल 2026' },
    readTime: { en: '2 min read', hi: '2 मिनट पढ़ें' },
    region: { en: 'Barmer, Rajasthan', hi: 'बाड़मेर, राजस्थान' },
    image: ASSETS.projectDigitalLiteracy,
    author: 'Deepak Singh Rathore',
    authorRole: { en: 'Digital Programs Lead', hi: 'डिजिटल कार्यक्रम प्रमुख' },
    impactHighlight: { en: '650 expected participants', hi: '650 संभावित प्रतिभागी' },
  },
  {
    id: 'wec-up-market-showcase',
    type: 'story',
    title: {
      en: 'Rural Tailoring Collective Reaches Lucknow Fair',
      hi: 'ग्रामीण सिलाई समूह की लखनऊ प्रदर्शनी में भागीदारी',
    },
    summary: {
      en: 'Women Empowerment Center trainees fulfilled 1,800 school uniform orders in a single season.',
      hi: 'महिला सशक्तिकरण केंद्र की प्रशिक्षुओं ने एक ही सत्र में 1,800 स्कूल यूनिफॉर्म के ऑर्डर पूरे किए।',
    },
    body: [
      {
        en: 'Coordinating stitching across four neighboring WEC centers in Sitapur, women entrepreneurs pooled fabric procurement to reduce material costs by 18% while meeting institutional quality standards ahead of schedule.',
        hi: 'सीतापुर के चार केंद्रों की महिलाओं ने मिलकर कपड़ा खरीद की जिससे लागत 18% कम हुई और सभी ऑर्डर समय से पहले तैयार हो गए।',
      },
    ],
    date: { en: 'January 2026', hi: 'जनवरी 2026' },
    readTime: { en: '3 min read', hi: '3 मिनट पढ़ें' },
    region: { en: 'Sitapur, Uttar Pradesh', hi: 'सीतापुर, उत्तर प्रदेश' },
    image: ASSETS.projectWomenSewing,
    author: 'Meena Kumari',
    authorRole: { en: 'Cluster Coordinator · UP', hi: 'समूह समन्वयक · उ.प्र.' },
    impactHighlight: { en: '1,800 uniforms delivered on time', hi: '1,800 यूनिफॉर्म समय पर वितरित' },
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: { en: 'Annual Impact Ledger published', hi: 'वार्षिक प्रभाव रिपोर्ट जारी' },
    message: {
      en: 'Explore verified 2025–26 figures across 17,951 villages.',
      hi: '17,951 गांवों के प्रमाणित 2025–26 आंकड़े देखें।',
    },
    time: { en: '2h ago', hi: '2 घंटे पहले' },
    read: false,
    targetTab: 'impact',
  },
  {
    id: 'n2',
    title: { en: 'Poshan Vatika reached 75%', hi: 'पोषण वाटिका 75% पूर्ण' },
    message: {
      en: 'Odisha nutritional gardens crossed 16,950 active households.',
      hi: 'ओडिशा में 16,950 परिवारों में सक्रिय पोषण वाटिकाएं।',
    },
    time: { en: '1d ago', hi: '1 दिन पहले' },
    read: false,
    targetTab: 'projects',
  },
  {
    id: 'n3',
    title: { en: 'Volunteers invited for Barmer camp', hi: 'बाड़मेर शिविर के लिए स्वयंसेवक आमंत्रित' },
    message: {
      en: 'April digital literacy workshops open for Hindi-speaking mentors.',
      hi: 'अप्रैल के डिजिटल साक्षरता शिविर में सहयोग का अवसर।',
    },
    time: { en: '3d ago', hi: '3 दिन पहले' },
    read: true,
    targetTab: 'updates',
  },
];

export const INDIAN_STATES = [
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Gujarat',
  'Jharkhand',
  'Karnataka',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Rajasthan',
  'Tamil Nadu',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];
