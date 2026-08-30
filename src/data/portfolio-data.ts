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
      "Performed data analysis and visualization using Jupyter Notebook, Pandas, NumPy, and Matplotlib. Applied statistical methods including Pearson correlation and independent t-tests to evaluate relationships and the significance of findings.",
    techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter Notebook"],
    githubUrl: "https://github.com/smmhk",
    status: "active",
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
    id: "proj-5",
    name: "Mancouver",
    description:
      "An AI-assisted tennis court reservation platform created with Lovable and Supabase. I brought the generated code into GitHub and a local development environment to explore the project structure, understand the codebase, and make minor modifications to the application. This project gave me hands-on experience working with an AI-assisted development workflow and understanding a modern web application's frontend and backend structure.",
    techStack: ["Web Development", "REST API", "Database Design"],
    liveUrl: "https://mancouvertennis.live/home",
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
