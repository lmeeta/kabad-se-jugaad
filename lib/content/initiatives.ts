export type InitiativeSummary = {
  slug: string;
  title: string;
  tag: string;
  categoryGroup: "flagship" | "mobility_health" | "seasonal";
  accent: "gold" | "teal" | "pink" | "grass";
  statusBadge: string;
  bgImageSrc: string;
  summary: string;
  highlights: string[];
  howToHelp: string;
  beneficiaries: string;
  ctaLabel: string;
  ctaHref: string;
  statusNote: string;
};

export type SeasonalCalendarItem = {
  season: string;
  months: string;
  title: string;
  detail: string;
  accent: "gold" | "teal" | "pink" | "grass";
};

/** Approved initiative summaries drawn from the Tech4Hope Proposal (Oct 2026); expand with foundation stories (TODO(CONTENT)). */
export const INITIATIVES: readonly InitiativeSummary[] = [
  {
    slug: "kabad-se-jugaad",
    title: "Kabad Se Jugaad",
    tag: "Flagship Initiative",
    categoryGroup: "flagship",
    accent: "gold",
    statusBadge: "Active Year-Round",
    bgImageSrc: "/images/initiatives/kabad-se-jugaad.jpg",
    summary:
      "Collects unused but usable household items — clothes, utensils, furniture, books, toys, plastic goods — sorts, repairs, or upcycles them, and distributes them to people in need.",
    highlights: [
      "4,500+ participating families across Nagpur",
      "350+ tonnes of material collected cumulatively (60+ tonnes/year)",
      "Workshop repair and women-led cloth bag upcycling to reduce single-use plastic",
    ],
    howToHelp: "Donate clothes, books, utensils, furniture, toys, or clean recyclables from home.",
    beneficiaries: "Economically disadvantaged families, ZP schools, and partner NGOs",
    ctaLabel: "Schedule a Household Pickup",
    ctaHref: "/pickup",
    statusNote: "Active year-round across Nagpur",
  },
  {
    slug: "cycle-bank",
    title: "Cycle Bank",
    tag: "Student Mobility",
    categoryGroup: "mobility_health",
    accent: "teal",
    statusBadge: "Active · Open for Cycles",
    bgImageSrc: "/images/initiatives/cycle-bank.jpg",
    summary:
      "Repairs donated bicycles so economically disadvantaged students can commute reliably to school and college.",
    highlights: [
      "Bicycles serviced and safety-checked before handover",
      "Prioritises school-going students in Nagpur and nearby blocks",
    ],
    howToHelp:
      "Donate an outgrown or unused bicycle — even if it needs minor tyre or chain repair.",
    beneficiaries: "Rural & semi-urban school and college students commuting long distances",
    ctaLabel: "Donate a Bicycle",
    ctaHref: "/pickup",
    statusNote: "Active — bicycle donations open",
  },
  {
    slug: "medical-bank",
    title: "Medical Bank",
    tag: "Equipment Lending (Phase 3 Online)",
    categoryGroup: "mobility_health",
    accent: "pink",
    statusBadge: "Setting Up · Contact Open",
    bgImageSrc: "/images/initiatives/medical-bank.jpg",
    summary:
      "A community lending bank for mobility and home-care medical equipment such as wheelchairs, walkers, and hospital beds.",
    highlights: [
      "Currently being set up by Amar Swarup Foundation",
      "Online equipment catalogue and lending tracker launching in Phase 3",
    ],
    howToHelp:
      "Donate gently used wheelchairs, walkers, or home-care beds, or reach out for urgent lending needs.",
    beneficiaries:
      "Recovering patients, senior citizens, and low-income families needing home care",
    ctaLabel: "Enquire About Equipment",
    ctaHref: "/contact",
    statusNote: "Being set up — contact team for urgent equipment enquiries",
  },
  {
    slug: "seasonal-drives",
    title: "Seasonal & Outreach Drives",
    tag: "Community Campaigns",
    categoryGroup: "seasonal",
    accent: "grass",
    statusBadge: "Planned Throughout Year",
    bgImageSrc: "/images/initiatives/seasonal-drives.jpg",
    summary:
      "Targeted relief and outreach drives including Khushiyon Ki Diwali in remote Gadchiroli, winter blankets and sweaters, school uniforms and bags, fire-affected family kits, bird/animal water pots, tree plantation, and blood donation camps.",
    highlights: [
      "Khushiyon Ki Diwali outreach in remote Gadchiroli villages",
      "Winter blanket and sweater distribution across Nagpur",
      "School uniforms, books, and bags before each academic term",
    ],
    howToHelp:
      "Join upcoming weekend drives, donate seasonal items, or volunteer on distribution routes.",
    beneficiaries:
      "Remote Gadchiroli villages, night shelters, ZP students & fire-affected families",
    ctaLabel: "Volunteer for Drives",
    ctaHref: "/volunteer",
    statusNote: "Planned throughout the year",
  },
];

const INITIATIVES_HI: readonly InitiativeSummary[] = [
  {
    slug: "kabad-se-jugaad",
    title: "कबाड़ से जुगाड़",
    tag: "प्रमुख पहल",
    categoryGroup: "flagship",
    accent: "gold",
    statusBadge: "साल भर सक्रिय",
    bgImageSrc: "/images/initiatives/kabad-se-jugaad.jpg",
    summary:
      "अनुपयोगी लेकिन उपयोगी घरेलू सामान — कपड़े, बर्तन, फर्नीचर, किताबें, खिलौने, प्लास्टिक वस्तुएँ — एकत्र करता है, उन्हें सुधारता या अपसाइकल करता है और ज़रूरतमंद लोगों तक पहुँचाता है।",
    highlights: [
      "नागपुर भर में 4,500+ सहयोगी परिवार",
      "कुल 350+ टन सामग्री एकत्रित (60+ टन/वर्ष)",
      "एकल-उपयोग प्लास्टिक कम करने हेतु वर्कशॉप मरम्मत और महिला-नेतृत्व वाली कपड़े के थैले अपसाइक्लिंग",
    ],
    howToHelp: "घर से कपड़े, किताबें, बर्तन, फर्नीचर, खिलौने या स्वच्छ रीसाइकल सामग्री दान करें।",
    beneficiaries: "आर्थिक रूप से कमजोर परिवार, जिला परिषद स्कूल और सहयोगी एनजीओ",
    ctaLabel: "घरेलू पिकअप शेड्यूल करें",
    ctaHref: "/pickup",
    statusNote: "नागपुर भर में साल भर सक्रिय",
  },
  {
    slug: "cycle-bank",
    title: "साइकिल बैंक",
    tag: "छात्र गतिशीलता",
    categoryGroup: "mobility_health",
    accent: "teal",
    statusBadge: "सक्रिय · साइकिल दान खुला",
    bgImageSrc: "/images/initiatives/cycle-bank.jpg",
    summary:
      "दान की गई साइकिलों की मरम्मत करता है ताकि आर्थिक रूप से कमजोर विद्यार्थी नियमित रूप से स्कूल और कॉलेज आ-जा सकें।",
    highlights: [
      "वितरण से पहले हर साइकिल की सर्विसिंग और सुरक्षा जाँच",
      "नागपुर और आसपास के ब्लॉकों के स्कूली विद्यार्थियों को प्राथमिकता",
    ],
    howToHelp:
      "छोटी पड़ चुकी या रखी हुई साइकिल दान करें — भले ही उसमें टायर या चेन की हल्की मरम्मत की ज़रूरत हो।",
    beneficiaries: "लंबी दूरी तय करने वाले ग्रामीण व अर्ध-शहरी स्कूल और कॉलेज विद्यार्थी",
    ctaLabel: "साइकिल दान करें",
    ctaHref: "/pickup",
    statusNote: "सक्रिय — साइकिल दान स्वीकार्य",
  },
  {
    slug: "medical-bank",
    title: "मेडिकल बैंक",
    tag: "उपकरण सेवा (फ़ेज़ 3 ऑनलाइन)",
    categoryGroup: "mobility_health",
    accent: "pink",
    statusBadge: "स्थापनाधीन · संपर्क खुला",
    bgImageSrc: "/images/initiatives/medical-bank.jpg",
    summary: "व्हीलचेयर, वॉकर और अस्पताल बेड जैसे गतिशीलता व घरेलू चिकित्सा उपकरणों के लिए एक सामुदायिक ऋण बैंक।",
    highlights: [
      "अमर स्वरूप फाउंडेशन द्वारा वर्तमान में स्थापित किया जा रहा है",
      "ऑनलाइन उपकरण सूची और ट्रैकर फ़ेज़ 3 में शुरू होगा",
    ],
    howToHelp: "अच्छी स्थिति की व्हीलचेयर, वॉकर या अस्पताल बेड दान करें, अथवा तात्कालिक सहायता हेतु संपर्क करें।",
    beneficiaries: "स्वास्थ्य लाभ ले रहे मरीज़, वरिष्ठ नागरिक और घरेलू देखभाल वाले परिवार",
    ctaLabel: "उपकरण हेतु पूछताछ करें",
    ctaHref: "/contact",
    statusNote: "तैयारी जारी — तात्कालिक उपकरण आवश्यकता हेतु टीम से संपर्क करें",
  },
  {
    slug: "seasonal-drives",
    title: "मौसमी व विशेष outreach अभियान",
    tag: "सामुदायिक अभियान",
    categoryGroup: "seasonal",
    accent: "grass",
    statusBadge: "पूरे वर्ष आयोजित",
    bgImageSrc: "/images/initiatives/seasonal-drives.jpg",
    summary:
      "दूरस्थ गड़चिरोली में 'खुशियों की दिवाली', सर्दियों में कंबल व स्वेटर वितरण, स्कूल यूनिफॉर्म व बैग, अग्नि-प्रभावित परिवार किट, पक्षी/पशु जलपात्र, वृक्षारोपण और रक्तदान शिविर।",
    highlights: [
      "गड़चिरोली के दूरस्थ गाँवों में 'खुशियों की दिवाली' अभियान",
      "नागपुर भर में सर्दियों के कंबल और स्वेटर वितरण",
      "प्रत्येक शैक्षणिक सत्र से पहले स्कूल यूनिफॉर्म, किताबें और बैग वितरण",
    ],
    howToHelp: "आगामी सप्ताहांत अभियानों में शामिल हों, मौसमी सामग्री दान करें या वितरण मार्गों में स्वयंसेवा करें।",
    beneficiaries: "गड़चिरोली के दूरस्थ गाँव, रैन बसेरे, जिला परिषद छात्र व प्रभावित परिवार",
    ctaLabel: "अभियानों हेतु स्वयंसेवक बनें",
    ctaHref: "/volunteer",
    statusNote: "पूरे वर्ष विभिन्न मौसमों में आयोजित",
  },
];

export const SEASONAL_CALENDAR: readonly SeasonalCalendarItem[] = [
  {
    season: "Summer Care",
    months: "Mar – May",
    title: "Bird & Animal Water Pots + Tree Plantation",
    detail:
      "Distributing earthen water bowls across Nagpur neighbourhoods and preparing sapling drives before monsoon.",
    accent: "gold",
  },
  {
    season: "Back to School",
    months: "Jun – Aug",
    title: "School Uniforms, Bags & Book Kits",
    detail:
      "Bundling donated textbooks, notebooks, backpacks, and repaired bicycles ahead of the academic term.",
    accent: "teal",
  },
  {
    season: "Festive Outreach",
    months: "Sep – Nov",
    title: "Khushiyon Ki Diwali (Gadchiroli)",
    detail:
      "Carrying sorted clothes, festive kits, toys, and essentials to remote villages across Gadchiroli.",
    accent: "pink",
  },
  {
    season: "Winter & Relief",
    months: "Dec – Feb",
    title: "Blankets, Sweaters & Fire-Relief Kits",
    detail:
      "Warm blanket drives across Nagpur alongside rapid household starter kits for fire-affected families.",
    accent: "grass",
  },
];

const SEASONAL_CALENDAR_HI: readonly SeasonalCalendarItem[] = [
  {
    season: "ग्रीष्म देखभाल",
    months: "मार्च – मई",
    title: "पक्षी/पशु जलपात्र और वृक्षारोपण",
    detail: "नागपुर के मोहल्लों में मिट्टी के पानी के सकोरे बाँटना और मानसून से पहले पौधारोपण की तैयारी।",
    accent: "gold",
  },
  {
    season: "स्कूल सत्र आरंभ",
    months: "जून – अगस्त",
    title: "स्कूल यूनिफॉर्म, बैग और पुस्तक किट",
    detail: "शैक्षणिक सत्र से पहले दान की गई पाठ्यपुस्तकें, कॉपियाँ, बैग और मरम्मत की गई साइकिलों के किट बनाना।",
    accent: "teal",
  },
  {
    season: "त्योहार राहत",
    months: "सितंबर – नवंबर",
    title: "खुशियों की दिवाली (गड़चिरोली)",
    detail: "गड़चिरोली के दूरस्थ गाँवों तक छँटे हुए कपड़े, त्योहार सामग्री, खिलौने और आवश्यक संसाधन पहुँचाना।",
    accent: "pink",
  },
  {
    season: "शीतकालीन राहत",
    months: "दिसंबर – फरवरी",
    title: "कंबल, स्वेटर और आपातकालीन किट",
    detail: "नागपुर भर में गर्म कंबल अभियान तथा अग्नि-प्रभावित परिवारों के लिए त्वरित घरेलू राहत किट वितरण।",
    accent: "grass",
  },
];

export function getInitiatives(locale: string): readonly InitiativeSummary[] {
  return locale === "hi" ? INITIATIVES_HI : INITIATIVES;
}

export function getSeasonalCalendar(locale: string): readonly SeasonalCalendarItem[] {
  return locale === "hi" ? SEASONAL_CALENDAR_HI : SEASONAL_CALENDAR;
}

/** Finds a single initiative summary by slug. */
export function getInitiativeBySlug(slug: string, locale = "en"): InitiativeSummary | undefined {
  return getInitiatives(locale).find((item) => item.slug === slug);
}
