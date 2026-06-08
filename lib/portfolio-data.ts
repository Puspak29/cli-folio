export const portfolioData = {
  personal: {
    name: "Puspak Samanta",
    title: "Full Stack Developer",
    location: "WB, India",
    email: "samantapuspak@gmail.com",
    github: "github.com/puspak29",
    linkedin: "linkedin.com/in/puspak-samanta",
    twitter: "twitter.com/puspaksamanta",
    website: "puspak-samanta.vercel.app",
    avatar: "PS",
    bio: [
      "Hey there! I'm an aspiring full-stack developer passionate about",
      "building modern web applications and solving real-world problems.",
      "",
      "My interests span frontend development, backend engineering,",
      "databases, and system design principles.",
      "",
      "When I'm not coding, you'll find me exploring large-scale systems,",
      "learning new technologies, or exploring the outdoors 🍃",
    ],
  },

  skills: {
    languages: ["TypeScript", "JavaScript", "C/C++"],
    "backend & systems": ["Node.js", "Express", "REST APIs", "WebSockets", "BullMQ", "JWT Authentication", "RBAC"],
    "databases & caching": ["PostgreSQL", "MongoDB", "Redis", "Prisma ORM", "Appwrite", "Firebase"],
    frontend: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
    "AI & APIs": ["Gemini API", "Hugging Face API"],
    "Tools & DevOps": ["Git", "Github", "Postman", "Docker", "Linux"]
  },

  experience: [
    {
      company: "Healthletic.fit",
      role: "Backend Intern",
      period: "Dec 2025 - Apr 2026",
      location: "Remote",
      highlights: [
        "Designed and developed scalable RESTful APIs using Node.js and Express, improving data handling efficiency",
        "Optimized MongoDB queries and indexing for frequently accessed endpoints,", 
        "improving API response consistency and reducing query latency",
        "Implemented centralized error handling and validation middleware, reducing API failures",
      ],
    },
    {
      company: "IEDC, UEM Kolkata",
      role: "R&D Intern",
      period: "May 2025 - July 2025",
      location: "Kolkata, WB (Hybrid)",
      highlights: [
        "Developed backend modules and RESTful APIs, improving system reliability and efficiency",
        "Collaborated with cross-functional team to build scalable backend features and data-processing workflows",
        "Assisted in debugging, validation, and backend testing to improve maintainability and reduce runtime issues",
      ],
    },
  ],

  projects: [
    {
      name: "Quit-It",
      description: "An AI-powered addiction recovery companion",
      tech: ["Next.js", "Node.js", "Express", "PostgreSQL", "Redis", "Gemini API"],
      github: "github.com/Puspak29/quit-it",
      live: "quit-it.vercel.app",
      stars: "null",
      status: "active",
    },
    {
      name: "ShortyFi",
      description: "Multi-tenant URL shortener with traffic analysis",
      tech: ["React.js", "Node.js", "Express", "MongoDB", "Redis"],
      github: "github.com/Puspak29/short-url",
      live: "shortyfi.vercel.app",
      stars: "null",
      status: "live",
    },
    {
      name: "MedHistory",
      description: "A medical history and appointment platform with role-based access",
      tech: ["React.js", "Node.js", "Express", "MongoDB", "RBAC"],
      github: "[ frontend: github.com/Puspak29/Medi-Frontend, backend: github.com/Puspak29/Medi-Backend ]",
      live: "medhistory.vercel.app",
      stars: "null",
      status: "live",
    },
    {
      name: "TaskFlow",
      description: "a modern, intuitive task management web application",
      tech: ["React.js", "Firebase", "LocalStorage", "Firebase Auth"],
      github: "github.com/Puspak29/todo_app",
      live: "taskflow-eight-brown.vercel.app",
      stars: "null",
      status: "live",
    }
  ],

  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      school: "University of Engineering and Management, Kolkata",
      period: "2022 - 2026",
      gpa: "8.58 / 10",
      highlights: [""],
    },
  ],

  certifications: [
    { name: "Introduction to Databases by Meta", issuer: "Coursera", year: "2025" },
    { name: "Introduction to Generative AI for Software Development by DeepLearning.AI", issuer: "Coursera", year: "2025" },
    // { name: "Kubernetes Administrator (CKA)", issuer: "CNCF", year: "2023" },
  ],
};

export type PortfolioData = typeof portfolioData;
