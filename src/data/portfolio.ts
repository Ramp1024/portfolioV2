import type { Portfolio } from "@/types/portfolio";

export const portfolio: Portfolio = {
  profile: {
    name: "Ramprakash N",
    title: "Software Engineer | Full Stack, Platform & Applied AI",
    tagline: "full stack, platform & applied ai",
    location: "Bengaluru, KA",
    email: "n.ramprakash333@gmail.com",
    phone: "+91 86672 07006",
    resumeUrl: "/resume.pdf",
    summary:
      "Engineer who enjoys building reliable systems where AI meets real-world infrastructure — focused on shipping well-crafted, maintainable software.",
  },

  socials: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ramprakash-n-430327197/",
    },
    { label: "GitHub", url: "https://github.com/Ramp1024" },
    { label: "Email", url: "mailto:n.ramprakash333@gmail.com" },
  ],

  experience: [
    {
      role: "Software Developer",
      company: "Conga",
      location: "Bengaluru, KA",
      start: "04/2025",
      end: "Present",
    },
    {
      role: "Associate Software Developer",
      company: "Conga",
      location: "Bengaluru, KA",
      start: "04/2023",
      end: "03/2025",
    },
    {
      role: "Associate Developer Intern",
      company: "IBM India",
      location: "Bengaluru, KA",
      start: "02/2022",
      end: "07/2022",
    },
  ],

  projects: [
    {
      title: "BusinessDost",
      subtitle: "Voice-first sales assistant · Wispr Flow × Scaler hackathon",
      featured: true,
      category: "Hackathon",
      date: "11/2026",
      description:
        "A Hindi/English voice assistant that turns a shop's Excel inventory into searchable products and WhatsApp quotes.",
      technologies: ["Whisper", "Gemini", "FastAPI", "React"],
    },
    {
      title: "Vault",
      subtitle: "Local-first Personal RAG Knowledge Platform",
      featured: true,
      category: "AI",
      date: "06/2026",
      description:
        "A private way to ask questions of your Notion workspace, combining local LLMs, hybrid search, and cited answers.",
      technologies: ["Qdrant", "Ollama", "FastAPI", "React"],
      github: "https://github.com/Ramp1024/Vault",
    },
    {
      title: "Conga Companion AI",
      subtitle: "Conga AI Hackathon",
      featured: false,
      category: "Hackathon",
      date: "06/2026",
      description:
        "An MCP-powered reporting agent that turns requests into Apache Superset charts and dashboards.",
      technologies: ["Python", "MCP", "Apache Superset"],
      award: "Special recognition from the judging panel — Conga AI Hackathon",
    },
    {
      title: "Connect",
      subtitle: "Web Development Competition — IIT Hyderabad",
      featured: false,
      category: "Web",
      date: "03/2021",
      description:
        "A real-time social interaction web application using React, Node.js, and WebSockets, enabling users to connect and communicate instantly.",
      technologies: ["React", "Node.js", "WebSockets"],
      award: "2nd Runner-Up — Elan & Nision Web Development Competition",
    },
    {
      title: "SmartSite Developer",
      subtitle: "SASTRA Utsav Competition",
      featured: false,
      category: "Web",
      date: "10/2020",
      description:
        "A civil organization management web platform that facilitated coordination between clients and construction teams.",
      technologies: ["JavaScript", "PHP", "MySQL"],
      award: "2nd Runner-Up — SASTRA Utsav Competition",
    },
  ],

  awards: [
    {
      title: "Award for Entrepreneurial Spirit",
      issuer: "Conga",
      date: "03/2026",
      description:
        "Earned company-wide recognition from the Director of Engineering (CLM) for solving high-complexity, leadership-identified problems, delivering scalable solutions that accelerated adoption of CLM on the Conga Advantage Platform by simplifying migration for existing Conga Contracts customers.",
    },
    {
      title: "Company-wide Award — CLM Workflow & Multiple Requests",
      issuer: "Conga",
      date: "",
      description:
        "Recognized with a company-wide award for leading CLM Workflow and Multiple Requests initiatives, driving feature parity and enabling migration of 15+ customers to Platform CLM.",
    },
    {
      title: "Delivery Excellence — Redline AI UI",
      issuer: "Conga",
      date: "",
      description:
        "Led a 3-member team to deliver the Redline AI UI module one month ahead of schedule with zero P1 issues, earning organization-wide recognition for delivery excellence.",
    },
    {
      title: "Judging Panel Recognition — Conga Internal AI Hackathon",
      issuer: "Conga",
      date: "",
      description:
        "Received special recognition from the judging panel at Conga's internal AI Hackathon for contributing to the only end-to-end cross-product AI solution spanning CPQ, CLM, Approvals, and Reporting. Designed the Reporting AI pipeline using an MCP-based architecture and governance APIs to improve the reliability and consistency of LLM-driven report generation.",
    },
  ],

  education: [
    {
      degree:
        "Bachelor of Technology in Electronics and Communication Engineering (ECE)",
      institution: "SASTRA Deemed University",
      location: "Thanjavur, TN",
      start: "2018",
      end: "2022",
    },
  ],

  skills: {
    languages: ["TypeScript", "JavaScript", "Python", "C#", "SQL", "Java"],
    ai: [
      "Retrieval-Augmented Generation (RAG)",
      "Embeddings and vector search (Qdrant, Sentence Transformers)",
      "Local LLMs (Ollama)",
      "MCP",
      "AI agents",
      "Tool calling",
      "Retrieval Evaluation (Recall@k, MRR)",
      "Context Engineering",
      "Harness Engineering",
    ],
    backend: ["FastAPI", ".NET 8", "PostgreSQL", "REST APIs", "Microservices"],
    frontend: [
      "React",
      "Next.js",
      "Redux Toolkit",
      "React Context",
      "Playwright (Java)",
    ],
    infrastructure: [
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Azure Container Registry",
      "Git",
    ],
  },

  now: {
    building: [
      "An agentic regression-detection system in pilot on the CLM API and test-automation repositories.",
    ],
    learning: [],
    reading: [],
    exploring: ["Diving deeper into AI and the mathematics behind it."],
  },
};
