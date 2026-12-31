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

/** Finds a single initiative summary by slug. */
export function getInitiativeBySlug(slug: string): InitiativeSummary | undefined {
  return INITIATIVES.find((item) => item.slug === slug);
}
