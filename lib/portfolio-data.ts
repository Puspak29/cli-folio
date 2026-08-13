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
    languages: ["TypeScript", "JavaScript", "C++"],
    "backend & systems": ["Node.js", "Express", "REST APIs", "Socket.io", "BullMQ"],
    "databases & caching": ["PostgreSQL", "MongoDB", "Redis", "Prisma ORM", "Appwrite", "Firebase"],
    frontend: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
    "AI Integration": ["LangChain", "Gemini API", "Hugging Face API"],
    "Cloud & DevOps": ["AWS (EC2, S3, IAM, ECS)", "Docker", "Git", "Github", "CI/CD", "Linux"]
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
      tech: ["Next.js", "Node.js", "Express", "Socket.io", "PostgreSQL", "Redis", "LangChain", "BullMQ"],
      github: "github.com/Puspak29/quit-it",
      live: "quit-it.vercel.app",
      stars: "null",
      status: "live",
    },
    {
      name: "ShortyFi",
      description: "Multi-tenant URL shortener with traffic analysis",
      tech: ["React.js", "Node.js", "Express", "MongoDB", "Redis", "Github Actions", "CI/CD"],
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
      description: "A modern, intuitive task management web application",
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
      gpa: "8.40 / 10",
      highlights: ["Received Merit Scholarship"],
    },
  ],

  certifications: [
    { name: "Introduction to Databases by Meta", issuer: "Coursera", year: "2025" },
    { name: "Introduction to Generative AI for Software Development by DeepLearning.AI", issuer: "Coursera", year: "2025" }
  ],
};

export type PortfolioData = typeof portfolioData;
