export type Section =
  | { type: "bullets"; heading: string; emoji: string; items: string[] }
  | { type: "metrics"; heading?: string; items: { value: string; label: string }[] }
  | { type: "table"; heading: string; headers: string[]; rows: string[][] }
  | { type: "cards"; heading: string; items: { title: string; sub: string; tags: string[]; badge?: string }[] }
  | { type: "text"; heading?: string; content: string }
  | { type: "pills"; heading: string; items: string[] }
  | { type: "contact" };

export interface AIResponse {
  summary: string;
  sections: Section[];
  followUps: string[];
}

/* ───────── Response library ───────── */

const responses: Record<string, AIResponse> = {

  greeting: {
    summary: "👋 Hi! I'm Karthik's Portfolio Guide — ask me anything.",
    sections: [
      {
        type: "cards", heading: "🚀 Quick Explore",
        items: [
          { title: "About Karthik", sub: "Who he is and what he builds", tags: [], badge: "Start here" },
          { title: "Top Projects", sub: "Recommendation Engine, SentimentLens, CNN", tags: [], badge: "3 projects" },
          { title: "Why Hire Him?", sub: "Skills, impact, availability", tags: [], badge: "Recruiters" },
        ],
      },
    ],
    followUps: ["Tell me about Karthik", "Show his projects", "Why should I hire him?", "What skills does he have?"],
  },

  about: {
    summary: "📌 Karthik Tunuguntla is a B.Tech AI & ML student building production-grade ML systems.",
    sections: [
      {
        type: "bullets", heading: "👨‍💻 Who He Is", emoji: "👨‍💻",
        items: [
          "Data Scientist & Machine Learning Engineer",
          "B.Tech AI & ML — DVR & Dr. HS MIC College (2023–2027)",
          "CGPA: 8.43 — Vijayawada, Andhra Pradesh, India",
          "Specializes in Recommendation Systems, NLP & FastAPI backends",
          "2 internships completed — currently interning at Zaalima Development",
        ],
      },
      {
        type: "metrics",
        items: [
          { value: "317K+", label: "Customers Served" },
          { value: "8.43", label: "CGPA" },
          { value: "2", label: "Internships" },
          { value: "3", label: "ML Projects" },
        ],
      },
      {
        type: "pills", heading: "✔ Quick Summary",
        items: ["Python", "FastAPI", "TensorFlow", "Redis", "Machine Learning", "NLP", "Docker"],
      },
    ],
    followUps: ["Show his projects", "Show his skills", "What's his experience?", "Why hire him?"],
  },

  skills: {
    summary: "📌 Karthik's skills span ML/AI, Python, backend engineering, and data science.",
    sections: [
      {
        type: "bullets", heading: "💻 Programming", emoji: "💻",
        items: ["Python (primary)", "SQL", "JavaScript", "TypeScript"],
      },
      {
        type: "bullets", heading: "🧠 Machine Learning & AI", emoji: "🧠",
        items: [
          "TensorFlow — Two-Tower Neural Retrieval",
          "Scikit-learn — Collaborative Filtering, feature engineering",
          "HuggingFace Transformers — RoBERTa, NLP models",
          "FAISS — vector similarity search",
          "CNN — computer vision, hand gesture recognition",
          "NLP — sentiment analysis, emotion detection, spaCy, NLTK",
          "Prophet — time-series forecasting",
        ],
      },
      {
        type: "bullets", heading: "⚙️ Backend & Infrastructure", emoji: "⚙️",
        items: [
          "FastAPI — 5+ production REST APIs",
          "Redis — caching (150× speedup achieved)",
          "Docker — containerization",
          "Apache Airflow — automated ML retraining pipelines",
        ],
      },
      {
        type: "bullets", heading: "📊 Data Science", emoji: "📊",
        items: ["Pandas, NumPy", "Plotly, Streamlit dashboards", "EDA, feature engineering", "Model explainability"],
      },
      {
        type: "pills", heading: "✔ Top Skills",
        items: ["Python", "TensorFlow", "FastAPI", "Redis", "FAISS", "Docker", "Scikit-learn", "Airflow"],
      },
    ],
    followUps: ["Show his projects", "What's his ML experience?", "Backend technologies?", "Why hire him?"],
  },

  projects: {
    summary: "📌 Karthik has built 3 production-quality ML systems end-to-end.",
    sections: [
      {
        type: "cards", heading: "🚀 Featured Projects",
        items: [
          {
            title: "Neural Recommendation Engine",
            sub: "Hybrid CF + Two-Tower Neural Retrieval serving 317K+ customers",
            tags: ["FastAPI", "TensorFlow", "Redis", "FAISS", "Docker"],
            badge: "Production",
          },
          {
            title: "SentimentLens",
            sub: "Multi-model NLP dashboard — sentiment, emotions, forecasting",
            tags: ["RoBERTa", "HuggingFace", "Streamlit", "Plotly", "Prophet"],
            badge: "Completed",
          },
          {
            title: "Hand Gesture Recognition",
            sub: "Real-time CNN gesture classifier with data augmentation",
            tags: ["TensorFlow", "CNN", "OpenCV", "NumPy"],
            badge: "Completed",
          },
        ],
      },
    ],
    followUps: ["Explain Recommendation Engine", "Explain SentimentLens", "Show architecture", "GitHub?"],
  },

  recommendation: {
    summary: "📌 A production hybrid recommendation system combining Collaborative Filtering + Neural Two-Tower Retrieval.",
    sections: [
      {
        type: "bullets", heading: "🧩 Problem → Solution", emoji: "🧩",
        items: [
          "Problem: Generic, non-personalized recommendations for 317K+ customers",
          "Solution: Hybrid engine — Collaborative Filtering + Neural Two-Tower + FAISS + Redis",
          "Cold-start handled with neural embeddings instead of pure CF",
          "150× faster cached responses via Redis TTL strategy",
        ],
      },
      {
        type: "metrics",
        items: [
          { value: "317K+", label: "Customers" },
          { value: "61K+", label: "Products" },
          { value: "500K+", label: "Transactions" },
          { value: "150×", label: "Cache Speedup" },
          { value: "5+", label: "REST APIs" },
          { value: "0", label: "Stress-Test Errors" },
        ],
      },
      {
        type: "bullets", heading: "🛠 My Contributions", emoji: "🛠",
        items: [
          "Designed and built all 5 FastAPI REST endpoints",
          "Integrated Redis caching layer (150× speedup)",
          "Built Apache Airflow automated retraining pipeline",
          "Implemented explainability (/why-recommended) endpoint",
          "Dockerized the entire service for production",
          "Designed cold-start fallback strategy",
        ],
      },
      {
        type: "bullets", heading: "🏗 Architecture", emoji: "🏗",
        items: [
          "Request → FastAPI → Cache check (Redis)",
          "Cache miss → Hybrid Engine (CF + Two-Tower Neural)",
          "Two-Tower embeddings → FAISS vector retrieval",
          "Results ranked → cached in Redis → response",
          "Apache Airflow triggers retraining on schedule",
        ],
      },
      {
        type: "pills", heading: "✔ Tech Stack",
        items: ["Python", "FastAPI", "TensorFlow", "Scikit-learn", "FAISS", "Redis", "Docker", "Apache Airflow", "Pandas"],
      },
    ],
    followUps: ["Show all projects", "What APIs were built?", "Performance metrics?", "GitHub?"],
  },

  sentimentlens: {
    summary: "📌 SentimentLens is a multi-model NLP dashboard for sentiment analysis, emotion detection, and forecasting.",
    sections: [
      {
        type: "bullets", heading: "🔍 Features", emoji: "🔍",
        items: [
          "RoBERTa sentiment classification (positive/negative/neutral)",
          "Emotion detection — joy, anger, fear, sadness",
          "Aspect-based sentiment analysis (granular per topic)",
          "Time-series forecasting with Prophet",
          "Tweet explorer + interactive word clouds",
          "Plotly interactive charts + Streamlit dashboard",
        ],
      },
      {
        type: "bullets", heading: "🏗 Architecture", emoji: "🏗",
        items: [
          "HuggingFace Transformers for model loading",
          "spaCy + NLTK for text preprocessing",
          "Prophet for trend forecasting",
          "Streamlit for interactive UI",
          "Plotly for charts and word cloud visualization",
        ],
      },
      {
        type: "pills", heading: "✔ Tech Stack",
        items: ["Python", "RoBERTa", "HuggingFace", "spaCy", "NLTK", "Streamlit", "Plotly", "Prophet"],
      },
    ],
    followUps: ["Show all projects", "Recommend Engine?", "Hand Gesture CNN?", "GitHub?"],
  },

  experience: {
    summary: "📌 Karthik has completed 2 ML/Data Science internships.",
    sections: [
      {
        type: "table", heading: "💼 Work Experience",
        headers: ["Company", "Role", "Period", "Status"],
        rows: [
          ["Zaalima Development Pvt. Ltd.", "Data Science & ML Intern", "May–Aug 2026", "🟡 Ongoing"],
          ["SkillCraft Technology", "Machine Learning Intern", "Dec 2025", "✅ Completed"],
        ],
      },
      {
        type: "bullets", heading: "⚡ Key Work", emoji: "⚡",
        items: [
          "Built FastAPI REST APIs for recommendation engine (Zaalima)",
          "Analytics + explainability endpoints (Zaalima)",
          "Redis caching strategy — 150× speedup (Zaalima)",
          "ML models with 95%+ accuracy (SkillCraft)",
          "Feature engineering, hyperparameter tuning (SkillCraft)",
        ],
      },
    ],
    followUps: ["Show projects built during internships", "Skills used?", "Education?", "Why hire him?"],
  },

  education: {
    summary: "📌 Karthik is pursuing B.Tech AI & ML with a CGPA of 8.43.",
    sections: [
      {
        type: "bullets", heading: "🎓 Education", emoji: "🎓",
        items: [
          "B.Tech — Artificial Intelligence & Machine Learning",
          "DVR & Dr. HS MIC College of Technology",
          "2023 – 2027 (Expected Graduation)",
          "CGPA: 8.43 / 10.0",
          "Vijayawada, Andhra Pradesh, India",
        ],
      },
      {
        type: "metrics",
        items: [
          { value: "8.43", label: "CGPA" },
          { value: "2027", label: "Graduation" },
          { value: "4", label: "Years Program" },
        ],
      },
    ],
    followUps: ["Show certifications", "Show experience", "Show projects", "Contact Karthik"],
  },

  certificates: {
    summary: "📌 Karthik holds 5 industry certifications in ML, Deep Learning, and Cloud.",
    sections: [
      {
        type: "bullets", heading: "📜 Certifications", emoji: "📜",
        items: [
          "✅ Machine Learning Specialization — Coursera",
          "✅ Deep Learning Specialization — deeplearning.ai",
          "✅ Python for Data Science — IBM",
          "✅ TensorFlow Developer Certificate",
          "🔄 AWS Cloud Practitioner — In Progress",
        ],
      },
    ],
    followUps: ["Show skills", "Show education", "Contact Karthik"],
  },

  achievements: {
    summary: "📌 Karthik's work has had measurable real-world impact at scale.",
    sections: [
      {
        type: "metrics",
        items: [
          { value: "317K+", label: "Customers Served" },
          { value: "150×", label: "API Speedup" },
          { value: "95%+", label: "Model Accuracy" },
          { value: "8.43", label: "CGPA" },
        ],
      },
      {
        type: "bullets", heading: "🏆 Key Achievements", emoji: "🏆",
        items: [
          "Built production recommendation engine serving 317K+ customers",
          "Achieved 150× speed improvement with Redis caching strategy",
          "ML models with 95%+ accuracy at SkillCraft internship",
          "Maintained 8.43 CGPA throughout B.Tech AI & ML",
          "Built 3 complete, end-to-end ML systems as a student",
        ],
      },
    ],
    followUps: ["Show projects", "View experience", "Why hire him?", "Contact Karthik"],
  },

  hire: {
    summary: "📌 Karthik brings both ML theory and production engineering experience — rare for a student.",
    sections: [
      {
        type: "bullets", heading: "🌟 Why Hire Karthik?", emoji: "🌟",
        items: [
          "Built production-grade ML system — 317K+ customers, 500K+ transactions",
          "Full-stack ML engineer: from model training to FastAPI deployment",
          "Knows Redis caching, FAISS vector search, Docker, and Airflow pipelines",
          "RoBERTa-level NLP + CNN computer vision experience",
          "2 internships completed — already knows professional workflows",
          "8.43 CGPA — strong theoretical foundation",
          "Available now for internships and full-time roles",
        ],
      },
      {
        type: "pills", heading: "✔ He Can Contribute Immediately With",
        items: ["ML Engineering", "FastAPI Backends", "Recommendation Systems", "NLP", "Data Science", "Python", "Production AI"],
      },
    ],
    followUps: ["Download Resume", "How to contact him?", "Show projects", "View experience"],
  },

  contact: {
    summary: "📌 Karthik is actively looking for internships and full-time roles.",
    sections: [
      { type: "contact" },
      {
        type: "pills", heading: "✅ Open To",
        items: ["Internship", "Full-Time", "ML Engineer", "Data Scientist", "Backend Engineer", "AI Engineer"],
      },
    ],
    followUps: ["Show resume", "View projects", "Why hire him?"],
  },

  backend: {
    summary: "📌 Karthik has built production FastAPI backends with Redis, Docker, and Airflow.",
    sections: [
      {
        type: "bullets", heading: "⚙️ Backend Engineering", emoji: "⚙️",
        items: [
          "FastAPI — designed and built 5+ production REST endpoints",
          "Redis caching — TTL-based strategy, 150× speedup",
          "Docker — containerized ML services end-to-end",
          "Apache Airflow — automated model retraining pipelines",
          "FAISS — vector similarity search at scale (61K+ items)",
          "Pydantic — request/response schema validation",
        ],
      },
      {
        type: "metrics",
        items: [
          { value: "5+", label: "REST APIs Built" },
          { value: "150×", label: "Cache Speedup" },
          { value: "61K+", label: "Products Indexed" },
        ],
      },
    ],
    followUps: ["Show ML experience", "Explain Recommendation Engine", "Show skills", "Contact Karthik"],
  },

  mlexperience: {
    summary: "📌 Karthik has hands-on ML experience from neural networks to NLP to computer vision.",
    sections: [
      {
        type: "bullets", heading: "🧠 ML Experience", emoji: "🧠",
        items: [
          "Neural Two-Tower Model (TensorFlow) for recommendation retrieval",
          "Collaborative Filtering (Scikit-learn) for personalization",
          "RoBERTa (HuggingFace) for sentiment classification",
          "CNN (TensorFlow) for real-time hand gesture recognition",
          "Prophet for time-series sentiment forecasting",
          "Feature engineering + hyperparameter tuning (SkillCraft — 95%+ accuracy)",
        ],
      },
      {
        type: "pills", heading: "✔ ML Toolkit",
        items: ["TensorFlow", "Scikit-learn", "HuggingFace", "RoBERTa", "CNN", "FAISS", "Prophet", "spaCy"],
      },
    ],
    followUps: ["Show all projects", "Backend skills?", "Explain Recommendation Engine", "Why hire him?"],
  },

  fallback: {
    summary: "📌 I can guide you through Karthik's portfolio — here's what I know.",
    sections: [
      {
        type: "bullets", heading: "💡 Try asking about", emoji: "💡",
        items: [
          "His projects — Recommendation Engine, SentimentLens, CNN",
          "His skills — Python, TensorFlow, FastAPI, Redis, Docker",
          "His experience — 2 internships in ML & Data Science",
          "His education — B.Tech AI & ML, CGPA 8.43",
          "Why you should hire him",
          "How to contact him",
        ],
      },
    ],
    followUps: ["Tell me about Karthik", "Show his projects", "What skills does he have?", "Why hire him?"],
  },
};

/* ───────── Intent matcher ───────── */

export function matchQuery(query: string): AIResponse {
  const q = query.toLowerCase().trim();

  if (!q || /^(hi|hello|hey|start|begin)$/.test(q)) return responses.greeting;

  if (/who is|tell me about|about karthik|introduce|overview|summary|profile/i.test(q)) return responses.about;
  if (/why hire|should i hire|hire him|worth hiring|value|strengths|what makes him/i.test(q)) return responses.hire;
  if (/skill|technolog|stack|language|framework|tools|know how|expertise/i.test(q)) return responses.skills;
  if (/machine learning|ml experience|deep learning|neural|ai experience/i.test(q)) return responses.mlexperience;
  if (/backend|api|fastapi|rest|server|redis|docker|airflow|infra/i.test(q)) return responses.backend;
  if (/project|built|portfolio|showcase/i.test(q) && !/recommend|sentiment|gesture/i.test(q)) return responses.projects;
  if (/recommend|recommendation engine|two.tower|collaborative|faiss/i.test(q)) return responses.recommendation;
  if (/sentimentlens|sentiment lens|nlp dashboard|roberta|emotion/i.test(q)) return responses.sentimentlens;
  if (/gesture|hand|cnn|computer vision|opencv/i.test(q)) return responses.sentimentlens; // reuse structure
  if (/internship|experience|work|job|company|skillcraft|zaalima/i.test(q)) return responses.experience;
  if (/education|college|degree|university|study|cgpa|gpa|grade|btech/i.test(q)) return responses.education;
  if (/certificate|certification|course|coursera|deeplearning|ibm|aws/i.test(q)) return responses.certificates;
  if (/achievement|accomplish|milestone|award|impact|metric/i.test(q)) return responses.achievements;
  if (/contact|email|reach|linkedin|github|social|how to reach/i.test(q)) return responses.contact;
  if (/available|hire|open to|looking for|opportunity/i.test(q)) return responses.contact;

  return responses.fallback;
}

export const suggestedQuestions = [
  "Tell me about Karthik",
  "Show his projects",
  "What skills does he have?",
  "Why should I hire him?",
  "Explain the Recommendation Engine",
  "What's his ML experience?",
  "View his experience",
  "How can I contact him?",
];
