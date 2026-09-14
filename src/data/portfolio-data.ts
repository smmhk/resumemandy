/**
 * Portfolio Data
 * Single source of truth for all portfolio content
 */

import type {
  PersonalInfo,
  Experience,
  Writing,
  Speaking,
  Project,
  Education,
  SocialLink,
} from "@/types/portfolio";

import avatarAsset from "@/assets/Mandy.png.asset.json";
import charlieScreenshotAsset from "@/assets/charlie-chocolate-screenshot.png.asset.json";

// ===== Portfolio Data =====

export const personalInfo: PersonalInfo = {
  name: "Mandy Shin",
  title: "E-commerce Data Engineer",
  subtitle: "Backend Engineering · Data Engineering · Retail & E-commerce Data",
  location: { city: "Vancouver, BC", country: "Canada" },
  website: "github.com/smmhk",
  email: "smmhk21@gmail.com",
  avatar: avatarAsset.url,
  bio: "Data-focused engineer with 5+ years of experience developing and maintaining e-commerce backend systems, supported by a Statistics background and hands-on data analytics training. Experienced with Python, SQL, PostgreSQL, BigQuery, REST APIs, and transactional e-commerce systems. Built an end-to-end omnichannel retail data platform integrating e-commerce and POS data through API-based ingestion, transformation, cloud storage, data modeling, and analytics. Interested in Data Engineering and Analytics Engineering opportunities within e-commerce and retail.",
  careerHighlights: [
    "5+ years E-commerce Backend Development",
    "Data Engineering",
    "Python & SQL",
    "PostgreSQL & BigQuery",
    "REST API Integration",
    "Omnichannel Retail Data",
  ],
};

export const skillGroups = [
  {
    category: "Data Engineering",
    skills: ["Python", "SQL", "Pandas", "ETL / ELT", "Data Transformation", "Data Modeling", "Data Validation"],
  },
  {
    category: "Cloud & Databases",
    skills: ["GCP", "BigQuery", "PostgreSQL"],
  },
  {
    category: "Data Integration",
    skills: ["REST APIs", "JSON", "Source-to-Target Mapping", "API-based Data Ingestion"],
  },
  {
    category: "Backend Engineering",
    skills: ["Java", "Spring Boot", "JPA"],
  },
  {
    category: "Analytics & Visualization",
    skills: ["Tableau", "Matplotlib", "Excel", "Statistical Analysis"],
  },
  {
    category: "Development Tools",
    skills: ["Git", "GitHub", "JIRA", "Redmine"],
  },
];

export const experience: Experience[] = [
  {
    id: "exp-3",
    company: "Uzen",
    role: "Back-end Developer",
    location: "Seoul, South Korea",
    startDate: "2017-10",
    endDate: "2023-02",
    description: "Five years working directly with production e-commerce systems, transactional data, relational databases, and API integrations.",
    highlights: [
      "Developed and maintained backend services for AmorePacific’s e-commerce platform from initial development through production operations using Java, Spring Boot, JPA, PostgreSQL, and REST APIs.",
      "Worked with production e-commerce systems and transactional data across backend services, relational databases, and API integrations.",
      "Supported ongoing platform operations and system enhancements, gaining hands-on experience with application data flows, database-backed systems, and production troubleshooting.",
    ],
    bridge: "This foundation in e-commerce data flows, databases, and APIs now directly supports my Data Engineering direction.",
    emphasis: "primary",
    current: false,
  },
  {
    id: "exp-1",
    company: "CICCC",
    role: "Data Science Apprentice",
    location: "Vancouver, BC",
    startDate: "2024-04",
    endDate: "2025-10",
    description: "Applied Python-based data preparation and analysis skills to structured datasets.",
    highlights: [
      "Worked with structured datasets using Python, Pandas, NumPy, and data analysis tools for cleaning, transformation, exploratory analysis, and reporting.",
      "Developed hands-on experience with data preprocessing, validation, statistical analysis, and preparing datasets for downstream analysis.",
    ],
    emphasis: "standard",
    current: false,
  },
  {
    id: "exp-2",
    company: "Nene Chicken",
    role: "Manager",
    location: "Vancouver, BC",
    startDate: "2024-01",
    endDate: "2026-06",
    description: "Built practical knowledge of physical retail operations that complements my e-commerce and omnichannel data experience.",
    highlights: [
      "Managed day-to-day retail operations including inventory control, sales tracking, scheduling, customer service, and employee training.",
      "Used store-level operational and sales information to support inventory decisions and improve daily operations.",
    ],
    emphasis: "supporting",
    current: false,
  },
];

export const writing: Writing[] = [];

export const speaking: Speaking[] = [];

export const projects: Project[] = [
  {
    id: "proj-6",
    name: "Omnichannel Retail Data Platform — Charlie's Chocolate Factory",
    description:
      "An end-to-end omnichannel retail data pipeline project that simulates both online e-commerce and physical-store POS transactions. The two applications act as separate retail data sources, generating product, customer, order, payment, and loyalty data for integration into a unified data engineering workflow. The project focuses on API-based data integration, transformation, synchronization, and building a foundation for downstream analytics.",
    highlights: [
      "Developed Python and Pandas ETL workflows to ingest, validate, clean, and transform product, customer, order, payment, store, and loyalty data.",
      "Designed source-to-target mappings and transformed source records into Square API-compatible JSON payloads for API-based data integration.",
      "Implemented API response validation and source-to-Square object ID mappings to support reliable synchronization and prevent duplicate records.",
      "Built a cloud-based data pipeline using GCP and BigQuery to centralize transactional retail data for downstream transformation and analytics.",
      "Designed analytical data models to support product, customer, channel, store, inventory, and regional demand analysis across online and physical retail channels.",
    ],
    pipeline: ["E-commerce / POS", "Python & Pandas", "Square API", "GCP", "BigQuery", "Analytics"],
    techStack: ["Python", "Pandas", "ETL", "Square API", "GCP", "BigQuery", "REST API", "JSON", "Data Modeling"],
    liveUrls: [
      { label: "Online Store", url: "https://chocoflavor.dev/" },
      { label: "POS System", url: "https://chocoflavor.dev/pos" },
    ],
    githubUrl: "https://github.com/smmhk/chocolate-commerce-data-platform",
    imageUrl: charlieScreenshotAsset.url,
    status: "active",
    category: "Personal Project | In Progress",
    featured: true,
  },
  {
    id: "proj-5",
    name: "Mancouver — Tennis Meetup & Reservation Web Application",
    description:
      "Built an AI-assisted database-backed web application for organizing tennis sessions, participant management, court selection, reminders, and user interactions using Lovable, Supabase, React/TypeScript, and GitHub.",
    techStack: ["Lovable", "React", "TypeScript", "Supabase", "GitHub", "AI-Assisted Development"],
    liveUrl: "https://mancouvertennis.live/home",
    githubUrl: "https://github.com/smmhk/mancouver",
    status: "active",
    category: "Personal Project | AI-Assisted Development",
    featured: false,
  },
  {
    id: "proj-4",
    name: "The Decline of Entrepreneurship in Canada",
    description:
      "Investigated the hypothesis that entrepreneurship in Canada has declined despite population growth. Collected and analyzed data using Excel and visualized the findings with Tableau to identify key factors influencing the trend.",
    techStack: ["Excel", "Tableau", "Statistical Analysis", "Data Visualization"],
    githubUrl: "https://github.com/smmhk",
    status: "active",
  },
  {
    id: "proj-1",
    name: "Personal Finance Tracker",
    description:
      "Developed a personal expense tracking application using Python, Pandas, and Matplotlib based on the MVC pattern. Implemented features to add, edit, delete, and view credit card transactions, along with monthly spending analysis.",
    techStack: ["Python", "Pandas", "Matplotlib", "MVC"],
    githubUrl: "https://github.com/smmhk",
    status: "active",
    additional: true,
  },
  {
    id: "proj-2",
    name: "Deciphering Health Patterns: BRFSS Lifestyle",
    description:
      "Analyzed BRFSS lifestyle data using Jupyter Lab, Pandas, SciPy, NumPy, Seaborn, and Matplotlib. Cleaned and analyzed the data, calculated descriptive statistics, and used t-tests and chi-square tests to examine relationships between independent and dependent variables.",
    techStack: ["Python", "Pandas", "SciPy", "NumPy", "Seaborn", "Matplotlib"],
    githubUrl: "https://github.com/smmhk",
    status: "active",
    additional: true,
  },
  {
    id: "proj-3",
    name: "World Disaster Analysis",
    description:
      "Performed data analysis and visualization using Jupyter Notebook, Pandas, NumPy, and Matplotlib. Applied statistical methods including Pearson correlation and independent t-tests to evaluate relationships and the significance of the findings.",
    techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter Notebook"],
    githubUrl: "https://github.com/smmhk",
    status: "active",
    additional: true,
  },
];

export const education: Education[] = [
  {
    id: "edu-1",
    institution: "Dongguk University",
    degree: "Bachelor of Statistics",
    field: "Statistics",
    startYear: "2012",
    endYear: "2016",
    location: "Seoul, South Korea",
    credentialType: "Education",
  },
  {
    id: "edu-2",
    institution: "Cornerstone International Community College of Canada",
    degree: "Data Science Program",
    field: "Data Science",
    startYear: "2024",
    endYear: "2025",
    location: "Vancouver, BC",
    credentialType: "Education",
  },
  {
    id: "edu-3",
    institution: "BrainStation",
    degree: "Certificate",
    field: "Data Analytics",
    startYear: "2023",
    endYear: "2023",
    location: "Vancouver, BC",
    credentialType: "Certification",
  },
];

export const socialLinks: SocialLink[] = [
  {
    platform: "LinkedIn",
    username: "mandy-shin",
    url: "https://www.linkedin.com/in/mandy-shin-0ba004295/",
  },
  {
    platform: "GitHub",
    username: "smmhk",
    url: "https://github.com/smmhk",
  },
];
