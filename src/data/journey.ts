import type { TimelineEntry } from "@/types";

export const timeline: TimelineEntry[] = [
  {
    id: "diploma",
    index: "01",
    year: "2020 – 2023",
    title: "Diploma in Information Technology",
    place: "Government Polytechnic, Palanpur",
    description:
      "Where it started — programming fundamentals, database concepts and networking. Finished with an 8.14 CGPA.",
    tags: ["CGPA 8.14", "IT Fundamentals", "Gujarat"],
    kind: "education",
  },
  {
    id: "internship",
    index: "02",
    year: "May – July 2025",
    title: "React.js Intern",
    place: "Sparks To Ideas",
    description:
      "First professional software experience — building React interfaces, integrating REST APIs with Axios/Fetch and working in Git-based team workflows.",
    tags: ["React.js", "REST APIs", "Git & GitHub"],
    kind: "internship",
  },
  {
    id: "be",
    index: "03",
    year: "2023 – Present",
    title: "B.E. — Information Technology",
    place: "VSITR, Kadi",
    description:
      "Deepening the engineering base while building products on the side — from SaaS ideas to campus utilities.",
    tags: ["B.E. IT", "VSITR Kadi"],
    kind: "education",
  },
  {
    id: "building",
    index: "04",
    year: "2024 – 2026",
    title: "Building Software Products",
    place: "Independent / side projects",
    description:
      "Shipped Paste-Docs, built ChooseBed's property platform and the AuraTools utilities platform, and developed the college academic portal — increasingly with AI-assisted workflows.",
    tags: ["MERN", "Next.js", "AI-assisted"],
    kind: "building",
  },
  {
    id: "analytics",
    index: "05",
    year: "Now",
    title: "Turning Towards Data Analytics",
    place: "Structured learning roadmap",
    description:
      "A deliberate career direction: Excel → SQL → Power BI/Tableau → Python → Pandas → EDA → real analytics projects.",
    tags: ["SQL", "Power BI", "Python"],
    kind: "direction",
  },
  {
    id: "cloud",
    index: "06",
    year: "Next",
    title: "Cloud Engineering Exploration",
    place: "AWS · Linux · Docker",
    description:
      "Learning how modern infrastructure works — compute, storage, networking and deployment for analytics at scale.",
    tags: ["AWS", "Linux", "Docker"],
    kind: "direction",
  },
];
