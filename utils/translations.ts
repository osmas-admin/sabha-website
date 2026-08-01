export type Language = 'en' | 'ta' | 'te' | 'ml' | 'kn';

export interface TranslationStructure {
  nav: {
    home: string;
    about: string;
    guruSmaranam: string;
    seva: string;
    events: string;
    gallery: string;
    volunteer: string;
    contact: string;
    title: string;
    subtitle: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    scheduleBtn: string;
    rootsBtn: string;
  };
  about: {
    tagline: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    tabStory: string;
    tabTimeline: string;
    tabPillars: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    storyQuote: string;
  };
  guruSmaranam: {
    title: string;
    subtitle: string;
    footerText: string;
  };
  impact: {
    mealsValue: string;
    mealsLabel: string;
    yearsValue: string;
    yearsLabel: string;
    waterStatement: string;
    devoteesValue: string;
    devoteesLabel: string;
  };
  sevaDetails: {
    title: string;
    subtitle: string;
    locationTitle: string;
    locationDesc: string;
    locationBadge: string;
    timingsTitle: string;
    timingsDesc: string;
    timingsBadge: string;
    foodTitle: string;
    foodDesc: string;
    foodBadge: string;
    hygieneTitle: string;
    hygieneDesc: string;
    hygieneBadge: string;
  };
  eventsSchedule: {
    tagline: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterOsmas: string;
    filterMandala: string;
    filterMonthly: string;
    thMonth: string;
    thPooja: string;
    thOpening: string;
    thClosing: string;
    osmasBannerTitle: string;
    osmasBannerDates: string;
    osmasBannerDesc: string;
    disclaimer: string;
  };
  gallery: {
    tagline: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    closeHint: string;
  };
  volunteer: {
    cardTitle: string;
    cardDesc: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    datesLabel: string;
    datesPlaceholder: string;
    msgLabel: string;
    msgPlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
    submitAnother: string;
  };
  testimonials: {
    title: string;
  };
  footer: {
    bannerTitle: string;
    bannerSub: string;
    waBtn: string;
    callBtn: string;
    description: string;
    navHeader: string;
    locationHeader: string;
    locationText: string;
    campHeader: string;
    campText: string;
    mapHeader: string;
    mapBtn: string;
    copyright: string;
    motto: string;
    addressHeader: string;
    addressText: string;
    contactPhone: string;
  };
}

export const translations: Record<Language, TranslationStructure> = {
  en: {
    nav: {
      home: 'Home',
      about: 'Our Roots',
      guruSmaranam: 'Guru Smaranam',
      seva: 'The Seva',
      events: 'Events',
      gallery: 'Gallery',
      volunteer: 'Join Seva',
      contact: 'Contact',
      title: 'OM SRI MAHAGANAPATHY ANNADHANA SABHA',
      subtitle: 'SABARIMALA',
    },
    hero: {
      badge: 'Traditional Annadhanam Seva',
      titleLine1: 'Serving Devotees',
      titleLine2: 'Through Annadhanam',
      description: 'OM SRI MAHAGANAPATHY ANNADHANA SABHA provides nutritious, hygienic meals to lakhs of Ayyappa devotees with pure seva bhava at Sabarimala.',
      scheduleBtn: 'View Our Seva Schedule',
      rootsBtn: 'Our Roots',
    },
    about: {
      tagline: 'Our Inspiration & Journey',
      titlePrefix: 'Our Sacred ',
      titleHighlight: 'Roots',
      titleSuffix: ' & Purpose',
      tabStory: 'Sacred Story',
      tabTimeline: '20+ Year Journey',
      tabPillars: 'Pillars of Seva',
      storyTitle: 'Serving Lord Ayyappa Devotees with Devotion and Care.',
      storyP1: 'OM SRI MAHAGANAPATHY ANNADHANA SABHA was established with divine grace to serve Sabarimala pilgrims during the sacred pilgrimage season.',
      storyP2: 'Every year during the Makaravilakku season, our base camp at Periyanavattam serves piping hot, sattvic food and purified herbal drinking water 24/7.',
      storyQuote: '"Manava Seva is Madhava Seva — Feeding a hungry pilgrim is worship unto Lord Ayyappa Himself."',
    },
    guruSmaranam: {
      title: 'Guru Smaranam',
      subtitle: 'Our Annadhanam Seva continues under the divine guidance and eternal blessings of our revered Gurus.',
      footerText: 'Humbly dedicating our service at the lotus feet of our Gurus.',
    },
    impact: {
      mealsValue: '12,000+',
      mealsLabel: 'Daily Hot Meals Served',
      yearsValue: '20+',
      yearsLabel: 'Years of Continuous Seva',
      waterStatement: 'Purified & Herbal Drinking Water Served Annually',
      devoteesValue: '15,000+',
      devoteesLabel: 'Peak Day Pilgrims Served',
    },
    sevaDetails: {
      title: 'Annadhana Seva Details',
      subtitle: 'Pure devotion served as food. Our mission is to ensure no devotee trekking the holy hills goes hungry.',
      locationTitle: 'Location: Periyanavattam',
      locationDesc: 'Situated on the traditional Sabarimala forest route near Karimala foothills.',
      locationBadge: 'Makaravilakku Route',
      timingsTitle: 'Seva Timings',
      timingsDesc: 'Continuous food service provided to accommodate all trekking pilgrims day and night.',
      timingsBadge: 'Breakfast: 7-10am | Lunch: 10am-6pm | Dinner: 7-10pm',
      foodTitle: 'Traditional South Indian Menu',
      foodDesc: 'Hygienically prepared piping hot rice, authentic sambar, herbal rasam, buttermilk, and poriyal.',
      foodBadge: 'Sattvic & Nutritious Meals',
      hygieneTitle: 'Hygiene & Quality Standard',
      hygieneDesc: 'Strict quality control, steam cooking, and filtered drinking water plants installed on site.',
      hygieneBadge: '100% Filtered Water & Steam Cooking',
    },
    eventsSchedule: {
      tagline: 'Sabarimala Temple & Seva Schedule',
      title: 'Temple Opening & Closing Dates 2026–2027',
      subtitle: 'Official schedule for Sabarimala Sree Dharma Sastha Temple and Periyanavattam OSMAS Annadhana Seva.',
      filterAll: 'All Schedules (2026–2027)',
      filterOsmas: 'OSMAS Annadhana Seva',
      filterMandala: 'Mandala & Makaravilakku',
      filterMonthly: 'Monthly Poojas',
      thMonth: 'Month / Season',
      thPooja: 'Pooja / Seva Details',
      thOpening: 'Opening Date',
      thClosing: 'Closing Date',
      osmasBannerTitle: 'Periyanavattam OSMAS Annadhana Seva',
      osmasBannerDates: 'January 10 – January 14 (Makaravilakku Peak Season)',
      osmasBannerDesc: 'Serving hot sattvic meals, drinking water, and rest facilities to pilgrims at Periyanavattam.',
      disclaimer: '* Dates as announced by Travancore Devaswom Board.',
    },
    gallery: {
      tagline: 'Photo Gallery',
      titlePrefix: 'Glimpse of ',
      titleHighlight: 'Seva',
      subtitle: 'Moments of devotion, Annadhanam, and volunteer service at Sabarimala.',
      closeHint: '✨ Click any photo to view in full resolution lightbox.',
    },
    volunteer: {
      cardTitle: 'Join Our Seva Team',
      cardDesc: 'We welcome dedicated devotees to volunteer for kitchen service, crowd coordination, and food distribution.',
      formTitle: 'Volunteer Application',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your full name',
      phoneLabel: 'Mobile / WhatsApp Number',
      phonePlaceholder: '+91 9445675105',
      datesLabel: 'Preferred Volunteer Dates',
      datesPlaceholder: 'e.g., Jan 10 to Jan 14',
      msgLabel: 'Message / Previous Experience',
      msgPlaceholder: 'Tell us briefly about yourself or how you would like to support...',
      submitBtn: 'Submit Application',
      successTitle: 'Swamiye Saranam Ayyappa!',
      successDesc: 'Thank you for registering as a volunteer. Our Seva coordinator will contact you shortly.',
      submitAnother: 'Submit Another Application',
    },
    testimonials: {
      title: 'Devotee Experiences',
    },
    footer: {
      bannerTitle: '"Swamiye Saranam Ayyappa"',
      bannerSub: 'Join hands in the sacred Annadhanam Seva for Sabarimala pilgrims.',
      waBtn: 'WhatsApp Inquiry',
      callBtn: 'Call Us (+91 9445675105)',
      description: 'Om Sri Mahaganapathy Annadhana Sabha has been serving Sabarimala pilgrims with pure devotion for over two decades.',
      navHeader: 'Quick Links',
      locationHeader: 'Registered Sabha Address',
      locationText: 'No - 2G, Pearl Paradise apartment, 28th Street, C Sector, Sivasakthi Nagar, Annanur, Chennai - 600062.',
      campHeader: 'Camp Location',
      campText: 'Periyanavattam Base Camp, Sabarimala Forest Route, Pathanamthitta Dist, Kerala.',
      mapHeader: 'Location Map',
      mapBtn: 'View on Google Maps',
      copyright: '© 2025–2026 Om Sri Mahaganapathy Annadhana Sabha. All rights reserved.',
      motto: '"Manava Seva is Madhava Seva"',
      addressHeader: 'Sabha Address',
      addressText: 'No - 2G, Pearl Paradise apartment, 28th Street, C Sector, Sivasakthi Nagar, Annanur, Chennai - 600062.',
      contactPhone: '+91 9445675105',
    },
  },

  ta: {
    nav: {
      home: 'முகப்பு',
      about: 'எங்கள் வரலாறு',
      guruSmaranam: 'குரு ஸ்மரணம்',
      seva: 'அன்னதான சேவை',
      events: 'நிகழ்ச்சிகள்',
      gallery: 'புகைப்படங்கள்',
      volunteer: 'சேவையில் இணைய',
      contact: 'தொடர்புகொள்ள',
      title: 'ஓம் ஸ்ரீ மஹாகணபதி அன்னதான சபா',
      subtitle: 'சபரிமலை',
    },
    hero: {
      badge: 'பாரம்பரிய அன்னதான சேவை',
      titleLine1: 'பக்தர்களுக்கு அன்னதானம்',
      titleLine2: 'புனித கைங்கர்யம்',
      description: 'ஓம் ஸ்ரீ மஹாகணபதி அன்னதான சபா சபரிமலையில் லட்சக்கணக்கான ஐயப்ப பக்தர்களுக்கு தூய்மையான அன்னதானம் வழங்குகிறது.',
      scheduleBtn: 'சேவை அட்டவணை',
      rootsBtn: 'எங்கள் வரலாறு',
    },
    about: {
      tagline: 'எங்கள் ஆன்மீக பயணம்',
      titlePrefix: 'எங்கள் ஆன்மீக ',
      titleHighlight: 'வேர்கள்',
      titleSuffix: ' & நோக்கம்',
      tabStory: 'புனித கதை',
      tabTimeline: '20+ ஆண்டுகள் பயணம்',
      tabPillars: 'சேவை தூண்கள்',
      storyTitle: 'ஒவ்வொரு உணவிலும் ஐயப்பனின் அருள்.',
      storyP1: 'ஓம் ஸ்ரீ மஹாகணபதி அன்னதான சபா சபரிமலை யாத்திரை காலத்தில் பக்தர்களுக்கு சேவை செய்ய தோற்றுவிக்கப்பட்டது.',
      storyP2: 'ஒவ்வொரு ஆண்டும் மகரவிளக்கு காலத்தில் பெரியநவட்டம் முகாமில் சுடச்சுட சாத்விக உணவும் சுக்கு தண்ணீரும் வழங்கப்படுகிறது.',
      storyQuote: '"மக்கள் சேவையே மகேசன் சேவை — பசியோடு வரும் பக்தனுக்கு உணவளிப்பது ஐயப்பனுக்கே செய்யும் பூஜை."',
    },
    guruSmaranam: {
      title: 'குரு ஸ்மரணம்',
      subtitle: 'எங்கள் அன்னதான சேவை எங்கள் குருமார்களின் ஆசியுடன் தொடர்ந்து நடைபெறுகிறது.',
      footerText: 'எங்கள் குருமார்களின் திருவடிகளில் இந்த சேவையை சமர்ப்பிக்கின்றோம்.',
    },
    impact: {
      mealsValue: '12,000+',
      mealsLabel: 'தினசரி அன்னதானம்',
      yearsValue: '20+',
      yearsLabel: 'ஆண்டுகள் தொடர் சேவை',
      waterStatement: 'ஆண்டுதோறும் சுத்திகரிக்கப்பட்ட & சுக்கு நீர் விநியோகம்',
      devoteesValue: '15,000+',
      devoteesLabel: 'உச்ச நாள் பக்தர்கள்',
    },
    sevaDetails: {
      title: 'அன்னதான சேவை விவரங்கள்',
      subtitle: 'உணவு வடிவில் பக்தி சேவை. எந்த பக்தரும் பசியோடு திரும்பக்கூடாது என்பதே எங்கள் லட்சியம்.',
      locationTitle: 'இடம்: பெரியநவட்டம்',
      locationDesc: 'சபரிமலை கானக பாதையில் கரிமலையின் அடிவாரத்தில் அமைந்துள்ளது.',
      locationBadge: 'மகரவிளக்கு பாதை',
      timingsTitle: 'சேவை நேரங்கள்',
      timingsDesc: 'இரவு பகல் பாராது பக்தர்களுக்கு 24 மணி நேரமும் உணவு வழங்கப்படுகிறது.',
      timingsBadge: 'காலை: 7-10 | மதியம்: 10-6 | இரவு: 7-10',
      foodTitle: 'சுவையான தென்னிந்திய உணவு',
      foodDesc: 'சுத்தமாக தயாரிக்கப்பட்ட சாதம், சாம்பார், ரசம், மோர் மற்றும் பொரியல்.',
      foodBadge: 'சாத்விக உணவுகள்',
      hygieneTitle: 'தூய்மை & தரம்',
      hygieneDesc: 'சமையலறையில் உயர்ந்த சுகாதாரக் கட்டுப்பாடுகள் கடைபிடிக்கப்படுகின்றன.',
      hygieneBadge: '100% சுத்திகரிக்கப்பட்ட நீர்',
    },
    eventsSchedule: {
      tagline: 'சபரிமலை கோயில் & சேவை அட்டவணை',
      title: 'கோயில் நடை திறப்பு & அடைப்பு தேதிகள் 2026–2027',
      subtitle: 'சபரிமலை ஸ்ரீ தர்மசாஸ்தா கோயில் மற்றும் பெரியநவட்டம் OSMAS அன்னதான சேவை அட்டவணை.',
      filterAll: 'அனைத்து அட்டவணை (2026–2027)',
      filterOsmas: 'OSMAS அன்னதான சேவை',
      filterMandala: 'மண்டல & மகரவிளக்கு',
      filterMonthly: 'மாதாந்திர பூஜைகள்',
      thMonth: 'மாதம்',
      thPooja: 'பூஜை / சேவை விவரங்கள்',
      thOpening: 'திறக்கும் தேதி',
      thClosing: 'மூடும் தேதி',
      osmasBannerTitle: 'பெரியநவட்டம் OSMAS அன்னதான சேவை',
      osmasBannerDates: 'ஜனவரி 10 – ஜனவரி 14 (மகரவிளக்கு காலம்)',
      osmasBannerDesc: 'பக்தர்களுக்கு சூடான சாத்விக உணவு, குடிநீர் மற்றும் ஓய்வு வசதி வழங்கப்படுகிறது.',
      disclaimer: '* திருவிதாங்கூர் தேவஸ்வம் போர்டு அறிவிப்பின்படி.',
    },
    gallery: {
      tagline: 'புகைப்படங்கள்',
      titlePrefix: 'சேவை ',
      titleHighlight: 'காட்சிகள்',
      subtitle: 'அன்னதான சேவையின் புனித புகைப்படங்கள்.',
      closeHint: '✨ பெரிதாக பார்க்க புகைப்படத்தில் கிளிக் செய்யவும்.',
    },
    volunteer: {
      cardTitle: 'எங்களுடன் இணையுங்கள்',
      cardDesc: 'ஐயப்ப சேவையில் பங்கெடுக்க விரும்பும் பக்தர்களை அன்புடன் வரவேற்கிறோம்.',
      formTitle: 'தொண்டர் விண்ணப்பம்',
      nameLabel: 'முழு பெயர்',
      namePlaceholder: 'பெயர் உள்ளிடவும்',
      phoneLabel: 'தொலைபேசி / வாட்ஸ்அப்',
      phonePlaceholder: '+91 9445675105',
      datesLabel: 'சேவை செய்ய விரும்பும் தேதிகள்',
      datesPlaceholder: 'எ.கா: ஜனவரி 10 - ஜனவரி 14',
      msgLabel: 'செய்தி / அனுபவம்',
      msgPlaceholder: 'உங்களைப் பற்றி சிறுகுறிப்பு...',
      submitBtn: 'விண்ணப்பிக்கவும்',
      successTitle: 'சுவாமியே சரணம் ஐயப்பா!',
      successDesc: 'தொண்டராக பதிவு செய்தமைக்கு நன்றி. எங்கள் ஒருங்கிணைப்பாளர் உங்களை தொடர்புகொள்வார்.',
      submitAnother: 'மற்றொரு விண்ணப்பம்',
    },
    testimonials: {
      title: 'பக்தர்களின் அனுபவங்கள்',
    },
    footer: {
      bannerTitle: '"சுவாமியே சரணம் ஐயப்பா"',
      bannerSub: 'சபரிமலை பக்தர்களுக்கு அன்னதானம் செய்யும் புனித கைங்கர்யத்தில் இணையுங்கள்.',
      waBtn: 'வாட்ஸ்அப் தொடர்பு',
      callBtn: 'அழைக்க (+91 9445675105)',
      description: 'ஓம் ஸ்ரீ மஹாகணபதி அன்னதான சபா 20 ஆண்டுகளுக்கும் மேலாக பெரியநவட்டம் பகுதியில் ஐயப்ப பக்தர்களுக்கு சேவை செய்து வருகிறது.',
      navHeader: 'இணைப்புகள்',
      locationHeader: 'பதிவு அலுவலக முகவரி',
      locationText: 'No - 2G, Pearl Paradise apartment, 28th Street, C Sector, Sivasakthi Nagar, Annanur, Chennai - 600062.',
      campHeader: 'முகாம் இடம்',
      campText: 'பெரியநவட்டம் பேஸ் கேம்ப், சபரிமலை கானக பாதை, பத்தனம்திட்டா மாவட்டம், கேரளா.',
      mapHeader: 'வரைபடம்',
      mapBtn: 'கூகுள் மேப்பில் பார்க்க',
      copyright: '© 2025–2026 ஓம் ஸ்ரீ மஹாகணபதி அன்னதான சபா. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      motto: '"மக்கள் சேவையே மகேசன் சேவை"',
      addressHeader: 'முகவரி',
      addressText: 'No - 2G, Pearl Paradise apartment, 28th Street, C Sector, Sivasakthi Nagar, Annanur, Chennai - 600062.',
      contactPhone: '+91 9445675105',
    },
  },

  te: {
    nav: {
      home: 'హోమ్',
      about: 'మన చరిత్ర',
      guruSmaranam: 'గురు స్మరణం',
      seva: 'అన్నదాన సేవ',
      events: 'కార్యక్రమాలు',
      gallery: 'గ్యాలరీ',
      volunteer: 'సేవలో చేరండి',
      contact: 'సంప్రదించండి',
      title: 'ఓం శ్రీ మహాగణపతి అన్నదాన సభ',
      subtitle: 'శబరిమల',
    },
    hero: {
      badge: 'సాంప్రదాయ అన్నదాన సేవ',
      titleLine1: 'భక్తులకు అన్నదాన సేవ',
      titleLine2: 'పవిత్ర కైంకర్యం',
      description: 'ఓం శ్రీ మహాగణపతి అన్నదాన సభ శబరిమలలో లక్షలాది మంది అయ్యప్ప భక్తులకు పవిత్ర అన్నదానం అందిస్తుంది.',
      scheduleBtn: 'సేవా సమయపట్టిక',
      rootsBtn: 'మన చరిత్ర',
    },
    about: {
      tagline: 'మన ఆధ్యాత్మిక ప్రయాణం',
      titlePrefix: 'మన ఆధ్యాత్మిక ',
      titleHighlight: 'మూలాలు',
      titleSuffix: ' & లక్ష్యం',
      tabStory: 'పవిత్ర కథ',
      tabTimeline: '20+ సంవత్సరాల ప్రయాణం',
      tabPillars: 'సేవా స్థంభాలు',
      storyTitle: 'ప్రతి భోజనంలో అయ్యప్ప స్వామి అనుగ్రహం.',
      storyP1: 'ఓం శ్రీ మహాగణపతి అన్నదాన సభ ఆధ్యాత్మిక మూలాలు అయ్యప్ప స్వామి ఆశీస్సులు మరియు గణపతి దేవుని కృపతో ప్రారంభమయ్యాయి.',
      storyP2: 'ప్రతి సంవత్సరం మకరవిళక్కు కాలంలో పెరియనవట్టం వద్ద మా అన్నదాన శిబిరం ఏర్పాటు చేయబడుతుంది.',
      storyQuote: '"మానవ సేవే మాధవ సేవ — ఆకలితో ఉన్న భక్తునికి అన్నం పెట్టడం అయ్యప్ప స్వామికి చేసే సేవ వంటిది."',
    },
    guruSmaranam: {
      title: 'గురు స్మరణం',
      subtitle: 'మా అన్నదాన సేవ మా గురువుల ఆశీస్సులతో కొనసాగుతోంది.',
      footerText: 'మా గురువుల పాదపద్మాలకు ఈ సేవను సమర్పిస్తున్నాము.',
    },
    impact: {
      mealsValue: '12,000+',
      mealsLabel: 'రోజువారీ అన్నదానం',
      yearsValue: '20+',
      yearsLabel: 'సంవత్సరాల నిరంతర సేవ',
      waterStatement: 'ఏటా పరిశుద్ధమైన & మూలికా తాగునీటి సరఫరా',
      devoteesValue: '15,000+',
      devoteesLabel: 'గరిష్ట రోజు భక్తులు',
    },
    sevaDetails: {
      title: 'అన్నదాన సేవా వివరాలు',
      subtitle: 'ఆహార రూపంలో పవిత్ర భక్తి. ఏ భక్తుడు ఆకలితో తిరిగి వెళ్ళకూడదనేదే మా లక్ష్యం.',
      locationTitle: 'ప్రాంతం: పెరియనవట్టం',
      locationDesc: 'శబరిమల అటవీ మార్గంలో కరిమల అడుగుభాగంలో ఉంది.',
      locationBadge: 'మకరవిళక్కు మార్గం',
      timingsTitle: 'సేవా సమయాలు',
      timingsDesc: 'యాత్రికుల సౌకర్యార్థం 24 గంటలూ అన్నదాన సేవ అందుబాటులో ఉంటుంది.',
      timingsBadge: 'ఉదయం: 7-10 | మధ్యాహ్నం: 10-6 | రాత్రి: 7-10',
      foodTitle: 'రుచికరమైన దక్షిణ భారత భోజనం',
      foodDesc: 'శుభ్రంగా తయారుచేసిన వేడి వేడి అన్నం, సాంబార్, రసం మరియు మజ్జిగ.',
      foodBadge: 'సాత్విక భోజనం',
      hygieneTitle: 'శుభ్రత & నాణ్యత',
      hygieneDesc: 'వంటశాలలో అత్యున్నత పరిశుభ్రతా ప్రమాణాలు పాటిస్తాము.',
      hygieneBadge: '100% పరిశుద్ధమైన తాగునీరు',
    },
    eventsSchedule: {
      tagline: 'శబరిమల ఆలయం & సేవా సమయపట్టిక',
      title: 'ఆలయం తెరిచే & మూసే తేదీలు 2026–2027',
      subtitle: 'శబరిమల శ్రీ ధర్మశాస్త్ర ఆలయ సమయపట్టిక మరియు పెరియనవట్టం OSMAS అన్నదాన సేవ.',
      filterAll: 'అన్ని సమయపట్టికలు (2026–2027)',
      filterOsmas: 'OSMAS అన్నదాన సేవ',
      filterMandala: 'మండల & మకరవిళక్కు',
      filterMonthly: 'మాస పూజలు',
      thMonth: 'నెలా',
      thPooja: 'పూజ / సేవా వివరాలు',
      thOpening: 'తెరిచే తేదీ',
      thClosing: 'మూసే తేదీ',
      osmasBannerTitle: 'పెరియనవట్టం OSMAS అన్నదాన సేవ',
      osmasBannerDates: 'జనవరి 10 – జనవరి 14 (మకరవిళక్కు సమయం)',
      osmasBannerDesc: 'తీర్థయాటకులకు వేడి సాత్విక భోజనం, తాగునీరు మరియు విశ్రాంతి సౌకర్యం అందించబడుతుంది.',
      disclaimer: '* తిరువితాంకూర్ దేవస్వం బోర్డు అధికారిక ప్రకటన ప్రకారం.',
    },
    gallery: {
      tagline: 'చిత్రాలు',
      titlePrefix: 'సేవా ',
      titleHighlight: 'దృశ్యాలు',
      subtitle: 'అన్నదాన సేవా పవిత్ర చిత్రాలు.',
      closeHint: '✨ పెద్దగా చూడటానికి చిత్రంపై క్లిక్ చేయండి.',
    },
    volunteer: {
      cardTitle: 'మాతో చేరండి',
      cardDesc: 'అయ్యప్ప సేవలో భాగస్వాములు కావడానికి ఆసక్తి ఉన్న భక్తులను స్వాగతిస్తున్నాము.',
      formTitle: 'వాలంటీర్ దరఖాస్తు',
      nameLabel: 'పూర్తి పేరు',
      namePlaceholder: 'పేరు నమోదు చేయండి',
      phoneLabel: 'ఫోన్ / వాట్సాప్',
      phonePlaceholder: '+91 9445675105',
      datesLabel: 'సేవ చేయాలనుకుంటున్న తేదీలు',
      datesPlaceholder: 'ఉదా: జనవరి 10 - జనవరి 14',
      msgLabel: 'సందేశం / అనుభవం',
      msgPlaceholder: 'మీ గురించి క్లుప్తంగా...',
      submitBtn: 'దరఖాస్తు చేయండి',
      successTitle: 'స్వామియే శరణం అయ్యప్ప!',
      successDesc: 'వాలంటీర్‌గా నమోదు చేసుకున్నందుకు ధన్యవాదాలు. మా కోఆర్డినేటర్ మిమ్మల్ని సంప్రదిస్తారు.',
      submitAnother: 'మరొక దరఖాస్తు',
    },
    testimonials: {
      title: 'భక్తుల అనుభవాలు',
    },
    footer: {
      bannerTitle: '"స్వామియే శరణం అయ్యప్ప"',
      bannerSub: 'శబరిమల యాత్రికులకు అన్నదానం చేసే పవిత్ర యజ్ఞంలో భాగస్వాములు కండి.',
      waBtn: 'వాట్సాప్ సంప్రదింపు',
      callBtn: 'కాల్ చేయండి (+91 9445675105)',
      description: 'ఓం శ్రీ మహాగణపతి అన్నదాన సభ 20 ఏళ్లుగా పెరియనవట్టం వద్ద అయ్యప్ప భక్తులకు సేవ చేస్తోంది.',
      navHeader: 'లింకులు',
      locationHeader: 'రిజిస్టర్డ్ కార్యాలయం చిరునామా',
      locationText: 'No - 2G, Pearl Paradise apartment, 28th Street, C Sector, Sivasakthi Nagar, Annanur, Chennai - 600062.',
      campHeader: 'శిబిరం ప్రాంతం',
      campText: 'పెరియనవట్టం బేస్ క్యాంప్, శబరిమల అటవీ మార్గం, పతనంతిట్ట జిల్లా, కేరళ.',
      mapHeader: 'గూగుల్ మ్యాప్',
      mapBtn: 'గూగుల్ మ్యాప్స్ లో చూడండి',
      copyright: '© 2025–2026 ఓం శ్రీ మహాగణపతి అన్నదాన సభ. సర్వ హక్కులూ రక్షించబడ్డాయి.',
      motto: '"మానవ సేవే మాధవ సేవ"',
      addressHeader: 'చిరునామా',
      addressText: 'No - 2G, Pearl Paradise apartment, 28th Street, C Sector, Sivasakthi Nagar, Annanur, Chennai - 600062.',
      contactPhone: '+91 9445675105',
    },
  },

  ml: {
    nav: {
      home: 'ഹോം',
      about: 'ചരിത്രം',
      guruSmaranam: 'ഗുരു സ്മരണം',
      seva: 'അന്നദാന സേവനം',
      events: 'ചടങ്ങുകൾ',
      gallery: 'ചിത്രങ്ങൾ',
      volunteer: 'സേവനത്തിൽ പങ്കാളിയാകൂ',
      contact: 'ബന്ധപ്പെടുക',
      title: 'ഓം ശ്രീ മഹാഗണപതി അന്നദാന സഭ',
      subtitle: 'ശബരിമല',
    },
    hero: {
      badge: 'പാരമ്പര്യ അന്നദാന സേവനം',
      titleLine1: 'ഭക്തജനങ്ങൾക്ക് അന്നദാനം',
      titleLine2: 'പവിത്ര കൈങ്കര്യം',
      description: 'ഓം ശ്രീ മഹാഗണപതി അന്നദാന സഭ ശബരിമലയിൽ ലക്ഷക്കണക്കിന് അയ്യപ്പഭക്തർക്ക് പവിത്രമായ അന്നദാനം നൽകുന്നു.',
      scheduleBtn: 'സേവന സമയവിവരം',
      rootsBtn: 'ചരിത്രം',
    },
    about: {
      tagline: 'ആത്മീയ യാത്ര',
      titlePrefix: 'ആത്മീയ ',
      titleHighlight: 'വേരുകൾ',
      titleSuffix: ' & ലക്ഷ്യം',
      tabStory: 'പവിത്ര കഥ',
      tabTimeline: '20+ വർഷത്തെ സേവനം',
      tabPillars: 'സേവന സ്തംഭങ്ങൾ',
      storyTitle: 'ഓരോ ഭക്ഷണത്തിലും അയ്യപ്പ സ്വാമിയുടെ അനുഗ്രഹം.',
      storyP1: 'ഓം ശ്രീ മഹാഗണപതി അന്നദാന സഭ ശബരിമല തീർത്ഥാടന കാലത്ത് ഭക്തർക്ക് സേവനം ചെയ്യാൻ ആരംഭിച്ചതാണ്.',
      storyP2: 'മകരവിളക്ക് കാലത്ത് പെരിയനവട്ടത്ത് ചൂടുള്ള സാത്വിക ഭക്ഷണവും ചുക്കുവെള്ളവും നൽകുന്നു.',
      storyQuote: '"ജനസേവനം മഹേശ്വര സേവനം — വിശക്കുന്ന ഭക്തന് അന്നം നൽകുന്നത് അയ്യപ്പന് ചെയ്യുന്ന പൂജയാണ്."',
    },
    guruSmaranam: {
      title: 'ഗുരു സ്മരണം',
      subtitle: 'ഞങ്ങളുടെ അന്നദാന സേവനം ഗുരുക്കന്മാരുടെ അനുഗ്രഹത്തോടെ തുടരുന്നു.',
      footerText: 'ഗുരുക്കന്മാരുടെ പാദാരവിന്ദങ്ങളിൽ ഈ സേവനം സമർപ്പിക്കുന്നു.',
    },
    impact: {
      mealsValue: '12,000+',
      mealsLabel: 'ദിനേനയുള്ള അന്നദാനം',
      yearsValue: '20+',
      yearsLabel: 'വർഷത്തെ തുടർച്ചയായ സേവനം',
      waterStatement: 'വിശുദ്ധ കുടിവെള്ള വിതരണം',
      devoteesValue: '15,000+',
      devoteesLabel: 'പരമാവധി ദിന ഭക്തർ',
    },
    sevaDetails: {
      title: 'അന്നദാന സേവന വിവരങ്ങൾ',
      subtitle: 'ആഹാര രൂപത്തിൽ ഭക്തി സേവനം. ഒരു ഭക്തനും വിശപ്പോടെ മടങ്ങരുത് എന്നതാണ് ഞങ്ങളുടെ ലക്ഷ്യം.',
      locationTitle: 'സ്ഥലം: പെരിയനവട്ടം',
      locationDesc: 'ശബരിമല കാനന പാതയിൽ കരിമലയുടെ അടിവാരത്തിൽ.',
      locationBadge: 'മകരവിളക്ക് പാത',
      timingsTitle: 'സേവന സമയം',
      timingsDesc: 'തീർത്ഥാടകർക്കായി 24 മണിക്കൂറും അന്നദാനം ലഭ്യമാണ്.',
      timingsBadge: 'രാവിലെ: 7-10 | ഉച്ചയ്ക്ക്: 10-6 | രാത്രി: 7-10',
      foodTitle: 'രുചികരമായ ദക്ഷിണേന്ത്യൻ ഭക്ഷണം',
      foodDesc: 'ചൂടുള്ള ചോറ്, സാമ്പാർ, രസം, മോര്, തോരൻ.',
      foodBadge: 'സാത്വിക ഭക്ഷണം',
      hygieneTitle: 'ശുചിത്വം & ഗുണനിലവാരം',
      hygieneDesc: 'പാചകപ്പുരയിൽ ഉയർന്ന ശുചിത്വ മാനദണ്ഡങ്ങൾ പാലിക്കുന്നു.',
      hygieneBadge: '100% ശുദ്ധീകരിച്ച കുടിവെള്ളം',
    },
    eventsSchedule: {
      tagline: 'ശബരിമല ക്ഷേത്ര സമയവിവരം',
      title: 'ക്ഷേത്ര നട തുറക്കുന്ന & അടയ്ക്കുന്ന തീയതികൾ 2026–2027',
      subtitle: 'ശബരിമല ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്ര സമയവിവരവും പെരിയനവട്ടം OSMAS അന്നദാന സേവനവും.',
      filterAll: 'എല്ലാ സമയവിവരങ്ങളും (2026–2027)',
      filterOsmas: 'OSMAS അന്നദാന സേവനം',
      filterMandala: 'മണ്ഡല & മകരവിളക്ക്',
      filterMonthly: 'മാസപൂജകൾ',
      thMonth: 'മാസം',
      thPooja: 'പൂജ / സേവന വിവരങ്ങൾ',
      thOpening: 'തുറക്കുന്ന തീയതി',
      thClosing: 'അടയ്ക്കുന്ന തീയതി',
      osmasBannerTitle: 'പെരിയനവട്ടം OSMAS അന്നദാന സേവനം',
      osmasBannerDates: 'ജനുവരി 10 – ജനുവരി 14 (മകരവിളക്ക് സമയം)',
      osmasBannerDesc: 'തീർത്ഥാടകർക്ക് ചൂടുള്ള സാത്വിക ഭക്ഷണവും കുടിവെള്ളവും വിശ്രമ സൌകര്യവും നൽകുന്നു.',
      disclaimer: '* തിരുവിതാംകൂർ ദേവസ്വം ബോർഡ് ഔദ്യോഗിക അറിയിപ്പ് പ്രകാരം.',
    },
    gallery: {
      tagline: 'ചിത്രങ്ങൾ',
      titlePrefix: 'സേവന ',
      titleHighlight: 'ദൃശ്യങ്ങൾ',
      subtitle: 'അന്നദാന സേവനത്തിന്റെ പവിത്ര ചിത്രങ്ങൾ.',
      closeHint: '✨ വലുതായി കാണാൻ ചിത്രത്തിൽ ക്ലിക്ക് ചെയ്യുക.',
    },
    volunteer: {
      cardTitle: 'ഞങ്ങളോടൊപ്പം ചേരൂ',
      cardDesc: 'അയ്യപ്പ സേവനത്തിൽ പങ്കാളികളാകാൻ താല്പര്യമുള്ളവരെ സ്വാഗതം ചെയ്യുന്നു.',
      formTitle: 'വോളന്റിയർ അപേക്ഷ',
      nameLabel: 'പൂർണ്ണ പേര്',
      namePlaceholder: 'പേര് നൽകുക',
      phoneLabel: 'ഫോൺ / വാട്സാപ്പ്',
      phonePlaceholder: '+91 9445675105',
      datesLabel: 'സേവനം ചെയ്യാൻ താല്പര്യമുള്ള തീയതികൾ',
      datesPlaceholder: 'ഉദാ: ജനുവരി 10 - ജനുവരി 14',
      msgLabel: 'സന്ദേശം / പരിചയം',
      msgPlaceholder: 'നിങ്ങളെക്കുറിച്ച് ചുരുക്കത്തിൽ...',
      submitBtn: 'അപേക്ഷിക്കുക',
      successTitle: 'സ്വാമിയേ ശരണം അയ്യപ്പാ!',
      successDesc: 'വോളന്റിയറായി രജിസ്റ്റർ ചെയ്തതിന് നന്ദി. ഞങ്ങളുടെ കോഓർഡിനേറ്റർ നിങ്ങളെ ബന്ധപ്പെടും.',
      submitAnother: 'മറ്റൊരു അപേക്ഷ',
    },
    testimonials: {
      title: 'ഭക്തജന അനുഭവങ്ങൾ',
    },
    footer: {
      bannerTitle: '"സ്വാമിയേ ശരണം അയ്യപ്പാ"',
      bannerSub: 'ശബരിമല ഭക്തർക്ക് അന്നദാനം നൽകുന്ന പവിത്ര സേവനത്തിൽ പങ്കാളികളാകൂ.',
      waBtn: 'വാട്സാപ്പ് ബന്ധപ്പെടുക',
      callBtn: 'വിളിക്കുക (+91 9445675105)',
      description: 'ഓം ശ്രീ മഹാഗണപതി അന്നദാന സഭ 20 വർഷത്തിലധികമായി പെരിയനവട്ടത്ത് അയ്യപ്പഭക്തർക്ക് സേവനം നൽകുന്നു.',
      navHeader: 'ലിങ്കുകൾ',
      locationHeader: 'രജിസ്റ്റർ ചെയ്ത ഓഫീസ് മേൽവിലാസം',
      locationText: 'No - 2G, Pearl Paradise apartment, 28th Street, C Sector, Sivasakthi Nagar, Annanur, Chennai - 600062.',
      campHeader: 'ക്യാമ്പ് സ്ഥലം',
      campText: 'പെരിയനവട്ടം ബേസ് ക്യാമ്പ്, ശബരിമല കാനന പാത, പത്തനംതിട്ട, കേരളം.',
      mapHeader: 'മാപ്പ്',
      mapBtn: 'ഗൂഗിൾ മാപ്പിൽ കാണുക',
      copyright: '© 2025–2026 ഓം ശ്രീ മഹാഗണപതി അന്നദാന സഭ. ഓൾ റൈറ്റ്സ് റിസർവ്ഡ്.',
      motto: '"ജനസേവനം മഹേശ്വര സേവനം"',
      addressHeader: 'മേൽവിലാസം',
      addressText: 'No - 2G, Pearl Paradise apartment, 28th Street, C Sector, Sivasakthi Nagar, Annanur, Chennai - 600062.',
      contactPhone: '+91 9445675105',
    },
  },

  kn: {
    nav: {
      home: 'ಮುಖಪುಟ',
      about: 'ನಮ್ಮ ಇತಿಹಾಸ',
      guruSmaranam: 'ಗುರು ಸ್ಮರಣಂ',
      seva: 'ಅನ್ನದಾನ ಸೇವೆ',
      events: 'ಕಾರ್ಯಕ್ರಮಗಳು',
      gallery: 'ಛಾಯಾಚಿತ್ರಗಳು',
      volunteer: 'ಸೇವೆಯಲ್ಲಿ ಜೋಡಿಸಿ',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
      title: 'ಓಂ ಶ್ರೀ ಮಹಾಗಣಪತಿ ಅನ್ನದಾನ ಸಭಾ',
      subtitle: 'ಶಬರಿಮಲೆ',
    },
    hero: {
      badge: 'ಪಾರಂಪರಿಕ ಅನ್ನದಾನ ಸೇವೆ',
      titleLine1: 'ಭಕ್ತಾದಿಗಳಿಗೆ ಅನ್ನದಾನ',
      titleLine2: 'ಪವಿತ್ರ ಸೇವಾ ಕಾರ್ಯ',
      description: 'ಓಂ ಶ್ರೀ ಮಹಾಗಣಪತಿ ಅನ್ನದಾನ ಸಭಾ ಶಬರಿಮಲೆಯಲ್ಲಿ ಲಕ್ಷಾಂತರ ಅಯ್ಯಪ್ಪ ಭಕ್ತರಿಗೆ ಪವಿತ್ರ ಅನ್ನದಾನ ನೀಡುತ್ತದೆ.',
      scheduleBtn: 'ಸೇವಾ ವೇಳಾಪಟ್ಟಿ',
      rootsBtn: 'ನಮ್ಮ ಇತಿಹಾಸ',
    },
    about: {
      tagline: 'ನಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಪಯಣ',
      titlePrefix: 'ನಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ',
      titleHighlight: 'ಬೇರುಗಳು',
      titleSuffix: ' & ಧ್ಯೇಯ',
      tabStory: 'ಪವಿತ್ರ ಕಥೆ',
      tabTimeline: '20+ ವರ್ಷಗಳ ಪಯಣ',
      tabPillars: 'ಸೇವೆಯ ಸ್ತಂಭಗಳು',
      storyTitle: 'ಪ್ರತಿ ಊಟದಲ್ಲೂ ಸ್ವಾಮಿ ಅಯ್ಯಪ್ಪನ ಅನುಗ್ರಹ.',
      storyP1: 'ಓಂ ಶ್ರೀ ಮಹಾಗಣಪತಿ ಅನ್ನದಾನ ಸಭಾದ ಆಧ್ಯಾತ್ಮಿಕ ಬೇರುಗಳು ಅಯ್ಯಪ್ಪ ಸ್ವಾಮಿಯ ಆಶೀರ್ವಾದದಿಂದ ಆರಂಭಗೊಂಡಿದೆ.',
      storyP2: 'ಪ್ರತಿ ವರ್ಷ ಮಕರವಿಳಕ್ಕು ಕಾಲದಲ್ಲಿ ಪೆರಿಯನವಟ್ಟಂನಲ್ಲಿ ನಮ್ಮ ಅನ್ನದಾನ ಶಿಬಿರವನ್ನು ಆಯೋಜಿಸಲಾಗುತ್ತದೆ.',
      storyQuote: '"ಜನ ಸೇವೆಯೇ ಜನಾರ್ದನ ಸೇವೆ — ಹಸಿಯಾದ ಭಕ್ತನಿಗೆ ಅನ್ನ ನೀಡುವುದು ಅಯ್ಯಪ್ಪ ಸ್ವಾಮಿಗೆ ಮಾಡುವ ಸೇವೆಯಾಗಿದೆ."',
    },
    guruSmaranam: {
      title: 'ಗುರು ಸ್ಮರಣಂ',
      subtitle: 'ನಮ್ಮ ಅನ್ನದಾನ ಸೇವೆಯು ನಮ್ಮ ಗುರುಗಳ ಆಶೀರ್ವಾದದೊಂದಿಗೆ ನಡೆಯುತ್ತಿದೆ.',
      footerText: 'ನಮ್ಮ ಗುರುಗಳ ಚರಣ ಕಮಲಗಳಲ್ಲಿ ಈ ಸೇವೆಯನ್ನು ಸಮರ್ಪಿಸುತ್ತಿದ್ದೇವೆ.',
    },
    impact: {
      mealsValue: '12,000+',
      mealsLabel: 'ದೈನಂದಿನ ಅನ್ನದಾನ',
      yearsValue: '20+',
      yearsLabel: 'ವರ್ಷಗಳ ನಿರಂತರ ಸೇವೆ',
      waterStatement: 'ಪ್ರತಿ ವರ್ಷ ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಕುಡಿಯುವ ನೀರನ್ನು ಪೂರೈಸುತ್ತಿದ್ದೇವೆ',
      devoteesValue: '15,000+',
      devoteesLabel: 'ಗರಿಷ್ಠ ದಿನಗಳ ಭಕ್ತಾದಿಗಳು',
    },
    sevaDetails: {
      title: 'ಅನ್ನದಾನ ಸೇವಾ ವಿವರಗಳು',
      subtitle: 'ಆಹಾರ ರೂಪದಲ್ಲಿ ಪವಿತ್ರ ಭಕ್ತಿ. ಯಾವುದೇ ಭಕ್ತರು ಹಸಿವಿನಿಂದ ಮರಳಬಾರದೆಂಬುದೇ ನಮ್ಮ ಉದ್ದೇಶ.',
      locationTitle: 'ಸ್ಥಳ: ಪೆರಿಯನವಟ್ಟಂ',
      locationDesc: 'ಶಬರಿಮಲೆ ಅರಣ್ಯ ಮಾರ್ಗದಲ್ಲಿ ಕರಿಮಲೆಯ ಪಾದಭಾಗದಲ್ಲಿದೆ.',
      locationBadge: 'ಮಕರವಿಳಕ್ಕು ಮಾರ್ಗ',
      timingsTitle: 'ಸೇವಾ ಸಮಯಗಳು',
      timingsDesc: 'ಭಕ್ತರ ಅನುಕೂಲಕ್ಕಾಗಿ 24 ಗಂಟೆಯೂ ಅನ್ನದಾನ ಸೇವೆ ಲಭ್ಯವಿದೆ.',
      timingsBadge: 'ತಿಂಡಿ: 7-10 | ಊಟ: 10-6 | ರಾತ್ರಿ: 7-10',
      foodTitle: 'ರುಚಿಕರ ದಕ್ಷಿಣ ಭಾರತೀಯ ಊಟ',
      foodDesc: 'ಶುಚಿಯಾಗಿ ತಯಾರಿಸಿದ ಬಿಸಿ ಬಿಸಿ ಅನ್ನ, ಸಾಂಬಾರ್, ರಸಂ ಮತ್ತು ಮಜ್ಜಿಗೆ.',
      foodBadge: 'ಅನ್ನ, ಸಾಂಬಾರ್, ರಸಂ, ಮಜ್ಜಿಗೆ & ಪಲ್ಯ',
      hygieneTitle: 'ಶುಚಿತ್ವ & ಗುಣಮಟ್ಟ',
      hygieneDesc: 'ಪಾಕಶಾಲೆಯಲ್ಲಿ ಅತ್ಯುನ್ನತ ನೈರ್ಮಲ್ಯ ಮಾನದಂಡಗಳನ್ನು ಪಾಲಿಸಲಾಗುತ್ತದೆ.',
      hygieneBadge: 'ಉತ್ತಮ ಆಹಾರ ಗುಣಮಟ್ಟ',
    },
    eventsSchedule: {
      tagline: 'ಶಬರಿಮಲೆ ದೇವಾಲಯ ವೇಳಾಪಟ್ಟಿ',
      title: 'ದೇವಾಲಯ ತೆರೆಯುವ & ಮುಚ್ಚುವ ದಿನಾಂಕಗಳು 2026–2027',
      subtitle: 'ಶಬರಿಮಲೆ ಶ್ರೀ ಧರ್ಮಶಾಸ್ತ್ರ ದೇವಾಲಯದ ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ಪೆರಿಯನವಟ್ಟಂ OSMAS ಅನ್ನದಾನ ಸೇವೆ.',
      filterAll: 'ಎಲ್ಲಾ ವೇಳಾಪಟ್ಟಿ (2026–2027)',
      filterOsmas: 'OSMAS ಅನ್ನದಾನ ಸೇವೆ',
      filterMandala: 'ಮಂಡಲ & ಮಕರವಿಳಕ್ಕು',
      filterMonthly: 'ಮಾಸಿಕ ಪೂಜೆಗಳು',
      thMonth: 'ತಿಂಗಳು',
      thPooja: 'ಪೂಜೆ / ಸೇವಾ ವಿವರಗಳು',
      thOpening: 'ತೆರೆಯುವ ದಿನಾಂಕ',
      thClosing: 'ಮುಚ್ಚುವ ದಿನಾಂಕ',
      osmasBannerTitle: 'ಪೆರಿಯನವಟ್ಟಂ OSMAS ಅನ್ನದಾನ ಸೇವೆ',
      osmasBannerDates: 'ಜನವರಿ 10 – ಜನವರಿ 14 (ಮಕರವಿಳಕ್ಕು ಪವಿತ್ರ ದಿನಗಳು)',
      osmasBannerDesc: 'ಯಾತ್ರಿಕರಿಗೆ ಬಿಸಿ ಬಿಸಿ ಆಹಾರ, ಕುಡಿಯುವ ನೀರು ಮತ್ತು ವಿಶ್ರಾಂತಿ ಸ್ಥಳವನ್ನು ಒದಗಿಸಲಾಗುತ್ತದೆ.',
      disclaimer: '* ತಿರುವಾಂಕೂರು ದೇವಸ್ವಂ ಮಂಡಳಿ ಅಧಿಕೃತ ಪ್ರಕಟಣೆಯಂತೆ.',
    },
    gallery: {
      tagline: 'ಛಾಯಾಚಿತ್ರಗಳು',
      titlePrefix: 'ಸೇವಾ ',
      titleHighlight: 'ದೃಶ್ಯಗಳು',
      subtitle: 'ಅನ್ನದಾನ ಸೇವೆಯ ಪವಿತ್ರ ಛಾಯಾಚಿತ್ರಗಳು.',
      closeHint: '✨ ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಛಾಯಾಚಿತ್ರವನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.',
    },
    volunteer: {
      cardTitle: 'ನಮ್ಮೊಂದಿಗೆ ಸೇರಿಕೊಳ್ಳಿ',
      cardDesc: 'ಅಯ್ಯಪ್ಪ ಸೇವೆಯಲ್ಲಿ ಭಾಗವಹಿಸಲು ಆಸಕ್ತಿ ಇರುವ ಭಕ್ತಾದಿಗಳನ್ನು ಸ್ವಾಗತಿಸುತ್ತೇವೆ.',
      formTitle: 'ಸ್ವಯಂಸೇವಕ ಅರ್ಜಿ',
      nameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
      namePlaceholder: 'ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
      phoneLabel: 'ಮೊಬೈಲ್ / ವಾಟ್ಸಾಪ್',
      phonePlaceholder: '+91 9445675105',
      datesLabel: 'ಸೇವೆ ಸಲ್ಲಿಸಲು ಇಚ್ಛಿಸುವ ದಿನಾಂಕಗಳು',
      datesPlaceholder: 'ಉದಾ: ಜನವರಿ 10 - ಜನವರಿ 14',
      msgLabel: 'ಸಂದೇಶ / ಅನುಭವ',
      msgPlaceholder: 'ನಿಮ್ಮ ಬಗ್ಗೆ ಸಂಕ್ಷಿಪ್ತವಾಗಿ ಬರೆಯಿರಿ...',
      submitBtn: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
      successTitle: 'ಸ್ವಾಮಿಯೇ ಶರಣಂ ಅಯ್ಯಪ್ಪ!',
      successDesc: 'ಸ್ವಯಂಸೇವಕರಾಗಿ ನೋಂದಾಯಿಸಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ನಮ್ಮ ಸಂಯೋಜಕರು ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸಲಿದ್ದಾರೆ.',
      submitAnother: 'ಮತ್ತೊಂದು ಅರ್ಜಿ',
    },
    testimonials: {
      title: 'ಭಕ್ತಾದಿಗಳ ಅನುಭವಗಳು',
    },
    footer: {
      bannerTitle: '"ಸ್ವಾಮಿಯೇ ಶರಣಂ ಅಯ್ಯಪ್ಪ"',
      bannerSub: 'ಶಬರಿಮಲೆ ಯಾತ್ರಿಕರಿಗೆ ಅನ್ನದಾನ ಮಾಡುವ ಪವಿತ್ರ ಕಾರ್ಯದಲ್ಲಿ ಜೊತೆಯಾಗಿ.',
      waBtn: 'ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ',
      callBtn: 'ಕರೆ ಮಾಡಿ (+91 9445675105)',
      description: 'ಓಂ ಶ್ರೀ ಮಹಾಗಣಪತಿ ಅನ್ನದಾನ ಸಭಾ 20 ವರ್ಷಗಳಿಂದ ಪೆರಿಯನವಟ್ಟಂನಲ್ಲಿ ಅಯ್ಯಪ್ಪ ಭಕ್ತರಿಗೆ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತಿದೆ.',
      navHeader: 'ಲಿಂಕ್‌ಗಳು',
      locationHeader: 'ನೋಂದಾಯಿತ ಕಚೇರಿ ವಿಳಾಸ',
      locationText: 'No - 2G, Pearl Paradise apartment, 28th Street, C Sector, Sivasakthi Nagar, Annanur, Chennai - 600062.',
      campHeader: 'ಶಿಬಿರದ ಸ್ಥಳ',
      campText: 'ಪೆರಿಯನವಟ್ಟಂ ಬೇಸ್ ಕ್ಯಾಂಪ್, ಶಬರಿಮಲೆ ಅರಣ್ಯ ಮಾರ್ಗ, ಪತ್ತನಂತಿಟ್ಟ, ಕೇರಳ.',
      mapHeader: 'ನಕ್ಷೆ',
      mapBtn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್‌ನಲ್ಲಿ ನೋಡಿ',
      copyright: '© 2025–2026 ಓಂ ಶ್ರೀ ಮಹಾಗಣಪತಿ ಅನ್ನದಾನ ಸಭಾ. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      motto: '"ಜನ ಸೇವೆಯೇ ಜನಾರ್ದನ ಸೇವೆ"',
      addressHeader: 'ವಿಳಾಸ',
      addressText: 'No - 2G, Pearl Paradise apartment, 28th Street, C Sector, Sivasakthi Nagar, Annanur, Chennai - 600062.',
      contactPhone: '+91 9445675105',
    },
  },
};
