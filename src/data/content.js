// ─────────────────────────────────────────────────────────────
// All editable site content lives here. Fields left as empty
// strings/arrays are genuinely missing information — components
// conditionally hide them rather than rendering placeholder text.
// See the bottom of this file for a list of what's still needed.
// ─────────────────────────────────────────────────────────────

export const profile = {
  first: "Binaha",
  last: "Mary Jojy",
  name: "Binaha Mary Jojy",
  degree: "B.Tech — Computer Science & Business Systems",
  institution: "Model Engineering College",
  cgpa: "9.2 / 10",
  focus: "Software · AI/ML ",
  statement:
    "I build software that turns complex information into useful, understandable systems.",
  location: "Kerala, India",
  github: "https://github.com/Binahaagit",
  // Not yet supplied — Contact section hides these buttons until filled in.
  email: "binahamary@gmail.com",
  linkedin: "https://www.linkedin.com/in/binaha-mary",
};

export const about = {
  eyebrow: "Case 000",
  title: "The Analyst",
  paragraphs: [
    "I'm a Computer Science & Business Systems student interested in building software systems that sit at the intersection of engineering, AI, and data.",
    "I enjoy taking messy or complex information — whether ciphertext, resumes, sales data, or user inputs — and turning it into something structured and useful.",
  ],
};

export const skillGroups = [
  { key: "01", label: "Languages", items: ["Python", "C"] },
  { key: "02", label: "Frontend", items: ["React", "HTML", "CSS"] },
  { key: "03", label: "Backend", items: ["FastAPI", "Flask", "Node.js", "Express"] },
  {
    key: "04",
    label: "Data / ML",
    items: ["NumPy", "Pandas", "Scikit-learn"],
  },
  { key: "05", label: "Databases", items: ["MySQL", "MongoDB"] },
  { key: "06", label: "Tools", items: ["Git", "GitHub"] },
];

// ── Projects ────────────────────────────────────────────────
// featured: true → richer, larger treatment (Cases 01–03)
// featured: false → compact treatment (Cases 04–06)
// Optional fields (technicalDetail, highlights, flow, demo) are
// omitted from render entirely when empty — no placeholder text.

export const projects = [
  {
    id: "krypto",
    case: "01",
    name: "KRYPTO",
    subtitle: "Automatic Classical Cipher Analysis & Decryption",
    featured: true,
    whatItDoes:
      "A system that identifies and assists in decrypting classical ciphertexts such as Caesar, Affine, and Vigenère ciphers using statistical analysis and machine learning.",
    howItWorks:
      "Combines text normalization, letter-frequency analysis, entropy, Index of Coincidence, cipher-family classification, and automated key-recovery techniques to analyze ciphertext and narrow down possible decryptions.",
    technicalDetail:
      "Caesar and Affine ciphers are attacked through exhaustive key search with chi-square scoring, while Vigenère analysis uses the Friedman test, Kasiski examination, and frequency-based key recovery.",
    stack: ["Python", "Flask", "NLP", "Machine Learning", "Statistical Analysis"],
    flow: ["Ciphertext", "Feature Extraction", "Cipher Classification", "Key Recovery", "Plaintext"],
    github: "https://github.com/Binahaagit/krypto.git",
    demo: "",
    highlights: [],
  },
  {
    id: "skillsync",
    case: "02",
    name: "SKILLSYNC",
    subtitle: "Semantic Resume ↔ Job Description Analysis",
    featured: true,
    whatItDoes:
      "An AI-powered resume analyzer that compares a candidate's resume with a job description and identifies how well their skills and experience align with the role.",
    howItWorks:
      "Resumes are parsed from PDF/DOCX files, relevant information is extracted, and semantic embeddings are used to compare resume content with job-description requirements.",
    technicalDetail:
      "Uses all-MiniLM-L6-v2 from Sentence Transformers for semantic similarity, alongside PDF/DOCX parsing and NLP-based extraction.",
    stack: ["Python", "FastAPI", "Sentence Transformers", "spaCy", "pdfplumber", "python-docx", "OpenAI"],
    flow: ["Resume", "Parser", "Skills / Experience", "Embeddings", "Semantic Match", "Job Description"],
    github: "https://github.com/Binahaagit/SkillSync.git",
    demo: "",
    highlights: [],
  },
  {
    id: "salesforecasting",
    case: "03",
    name: "SALESFORECASTING",
    subtitle: "End-to-End Sales Forecasting & Demand Intelligence",
    featured: true,
    whatItDoes:
      "An end-to-end data science system that analyzes historical retail sales, forecasts future demand, detects sales anomalies, and segments products into demand groups to support inventory and stocking decisions.",
    howItWorks:
      "Performs exploratory and time-series analysis before comparing multiple forecasting approaches — SARIMA, Prophet, and XGBoost — alongside Isolation Forest and Z-Score anomaly detection, and K-Means/PCA-based product segmentation.",
    technicalDetail:
      "XGBoost forecasting uses lag features and rolling means. Product segmentation uses standardized demand-related features with K-Means clustering (K=3), visualized via PCA. Models were evaluated on a holdout test set using MAE, RMSE, and MAPE.",
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Statsmodels",
      "Prophet",
      "XGBoost",
      "Scikit-learn",
      "Streamlit",
      "Plotly",
    ],
    flow: ["Transaction Data", "Time Series", "Forecast · Anomalies · Segments", "Demand Intelligence"],
    github: "https://github.com/Binahaagit/Sales_Forecasting.git",
    demo: "",
    highlights: [
      "Growing overall trend with recurring holiday spikes in November and December",
      "Products grouped into three demand segments — High-Volume/High-Volatility, Stable Low-Demand, Growing Niche",
      "Interactive Streamlit dashboard: Sales Overview, Forecast Explorer, Anomaly Report, Product Segments",
    ],
  },
  {
    id: "wordloom",
    case: "04",
    name: "WORDLOOM",
    subtitle: "AI Content Generation Pipeline",
    featured: false,
    whatItDoes:
      "A two-agent AI content-generation system that transforms a single input into multiple forms of publishable content.",
    howItWorks:
      "One agent handles verification and fact-checking while another transforms the information into formats such as blog posts, social-media threads, and email teasers.",
    technicalDetail:
      "Built around a FastAPI backend and React frontend, with Google's Gemini API powering the AI workflow.",
    stack: ["React", "FastAPI", "Google Gemini API", "Python", "BeautifulSoup", "PyPDF2", "Requests"],
    flow: ["One Input", "Verify / Fact-check", "Content Generation", "Blog · Thread · Email"],
    github: "",
    demo: "",
    highlights: [],
  },
  {
    id: "growtopia",
    case: "05",
    name: "GROWTOPIA",
    subtitle: "Urban Gardening Assistant",
    featured: false,
    whatItDoes:
      "A web-based assistant designed to help users choose and care for plants based on environmental conditions.",
    howItWorks:
      "Uses factors such as temperature and humidity to recommend suitable plants and provides guidance for identifying potential plant diseases.",
    technicalDetail: "",
    stack: ["React", "JavaScript", "HTML", "CSS"],
    flow: [],
    github: "https://github.com/Binahaagit/growtopia-plant-helper.git",
    demo: "",
    highlights: [],
  },
  {
    id: "attrition",
    case: "06",
    name: "EMPLOYEE ATTRITION",
    subtitle: "Predicting Employee Churn Risk",
    featured: false,
    whatItDoes:
      "A machine-learning project that analyzes employee and workplace attributes to identify patterns associated with employee attrition.",
    howItWorks:
      "The IBM HR dataset was processed and analyzed using Python, Pandas, and NumPy before applying machine-learning techniques to build an attrition prediction model.",
    technicalDetail: "Feature preprocessing and model evaluation were performed using Scikit-learn.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning"],
    flow: [],
    github: "https://github.com/Binahaagit/Employee_Attrition.git",
    demo: "",
    highlights: [],
  },
];

// ── Experience ──────────────────────────────────────────────
// Company names and dates are not yet supplied. Fields left
// empty are hidden by the Experience component rather than
// showing placeholder text.

export const experience = [
  {
    id: "internship-1",
    period: "2 months",
    role: "AI Data Science Intern",
    org: "Xylofy AI",
    summary: "Developed and evaluated machine learning models using Python, analysed structured datasets, automated data preprocessing workflows, and collaborated using Git to deliver predictive analytics solutions.",
  },
  {
    id: "internship-2",
    period: "ongoing",
    role: "Agentic AI & Workflow Design Intern ",
    org: "Lorem Publishing",
    summary:
      "Worked on ERPNext process design and customisation, contributing to authentication integration and chatbot UI development for an AI assistant. Analysed business workflows to support automation and AI-driven platform upgrades.",
  },
];

export const achievements = [
  // Left empty on purpose — add real achievements only.
];

export const contact = {
  heading: "Final Transmission",
  body: "If you're building something interesting, I'd like to hear about it.",
};

// ─────────────────────────────────────────────────────────────
// STILL MISSING — supply these to complete the site:
// 1. profile.email — used for the Contact section's mailto button
// 2. profile.linkedin — used for the Contact section's LinkedIn button
// 3. experience[].org and experience[].period — company names and dates
//    for both internships (currently hidden until filled in)
// 4. SkillSync — a GitHub repo link, if you want a Source button to show
// 5. WordLoom, Growtopia, Employee Attrition — GitHub repo links
// ─────────────────────────────────────────────────────────────
