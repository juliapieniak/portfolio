import type { Messages } from "./i18n";

// Links, images and tech stacks live here.
// All text (in English and Polish) lives in messages/en.json and messages/pl.json.

export const profile = {
  name: "Julia Pieniak",
  email: "juliapieniak28@gmail.com",
  github: "https://github.com/juliapieniak",
  linkedin: "https://www.linkedin.com/in/juliapieniak",
  // Put your CV as /public/cv.pdf and set this to "/cv.pdf" to show a download button.
  cv: "",
};

export type ProjectCategory = "Web" | "AI / ML" | "Data";

export type ProjectSlug = keyof Messages["projects"]["items"];

export type Project = {
  slug: ProjectSlug;
  category: ProjectCategory;
  stack: string[];
  github?: string;
  demo?: string;
  // Image captions are in messages/*.json (projects.items.<slug>.images), in the same order.
  images: { src: string; width: number; height: number }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "nutritrack",
    category: "Web",
    featured: true,
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel AI SDK", "Gemini", "Zod", "Tailwind CSS", "Vitest", "Playwright"],
    github: "https://github.com/juliapieniak/nutritrack",
    demo: "https://nutritrack-ui.vercel.app/",
    images: [
      { src: "/projects/nutritrack-dashboard.png", width: 2262, height: 1338 },
      { src: "/projects/nutritrack-ai-estimate.png", width: 992, height: 1198 },
      { src: "/projects/nutritrack-assistant.png", width: 2262, height: 1338 },
    ],
  },
  {
    slug: "emotion-cnn",
    category: "AI / ML",
    featured: true,
    stack: ["Python", "PyTorch", "CNN", "Computer Vision", "MTCNN"],
    github: "https://github.com/juliapieniak/emotion-cnn",
    images: [
      { src: "/projects/emotion-cnn-predictions.png", width: 1445, height: 1181 },
      { src: "/projects/emotion-cnn-e2e-happy.png", width: 640, height: 844 },
      { src: "/projects/emotion-cnn-e2e-neutral.png", width: 640, height: 794 },
      { src: "/projects/emotion-cnn-training.png", width: 1180, height: 470 },
      { src: "/projects/emotion-cnn-confusion.png", width: 555, height: 490 },
    ],
  },
  {
    slug: "house-price-prediction",
    category: "AI / ML",
    featured: true,
    stack: ["Python", "Pandas", "Scikit-learn", "XGBoost", "Matplotlib"],
    github: "https://github.com/juliapieniak/house-price-prediction",
    images: [
      { src: "/projects/house-price-features.png", width: 900, height: 504 },
      { src: "/projects/house-price-scatter.png", width: 800, height: 800 },
    ],
  },
  {
    slug: "mongodb-performance",
    category: "Data",
    stack: ["MongoDB Atlas", "Python", "Flask", "Apache JMeter", "Pandas", "SciPy"],
    github: "https://github.com/juliapieniak/mongodb-performance-analysis",
    images: [
      { src: "/projects/mongodb-architecture.png", width: 674, height: 465 },
      { src: "/projects/mongodb-response-time.png", width: 667, height: 219 },
    ],
  },
  {
    slug: "powerbi-superstore",
    category: "Data",
    stack: ["Power BI", "DAX", "Power Query", "Data Modeling"],
    github: "https://github.com/juliapieniak/powerbi-superstore-analysis",
    images: [
      { src: "/projects/powerbi-1.png", width: 1095, height: 614 },
      { src: "/projects/powerbi-2.png", width: 1094, height: 616 },
    ],
  },
];

export const skills: { group: keyof Messages["skills"]["groups"]; items: string[] }[] = [
  { group: "programming", items: ["Python", "Java", "TypeScript", "JavaScript", "React", "Next.js", "HTML / CSS"] },
  { group: "aiData", items: ["PyTorch", "Scikit-learn", "XGBoost", "Pandas", "NumPy", "Power BI", "DAX"] },
  { group: "databases", items: ["SQL", "PostgreSQL", "MongoDB", "Supabase"] },
  { group: "tools", items: ["Git", "Docker", "Linux / bash", "REST APIs", "Vitest", "Playwright", "UML", "Agile (Scrum / Kanban)"] },
];
