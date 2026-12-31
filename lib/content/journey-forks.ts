export type JourneyForkKey = "clothes" | "furniture" | "electronics" | "books_toys" | "utensils";

export type JourneyForkPath = {
  key: JourneyForkKey;
  pickupCategorySlug: string;
  title: string;
  accentTone: "gold" | "teal" | "pink" | "grass" | "ink";
  summary: string;
  steps: {
    stage: string;
    detail: string;
  }[];
  destinationNote: string;
};

/**
 * Approved-draft category forks for `/how-it-works` (`F2.1`).
 * Marked TODO(CONTENT) until the foundation confirms exact workshop handling per category.
 */
export const JOURNEY_CATEGORY_FORKS: JourneyForkPath[] = [
  {
    key: "clothes",
    pickupCategorySlug: "clothes",
    title: "Clothes & Blankets",
    accentTone: "pink",
    summary:
      "Clean seasonal clothing reaches families directly, while worn cotton textiles are upcycled into reusable cloth bags (TODO(CONTENT)).",
    steps: [
      {
        stage: "Doorstep Sort & Hygiene Check",
        detail:
          "Clean wearable clothes, school uniforms, and winter blankets are separated by size and season.",
      },
      {
        stage: "Tailoring & Upcycling Workshop",
        detail:
          "Minor stitching repairs restore wearable garments; torn or worn textiles are cut and stitched into cloth tote bags replacing single-use plastic.",
      },
      {
        stage: "Community & Winter Handover",
        detail:
          "Distributed through Khushiyon Ki Diwali, Winter Kambal drives, ZP schools, and Gadchiroli village outreach.",
      },
    ],
    destinationNote:
      "Direct family handover & textile upcycling (zero landfill dumping for usable cotton).",
  },
  {
    key: "furniture",
    pickupCategorySlug: "furniture",
    title: "Furniture & Woodwork",
    accentTone: "gold",
    summary:
      "Sturdy tables, desks, chairs, and cots are reinforced by local carpenters for community study rooms and partner shelters (TODO(CONTENT)).",
    steps: [
      {
        stage: "Scheduled Tempo Pickup",
        detail:
          "Bulky household chairs, study tables, cupboards, or wooden frames are collected by pickup tempo.",
      },
      {
        stage: "Carpentry Tightening & Refinishing",
        detail:
          "Workshop craftsmen tighten joints, replace missing hardware, and sand rough edges for safe school or home reuse.",
      },
      {
        stage: "Classroom & Shelter Placement",
        detail:
          "Placed in ZP school reading corners, community centres, and homes setting up essentials.",
      },
    ],
    destinationNote:
      "Reused in classrooms and homes; unrepairable scrap timber routed responsibly.",
  },
  {
    key: "electronics",
    pickupCategorySlug: "electronics",
    title: "Small Appliances & Electronics",
    accentTone: "teal",
    summary:
      "Working fans, kettles, irons, and study lamps are safety-tested for reuse; non-working e-waste is routed strictly to authorised recyclers (TODO(CONTENT)).",
    steps: [
      {
        stage: "Intake & Visual Safety Inspection",
        detail:
          "Cords, plugs, and switches are checked before powering any collected household appliance.",
      },
      {
        stage: "Bench Testing or Certified E-Waste Routing",
        detail:
          "Safe working appliances are cleaned and packed; unrepairable circuit boards and dead units go to authorised recyclers rather than municipal dumps.",
      },
      {
        stage: "Handover or Verified Recycling Log",
        detail:
          "Restored fans, lamps, and kettles reach needy households or hostel rooms; recycled weights are logged separately.",
      },
    ],
    destinationNote:
      "Transparent split between safe household reuse and certified e-waste recycling.",
  },
  {
    key: "books_toys",
    pickupCategorySlug: "books_toys",
    title: "Books, Bags & Toys",
    accentTone: "grass",
    summary:
      "Textbooks, storybooks, backpacks, and sturdy toys build rural school kits and reading corners across Nagpur and Gadchiroli (TODO(CONTENT)).",
    steps: [
      {
        stage: "Subject & Age Grouping",
        detail:
          "School books, notebooks, school bags, and children's games are cleaned and sorted by age group.",
      },
      {
        stage: "Zip & Binding Repair",
        detail:
          "Backpacks with intact fabric receive quick zip or strap stitching; books are bundled into grade-level kits.",
      },
      {
        stage: "School & Balwadi Distribution",
        detail:
          "Handed directly to ZP schools, learning centres, and children during annual back-to-school drives.",
      },
    ],
    destinationNote: "Paired with Cycle Bank student outreach to reduce dropout barriers.",
  },
  {
    key: "utensils",
    pickupCategorySlug: "utensils",
    title: "Utensils & Plastic Goods",
    accentTone: "ink",
    summary:
      "Steel cookware, storage containers, and sturdy household buckets are sanitised for family starter kits; cracked plastic goes to verified recyclers (TODO(CONTENT)).",
    steps: [
      {
        stage: "Material Separation (Steel vs Plastic)",
        detail:
          "Stainless steel plates, pressure cookers, buckets, and storage tubs are sorted by durability.",
      },
      {
        stage: "Deep Wash & Kit Assembly",
        detail:
          "Usable cookware is washed and grouped into starter kitchen sets; brittle or cracked plastic is separated for clean recycling.",
      },
      {
        stage: "Family & Shelter Kitchen Handover",
        detail:
          "Delivered to migrant families, community kitchens, and partner shelters across Nagpur.",
      },
    ],
    destinationNote:
      "Zero-waste separation: intact steel/plastic reused, damaged scrap sent to recyclers.",
  },
];

const JOURNEY_CATEGORY_FORKS_HI: JourneyForkPath[] = [
  {
    key: "clothes",
    pickupCategorySlug: "clothes",
    title: "कपड़े और कंबल",
    accentTone: "pink",
    summary:
      "स्वच्छ मौसमी कपड़े सीधे परिवारों तक पहुँचते हैं, जबकि पुराने सूती कपड़ों से पुनः उपयोग योग्य कपड़े के थैले सिले जाते हैं।",
    steps: [
      {
        stage: "छँटाई और स्वच्छता जाँच",
        detail: "पहनने लायक कपड़े, स्कूल यूनिफॉर्म और कंबलों को आकार व मौसम के अनुसार अलग किया जाता है।",
      },
      {
        stage: "सिलाई और अपसाइक्लिंग वर्कशॉप",
        detail:
          "हल्की सिलाई मरम्मत से कपड़ों को ठीक किया जाता है; पुराने सूती कपड़ों से प्लास्टिक का विकल्प बनने वाले थैले सिले जाते हैं।",
      },
      {
        stage: "सामुदायिक व शीतकालीन वितरण",
        detail: "खुशियों की दिवाली, कंबल अभियान, जिला परिषद स्कूलों और गड़चिरोली ग्राम राहत में वितरित।",
      },
    ],
    destinationNote: "प्रत्यक्ष परिवार वितरण और कपड़ा अपसाइक्लिंग (लैंडफिल से शून्य बर्बादी)।",
  },
  {
    key: "furniture",
    pickupCategorySlug: "furniture",
    title: "फर्नीचर और लकड़ी सामान",
    accentTone: "gold",
    summary:
      "मज़बूत मेज़, डेस्क, कुर्सियाँ और पलंग स्थानीय बढ़ई द्वारा सुधारकर सामुदायिक अध्ययन कक्षों व आश्रय गृहों को दिए जाते हैं।",
    steps: [
      {
        stage: "शेड्यूल टेम्पो पिकअप",
        detail: "भारी घरेलू कुर्सियाँ, स्टडी टेबल, अलमारी या लकड़ी के फ्रेम टेम्पो द्वारा लाए जाते हैं।",
      },
      {
        stage: "बढ़ई मरम्मत और फिनिशिंग",
        detail:
          "वर्कशॉप कारीगर जोड़ मज़बूत करते हैं, पेंच लगाते हैं और सुरक्षित स्कूल या घर उपयोग के लिए किनारे चिकने करते हैं।",
      },
      {
        stage: "कक्षा और आश्रय वितरण",
        detail: "जिला परिषद स्कूल रीडिंग कॉर्नर, सामुदायिक केंद्रों और ज़रूरतमंद घरों में स्थापित।",
      },
    ],
    destinationNote: "कक्षाओं व घरों में पुनः उपयोग; अनुपयोगी लकड़ी का जिम्मेदार रीसाइकल।",
  },
  {
    key: "electronics",
    pickupCategorySlug: "electronics",
    title: "छोटे उपकरण और इलेक्ट्रॉनिक्स",
    accentTone: "teal",
    summary:
      "चालू पंखे, केतली, इस्त्री और स्टडी लैंप सुरक्षा जाँच के बाद पुनः उपयोग किए जाते हैं; खराब ई-कचरा अधिकृत रीसायकलर को भेजा जाता है।",
    steps: [
      {
        stage: "प्रवेश व दृश्य सुरक्षा जाँच",
        detail: "किसी भी उपकरण को चालू करने से पहले तार, प्लग और स्विच की बारीकी से जाँच होती है।",
      },
      {
        stage: "बेंच टेस्टिंग या अधिकृत ई-कचरा",
        detail:
          "सुरक्षित उपकरण साफ़ व पैक किए जाते हैं; खराब सर्किट व बंद यूनिट्स कचरा डंप के बजाय अधिकृत रीसायकलर को जाते हैं।",
      },
      {
        stage: "वितरण या सत्यापित रीसाइकल लॉग",
        detail:
          "सुधारे गए पंखे, लैंप और केतली ज़रूरतमंद घरों या छात्रावासों को मिलते हैं; रीसाइकल वज़न अलग से दर्ज होता है।",
      },
    ],
    destinationNote: "सुरक्षित घरेलू पुनः उपयोग और प्रमाणित ई-कचरा रीसाइक्लिंग का पारदर्शी विभाजन।",
  },
  {
    key: "books_toys",
    pickupCategorySlug: "books_toys",
    title: "किताबें, बैग और खिलौने",
    accentTone: "grass",
    summary:
      "पाठ्यपुस्तकें, कहानी की किताबें, स्कूल बैग और खिलौने नागपुर व गड़चिरोली में ग्रामीण स्कूल किट व रीडिंग कॉर्नर बनाते हैं।",
    steps: [
      {
        stage: "विषय और आयु समूहन",
        detail: "स्कूल किताबें, कॉपियाँ, बैग और बच्चों के खेल साफ़ करके कक्षा व आयु अनुसार अलग किए जाते हैं।",
      },
      {
        stage: "ज़िप और बाइंडिंग मरम्मत",
        detail: "मज़बूत कपड़े वाले बैग की ज़िप या पट्टी की तुरंत सिलाई होती है; किताबों के कक्षावार किट बनते हैं।",
      },
      {
        stage: "स्कूल व बालवाड़ी वितरण",
        detail: "स्कूल सत्र की शुरुआत में जिला परिषद स्कूलों, शिक्षण केंद्रों और बच्चों को सीधे प्रदान किए जाते हैं।",
      },
    ],
    destinationNote: "पढ़ाई में रुकावट दूर करने के लिए साइकिल बैंक छात्र अभियान के साथ जुड़ा।",
  },
  {
    key: "utensils",
    pickupCategorySlug: "utensils",
    title: "बर्तन और प्लास्टिक सामान",
    accentTone: "ink",
    summary:
      "स्टील के बर्तन, डिब्बे और मज़बूत बाल्टियाँ स्वच्छ कर रसोई किट बनाई जाती हैं; टूटा प्लास्टिक प्रमाणित रीसायकलर को जाता है।",
    steps: [
      {
        stage: "सामग्री पृथक्करण (स्टील बनाम प्लास्टिक)",
        detail: "स्टील की थालियाँ, प्रेशर कुकर, बाल्टियाँ और डिब्बे मज़बूती के आधार पर छाँटे जाते हैं।",
      },
      {
        stage: "गहरी धुलाई और किट तैयारी",
        detail:
          "उपयोगी बर्तन धोकर पारिवारिक रसोई सेट में सजाए जाते हैं; चटका हुआ प्लास्टिक रीसाइक्लिंग हेतु अलग होता है।",
      },
      {
        stage: "परिवार और सामुदायिक रसोई वितरण",
        detail: "प्रवासी परिवारों, सामुदायिक रसोइयों और नागपुर के सहयोगी आश्रय गृहों तक पहुँचाया जाता है।",
      },
    ],
    destinationNote: "शून्य-कचरा छँटाई: उपयोगी स्टील व प्लास्टिक पुनः उपयोग, टूटा कचरा रीसायकल हेतु।",
  },
];

export function getJourneyCategoryForks(locale: string): JourneyForkPath[] {
  return locale === "hi" ? JOURNEY_CATEGORY_FORKS_HI : JOURNEY_CATEGORY_FORKS;
}
