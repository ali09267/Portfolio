// =====================================================================
//  EDIT ONLY THIS FILE to update your portfolio.
//  - Photo:    put your picture in the /public folder, name it  photo.jpg
//              (or change `photo` below).
//  - Contact:  fill email, phone, linkedin below.
//  - Projects: copy one block inside `projects`, paste it, change the text.
// =====================================================================

export const profile = {
  name: "Ali Ahmed Shaikh",
  title: "AI-Powered Full-Stack Developer",
  roles: [
    "AI-Powered Full-Stack Developer",
    "React + Django + FastAPI Builder",
    "Generative AI Integrator",
    "Intelligent Automation Engineer",
  ],
  location: "Hyderabad, Sindh, Pakistan",
  photo: "/photo.png", // put photo.jpg inside the /public folder
  summary:
    "Software Engineering undergraduate at Mehran University of Engineering & Technology (CGPA 3.55), specializing in AI-powered full-stack development and intelligent automation. I design, build and deploy production-ready web applications that integrate generative AI.",
};

export const contact = {
  email: "aliahmedshaikh021@gmail.com", // e.g. "you@gmail.com"
  phone: "+92 334 6842110", // e.g. "+92 300 0000000"
  linkedin: "https://www.linkedin.com/in/ali-ahmed-shaikh-3380842a6", // e.g. "https://www.linkedin.com/in/your-id"
  github: "https://github.com/ali09267",
  resumeUrl: "", // optional: put resume.pdf in /public and write "/resume.pdf"
};

export const stats = [
  { value: "3.55", label: "CGPA" },
  { value: "5+", label: "Live projects" },
  { value: "2nd", label: "Blind Coding Contest" },
  { value: "3", label: "Languages spoken" },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "Python", "PHP", "Java", "HTML/CSS"] },
  { group: "Frameworks", items: ["React.js", "Django", "Laravel", "FastAPI", "Bootstrap"] },
  { group: "Databases", items: ["MySQL", "MongoDB", "SQLite", "Firebase", "Neon"] },
  { group: "AI & Automation", items: ["Gemini API", "Groq API", "Whisper", "OpenCV", "MediaPipe", "n8n"] },
  { group: "Tools", items: ["Git/GitHub", "REST APIs", "Vercel"] },
];

// ---------- PROJECTS: add a new one by copying a block ----------
export const projects = [
  {
    title: "Alacena",
    subtitle: "AI-Powered E-Commerce Platform",
    description:
      "An AI-powered e-commerce platform with conversational analytics, personalized recommendations, push notifications, smart retail management, trade learning and an analytics system.",
    tech: ["React.js", "Django", "Groq", "Firebase", "Neon DB", "Vercel"],
    live: "https://alacena-lyart.vercel.app/",
    github: "",
    featured: true,
  },
  {
    title: "PRISM",
    subtitle: "Proactive Realtime Interview and Speech Monitor",
    description:
      "A Gen-AI web app that asks questions based on your resume and target job description, analyzes how you answer through speech monitoring, facial detection and behavioral analysis, then outputs a final score and recommendations.",
    tech: ["React.js", "FastAPI", "Groq", "Whisper", "OpenCV", "MediaPipe"],
    live: "",
    github: "https://github.com/ali09267/PRISM",
    featured: true,
  },
  {
    title: "CC (Campus-Connect)",
    subtitle: "Inter-University Freelancing Platform",
    description:
      "A full-stack inter-university website where students offer their services, request short-term help, swap skills, or collaborate for free.",
    tech: ["React.js", "FastAPI", "SQLite"],
    live: "https://cc-delta-dun.vercel.app/",
    github: "",
    featured: false,
  },
  {
    title: "Typing Master Game",
    subtitle: "Typing Game with Leaderboard",
    description:
      "A full-stack typing game with a leaderboard and a real-time scoring system.",
    tech: ["React.js", "Laravel", "MySQL"],
    live: "https://nitro-type-x-pfq7.vercel.app/",
    github: "",
    featured: false,
  },
  {
    title: "Email Automation AI Agent",
    subtitle: "n8n + Gemini Workflow",
    description:
      "An AI workflow that converts customer order messages into structured data and stores it in Google Sheets automatically.",
    tech: ["n8n", "Gemini API", "Google Sheets"],
    live: "",
    github: "https://github.com/ali09267/Email-Automation-AI-Agent",
    featured: false,
  },
];

export const education = [
  {
    degree: "B.E. Software Engineering",
    place: "Mehran University of Engineering & Technology",
    period: "2023 - 2027 (Expected)",
    note: "CGPA: 3.55",
  },
  {
    degree: "Intermediate (Pre-Engineering)",
    place: "",
    period: "2021 - 2023",
    note: "",
  },
];

export const experience = [
  {
    role: "Website Developer Intern",
    place: "Gexton Education",
    period: "2024 (Several Months)",
    points: [
      "Built and maintained web applications using PHP, MySQL, HTML, CSS and JS.",
      "Worked on debugging, feature development and production deployment.",
    ],
  },
];

export const achievements = [
  "2nd Position in Inter-University Blind Coding Competition",
  "Internship Certificate from Gexton Education",
  "5+ live deployed production projects",
  "Hackathon Participation",
];

export const languages = ["Urdu (Native)", "English (Fluent)", "Sindhi (Native)"];
