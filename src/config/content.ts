/** Editable site text. Bilingual { en, mr }. */
export interface L {
  en: string;
  mr: string;
}

/** Verified library counters. */
export const COUNTERS = [
  { value: 210, suffix: '', label: { en: 'Study desks', mr: 'अभ्यास डेस्क' } },
  { value: 1, suffix: 'K+', label: { en: 'Students guided', mr: 'मार्गदर्शित विद्यार्थी' } },
  { value: 2, suffix: '+', label: { en: 'Years of service', mr: 'वर्षांची सेवा' } },
];

export const TRUST_CHIPS: L[] = [
  { en: '210 Desks', mr: '२१० डेस्क' },
  { en: 'Doctor Ortho Chair', mr: 'डॉक्टर ऑर्थो खुर्ची' },
  { en: '24/7 • Power Backup', mr: '२४/७ • पॉवर बॅकअप' },
  { en: 'Separate Girls Hall', mr: 'मुलींसाठी स्वतंत्र हॉल' },
  { en: '3 Branches in Malegaon', mr: 'मालेगावमध्ये ३ शाखा' },
];

export const ABOUT = {
  story: {
    en: 'Navnirman Abhyasika is a disciplined, distraction-free study library in Malegaon built for students who are serious about their goals — MPSC, UPSC, Police Bharti, Banking, Railway, NEET, JEE and college studies.',
    mr: 'नवनिर्माण अभ्यासिका ही मालेगावमधील शिस्तबद्ध आणि शांत अभ्यासिका आहे — MPSC, UPSC, पोलीस भरती, बँकिंग, रेल्वे, NEET, JEE आणि कॉलेज अभ्यासासाठी गंभीर विद्यार्थ्यांसाठी.',
  } as L,
  mission: {
    en: 'Our mission: give every aspirant a calm, affordable and motivating place to build the habit of daily study.',
    mr: 'आमचे ध्येय: प्रत्येक विद्यार्थ्याला रोजच्या अभ्यासाची सवय लावणारी शांत, परवडणारी आणि प्रेरणादायी जागा देणे.',
  } as L,
  reasons: [
    { icon: 'volume-x', title: { en: 'Silent & focused', mr: 'शांत वातावरण' }, text: { en: 'Strict silence so every hour counts.', mr: 'प्रत्येक तास उपयोगी ठरावा म्हणून कडक शांतता.' } },
    { icon: 'users', title: { en: 'Like-minded peers', mr: 'समविचारी मित्र' }, text: { en: 'Study alongside serious aspirants.', mr: 'गंभीर विद्यार्थ्यांसोबत अभ्यास.' } },
  ],
};

/** Set enabled:false to hide any item. */
export const FACILITIES = [
  { icon: 'volume-x', enabled: true, title: { en: 'Silent environment', mr: 'शांत वातावरण' } },
  { icon: 'wifi', enabled: true, title: { en: 'High-speed Wi-Fi', mr: 'हाय-स्पीड Wi-Fi' } },
  { icon: 'lamp', enabled: true, title: { en: 'Desks with reading light', mr: 'रीडिंग लाईटसह डेस्क' } },
  { icon: 'plug', enabled: true, title: { en: 'Charging points', mr: 'चार्जिंग पॉईंट' } },
  { icon: 'droplets', enabled: true, title: { en: 'RO / Purified Water', mr: 'RO / शुद्ध पिण्याचे पाणी' } },
  { icon: 'cctv', enabled: true, title: { en: 'CCTV security', mr: 'CCTV सुरक्षा' } },
  { icon: 'lock', enabled: true, title: { en: 'Lockers', mr: 'लॉकर' } },
  { icon: 'armchair', enabled: true, title: { en: 'Doctor Ortho Chair', mr: 'डॉक्टर ऑर्थो खुर्ची' } },
  { icon: 'zap', enabled: true, title: { en: 'Electricity power backup', mr: 'विद्युत पॉवर बॅकअप' } },
  { icon: 'clock', enabled: true, title: { en: 'Open 24/7', mr: '२४/७ सुरू' } },
  { icon: 'bath', enabled: true, title: { en: 'Separate Washrooms', mr: 'स्वतंत्र स्वच्छतागृह' } },
  { icon: 'parking', enabled: true, title: { en: 'Parking', mr: 'पार्किंग' } },
];

export const HALLS = [
  { id: 'regular', badge: 'General', title: { en: 'Regular Hall', mr: 'रेग्युलर हॉल' }, sub: { en: 'General', mr: 'सामान्य' }, text: { en: 'Comfortable, silent seating for all general students and college learners.', mr: 'सर्व सामान्य व कॉलेज विद्यार्थ्यांसाठी आरामदायी, शांत आसन व्यवस्था.' }, accent: '#3767C8' },
  { id: 'standard', badge: 'MPSC', title: { en: 'Standard Hall', mr: 'स्टँडर्ड हॉल' }, sub: { en: 'MPSC', mr: 'MPSC' }, text: { en: 'A premium focused hall designed for MPSC and other competitive exam aspirants.', mr: 'MPSC व इतर स्पर्धा परीक्षा विद्यार्थ्यांसाठी खास तयार केलेला हॉल.' }, accent: '#E99A32' },
  { id: 'girls', badge: 'Girls', title: { en: 'Regular Girls Hall', mr: 'रेग्युलर गर्ल्स हॉल' }, sub: { en: 'Separate hall for girls', mr: 'मुलींसाठी स्वतंत्र हॉल' }, text: { en: 'A safe, separate, CCTV-monitored hall so girls can study with complete comfort.', mr: 'मुलींना निश्चिंत अभ्यासासाठी सुरक्षित, स्वतंत्र, CCTV निगराणीखालील हॉल.' }, accent: '#159B68' },
];

/** price: number (₹) or null => "Call for fees". Never invent prices. */
export const PLANS: { id: string; title: L; period: L; price: number | null; popular?: boolean }[] = [
  { id: 'monthly', title: { en: 'Monthly', mr: 'मासिक' }, period: { en: '1 month', mr: '१ महिना' }, price: null },
  { id: 'quarterly', title: { en: 'Quarterly', mr: 'त्रैमासिक' }, period: { en: '3 months', mr: '३ महिने' }, price: null, popular: true },
];

export const PLAN_FEATURES: L[] = [
  { en: 'Reserved desk', mr: 'राखीव डेस्क' },
  { en: 'Wi-Fi & charging', mr: 'Wi-Fi व चार्जिंग' },
  { en: 'Silent hall access', mr: 'शांत हॉल प्रवेश' },
  { en: '24/7 power backup', mr: '२४/७ पॉवर बॅकअप' },
];

/** Gallery: swap the files in /public/gallery with real photos (keep names or edit here). */
export const GALLERY = [
  { src: '/gallery/reception.jpg', alt: 'Navnirman Abhyasika Shakha 2 – Reception & Office', w: 800, h: 600 },
  { src: '/gallery/main-hall.jpg', alt: 'Navnirman Abhyasika Shakha 2 – Main Study Hall', w: 800, h: 640 },
  { src: '/gallery/general-section.jpg', alt: 'Navnirman Abhyasika Shakha 2 – General Study Section', w: 800, h: 640 },
  { src: '/gallery/girls-hall.jpg', alt: 'Navnirman Abhyasika Shakha 2 – Separate Girls Hall', w: 800, h: 640 },
  { src: '/gallery/mpsc-girls-section.jpg', alt: 'Navnirman Abhyasika Shakha 2 – MPSC/UPSC & Girls Section', w: 800, h: 640 },
  { src: '/gallery/reserved-desk.jpg', alt: 'Navnirman Abhyasika Shakha 2 – Reserved Study Desk', w: 800, h: 600 },
  { src: '/gallery/individual-desk.jpg', alt: 'Navnirman Abhyasika Shakha 2 – Individual Study Desk', w: 800, h: 600 },
];

/** Student testimonials. */
export const TESTIMONIALS: { name: string; role: L; text: L }[] = [
  {
    name: 'P. Patil',
    role: { en: 'MPSC Aspirant · Standard Hall', mr: 'MPSC विद्यार्थी · स्टँडर्ड हॉल' },
    text: {
      en: 'The silence and discipline here help me stay focused for long daily study hours without distractions.',
      mr: 'येथील शांतता आणि शिस्तीमुळे कोणताही व्यत्यय न येता रोज दीर्घकाळ एकाग्र अभ्यास करता येतो.',
    },
  },
  {
    name: 'S. Deshmukh',
    role: { en: 'Girls Hall Member · Shakha 2', mr: 'मुलींचा स्वतंत्र हॉल · शाखा २' },
    text: {
      en: 'The separate girls hall is safe, well-lit, and CCTV monitored. My family feels completely relaxed.',
      mr: 'मुलींसाठी स्वतंत्र हॉल सुरक्षित, स्वच्छ आणि CCTV निगराणीखाली आहे. पालक पूर्णपणे निश्चिंत असतात.',
    },
  },
  {
    name: 'R. Jadhav',
    role: { en: 'Police Bharti · Regular Hall', mr: 'पोलीस भरती · रेग्युलर हॉल' },
    text: {
      en: 'Fixed desk, Dr. Ortho chairs, separate study light, and 24/7 electricity power backup keep my preparation consistent.',
      mr: 'फिक्स डेस्क, डॉ. ऑर्थो खुर्च्या, स्वतंत्र स्टडी लाईट आणि २४/७ विद्युत पॉवर बॅकअपमुळे अभ्यास सुरळीत राहतो.',
    },
  },
];

export const FAQS: { q: L; a: L }[] = [
  { q: { en: 'What are the timings?', mr: 'वेळ काय आहे?' }, a: { en: 'All 3 branches are open 24/7 (confirm on call as timings may be updated).', mr: 'तिन्ही शाखा २४/७ खुल्या आहेत (वेळेत बदल असू शकतो, कृपया फोनवर खात्री करा).' } },
  { q: { en: 'How do I take admission?', mr: 'प्रवेश कसा घ्यावा?' }, a: { en: 'Call or WhatsApp us, visit a branch, choose a hall and plan, and your desk is reserved.', mr: 'आम्हाला कॉल/WhatsApp करा, शाखेला भेट द्या, हॉल व प्लॅन निवडा — तुमचा डेस्क राखीव होईल.' } },
  { q: { en: 'Which documents are needed?', mr: 'कोणती कागदपत्रे लागतात?' }, a: { en: 'Usually a photo ID and a passport-size photo. Please confirm with the branch.', mr: 'साधारणपणे ओळखपत्र आणि पासपोर्ट फोटो. कृपया शाखेत खात्री करा.' } },
  { q: { en: 'Is the girls hall safe?', mr: 'गर्ल्स हॉल सुरक्षित आहे का?' }, a: { en: 'Yes. It is a separate hall with CCTV monitoring.', mr: 'होय. हा स्वतंत्र हॉल असून CCTV निगराणी आहे.' } },
  { q: { en: 'What are the fees?', mr: 'फी किती आहे?' }, a: { en: 'Regular & Girls Hall: ₹600/month (Normal Desk) and ₹700/month (Premium Desk with locker). MPSC/UPSC Section: ₹650/month (Normal Desk) and ₹750/month (Premium Desk with locker). Quarterly plans are also available.', mr: 'रेग्युलर व गर्ल्स हॉल: ₹६००/महिना (नॉर्मल डेस्क) आणि ₹७००/महिना (लॉकरसह प्रीमियम डेस्क). MPSC/UPSC विभाग: ₹६५०/महिना (नॉर्मल डेस्क) आणि ₹७५०/महिना (लॉकरसह प्रीमियम डेस्क). त्रैमासिक प्लॅन देखील उपलब्ध आहेत.' } },
  { q: { en: 'Is there a trial day?', mr: 'ट्रायल दिवस मिळतो का?' }, a: { en: 'Please ask at the branch — we will be happy to arrange a visit.', mr: 'कृपया शाखेत विचारा — भेटीची व्यवस्था करण्यात आम्हाला आनंद होईल.' } },
];

/** New-design copy. Edit freely. */
export const HERO_TEXT = {
  badge: { en: 'Your Success, Our Priority', mr: 'तुमचे यश, आमचे प्राधान्य' } as L,
  line: { en: 'Silent Environment  •  Right Guidance  •  Bright Future', mr: 'शांत वातावरण  •  योग्य मार्गदर्शन  •  उज्ज्वल भविष्य' } as L,
  desc: { en: 'A perfect study space for students, with comfortable seating, modern facilities and a peaceful environment.', mr: 'विद्यार्थ्यांसाठी आरामदायी बैठक व्यवस्था, आधुनिक सुविधा आणि शांत वातावरण असलेली उत्तम अभ्यासिका.' } as L,
  quote: 'Dream Big,\nStudy Hard,\nAchieve More…',
  location: { en: 'Our Location', mr: 'आमचे ठिकाण' } as L,
};

export const STRIP: { icon: string; title: L; sub: L }[] = [
  { icon: 'users', title: { en: '210', mr: '२१०' }, sub: { en: 'Study Desks', mr: 'अभ्यास डेस्क' } },
  { icon: 'building', title: { en: '3', mr: '३' }, sub: { en: 'Branches', mr: 'शाखा' } },
  { icon: 'wifi', title: { en: 'High Speed', mr: 'हाय स्पीड' }, sub: { en: 'Wi-Fi', mr: 'Wi-Fi' } },
  { icon: 'cctv', title: { en: 'CCTV', mr: 'CCTV' }, sub: { en: 'Surveillance', mr: 'निगराणी' } },
  { icon: 'armchair', title: { en: 'Dr. Ortho', mr: 'डॉ. ऑर्थो' }, sub: { en: 'Chairs', mr: 'खुर्च्या' } },
  { icon: 'clock', title: { en: '24/7', mr: '२४/७' }, sub: { en: 'Open', mr: 'सुरू' } },
];

export const STRIP_EXTRA: { icon: string; title: L; sub: L }[] = [
  { icon: 'shield-check', title: { en: 'Separate Girls', mr: 'मुलींसाठी स्वतंत्र' }, sub: { en: 'Section', mr: 'विभाग' } },
  { icon: 'graduation-cap', title: { en: 'MPSC / UPSC', mr: 'MPSC / UPSC' }, sub: { en: 'Section', mr: 'विभाग' } },
  { icon: 'book-open', title: { en: 'Reserve / Fix', mr: 'राखीव / फिक्स' }, sub: { en: 'Desk', mr: 'डेस्क' } },
  { icon: 'zap', title: { en: 'Electricity', mr: 'विद्युत' }, sub: { en: 'Power Backup', mr: 'पॉवर बॅकअप' } },
];

export const WHY_POINTS: L[] = [
  { en: 'Silent, distraction-free environment', mr: 'शांत, व्यत्यय-मुक्त वातावरण' },
  { en: 'Comfortable desks with reading light', mr: 'रीडिंग लाईटसह आरामदायी डेस्क' },
  { en: 'Separate, safe hall for girls', mr: 'मुलींसाठी स्वतंत्र, सुरक्षित हॉल' },
  { en: 'Halls for MPSC/UPSC students', mr: 'MPSC/UPSC विद्यार्थ्यांसाठी हॉल' },
  { en: '24/7 open with electricity power backup', mr: '२४/७ सुरू व अखंड विद्युत पॉवर बॅकअप' },
];

export const UI2 = {
  newAdmission: { en: 'New Admission', mr: 'नवीन प्रवेश' } as L,
  studentsSay: { en: 'What Our Students Say', mr: 'आमचे विद्यार्थी काय म्हणतात' } as L,
  studentsSub: { en: 'Real Experiences. Real Success.', mr: 'खरे अनुभव. खरे यश.' } as L,
  contactUs: { en: 'Contact Us', mr: 'संपर्क करा' } as L,
  contactSub: { en: 'Get in Touch with Us', mr: 'आमच्याशी संपर्क साधा' } as L,
  chatWa: { en: 'Chat on WhatsApp', mr: 'WhatsApp वर चॅट करा' } as L,
  viewMaps: { en: 'View on Google Maps', mr: 'Google Maps वर पहा' } as L,
  why: { en: 'Why Choose Us?', mr: 'आम्हाला का निवडावे?' } as L,
  whyText: { en: 'At Navnirman Abhyasika we give you a calm, focused place to build the habit of daily study and reach your goals.', mr: 'नवनिर्माण अभ्यासिकेत रोजच्या अभ्यासाची सवय लावणारी शांत, एकाग्र जागा मिळते — तुमच्या ध्येयासाठी.' } as L,
  knowMore: { en: 'Know More', mr: 'अधिक जाणून घ्या' } as L,
  gallery: { en: 'Our Gallery', mr: 'आमची गॅलरी' } as L,
  gallerySub: { en: 'See Our Study Center', mr: 'आमचे अभ्यास केंद्र पहा' } as L,
  viewAll: { en: 'View All', mr: 'सर्व पहा' } as L,
  seatTitle: { en: 'Seat Availability', mr: 'सीट उपलब्धता' } as L,
  seatTotal: { en: 'Total desks', mr: 'एकूण डेस्क' } as L,
  seatHalls: { en: 'Halls', mr: 'हॉल' } as L,
  seatBranches: { en: 'Branches', mr: 'शाखा' } as L,
  seatBtn: { en: 'Check seats on WhatsApp', mr: 'WhatsApp वर सीट विचारा' } as L,
  enrollTitle: { en: 'Ready to Enroll?', mr: 'प्रवेश घेण्यास तयार?' } as L,
  enrollText: { en: 'Fill the form and book your seat today!', mr: 'फॉर्म भरा आणि आजच तुमची सीट बुक करा!' } as L,
  enrollBtn: { en: 'Online Enrollment', mr: 'ऑनलाइन नोंदणी' } as L,
  enrollNow: { en: 'Enroll Now', mr: 'प्रवेश घ्या' } as L,
  sendMsg: { en: 'Send Message', mr: 'संदेश पाठवा' } as L,
};

export const FACILITY_DESC: Record<string, L> = {
  'volume-x': { en: 'Strict silence for deep, focused study', mr: 'एकाग्र अभ्यासासाठी कडक शांतता' },
  wifi: { en: 'Fast internet for online classes and research', mr: 'ऑनलाइन अभ्यासासाठी वेगवान इंटरनेट' },
  lamp: { en: 'A personal reading light at every desk', mr: 'प्रत्येक डेस्कवर स्वतंत्र रीडिंग लाईट' },
  plug: { en: 'Power sockets for your laptop and phone', mr: 'लॅपटॉप व मोबाईलसाठी चार्जिंग सोय' },
  droplets: { en: 'Clean RO purified drinking water available', mr: 'स्वच्छ RO शुद्ध पिण्याचे पाणी उपलब्ध' },
  cctv: { en: 'Camera monitored for everyone’s safety', mr: 'सर्वांच्या सुरक्षेसाठी कॅमेरा निगराणी' },
  lock: { en: 'Keep your books and belongings safe', mr: 'पुस्तके व वस्तू सुरक्षित ठेवा' },
  armchair: { en: 'Ergonomic Doctor Ortho Chairs for long study comfort', mr: 'दीर्घ अभ्यासाच्या आरामासाठी डॉक्टर ऑर्थो खुर्च्या' },
  zap: { en: 'Uninterrupted electricity power backup 24/7', mr: '२४/७ अखंड विद्युत पॉवर बॅकअप' },
  clock: { en: 'Open 24/7 — study at your own pace', mr: '२४/७ सुरू — तुमच्या सोयीनुसार अभ्यास करा' },
  bath: { en: 'For ladies and gents', mr: 'महिला आणि पुरुषांसाठी स्वतंत्र' },
  parking: { en: 'Space to park your vehicle', mr: 'वाहन उभे करण्यासाठी जागा' },
};
