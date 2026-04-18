import type { Job, Project, SkillCategory, Hobby, Testimonial } from "@/types";

export const jobs: Job[] = [
  {
    company: "Tillamook County Creamery Association",
    role: "Supply Chain Planning Manager",
    period: "Oct 2023 — Present",
    location: "Oregon",
    current: true,
    bullets: [
      "Delivered 98.5%+ service level on 35 million gallons of ice cream by optimizing frozen supply chain processes.",
      "Developed and managed $250 million production budget, enhancing supply chain cost efficiency.",
      "Oversaw material requirements planning, warehousing, inventory, and production planning for 5 sites and 6 warehouses across the country.",
      "Boosted operational efficiency by 5% and saved $200k+ by optimizing material planning, warehousing, inventory, and strategic supply chain improvements.",
      "Increased performance by 15% by developing scorecards to track attainment, adherence, and identify performance gaps.",
      "Coordinated ERP/Power BI system enhancements and automated reporting, increasing team productivity by 20%.",
    ],
  },
  {
    company: "Tillamook County Creamery Association",
    role: "Supply Chain Supervisor",
    period: "Dec 2021 — Oct 2023",
    location: "Oregon",
    bullets: [
      "Achieved 99%+ service level post-COVID for ice cream by managing supply planning of new product launches and ongoing inventory.",
      "Contributed $500K savings by reducing finished goods obsolescence and preventing loss of 1M+ gallons going to secondary sales channel.",
      "Reduced supply planning team workload by 0.5 FTE annually by optimizing D365 F&O workflows to eliminate non-value-add tasks.",
      "Supported cross-functional initiatives and set up EDI with multiple warehouses and co-mans to decrease supply chain workload by 20%.",
      "Served as Planning Lead for Frozen operations and continuous improvement projects related to IT/EDI, new product introduction, and SKU rationalization.",
    ],
  },
  {
    company: "Fabionix India Pvt Ltd",
    role: "Managing Director",
    period: "Dec 2020 — Nov 2021",
    location: "India",
    bullets: [
      "Maximized profits by managing and analyzing $2.5 million sales budget and conducting monthly financial reviews.",
      "Improved production planning efficiency by 12% by optimizing processes and monitoring daily output.",
      "Improved quality and customer service efficiency by 10% through standardization of operational practices.",
      "Represented the company by building strong partnerships with other organizations and customers.",
    ],
  },
  {
    company: "Tillamook County Creamery Association",
    role: "Supply Chain Analyst",
    period: "Dec 2017 — Jul 2020",
    location: "Oregon",
    bullets: [
      "Maintained a 98%+ service level over 3 years for Tillamook cheese finished goods by optimizing inventory and production schedules.",
      "Spearheaded $900K annual savings by reducing finished goods obsolescence and lowering inventory variances by 10% through detailed data analysis.",
      "Executed 85%+ forecast accuracy across 300 SKUs by leading demand planning using advanced ERP systems integrating Logility and Microsoft Dynamics 365.",
      "Facilitated successful ERP migration from Microsoft NAV to D365 and implementation of Logility DP/IP/RP systems improving efficiency across supply chain.",
      "Scripted and modified stored procedures to corroborate data from different systems to ease reporting functions.",
    ],
  },
];

export const projects: Project[] = [
  {
    number: "01",
    title: "$250M Production Budget Optimization",
    description:
      "Managed and optimized a $250 million production budget at Tillamook, delivering 98.5%+ service levels across 35 million gallons of ice cream annually.",
    tags: ["Supply Planning", "ERP", "Power BI", "Microsoft Dynamics 365"],
  },
  {
    number: "02",
    title: "ERP Migration & Workflow Automation",
    description:
      "Led migration from Microsoft NAV to D365 and implemented Logility DP/IP/RP systems, boosting team productivity by 20% through automated reporting and streamlined workflows.",
    tags: ["Microsoft Dynamics 365", "Logility", "D365 F&O", "Automation"],
  },
  {
    number: "03",
    title: "$900K Obsolescence Reduction",
    description:
      "Spearheaded data-driven inventory strategies to reduce finished goods obsolescence saving $900K annually and preventing loss of 1M+ gallons to secondary sales channels.",
    tags: ["Inventory Management", "Data Analysis", "SQL", "Excel"],
  },
  {
    number: "04",
    title: "Supply Chain Scorecard System",
    description:
      "Developed performance scorecards to track attainment, adherence, and performance gaps across 5 sites and 6 warehouses, increasing team performance by 15%.",
    tags: ["Power BI", "KPI Dashboards", "Analytics", "Stakeholder Management"],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    label: "Systems & Tools",
    skills: [
      { name: "Microsoft Dynamics 365" },
      { name: "Logility" },
      { name: "Power BI" },
      { name: "E2Open" },
      { name: "Workfront" },
      { name: "SQL" },
    ],
  },
  {
    label: "Supply Chain",
    skills: [
      { name: "Demand Forecasting" },
      { name: "Inventory Management" },
      { name: "S&OP Planning" },
      { name: "New Product Introduction" },
      { name: "Warehouse Management" },
      { name: "Logistics & Distribution" },
    ],
  },
  {
    label: "Methods & Strategy",
    skills: [
      { name: "Root Cause Analysis" },
      { name: "Agile Methodologies" },
      { name: "Risk Management" },
      { name: "Project Management" },
      { name: "Business Analytics" },
      { name: "Stakeholder Management" },
    ],
  },
];

export const hobbies: Hobby[] = [
  {
    title: "Travel & Exploration",
    description:
      "From India to Texas to Oregon — movement is in my DNA. Every new place is a logistics puzzle: how do you get the right people and experiences to the right place at the right time?",
  },
  {
    title: "Cricket & Sports",
    description:
      "Grew up watching cricket and never stopped. The strategy behind field placements and batting orders is just operations planning in disguise — every decision has a downstream consequence.",
  },
  {
    title: "Technology & Innovation",
    description:
      "Always exploring new tools — from ERP systems to Power BI dashboards. If there's a smarter, faster way to solve a supply chain problem, I want to find it.",
  },
  {
    title: "Fitness",
    description:
      "Consistent routines build consistent results — on the gym floor and in the supply chain. Discipline in one area tends to bleed into all the others.",
  },
];

export const marqueeItems = [
  "SUPPLY CHAIN",
  "DEMAND PLANNING",
  "INVENTORY MANAGEMENT",
  "ERP SYSTEMS",
  "POWER BI",
  "SQL",
  "LOGISTICS",
  "S&OP PLANNING",
  "MICROSOFT DYNAMICS 365",
  "DATA ANALYTICS",
];

export const testimonials: Testimonial[] = [];

export const contact = {
  email: "dheerajbhagavan@gmail.com",
  linkedin: "https://linkedin.com/in/dheerajbhagavan",
  github: "",
};
