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
