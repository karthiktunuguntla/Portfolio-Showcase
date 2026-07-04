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
          { title: "Why Hire Him?", sub: "Skills, experience, availability", tags: [], badge: "Recruiters" },
        ],
      },
    ],
    followUps: ["Tell me about Karthik", "Show his projects", "Why should I hire him?", "What skills does he have?"],
  },

  about: {
    summary: "📌 Karthik Tunuguntla is a B.Tech AI & ML student building real-world ML systems.",
    sections: [
      {
        type: "bullets", heading: "👨‍💻 Who He Is", emoji: "👨‍💻",
        items: [
          "Aspiring Data Scientist & Machine Learning Engineer",
          "B.Tech AI & ML — DVR & Dr. HS MIC College (2023–2027)",
          "CGPA: 8.43 — Vijayawada, Andhra Pradesh, India",
          "Specializes in Recommendation Systems, NLP & FastAPI backends",
          "2 internships completed — currently interning at Zaalima Development",
        ],
      },
      {
        type: "metrics",
        items: [
          { value: "8.43", label: "CGPA" },
          { value: "2", label: "Internships" },
          { value: "3", label: "ML Projects" },
          { value: "8+", label: "Certificates" },
        ],
      },
      {
        type: "pills", heading: "✔ Tech He Works With",
        items: ["Python", "FastAPI", "TensorFlow", "Scikit-learn", "NLP", "Pandas", "NumPy"],
      },
    ],
    followUps: ["Show his projects", "Show his skills", "What's his experience?", "Why hire him?"],
  },

  skills: {
    summary: "📌 Karthik works with ML/AI, Python, FastAPI, and data science tools.",
    sections: [
      {
        type: "bullets", heading: "💻 Programming", emoji: "💻",
        items: ["Python (primary language)"],
      },
      {
        type: "bullets", heading: "🧠 Machine Learning", emoji: "🧠",
        items: ["Scikit-learn", "TensorFlow", "Pandas", "NumPy"],
      },
      {
        type: "bullets", heading: "⚙️ Backend", emoji: "⚙️",
        items: ["FastAPI", "REST APIs"],
      },
      {
        type: "bullets", heading: "📊 Data Science", emoji: "📊",
        items: ["Data Preprocessing", "Feature Engineering", "Data Visualization"],
      },
      {
        type: "bullets", heading: "🛠 Tools", emoji: "🛠",
        items: ["Git", "GitHub", "VS Code", "Postman", "LaTeX"],
      },
      {
        type: "pills", heading: "✔ Technologies He Works With",
        items: ["Python", "TensorFlow", "FastAPI", "Scikit-learn", "Pandas", "NumPy"],
      },
    ],
    followUps: ["Show his projects", "What's his ML experience?", "Backend technologies?", "Why hire him?"],
  },

  projects: {
    summary: "📌 Karthik has built 3 end-to-end ML systems as a student.",
    sections: [
      {
        type: "cards", heading: "🚀 Featured Projects",
        items: [
          {
            title: "Neural Recommendation Engine",
            sub: "Hybrid CF + Two-Tower Neural Retrieval with FastAPI backend",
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
          "Built on the H&M dataset — 317K customers, 61K products, 500K transactions",
          "Solution: Hybrid engine — Collaborative Filtering + Neural Two-Tower + FAISS + Redis",
          "Cold-start handled with neural embeddings instead of pure CF",
          "Redis caching strategy reduced latency significantly",
        ],
      },
      {
        type: "metrics",
        items: [
          { value: "317K", label: "Dataset Customers" },
          { value: "61K", label: "Dataset Products" },
          { value: "500K", label: "Transactions" },
          { value: "5+", label: "REST APIs" },
        ],
      },
      {
        type: "bullets", heading: "🛠 Karthik's Contributions", emoji: "🛠",
        items: [
          "Designed and built all 5 FastAPI REST endpoints",
          "Integrated Redis caching layer for performance",
          "Built Apache Airflow automated retraining pipeline",
          "Implemented explainability (/why-recommended) endpoint",
          "Dockerized the entire service",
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
    followUps: ["Show all projects", "What APIs were built?", "GitHub?", "Why hire him?"],
  },

  sentimentlens: {
    summary: "📌 SentimentLens is a multi-model NLP dashboard for sentiment analysis, emotion detection, and forecasting.",
    sections: [
      {
        type: "bullets", heading: "🔍 Features", emoji: "🔍",
        items: [
          "RoBERTa sentiment classification (positive/negative/neutral)",
          "Emotion detection — joy, anger, fear, sadness",
          "Aspect-based sentiment analysis",
          "Time-series forecasting with Prophet",
          "Tweet explorer + interactive word clouds",
          "Plotly charts + Streamlit dashboard",
        ],
      },
      {
        type: "bullets", heading: "🏗 Architecture", emoji: "🏗",
        items: [
          "HuggingFace Transformers for model loading",
          "spaCy + NLTK for text preprocessing",
          "Prophet for trend forecasting",
          "Streamlit for interactive UI",
          "Plotly for charts and visualizations",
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
          "Redis caching implementation (Zaalima)",
          "ML model development with feature engineering (SkillCraft)",
          "Hyperparameter tuning and model evaluation (SkillCraft)",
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
          { value: "4", label: "Year Program" },
        ],
      },
    ],
    followUps: ["Show certifications", "Show experience", "Show projects", "Contact Karthik"],
  },

  certificates: {
    summary: "📌 Karthik holds multiple industry certifications in ML, Deep Learning, and Cloud.",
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
    summary: "📌 Karthik has built production-quality ML systems and maintained a strong academic record.",
    sections: [
      {
        type: "bullets", heading: "🏆 Key Achievements", emoji: "🏆",
        items: [
          "Built production-ready recommendation engine on H&M dataset (317K customers, 61K products)",
          "Developed multi-model NLP dashboard with RoBERTa, Prophet, and Streamlit",
          "Completed 2 internships in ML and Data Science",
          "Maintained 8.43 CGPA throughout B.Tech AI & ML",
          "Built 3 complete, end-to-end ML systems as a student",
        ],
      },
      {
        type: "metrics",
        items: [
          { value: "8.43", label: "CGPA" },
          { value: "2", label: "Internships" },
          { value: "3", label: "ML Projects" },
          { value: "8+", label: "Certificates" },
        ],
      },
    ],
    followUps: ["Show projects", "View experience", "Why hire him?", "Contact Karthik"],
  },

  hire: {
    summary: "📌 Karthik brings both ML theory and real internship experience — rare for a student.",
    sections: [
      {
        type: "bullets", heading: "🌟 Why Hire Karthik?", emoji: "🌟",
        items: [
          "Built end-to-end ML systems — from model training to FastAPI deployment",
          "Applied ML in 2 real internships — not just academic projects",
          "Works with FastAPI, Redis, FAISS, Docker, and Airflow",
          "NLP experience with RoBERTa + CNN computer vision",
          "Strong academic record — 8.43 CGPA in AI & ML",
          "Available now for internships and entry-level roles",
        ],
      },
      {
        type: "pills", heading: "✔ He Can Contribute Immediately With",
        items: ["Machine Learning", "FastAPI Backends", "Recommendation Systems", "NLP", "Data Science", "Python"],
      },
    ],
    followUps: ["Download Resume", "How to contact him?", "Show projects", "View experience"],
  },

  contact: {
    summary: "📌 Karthik is actively looking for internships and entry-level opportunities.",
    sections: [
      { type: "contact" },
      {
        type: "pills", heading: "✅ Open To",
        items: ["Internship", "Entry-Level", "ML Engineer", "Data Scientist", "AI Engineer"],
      },
    ],
    followUps: ["Show resume", "View projects", "Why hire him?"],
  },

  backend: {
    summary: "📌 Karthik has built FastAPI backends with Redis caching, Docker, and Airflow pipelines.",
    sections: [
      {
        type: "bullets", heading: "⚙️ Backend Engineering", emoji: "⚙️",
        items: [
          "FastAPI — designed and built REST endpoints for a recommendation system",
          "Redis caching — TTL-based strategy for performance optimization",
          "Docker — containerized ML services end-to-end",
          "Apache Airflow — automated model retraining pipelines",
          "FAISS — vector similarity search",
          "Pydantic — request/response schema validation",
        ],
      },
    ],
    followUps: ["Show ML experience", "Explain Recommendation Engine", "Show skills", "Contact Karthik"],
  },

  mlexperience: {
    summary: "📌 Karthik has applied ML across recommendation systems, NLP, and computer vision.",
    sections: [
      {
        type: "bullets", heading: "🧠 ML Experience", emoji: "🧠",
        items: [
          "Neural Two-Tower Model (TensorFlow) for recommendation retrieval",
          "Collaborative Filtering (Scikit-learn) for personalization",
          "RoBERTa (HuggingFace) for sentiment classification",
          "CNN (TensorFlow) for real-time hand gesture recognition",
          "Prophet for time-series sentiment forecasting",
          "Feature engineering + hyperparameter tuning at SkillCraft internship",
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
          "His skills — Python, TensorFlow, FastAPI, Scikit-learn",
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
  if (/gesture|hand|cnn|computer vision|opencv/i.test(q)) return responses.sentimentlens;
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
