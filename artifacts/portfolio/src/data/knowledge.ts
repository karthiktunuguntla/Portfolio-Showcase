export const knowledge = {
  name: "Karthik Tunuguntla",
  title: "Data Scientist | Machine Learning Engineer",
  location: "Vijayawada, Andhra Pradesh, India",
  email: "karthiktunuguntla000@gmail.com",
  github: "https://github.com/karthiktunuguntla",
  linkedin: "https://www.linkedin.com/in/karthiktunuguntla/",
  available: true,

  about: `Karthik Tunuguntla is a B.Tech student specializing in Artificial Intelligence & Machine Learning at DVR & Dr. HS MIC College of Technology (2023–2027, CGPA 8.43). He's a passionate Data Scientist and ML Engineer who builds production-grade AI systems — from hybrid recommendation engines to NLP dashboards. He has completed two internships and built multiple end-to-end ML systems using Python, FastAPI, TensorFlow, Redis, FAISS, and Docker.`,

  skills: {
    ml: ["Machine Learning", "Deep Learning", "Neural Networks", "Collaborative Filtering", "Two-Tower Neural Retrieval", "NLP", "Sentiment Analysis", "Computer Vision", "CNN", "Recommendation Systems"],
    languages: ["Python", "SQL", "JavaScript", "TypeScript"],
    frameworks: ["TensorFlow", "Scikit-learn", "HuggingFace Transformers", "FastAPI", "Streamlit", "NumPy", "Pandas", "NLTK", "spaCy", "Prophet"],
    infrastructure: ["Redis", "FAISS", "Docker", "Apache Airflow", "REST APIs"],
    tools: ["Git", "Jupyter Notebook", "VS Code", "Postman"],
  },

  projects: [
    {
      name: "Context-Aware Neural Recommendation Engine",
      status: "Production Project",
      stack: ["Python", "FastAPI", "Redis", "TensorFlow", "Scikit-learn", "FAISS", "Docker", "Apache Airflow"],
      metrics: { customers: "317K+", products: "61K+", transactions: "500K+", cacheSpeedup: "150×", apis: "5+", errors: 0 },
      description: "Production-grade hybrid recommendation system combining Collaborative Filtering and Two-Tower Neural Retrieval with FAISS vector search, Redis caching, and Apache Airflow automated retraining. Achieves 150× speedup on cached requests.",
      apis: ["/recommend", "/why-recommended", "/analytics", "/retrain-model", "/health"],
    },
    {
      name: "SentimentLens",
      status: "Completed",
      stack: ["Python", "Transformers", "HuggingFace", "RoBERTa", "Streamlit", "Plotly", "Prophet", "spaCy", "NLTK"],
      description: "Multi-model NLP dashboard combining RoBERTa sentiment analysis, emotion detection, aspect-based sentiment analysis, time-series forecasting with Prophet, tweet explorer, and word clouds.",
    },
    {
      name: "Hand Gesture Recognition",
      status: "Completed",
      stack: ["Python", "TensorFlow", "CNN", "OpenCV", "NumPy"],
      description: "Real-time CNN-based hand gesture classification system with data augmentation, dropout regularization, and custom dataset training for high accuracy across lighting conditions.",
    },
  ],

  education: [
    {
      degree: "B.Tech — Artificial Intelligence & Machine Learning",
      institution: "DVR & Dr. HS MIC College of Technology",
      period: "2023–2027",
      cgpa: "8.43",
    },
  ],

  experience: [
    {
      role: "Machine Learning Intern",
      company: "SkillCraft Technology",
      period: "December 2025",
      highlights: ["Built ML models with 95%+ accuracy", "Feature engineering and data preprocessing", "Hyperparameter tuning", "Model evaluation and deployment"],
    },
    {
      role: "Data Science & ML Intern",
      company: "Zaalima Development Pvt. Ltd.",
      period: "May 2026 – August 2026",
      highlights: ["Building recommendation engine REST APIs", "Analytics and explainability endpoints", "FastAPI integration", "Redis caching strategy"],
    },
  ],

  certificates: [
    "Machine Learning Specialization — Coursera",
    "Deep Learning Specialization — deeplearning.ai",
    "Python for Data Science — IBM",
    "TensorFlow Developer Certificate",
    "AWS Cloud Practitioner (in progress)",
  ],

  achievements: [
    "Built production recommendation engine serving 317K+ customers",
    "Achieved 150× cache speedup with Redis integration",
    "Maintained CGPA of 8.43 in B.Tech AI & ML",
    "Completed two ML/Data Science internships",
    "Built 3 production-quality ML projects",
  ],

  whyHireMe: `Karthik combines strong theoretical ML knowledge with real production experience. He built a full recommendation engine serving 317K+ customers, knows both the math (Collaborative Filtering, Neural Two-Tower, FAISS) and the engineering (FastAPI, Redis, Docker, Airflow). He writes clean code, understands system design, and is continuously learning. He's available for internships and full-time roles in ML, Data Science, or Backend/AI Engineering.`,
};

export type KnowledgeBase = typeof knowledge;

export function matchQuery(query: string): string {
  const q = query.toLowerCase().trim();

  if (q === "" || q === "hi" || q === "hello" || q === "hey") {
    return `Hi! I'm KT's AI assistant. Ask me anything about Karthik — his skills, projects, experience, or why you should hire him. Try one of the suggestions below!`;
  }

  if (/who is|tell me about|introduce|about karthik/i.test(q)) {
    return `**${knowledge.name}** is a ${knowledge.title} based in ${knowledge.location}.\n\n${knowledge.about}`;
  }

  if (/why hire|why should|hire him|worth hiring|valuable|strengths/i.test(q)) {
    return `**Why Hire Karthik?**\n\n${knowledge.whyHireMe}`;
  }

  if (/contact|email|reach|linkedin|github|social/i.test(q)) {
    return `**Contact Karthik:**\n\n📧 **Email:** ${knowledge.email}\n🐙 **GitHub:** ${knowledge.github}\n💼 **LinkedIn:** ${knowledge.linkedin}\n📍 **Location:** ${knowledge.location}\n\n✅ Currently **available** for internships and full-time roles.`;
  }

  if (/skill|technolog|stack|language|framework|know|expertise/i.test(q)) {
    return `**Karthik's Skills:**\n\n🧠 **ML/AI:** ${knowledge.skills.ml.join(", ")}\n\n💻 **Languages:** ${knowledge.skills.languages.join(", ")}\n\n🛠 **Frameworks:** ${knowledge.skills.frameworks.join(", ")}\n\n⚙️ **Infrastructure:** ${knowledge.skills.infrastructure.join(", ")}`;
  }

  if (/python|fastapi|redis|tensorflow|faiss|docker|airflow|scikit|pandas|numpy/i.test(q)) {
    return `**Backend & ML Stack:**\n\nKarthik is proficient in Python, FastAPI (REST APIs), TensorFlow (Two-Tower neural models), Scikit-learn (Collaborative Filtering), FAISS (vector search), Redis (caching), Docker, and Apache Airflow (pipeline orchestration). He used all of these together in his Neural Recommendation Engine project.`;
  }

  if (/nlp|sentiment|natural language|bert|roberta|transformer/i.test(q)) {
    return `**NLP Experience:**\n\nKarthik built **SentimentLens**, a multi-model NLP dashboard using RoBERTa for sentiment classification, emotion detection, aspect-based analysis, and time-series forecasting with Prophet. He uses HuggingFace Transformers, spaCy, and NLTK.`;
  }

  if (/recommend|recommendation engine/i.test(q)) {
    const p = knowledge.projects[0];
    return `**${p.name}**\n\n${p.description}\n\n📊 **Metrics:** ${p.metrics.customers} customers, ${p.metrics.products} products, ${p.metrics.transactions} transactions, ${p.metrics.cacheSpeedup} cache speedup.\n\n🔧 **Stack:** ${p.stack.join(", ")}\n\n🌐 **APIs:** ${p.apis.join(", ")}`;
  }

  if (/sentimentlens|sentiment lens|nlp dashboard/i.test(q)) {
    const p = knowledge.projects[1];
    return `**${p.name}**\n\n${p.description}\n\n🔧 **Stack:** ${p.stack.join(", ")}`;
  }

  if (/gesture|hand|cnn|computer vision/i.test(q)) {
    const p = knowledge.projects[2];
    return `**${p.name}**\n\n${p.description}\n\n🔧 **Stack:** ${p.stack.join(", ")}`;
  }

  if (/project|built|portfolio|work/i.test(q)) {
    return `**Karthik's Projects:**\n\n${knowledge.projects.map((p, i) => `${i + 1}. **${p.name}** (${p.status})\n   ${p.description.substring(0, 100)}...`).join("\n\n")}`;
  }

  if (/education|college|degree|university|study|cgpa|gpa|grade|btech|b\.tech/i.test(q)) {
    const e = knowledge.education[0];
    return `**Education:**\n\n🎓 **${e.degree}**\n🏫 ${e.institution}\n📅 ${e.period}\n⭐ CGPA: ${e.cgpa}`;
  }

  if (/internship|experience|work|job|company|skillcraft|zaalima/i.test(q)) {
    return `**Work Experience:**\n\n${knowledge.experience.map(e => `**${e.role} @ ${e.company}** (${e.period})\n${e.highlights.map(h => `• ${h}`).join("\n")}`).join("\n\n")}`;
  }

  if (/certificate|certification|course|coursera|deeplearning|ibm|aws/i.test(q)) {
    return `**Certifications:**\n\n${knowledge.certificates.map(c => `• ${c}`).join("\n")}`;
  }

  if (/achievement|accomplish|milestone|award/i.test(q)) {
    return `**Achievements:**\n\n${knowledge.achievements.map(a => `• ${a}`).join("\n")}`;
  }

  if (/available|hire|open to|looking for|opportunity|job/i.test(q)) {
    return `✅ **Karthik is currently available** for:\n\n• Internship positions\n• Full-time roles (ML Engineer, Data Scientist, Backend Developer)\n\n📧 Reach out at **${knowledge.email}** or via **LinkedIn**.`;
  }

  if (/machine learning|ml experience|deep learning/i.test(q)) {
    return `**Machine Learning Experience:**\n\nKarthik has hands-on ML experience including: Collaborative Filtering, Neural Two-Tower Retrieval, CNNs, NLP (RoBERTa, spaCy), time-series forecasting (Prophet), and feature engineering. He's applied these in production projects and two internships.`;
  }

  if (/backend|api|rest|server|fastapi/i.test(q)) {
    return `**Backend Engineering:**\n\nKarthik builds production FastAPI backends with Redis caching, Docker containers, and Apache Airflow pipelines. He's designed and implemented 5+ REST API endpoints serving production traffic for a 317K+ customer dataset.`;
  }

  return `I'm not sure about that specific question, but I know a lot about Karthik! Try asking about his **projects**, **skills**, **experience**, **education**, or **why you should hire him**. I'm happy to help! 😊`;
}

export const suggestedQuestions = [
  "Tell me about Karthik",
  "What technologies does he know?",
  "Explain the Recommendation Engine",
  "What ML experience does he have?",
  "What internships has he done?",
  "Why should I hire him?",
  "How can I contact him?",
  "Show his education",
];
