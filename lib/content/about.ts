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
