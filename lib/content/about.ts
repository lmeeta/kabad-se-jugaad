export type AboutValuePillar = {
  key: "transparency" | "dignity" | "livelihoods";
  title: string;
  description: string;
  accent: "gold" | "pink" | "teal";
};

export type AboutMilestone = {
  period: string;
  title: string;
  detail: string;
  badge: string;
};

export type AboutImpactStat = {
  value: string;
  label: string;
  hint: string;
  accent: "gold" | "pink" | "teal" | "grass";
};

export type AboutSupporterItem = {
  name: string;
  role: string;
};

export const ABOUT_IMPACT_STATS: readonly AboutImpactStat[] = [
  {
    value: "350+ t",
    label: "Material Collected",
    hint: "Diverted from Nagpur landfills since COVID-19",
    accent: "grass",
  },
  {
    value: "4,500+",
    label: "Donor Families",
    hint: "Active households across Nagpur wards",
    accent: "gold",
  },
  {
    value: "~5,000",
    label: "People Helped",
    hint: "Families, ZP students & Gadchiroli outreach",
    accent: "pink",
  },
  {
    value: "60+ t/yr",
    label: "Annual Run-Rate",
    hint: "Continuous collection, repair & upcycling",
    accent: "teal",
  },
];

export const ABOUT_VISION_STATEMENT =
  "To build a zero-landfill city culture in Nagpur where every unused household item is transformed into dignity, learning tools, and sustainable community resilience.";

export const ABOUT_MISSION_POINTS: readonly string[] = [
  "Provide free, reliable doorstep pickup across Nagpur neighbourhoods for reusable household goods.",
  "Repair bicycles, furniture, and small appliances at local workshops instead of discarding them.",
  "Empower women artisans to stitch worn cotton textiles into durable cloth tote bags replacing single-use plastic.",
  "Deliver essential kits directly to economically disadvantaged families, ZP schools, and remote Gadchiroli villages.",
  "Publish every kilogram collected and beneficiary reached openly on a verified public impact dashboard.",
];

export const ABOUT_CORE_VALUES: readonly AboutValuePillar[] = [
  {
    key: "transparency",
    title: "Radical Transparency",
    description:
      "Every collection batch is weighed at the workshop and separated cleanly between historical baseline registers and live daily logs.",
    accent: "teal",
  },
  {
    key: "dignity",
    title: "Dignity First",
    description:
      "Beneficiaries never receive broken clutter. Items are cleaned, stitched, tested, or repaired before reaching any family or student.",
    accent: "pink",
  },
  {
    key: "livelihoods",
    title: "Circular Livelihoods",
    description:
      "Local bicycle mechanics, carpenters, and women tailoring groups bring worn goods back to life while strengthening neighbourhood skills.",
    accent: "gold",
  },
];

export const ABOUT_MILESTONES: readonly AboutMilestone[] = [
  {
    period: "2020 · COVID-19",
    title: "Grassroots Relief Beginnings",
    detail:
      "Started connecting surplus household essentials from Nagpur homes to families facing acute lockdown hardship.",
    badge: "Origin",
  },
  {
    period: "1 Aug 2023",
    title: "Registered Public Trust",
    detail:
      "Formalised as Amar Swarup Foundation Nagpur under the Mumbai Public Trusts Act, 1950 — Reg. No. F-0037667(NGP).",
    badge: "Milestone",
  },
  {
    period: "2024 – 2025",
    title: "Cycle Bank & Gadchiroli Drives",
    detail:
      "Expanded beyond household goods into repaired student bicycles, Khushiyon Ki Diwali village outreach, and cloth bag upcycling.",
    badge: "Expansion",
  },
  {
    period: "Oct 2026+",
    title: "Digital Public Impact Ledger",
    detail:
      "Crossed 350+ tonnes collected from 4,500+ families and launched open public impact tracking alongside Medical Bank planning.",
    badge: "Present",
  },
];

export const ABOUT_SUPPORTERS: readonly AboutSupporterItem[] = [
  {
    name: "TCS",
    role: "Employee volunteering & corporate collection drives",
  },
  {
    name: "Mahindra",
    role: "Institutional community & mobility support",
  },
  {
    name: "Nagpur Municipal Corporation (NMC)",
    role: "Civic waste-diversion alignment & awareness",
  },
  {
    name: "Partner NGOs & Colleges",
    role: "Campus youth drives & last-mile Gadchiroli outreach",
  },
];

export function getAboutContent(locale: string) {
  if (locale !== "hi") {
    return {
      eyebrow: "Registered Public Trust · Nagpur",
      originBadge: "Our Origin & Purpose",
      originTitle: "From COVID-19 neighbourhood relief to Nagpur's circular reuse movement",
      stats: ABOUT_IMPACT_STATS,
      hubTag: "Amar Swarup Foundation",
      hubTitle: "Powered by Nagpur Citizens & Volunteers",
      viewImpact: "View Impact",
      visionBadge: "Our Vision",
      visionStatement: ABOUT_VISION_STATEMENT,
      visionFoot:
        "Every cycle repaired for a student, every torn curtain stitched into a tote bag, and every household item weighed transparently moves Nagpur closer to a dignified, waste-free future.",
      visionPills: ["Zero-Landfill Mindset", "Student Mobility", "Public Accountability"],
      missionBadge: "Our Mission",
      missionTitle: "How we turn everyday clutter into measurable social good",
      missionPoints: ABOUT_MISSION_POINTS,
      valuesBadge: "How We Work",
      valuesTitle: "Core Principles Guiding Every Pickup",
      values: ABOUT_CORE_VALUES,
      milestonesBadge: "Our Journey",
      milestonesTitle: "Milestones Across Nagpur & Gadchiroli",
      processLink: "See Process Timeline",
      milestones: ABOUT_MILESTONES,
      initiativesBadge: "Programmes & Impact Areas",
      initiativesTitle: "Initiatives Under Amar Swarup Foundation",
      exploreAllInitiatives: "Explore All Initiatives",
      supporters: ABOUT_SUPPORTERS,
      ctaEyebrow: "Get Involved in Nagpur",
      ctaTitle: "Join Amar Swarup Foundation's next collection or outreach drive",
      ctaBody:
        "Schedule a free household pickup, partner for a corporate or college drive, or volunteer with our workshop team.",
    };
  }

  return {
    eyebrow: "पंजीकृत पब्लिक ट्रस्ट · नागपुर",
    originBadge: "हमारी शुरुआत और उद्देश्य",
    originTitle: "कोविड-19 सामुदायिक मदद से नागपुर के सर्कुलर रियूज़ आंदोलन तक",
    stats: [
      {
        value: "350+ टन",
        label: "एकत्रित सामग्री",
        hint: "कोविड-19 के बाद से नागपुर लैंडफिल से बचाया गया",
        accent: "grass" as const,
      },
      {
        value: "4,500+",
        label: "दानकर्ता परिवार",
        hint: "नागपुर के विभिन्न क्षेत्रों के सक्रिय घर",
        accent: "gold" as const,
      },
      {
        value: "~5,000",
        label: "लाभान्वित लोग",
        hint: "परिवार, जिला परिषद छात्र और गड़चिरोली क्षेत्र",
        accent: "pink" as const,
      },
      {
        value: "60+ टन/वर्ष",
        label: "वार्षिक संग्रह गति",
        hint: "निरंतर संग्रह, मरम्मत और अपसाइक्लिंग",
        accent: "teal" as const,
      },
    ],
    hubTag: "अमर स्वरूप फाउंडेशन",
    hubTitle: "नागपुर के नागरिकों और स्वयंसेवकों द्वारा संचालित",
    viewImpact: "इम्पैक्ट देखें",
    visionBadge: "हमारा विज़न",
    visionStatement:
      "नागपुर में एक ऐसी शून्य-लैंडफिल संस्कृति का निर्माण करना जहाँ घर का हर अनुपयोगी सामान सम्मान, शिक्षा के अवसर और टिकाऊ सामुदायिक सहयोग में बदल सके।",
    visionFoot:
      "छात्र के लिए सुधारी गई हर साइकिल, पुराने कपड़े से बना हर थैला और पारदर्शी रूप से तौला गया हर सामान नागपुर को स्वच्छ और संवेदनशील भविष्य की ओर ले जाता है।",
    visionPills: ["शून्य-कचरा सोच", "छात्र गतिशीलता", "सार्वजनिक पारदर्शिता"],
    missionBadge: "हमारा मिशन",
    missionTitle: "कैसे हम रोज़मर्रा के अनुपयोगी सामान को मापने योग्य सामाजिक बदलाव में बदलते हैं",
    missionPoints: [
      "नागपुर के सभी क्षेत्रों में उपयोगी घरेलू सामान के लिए निःशुल्क और विश्वसनीय डोरस्टेप पिकअप प्रदान करना।",
      "साइकिल, फर्नीचर और छोटे उपकरणों को फेंकने के बजाय स्थानीय कार्यशालाओं में सुधारना।",
      "महिला कारीगरों को पुराने सूती कपड़ों से टिकाऊ कपड़े के थैले बनाने के लिए सशक्त करना।",
      "ज़रूरतमंद परिवारों, जिला परिषद स्कूलों और दूरस्थ गड़चिरोली गाँवों तक आवश्यक किट पहुँचाना।",
      "एकत्र किए गए हर किलोग्राम और लाभान्वित व्यक्ति का विवरण खुले सार्वजनिक डैशबोर्ड पर प्रकाशित करना।",
    ],
    valuesBadge: "हमारी कार्यशैली",
    valuesTitle: "हर पिकअप को दिशा देने वाले मूल सिद्धांत",
    values: [
      {
        key: "transparency" as const,
        title: "पूर्ण पारदर्शिता",
        description:
          "हर बैच का वज़न वर्कशॉप में दर्ज किया जाता है और ऐतिहासिक आधार रेखा व दैनिक लॉग को अलग-अलग प्रदर्शित किया जाता है।",
        accent: "teal" as const,
      },
      {
        key: "dignity" as const,
        title: "सम्मान सर्वोपरि",
        description:
          "लाभार्थियों को कभी टूटा-फूटा सामान नहीं दिया जाता। वितरण से पहले हर वस्तु की सफाई, सिलाई, जाँच और मरम्मत की जाती है।",
        accent: "pink" as const,
      },
      {
        key: "livelihoods" as const,
        title: "स्थानीय आजीविका और कौशल",
        description:
          "स्थानीय साइकिल मिस्त्री, बढ़ई और महिला सिलाई समूह पुराने सामान को नया जीवन देते हैं और सामुदायिक कौशल बढ़ाते हैं।",
        accent: "gold" as const,
      },
    ],
    milestonesBadge: "हमारी यात्रा",
    milestonesTitle: "नागपुर और गड़चिरोली में प्रमुख पड़ाव",
    processLink: "पूरी प्रक्रिया देखें",
    milestones: [
      {
        period: "2020 · कोविड-19",
        title: "ज़मीनी राहत की शुरुआत",
        detail:
          "लॉकडाउन के कठिन समय में नागपुर के घरों से अतिरिक्त आवश्यक सामान ज़रूरतमंद परिवारों तक पहुँचाने से शुरुआत।",
        badge: "शुरुआत",
      },
      {
        period: "1 अगस्त 2023",
        title: "पंजीकृत पब्लिक ट्रस्ट",
        detail:
          "मुंबई पब्लिक ट्रस्ट्स एक्ट, 1950 के अंतर्गत 'अमर स्वरूप फाउंडेशन, नागपुर' (क्र. F-0037667(NGP)) के रूप में औपचारिक पंजीयन।",
        badge: "पड़ाव",
      },
      {
        period: "2024 – 2025",
        title: "साइकिल बैंक और गड़चिरोली अभियान",
        detail:
          "छात्रों के लिए साइकिल मरम्मत, 'खुशियों की दिवाली' गड़चिरोली अभियान और कपड़े के थैलों की अपसाइक्लिंग का विस्तार।",
        badge: "विस्तार",
      },
      {
        period: "अक्टूबर 2026+",
        title: "डिजिटल सार्वजनिक इम्पैक्ट लेजर",
        detail:
          "4,500+ परिवारों से 350+ टन संग्रह पार किया और मेडिकल बैंक योजना के साथ खुला इम्पैक्ट डैशबोर्ड लॉन्च किया।",
        badge: "वर्तमान",
      },
    ],
    initiativesBadge: "कार्यक्रम और प्रभाव क्षेत्र",
    initiativesTitle: "अमर स्वरूप फाउंडेशन के अंतर्गत पहलें",
    exploreAllInitiatives: "सभी पहलें देखें",
    supporters: [
      {
        name: "TCS",
        role: "कर्मचारी स्वयंसेवा और कॉर्पोरेट संग्रह अभियान",
      },
      {
        name: "Mahindra",
        role: "संस्थागत सामुदायिक और गतिशीलता सहयोग",
      },
      {
        name: "नागपुर महानगरपालिका (NMC)",
        role: "कचरा-निवारण समन्वय और नागरिक जागरूकता",
      },
      {
        name: "सहयोगी एनजीओ और कॉलेज",
        role: "कैंपस युवा अभियान और गड़चिरोली तक अंतिम-मील वितरण",
      },
    ],
    ctaEyebrow: "नागपुर में सहभागी बनें",
    ctaTitle: "अमर स्वरूप फाउंडेशन के अगले संग्रह या राहत अभियान से जुड़ें",
    ctaBody:
      "निःशुल्क घरेलू पिकअप शेड्यूल करें, कॉलेज या कार्यालय अभियान आयोजित करें, या हमारी वर्कशॉप टीम के साथ स्वयंसेवा करें।",
  };
}
