export type InitiativeSummary = {
  slug: string;
  title: string;
  tag: string;
  summary: string;
  highlights: string[];
  statusNote: string;
};

/** Approved initiative summaries drawn from the Tech4Hope Proposal (Oct 2026); expand with foundation stories (TODO(CONTENT)). */
export const INITIATIVES: readonly InitiativeSummary[] = [
  {
    slug: "kabad-se-jugaad",
    title: "Kabad Se Jugaad",
    tag: "Flagship Initiative",
    summary:
      "Collects unused but usable household items — clothes, utensils, furniture, books, toys, plastic goods — sorts, repairs, or upcycles them, and distributes them to people in need.",
    highlights: [
      "4,500+ participating families across Nagpur",
      "350+ tonnes of material collected cumulatively (60+ tonnes/year)",
      "Workshop repair and women-led cloth bag upcycling to reduce single-use plastic",
    ],
    statusNote: "Active year-round across Nagpur",
  },
  {
    slug: "cycle-bank",
    title: "Cycle Bank",
    tag: "Student Mobility",
    summary:
      "Repairs donated bicycles so economically disadvantaged students can commute reliably to school and college.",
    highlights: [
      "Bicycles serviced and safety-checked before handover",
      "Prioritises school-going students in Nagpur and nearby blocks",
    ],
    statusNote: "Active — bicycle donations open",
  },
  {
    slug: "medical-bank",
    title: "Medical Bank",
    tag: "Equipment Lending (Phase 3 Online)",
    summary:
      "A community lending bank for mobility and home-care medical equipment such as wheelchairs, walkers, and hospital beds.",
    highlights: [
      "Currently being set up by Amar Swarup Foundation",
      "Online equipment catalogue and lending tracker launching in Phase 3",
    ],
    statusNote: "Being set up — contact team for urgent equipment enquiries",
  },
  {
    slug: "seasonal-drives",
    title: "Seasonal & Outreach Drives",
    tag: "Community Campaigns",
    summary:
      "Targeted relief and outreach drives including Khushiyon Ki Diwali in remote Gadchiroli, winter blankets and sweaters, school uniforms and bags, fire-affected family kits, bird/animal water pots, tree plantation, and blood donation camps.",
    highlights: [
      "Khushiyon Ki Diwali outreach in remote Gadchiroli villages",
      "Winter blanket and sweater distribution across Nagpur",
      "School uniforms, books, and bags before each academic term",
    ],
    statusNote: "Planned throughout the year",
  },
];

/** Finds a single initiative summary by slug. */
export function getInitiativeBySlug(slug: string): InitiativeSummary | undefined {
  return INITIATIVES.find((item) => item.slug === slug);
}
