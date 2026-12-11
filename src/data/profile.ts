import type { Profile, Education } from "@/types";

export const profile: Profile = {
  name: "Jay Prajapati",
  shortName: "JP",
  role: "Technology Enthusiast · Aspiring Data Analyst · IT Student",
  supportingMessage: "Building with technology, exploring data and creating intelligent digital solutions.",
  location: "Kadi, Gujarat, India",
  // Real contact email
  email: "prajapatijay17112007@gmail.com",
  github: "https://github.com/jayprajapati-dev",
  linkedin: "https://www.linkedin.com/in/jayprajapati171120/",
  available: "Open to work · eager to learn · ready to build",
};

export const careerPeriods = {
  diploma: "2023 – 2026",
  internship: "May – July 2025",
  be: "2026 – Present",
};

export const education: Education[] = [
  {
    degree: "Diploma in Information Technology",
    institution: "Government Polytechnic, Palanpur",
    period: `${careerPeriods.diploma} · CGPA 8.14 / 10`,
    detail: "Engineering foundation — programming, databases, networking and systems fundamentals.",
    status: "Completed",
  },
  {
    degree: "B.E. — Information Technology",
    institution: "Vidush Somany Institute of Technology & Research (VSITR), Kadi",
    period: careerPeriods.be,
    detail: "Building on the diploma foundation while focusing final-year energy on data analytics and cloud.",
    status: "Pursuing",
  },
];

export const internship = {
  role: "React.js Intern",
  company: "Sparks To Ideas",
  period: careerPeriods.internship,
  focus: [
    "Built and maintained React.js interface components",
    "Consumed REST APIs with Axios and Fetch",
    "Collaborated with Git and GitHub workflows",
    "Shipped production features within a small team",
  ],
};

export const identityInterests = [
  "Technology",
  "Software Development",
  "Data Analytics",
  "Artificial Intelligence",
  "Cloud Engineering",
];

export const analyticsRoadmap = [
  "Excel",
  "SQL",
  "Power BI / Tableau",
  "Python",
  "Pandas & NumPy",
  "EDA & Statistics",
  "Data Visualization",
  "Real-world Analytics Projects",
];

export const cloudRoadmap = ["AWS", "Linux", "Docker", "Networking", "Cloud Infrastructure", "Deployment"];
