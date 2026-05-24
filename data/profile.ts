/**
 * Portfolio content — edit this file to update the site.
 * Last synced with resume: 24 May 2026
 */

export const profile = {
  name: "Baidehi Samantray",
  nickname: "Shweyeah",
  title: "Computer Science Student & Aspiring Data / ML Engineer",
  tagline:
    "I turn messy data into products people actually use.",
  about:
    "CS undergrad at KIIT who lives at the intersection of data, ML, and full-stack. I've queried 8M+ banking records, shipped recommendation engines to production, and built agentic chatbots — always chasing the next hard problem.",
  heroRoles: [
    "Data Analyst",
    "ML Engineer",
    "Full-Stack Builder",
    "Problem Solver",
  ],
  stats: [
    { value: "8.7", label: "CGPA", suffix: "" },
    { value: "8M+", label: "Records analyzed", suffix: "" },
    { value: "7", label: "Certifications", suffix: "" },
    { value: "3", label: "Projects shipped", suffix: "" },
  ],
  email: "baidehi.shreya@gmail.com",
  phone: "+91-7506001025",
  location: "India",
  resumeLastUpdated: "24 May 2026",

  links: {
    linkedin: "https://www.linkedin.com/in/baidehisamantray",
    github: "https://github.com/Baidehi25",
    leetcode: "https://leetcode.com/u/Shweyeah",
    hackerrank: "https://www.hackerrank.com/baidehi_shreya",
    kaggle: "https://www.kaggle.com/baidehi",
  },

  education: {
    school: "KIIT University",
    degree: "B.Tech — Computer Science & Engineering",
    period: "2023 – 2027",
    gpa: "8.7 CGPA",
  },

  coursework: [
    "Operating Systems",
    "Computer Networks",
    "Database Management System",
    "Data Structures & Algorithms",
    "Computer Organisation & Architecture",
    "Object Oriented Programming",
    "Artificial Intelligence & ML",
    "Cloud Computing",
    "Software Development Lifecycle",
  ],

  skills: {
    "Programming Languages": ["C", "C++", "Python", "Java", "JavaScript"],
    "Data Science & ML": ["Pandas", "NumPy", "Scikit-learn"],
    Frontend: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
    "Cloud & Databases": ["AWS", "MySQL", "PostgreSQL"],
    "Data Engineering": ["Apache Kafka", "Docker"],
    "Data Visualisation": ["Power BI", "MS Excel"],
  },

  experience: [
    {
      company: "State Bank of India",
      role: "Data Analyst Intern",
      period: "May 2026 – Jun 2026",
      stack: ["Python", "SQL", "Excel"],
      highlights: [
        "Built a rule-based product recommendation engine in Python",
        "Identified up-sell/cross-sell opportunities across 8M+ customers",
        "Queried 8M+ records using SQL to extract transaction features",
        "Engineered customer segmentation logic for personalized recommendations",
        "Conducted EDA across 115 customer attributes in Python & Excel",
      ],
    },
  ],

  projects: [
    {
      name: "WatchNext",
      subtitle: "Movie Recommendation System",
      accent: "#ff5c35",
      stack: ["Python", "FastAPI", "React", "Apriori Algorithm", "OMDb API"],
      metric: "7,467 users",
      highlights: [
        "Built an ML-powered recommendation engine using the Apriori algorithm",
        "Mined co-watching patterns from 7,467 users to generate suggestions",
        "Integrated OMDb API for real-time movie metadata retrieval",
        "Deployed full-stack app (React + FastAPI) live on Vercel and Render",
      ],
      links: { live: "", github: "" },
    },
    {
      name: "E-Commerce FAQ Bot",
      subtitle: "Agentic RAG Chatbot",
      accent: "#b794f6",
      stack: ["LangGraph", "ChromaDB", "Groq LLaMA 3.3", "Streamlit"],
      metric: "10-doc knowledge base",
      highlights: [
        "Built an agentic RAG chatbot over a 10-document knowledge base",
        "Used LangGraph and ChromaDB for retrieval and agent orchestration",
        "Enabled multi-turn memory and live delivery date calculation",
        "Deployed interactive Streamlit UI for autonomous 24/7 query resolution",
      ],
      links: { live: "", github: "" },
    },
    {
      name: "PDF Pipeline",
      subtitle: "Event-Driven Kafka Architecture",
      accent: "#3dd68c",
      stack: ["Python", "Apache Kafka", "PostgreSQL", "Docker"],
      metric: "Real-time ingestion",
      highlights: [
        "Built pipeline using Kafka producer-consumer architecture",
        "Ingested and tracked PDF processing status in real time",
        "Stored binary PDF data in PostgreSQL with UUID-based tracking",
        "Containerized full stack with Docker Compose for portable deployment",
      ],
      links: { live: "", github: "" },
    },
  ],

  awards: [
    { year: "2025", title: "2nd Place — Zero Trust Hackathon, IIT Kharagpur" },
    { year: "2024", title: "Graduate — AWS Academy Cloud Foundations" },
    {
      year: "2024",
      title: "Machine Learning Specialization — Stanford & DeepLearning.AI",
    },
    {
      year: "2024",
      title: "Empowering Automation for Everyone — UiPath & KIIT",
    },
    {
      year: "2024",
      title: "Ethical Decision Making in Tech — University of Colorado Boulder",
    },
    { year: "2024", title: "Corporate Governance — Coursera" },
    {
      year: "2024",
      title: "Business for Good: Corporate Responsibility — London Business School",
    },
  ],
} as const;
