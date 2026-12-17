// All portfolio content lives in this file. Edit here; the components read from it.

export const PROFILE = {
  name: "Abdallah Elbohy",
  role: "Full Stack Developer",
  headline: "I build web apps from the interface down to the data.",
  intro:
    "I write React front ends, Python APIs with FastAPI, and the data and AI layers behind them. I have an MSc in Computer Engineering from Bahçeşehir University and years of freelance data science work, so I'm comfortable going from a component to an endpoint to a database in the same project.",
  location: "Istanbul, Türkiye",
};

export const LINKS = {
  github: "https://github.com/Abdallaheng2022",
  linkedin: "https://www.linkedin.com/in/abdallah-elbohy-b2b2aa113/",
  email: "abdallah.ramzy.albohy.96@gmail.com",
  // The PDF lives in public/ and is published with the site.
  resume: `${import.meta.env.BASE_URL}Abdallah_Elbohy_CV_Full_Stack.pdf`,
};

export type Layer = "ui" | "api" | "data";

export const LAYERS: Record<Layer, { name: string; tools: string[] }> = {
  ui: {
    name: "Interface",
    tools: ["React", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
  api: {
    name: "API",
    tools: ["Python", "FastAPI", "REST", "Docker"],
  },
  data: {
    name: "Data & AI",
    tools: ["SQL / MySQL", "Supabase", "FAISS", "LangGraph"],
  },
};

export type Project = {
  title: string;
  year?: string;
  summary: string;
  highlights: string[];
  layers: Layer[];
  stack: string[];
  repo?: string;
  demo?: string;
  demoLabel?: string;
  video?: string;
  award?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Jiwar — Neighborhood Group Buying",
    year: "2026",
    award: "3rd place · CorePro final hackathon",
    summary:
      "Arabic (right-to-left) platform, built as a team of 4, where neighbors pool orders from verified suppliers to get wholesale prices. Every new neighbor who joins lowers the price for everyone, and finished pools are tracked through to delivery. My part was the front end.",
    highlights: [
      "Tiered pricing engine: joining runs in one Prisma transaction and recalculates the price for all members",
      "Same-neighborhood guard sends users to an active pool nearby instead of opening a competing one",
      "Supplier KYC: suppliers upload their licences and an admin approves them before their offers go live",
      "Sign-in with Firebase Auth (Google or email) plus Argon2id HttpOnly sessions, role-based portals for users, suppliers and admins",
      "Layered API (route, controller, service, repository) under /api/v1, with pickup codes and rate limits",
    ],
    layers: ["ui", "api", "data"],
    stack: ["Next.js 15", "React 19", "TypeScript", "Prisma", "Neon Postgres", "Firebase Auth", "Argon2", "Zod", "Tailwind CSS 4", "Vitest"],
    repo: "https://github.com/Basel-brg/Jiwar",
    demo: "https://jiwaro.com",
    demoLabel: "Open live site",
    video: "https://drive.google.com/file/d/1uy2a-FTX-1m4MDft-9a7u_SlHgK5DCXj/view?usp=sharing",
  },
  {
    title: "SLAYY — Try the Look Store",
    year: "2026",
    summary:
      "Fashion store built in a 4-hour hackathon by a team of 4. Shoppers tap pins on a model photo to buy single pieces or the whole look, pay cash on delivery or by bank transfer, and watch their order status change live.",
    highlights: [
      "Shoppable lookbook with pins on each outfit, a 10% discount for buying the complete look, and swipeable clothes-rail and sneaker stages",
      "Atomic order API: one Prisma transaction checks stock, recalculates prices on the server and deducts inventory",
      "Bank-transfer checkout with receipt upload to Firebase Storage; admins approve or reject it and the customer sees the change instantly through Firestore",
      "Admin dashboard for products, sizes and looks, with automatic background removal on uploaded product photos",
    ],
    layers: ["ui", "api", "data"],
    stack: ["Next.js 15", "React 19", "TypeScript", "Prisma", "Neon Postgres", "Firebase Auth / Storage / Firestore", "Zod", "Tailwind CSS 4", "Vitest"],
    repo: "https://github.com/Basel-brg/hackathon",
    demo: "https://drive.google.com/file/d/1RQUNWz-7RnP91fMpTrGNYT2urzN7oYw2/view?usp=sharing",
    demoLabel: "Watch demo video",
  },
  {
    title: "BelgeNavi",
    year: "2024 – 2025",
    summary:
      "An assistant for Turkish paperwork, such as residence permits, address registration and company records. Ask a question in Turkish, English or Arabic and get a checklist where every step links to its official source.",
    highlights: [
      "FastAPI back end with a small web UI on top",
      "Multi-step agent: classify the question, retrieve, cite, build the checklist, check the answer",
      "Per-language FAISS search, with Qdrant as an option",
      "Tracing with Langfuse and answer-quality checks with RAGAS and MLflow",
    ],
    layers: ["ui", "api", "data"],
    stack: ["Python", "FastAPI", "Streamlit", "LangGraph", "LangChain", "FAISS", "Qdrant", "Docker"],
    repo: "https://github.com/Abdallaheng2022/BelgeNavi-Ikemat-assistant",
  },
  {
    title: "TrialMatch",
    year: "2025",
    summary:
      "Takes a short patient profile and ranks studies from ClinicalTrials.gov as Likely, Unlikely or Need more info. Each result gives short reasons and a link to the official trial page.",
    highlights: [
      "REST endpoint POST /match built with FastAPI",
      "Streamlit front end for trying it out",
      "Pipeline: intake, trial search, eligibility parsing, rule-based matching, explanation",
      "Guardrails keep answers to the three allowed outcomes and always add a disclaimer",
    ],
    layers: ["ui", "api", "data"],
    stack: ["Python", "FastAPI", "Streamlit", "FAISS"],
    repo: "https://github.com/Abdallaheng2022/Trial-and-matcher-assitant",
  },
  {
    title: "Multi-modal Medical Assistant",
    year: "2024 – 2025",
    summary:
      "Upload a medical report as a PDF or scan, plus an optional image such as an X-ray, then ask questions about it in a chat. Answers are grounded in the text pulled from your documents.",
    highlights: [
      "Streamlit app with model, temperature and chat history controls, and live streamed answers",
      "OCR with Azure Document Intelligence, plus GPT-4o to clean up the extracted text and read images",
      "Hybrid chunking: paragraphs and tables kept whole, plus fixed-size windows for better recall",
      "Switchable vector store: FAISS locally or Azure AI Search in the cloud, with create, save, load and delete",
    ],
    layers: ["ui", "data"],
    stack: ["Python", "Streamlit", "LangChain", "FAISS", "Azure AI Search", "Azure Document Intelligence", "OpenAI"],
    repo: "https://github.com/Abdallaheng2022/Multi-modal_Medical_Assistant",
    demo: "https://drive.google.com/file/d/18nAMFV3y-Kr0JLwqpgWGhJYANnNMrz9S/view?usp=sharing",
    demoLabel: "Watch demo video",
  },
  {
    title: "All Around the World",
    year: "2026",
    summary:
      "Browse every country by flag, population, region and capital. Search by name, filter by region, and open a country to see its currencies, languages and sub-region.",
    highlights: [
      "Data from a public REST API, cached in the browser so later visits load faster",
      "Custom data-fetching hook and client-side routing with a 404 page",
      "Light and dark themes, with the choice saved",
    ],
    layers: ["ui", "api"],
    stack: ["React 19", "React Router", "Tailwind CSS 4", "Vite"],
    repo: "https://github.com/Abdallaheng2022/All_Around_WORLD",
    demo: "https://github.com/user-attachments/assets/4cf04313-472d-40e3-a0f3-6b469651c856",
    demoLabel: "Watch demo video",
  },
  {
    title: "News Feed",
    year: "2026",
    summary:
      "Read the latest news in 10 languages, including Arabic, English and Turkish, with a right-to-left layout for Arabic and Urdu. Search headlines as you type, filter by twelve topics and page through the results.",
    highlights: [
      "Live articles from the NewsData.io REST API, shown as cards with image, summary and author",
      "Search is debounced, and every new keystroke cancels the request still in flight with AbortController",
      "Switching language flips the whole feed, including text direction (dir=\"rtl\")",
      "Twelve category filters, Previous / Next paging, skeleton cards, and clear error and empty states",
    ],
    layers: ["ui", "api"],
    stack: ["React 19", "Material UI", "TanStack Query", "Lodash", "Tailwind CSS 4", "Vite"],
    repo: "https://github.com/Abdallaheng2022/New-Feed-App",
    demo: "https://github.com/user-attachments/assets/b94ef71a-df05-43a1-9565-0b8abe581a4a",
    demoLabel: "Watch demo video",
  },
  {
    title: "Kanban Board",
    year: "2026",
    summary:
      "Plan work on boards of columns and task cards. Create and switch between boards, edit tasks inline, and drag cards to reorder them or move them to another column.",
    highlights: [
      "Drag and drop with dnd-kit: reorder within a column, drop into empty columns, cancel with Esc",
      "Boards, columns and tasks managed through React Context, with Immer for nested updates",
      "Everything saved to localStorage and restored on reload, with no back end",
      "Accessible dialogs and menus built on Radix UI, styled with Tailwind design tokens",
    ],
    layers: ["ui"],
    stack: ["React 19", "TypeScript", "dnd-kit", "Radix UI", "Immer", "Tailwind CSS 4", "Vite"],
    repo: "https://github.com/Abdallaheng2022/kanban-board",
    demo: "https://github.com/user-attachments/assets/796c4905-491d-4511-afaf-38150a973774",
    demoLabel: "Watch demo video",
  },
  {
    title: "Calorie Tracker",
    year: "2026",
    summary:
      "Log meals and see your calorie total for any day. Records are saved in the browser, so they're still there after a reload.",
    highlights: [
      "Modal form with live validation driven by useReducer",
      "Shared state through React Context, with no prop drilling",
      "Nested routes, active links and an error page that sends you home after 10 seconds",
    ],
    layers: ["ui"],
    stack: ["React 19", "React Router 7", "CSS Modules", "localStorage"],
    repo: "https://github.com/Abdallaheng2022/Calorie_Tracker",
    demo: "https://github.com/user-attachments/assets/546a619c-d2a4-4be9-83db-f5e8f93d26d3",
    demoLabel: "Watch demo video",
  },
];

export const SKILLS: { group: string; layer?: Layer; items: string[] }[] = [
  {
    group: "Front end",
    layer: "ui",
    items: [
      "React",
      "Next.js",
      "React Router",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Responsive design",
      "Tailwind CSS",
      "CSS Modules",
      "REST API integration",
      "Vite",
    ],
  },
  {
    group: "Back end",
    layer: "api",
    items: ["Python", "FastAPI", "Node.js", "Express", "REST API design", "Redis", "Streamlit", "Docker", "Kubernetes", "Airflow"],
  },
  {
    group: "Data & AI",
    layer: "data",
    items: [
      "SQL / MySQL",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "FAISS",
      "Qdrant",
      "LangChain",
      "LangGraph",
      "Hugging Face",
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "Pandas",
    ],
  },
  {
    group: "Cloud & tools",
    items: ["Git and GitHub", "GitHub Actions", "npm", "Azure", "Google Cloud", "Terraform", "Langfuse"],
  },
];

export const EXPERIENCE = [
  {
    title: "Junior Data Scientist (freelance)",
    org: "Upwork, remote",
    period: "2018 – present",
    points: [
      "Build and deploy machine learning and deep learning models for international clients.",
      "Run the full data workflow: collection, cleaning, scaling and modeling.",
      "Delivered projects including breast cancer clustering and market text classification.",
      "Keep a consistent 5/5 client rating by meeting deadlines.",
    ],
  },
  {
    title: "NLP Engineering Intern",
    org: "Hattya, Bahrain",
    period: "2019",
    points: [
      "Built and optimized OCR systems for Arabic text documents.",
      "Cleaned, preprocessed and annotated large text datasets.",
      "Trained and validated NLP models and helped integrate them into live workflows.",
    ],
  },
];

export const EDUCATION = [
  {
    title: "MSc in Computer Engineering",
    org: "Bahçeşehir University (BAU), Istanbul",
    period: "2026",
    detail:
      "Thesis: multilingual LLM mind-map generation from text in English, Arabic and Turkish.",
  },
  {
    title: "BSc in Computer Science",
    org: "Helwan University, Cairo",
    period: "2018",
    detail: "Thesis: Arabic and English poetry meter detection using RNNs.",
  },
];

export type Certificate = {
  title: string;
  kind: string;
  issuer: string;
  date: string;
  detail: string;
  serial?: string;
  highlight?: boolean;
  file: string;
  image: string;
};

const CERT_DIR = `${import.meta.env.BASE_URL}certificates/`;

export const CERTIFICATES: Certificate[] = [
  {
    title: "Third Place — CorePro Software Development Using AI",
    kind: "Certificate of Achievement",
    issuer: "Core Istanbul Business Hub",
    date: "2026",
    detail:
      "Third place overall with team Jiwaro, for problem-solving, consistent work through the program and the final hackathon project Jiwar (see Projects), built with AI-assisted development workflows.",
    highlight: true,
    file: `${CERT_DIR}CorePro_Certificate_of_Achievement_Third_Place.pdf`,
    image: `${CERT_DIR}achievement.jpg`,
  },
  {
    title: "CorePro — Software Development Using AI (120 hours)",
    kind: "Certificate of Completion",
    issuer: "Core Istanbul Business Hub",
    date: "2026",
    detail:
      "Intensive in-person program: React, Next.js, TypeScript, Node.js, Express, PostgreSQL, Prisma, authentication and security, Redis, testing, Docker and deployment, and AI-assisted development, ending in a full-stack hackathon.",
    serial: "CORE-SD11-8PWLTX",
    file: `${CERT_DIR}CorePro_Certificate_of_Completion.pdf`,
    image: `${CERT_DIR}completion.jpg`,
  },
];
