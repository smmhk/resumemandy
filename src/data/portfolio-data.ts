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
  title: "Data Analyst",
  location: { city: "Vancouver, BC", country: "Canada" },
  website: "github.com/smmhk",
  email: "smmhk21@gmail.com",
  avatar: avatarAsset.url,
  bio: "I'm a data-focused professional with a background in statistics, data science, and backend development. I combine hands-on experience with Python, SQL, and data analysis with a strong understanding of technology and business operations. I enjoy turning complex data into clear, actionable insights that support better decisions and solve real-world problems.",
  skills: "Python, SQL, Pandas, NumPy, Statistical Analysis, Data Visualization, Tableau, Microsoft Excel, PostgreSQL, BigQuery, scikit-learn, Git, GitHub, REST API",
};

export const experience: Experience[] = [
  {
    id: "exp-1",
    company: "CICCC",
    role: "Data Science Apprentice",
    location: "Vancouver, BC",
    startDate: "2024-04",
    endDate: "2025-10",
    description: "Gained hands-on experience working on diverse data science projects, using Python, Pandas, NumPy, Matplotlib, and Seaborn to clean, analyze, and visualize datasets. Developed practical skills in data preprocessing, exploratory data analysis, statistical analysis, and reporting.",
    current: false,
  },
  {
    id: "exp-2",
    company: "Nene Chicken",
    role: "Manager",
    location: "Vancouver, BC",
    startDate: "2024-01",
    endDate: "2026-06",
    description: "Managed daily restaurant operations, including inventory control, sales tracking, scheduling, and customer service, while supervising and training employees. Used operational and sales information to improve inventory management, streamline processes, and support overall store performance.",
    current: false,
  },
  {
    id: "exp-3",
    company: "Uzen",
    role: "Back-end Developer",
    location: "Seoul, South Korea",
    startDate: "2017-10",
    endDate: "2023-02",
    description: "Developed and maintained the Amorepacific e-commerce platform from initial development through ongoing operations. Built scalable backend services using Java, Spring Boot, JPA, PostgreSQL, and REST APIs, with a focus on system performance and user experience.",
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
      "Developing an end-to-end omnichannel retail data platform inspired by Purdys Chocolatier, integrating simulated e-commerce and POS data with Square to create a unified data workflow. Using Python and Pandas to clean and transform product data, map source fields to Square Catalog API structures, generate JSON payloads, validate API responses, and store Square object IDs for future data synchronization.",
    techStack: ["Python", "Pandas", "Square API", "REST API", "JSON", "Data Integration"],
    liveUrl: "https://choco-magic-shop.lovable.app/",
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
      "Created a tennis meetup and reservation web application using Lovable, with features for hosting and joining sessions, court selection, participant management, and session reminders. I integrated the AI-generated codebase with GitHub and ran it in my local development environment to explore the React/TypeScript project structure, understand the application logic and data flow, and make minor code modifications. This project gave me hands-on experience with AI-assisted development, Supabase, database-backed web applications, and Git-based development workflows.",
    techStack: ["Lovable", "React", "TypeScript", "Supabase", "GitHub", "AI-Assisted Development"],
    liveUrl: "https://mancouvertennis.live/home",
    githubUrl: "https://github.com/smmhk/mancouver",
    status: "active",
    category: "Personal Project | AI-Assisted Development",
    featured: true,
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
  },
  {
    id: "proj-2",
    name: "Deciphering Health Patterns: BRFSS Lifestyle",
    description:
      "Analyzed BRFSS lifestyle data using Jupyter Lab, Pandas, SciPy, NumPy, Seaborn, and Matplotlib. Cleaned and analyzed the data, calculated descriptive statistics, and used t-tests and chi-square tests to examine relationships between independent and dependent variables.",
    techStack: ["Python", "Pandas", "SciPy", "NumPy", "Seaborn", "Matplotlib"],
    githubUrl: "https://github.com/smmhk",
    status: "active",
  },
  {
    id: "proj-3",
    name: "World Disaster Analysis",
    description:
      "Performed data analysis and visualization using Jupyter Notebook, Pandas, NumPy, and Matplotlib. Applied statistical methods including Pearson correlation and independent t-tests to evaluate relationships and the significance of the findings.",
    techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter Notebook"],
    githubUrl: "https://github.com/smmhk",
    status: "active",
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
    location: "South Korea",
  },
  {
    id: "edu-2",
    institution: "Cornerstone International Community College of Canada",
    degree: "Data Science Program",
    field: "Data Science",
    startYear: "2024",
    endYear: "2025",
    location: "Vancouver, BC",
  },
  {
    id: "edu-3",
    institution: "BrainStation",
    degree: "Certificate",
    field: "Data Analytics",
    startYear: "2023",
    endYear: "2023",
    location: "Vancouver, BC",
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
