// All site content lives here - edit this file to update the portfolio.

export const profile = {
  name: "Julia Pieniak",
  role: "Tech & Data Specialist",
  location: "Warsaw, Poland",
  email: "juliapieniak28@gmail.com",
  github: "https://github.com/juliapieniak",
  linkedin: "https://www.linkedin.com/in/juliapieniak",
  // Put your CV as /public/cv.pdf and set this to "/cv.pdf" to show a download button.
  cv: "",
  headline:
    "Computer Science graduate specialising in AI & Machine Learning, with 3.5+ years in international tech environments.",
  intro:
    "I build web applications, machine learning models and data dashboards - and I know how technology teams and business stakeholders work together, because for the last few years I have been working right between them.",
  about: [
    "I graduated in Computer Science (B.Eng., 2026) with a specialisation in AI & Data Science. My projects range from a full-stack Next.js app with LLM-powered features to CNN-based emotion recognition, ML price prediction and cloud database performance testing.",
    "Professionally, I have spent 3.5+ years in IT sourcing at Heineken and RITS - working with engineering leaders, analysing hiring data, presenting insights to stakeholders and helping build teams of architects, engineers and data specialists across Europe and the US.",
    "I am now moving fully into a technical role, where I can combine hands-on technical skills with the communication and stakeholder experience I already have.",
  ],
};

export type ProjectCategory = "Web" | "AI / ML" | "Data";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  description: string;
  highlights: string[];
  stack: string[];
  github?: string;
  demo?: string;
  images: { src: string; alt: string; width: number; height: number }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "nutritrack",
    title: "NutriTrack",
    tagline: "Full-stack meal planner with an AI assistant",
    category: "Web",
    featured: true,
    description:
      "A web app to plan meals, track calories and macros, manage recipes and monitor progress - now with two LLM features. Each user's data is isolated with Supabase auth and PostgreSQL Row Level Security.",
    highlights: [
      "AI estimate: describe a meal in plain text and get editable calories, macros and steps to review before saving",
      "AI assistant: answers questions about your own meals and goals via read-only tool calling",
      "130 automated tests - unit, integration and Playwright E2E",
      "Dashboard, meal planner, recipes and goals; architecture documented in UML",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel AI SDK", "Gemini", "Zod", "Tailwind CSS", "Vitest", "Playwright"],
    github: "https://github.com/juliapieniak/nutritrack",
    demo: "https://nutritrack-ui.vercel.app/",
    images: [
      { src: "/projects/nutritrack-dashboard.png", alt: "Daily overview dashboard with calories and macro progress", width: 2262, height: 1338 },
      { src: "/projects/nutritrack-ai-estimate.png", alt: "AI estimate filling a recipe from a plain-text description", width: 992, height: 1198 },
      { src: "/projects/nutritrack-assistant.png", alt: "AI assistant that reads your goals, meals and recipes", width: 2262, height: 1338 },
    ],
  },
  {
    slug: "emotion-cnn",
    title: "Emotion Recognition CNN",
    tagline: "Deep learning for facial emotion classification",
    category: "AI / ML",
    featured: true,
    description:
      "A convolutional neural network built from scratch in PyTorch to recognise 7 emotions on the FER2013 dataset (35.9k face images), extended into an end-to-end pipeline: photo → face detection (MTCNN) → emotion prediction.",
    highlights: [
      "Systematic experiments: optimizers, learning rates, dropout, depth, BatchNorm",
      "62.4% accuracy on the unseen test set - close to the ~65% human benchmark on FER2013",
      "Best on 'happy' (87%) and 'surprise' (76%)",
    ],
    stack: ["Python", "PyTorch", "CNN", "Computer Vision", "MTCNN"],
    github: "https://github.com/juliapieniak/emotion-cnn",
    images: [
      { src: "/projects/emotion-cnn-predictions.png", alt: "Random test faces with true emotion vs model prediction (green = correct, red = wrong)", width: 1445, height: 1181 },
      { src: "/projects/emotion-cnn-e2e-happy.png", alt: "End-to-end pipeline: face detected in a photo and classified as happy (confidence 1.00). Photo: Unsplash", width: 640, height: 844 },
      { src: "/projects/emotion-cnn-e2e-neutral.png", alt: "End-to-end pipeline on a photo with coloured lighting: neutral (confidence 0.83). Photo: Unsplash", width: 640, height: 794 },
      { src: "/projects/emotion-cnn-training.png", alt: "Validation accuracy and loss for two CNN architectures", width: 1180, height: 470 },
      { src: "/projects/emotion-cnn-confusion.png", alt: "Normalised confusion matrix of the best model", width: 555, height: 490 },
    ],
  },
  {
    slug: "house-price-prediction",
    title: "House Price Prediction",
    tagline: "Comparing ML regression models",
    category: "AI / ML",
    featured: true,
    description:
      "A modular Python ML pipeline predicting residential property prices on the Kaggle House Prices dataset. Three models were trained and compared; XGBoost was selected as the final model.",
    highlights: [
      "XGBoost: R² 0.914, RMSE ≈ $25.7k",
      "~40× faster training than Random Forest (0.19 s vs 7.47 s)",
      "Pipeline: cleaning → features → training → evaluation → serialisation → prediction",
    ],
    stack: ["Python", "Pandas", "Scikit-learn", "XGBoost", "Matplotlib"],
    github: "https://github.com/juliapieniak/house-price-prediction",
    images: [
      { src: "/projects/house-price-features.png", alt: "XGBoost feature importance", width: 900, height: 504 },
      { src: "/projects/house-price-scatter.png", alt: "Predicted vs real prices", width: 800, height: 800 },
    ],
  },
  {
    slug: "mongodb-performance",
    title: "MongoDB Atlas Performance Analysis",
    tagline: "Cloud database load testing & statistics",
    category: "Data",
    description:
      "A cloud MongoDB Atlas environment with 83k+ documents (Netflix dataset), exposed through a Flask REST API and load-tested with Apache JMeter. Response times were compared with formal statistical tests.",
    highlights: [
      "4 endpoints × 50 requests per test sequence",
      "Shapiro-Wilk, Levene, Student's t and Welch tests (p < 0.01)",
      "Full workflow: data prep → cluster → API → load tests → analysis",
    ],
    stack: ["MongoDB Atlas", "Python", "Flask", "Apache JMeter", "Pandas", "SciPy"],
    github: "https://github.com/juliapieniak/mongodb-performance-analysis",
    images: [
      { src: "/projects/mongodb-architecture.png", alt: "Architecture of the performance test setup", width: 674, height: 465 },
      { src: "/projects/mongodb-response-time.png", alt: "Filtered response times", width: 667, height: 219 },
    ],
  },
  {
    slug: "powerbi-superstore",
    title: "Power BI Business Performance",
    tagline: "Sales & profitability dashboard",
    category: "Data",
    description:
      "An interactive Power BI solution answering business questions about profit drivers: which products and regions perform best, and how discounts affect margins.",
    highlights: [
      "Star schema data model with Power Query ETL and DAX measures",
      "Found loss-making product groups and the negative impact of high discounts",
      "Decomposition tree and AI-powered insights for drill-down",
    ],
    stack: ["Power BI", "DAX", "Power Query", "Data Modeling"],
    github: "https://github.com/juliapieniak/powerbi-superstore-analysis",
    images: [
      { src: "/projects/powerbi-1.png", alt: "Store evaluation dashboard page", width: 1095, height: 614 },
      { src: "/projects/powerbi-2.png", alt: "Second dashboard page", width: 1094, height: 616 },
    ],
  },
];

export const experience = [
  {
    company: "Heineken",
    role: "IT Sourcing Specialist",
    period: "04.2025 - present",
    location: "Warsaw",
    points: [
      "Closed 31 hires, including hard-to-fill senior roles: Software Development Lead, Senior Architect, Architecture Manager, Data Engineering Manager.",
      "Work with hiring managers in Amsterdam and teams in Poland to gather role requirements and plan hiring.",
      "Analyse response rates and offer trends and present data-driven recommendations to stakeholders.",
    ],
  },
  {
    company: "RITS",
    role: "IT Sourcing Specialist → Mid",
    period: "06.2023 - 04.2025",
    location: "Warsaw",
    points: [
      "Delivered candidates to public and private sector clients in Poland, Brussels and the US, keeping KPIs and SLAs at 90–100%.",
      "Promoted to a Mid-level role after one year; led weekly knowledge-sharing meetings.",
      "Improved candidate database quality with new data management practices.",
    ],
  },
  {
    company: "Solvd, Inc.",
    role: "Java Test Automation Trainee",
    period: "04.2023 - 07.2023",
    location: "Warsaw",
    points: [
      "University internship: Java development, testing, SQL databases, Docker and Agile delivery.",
    ],
  },
  {
    company: "Miinto",
    role: "Research / Product Flow Specialist",
    period: "11.2021 - 06.2023",
    location: "Warsaw",
    points: [
      "Analysed business data in Excel, Google Sheets and Power BI to support operations and decisions.",
    ],
  },
];

export const skills = [
  { group: "Programming", items: ["Python", "Java", "TypeScript", "JavaScript", "React", "Next.js", "HTML / CSS"] },
  { group: "AI & Data", items: ["PyTorch", "Scikit-learn", "XGBoost", "Pandas", "NumPy", "Power BI", "DAX"] },
  { group: "Databases", items: ["SQL", "PostgreSQL", "MongoDB", "Supabase"] },
  { group: "Tools & practices", items: ["Git", "Docker", "Linux / bash", "REST APIs", "Vitest", "Playwright", "UML", "Agile (Scrum / Kanban)"] },
];

export const education = {
  degree: "Bachelor of Engineering in Computer Science",
  detail: "Specialisation: AI & Data Science · Graduated 07.2026",
  schools: "Polish-Japanese Academy of Information Technology → University of Economics and Human Sciences (Vizja), Warsaw",
  courses: [
    "AI in Business Development - Google (2025)",
    "IT Systems Security - CyberSkiller (2024)",
    "Python Project Lab - PJATK (2023)",
  ],
  languages: "Polish (native), English (C1)",
};
