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


// ===== Portfolio Data =====

export const personalInfo: PersonalInfo = {
  name: "Mandy Shin",
  title: "E-commerce Data Engineer",
  subtitle: "Backend Engineering · Data Engineering · Retail & E-commerce Data",
  location: { city: "Vancouver, BC", country: "Canada" },
  website: "github.com/smmhk",
  email: "smmhk21@gmail.com",
  avatar: "/images/Mandy%20(1).png",
  bio: "I’m a data-focused engineer with over five years of experience building and maintaining e-commerce backend systems for AmorePacific, along with a degree in Statistics. My background in transactional systems, relational databases, and API integrations informs how I build data pipelines today. For Chocolate Commerce, I built an end-to-end online order pipeline and published an interactive sales dashboard. I’m now extending the analytics workflow to include in-store POS orders.",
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
    skills: ["Python", "SQL", "Pandas", "ETL / ELT", "Data Transformation", "Data Modeling", "Data Validation", "Kestra", "dbt"],
  },
  {
    category: "Cloud & Databases",
    skills: ["GCP", "BigQuery", "PostgreSQL", "Google Cloud Storage"],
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
    skills: ["Tableau", "Matplotlib", "Excel", "Statistical Analysis", "Google Data Studio"],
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
    name: "Omnichannel Retail Data Platform — Charlie’s Chocolate Factory",
    description:
      "Built an end-to-end data pipeline for simulated online orders using Python, Kestra, PostgreSQL, Google Cloud Storage, and BigQuery. Modeled daily sales and product performance in dbt and published an interactive dashboard in Google Data Studio. The project also includes an in-store POS demo, with combined online and POS analytics in progress.",
    highlights: [
      "Orchestrated online order ingestion with Kestra and Python, staged data in PostgreSQL, and loaded it into BigQuery via Google Cloud Storage.",
      "Built dbt models for daily online sales and product performance, including order counts, order amounts, and units sold by product.",
      "Published an interactive Data Studio dashboard for exploring monthly online sales trends and best-selling products.",
      "Mapped source records to Square API payloads and validated API responses as part of the retail integration work.",
    ],
    pipeline: ["Online Store", "Kestra & Python", "PostgreSQL", "Google Cloud Storage", "BigQuery", "dbt", "Data Studio"],
    techStack: ["Python", "SQL", "Kestra", "PostgreSQL", "Google Cloud Storage", "BigQuery", "dbt", "Data Studio", "Square API"],
    portfolioUrl: "https://chocolate-commerce-v0-1-en.vercel.app/",
    dashboardUrl: "https://datastudio.google.com/s/nNd9QLthXrc",
    liveUrls: [
      { label: "Online Store", url: "https://chocoflavor.dev/" },
      { label: "POS System", url: "https://chocoflavor.dev/pos" },
    ],
    githubUrl: "https://github.com/smmhk/chocolate-commerce-data-platform",
    imageUrl: "/images/charlie-chocolate-screenshot.png",
    status: "active",
    category: "Online Analytics Live · POS Integration in Progress",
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
    plannedVersion: {
      name: "🎾 Mancouver V2",
      category: "AI-enabled Tennis Community Platform",
      description:
        "Redesigning the existing tennis community platform. Planned features include AI-assisted scheduling, availability-based coordination, personalized notifications, and human-in-the-loop decision-making.",
      focusAreas: ["AI Fluency 4D", "AI-assisted Development", "Requirements Engineering", "PWA & Web Push", "Responsible AI"],
      projectStarted: "December 2026",
      targetRelease: "Spring 2027",
    },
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
