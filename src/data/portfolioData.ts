import type {
  Certificate,
  EducationItem,
  ExperienceItem,
  Project,
  TechCategory,
} from "../types/portfolio";

export const profile = {
  name: "Karthick K",
  firstName: "KARTHICK",
  lastName: "K",
  brand: "karthick.dev",
  title: "Frontend Developer",
  subtitlePrimary: "React.js",
  subtitleSecondary: "Next.js",
  roleLine: "Frontend Developer",
  email: "karthick.karuppuswamy@outlook.com",
  phone: "+91 9629641579",
  phoneHref: "tel:+919629641579",
  github: "https://github.com/Karthickkarupuswamy",
  linkedin: "https://www.linkedin.com/in/karthick-karuppuswamy33/",
  resumeUrl: "/Karthick_K_Resume.pdf",
  tagline: "Software Developer",
  summary: [
    "Frontend Developer with 1+ years of hands-on production experience building responsive, scalable web applications using React.js and Next.js. Skilled in TypeScript, component-based architecture, reusable UI development, state management with Redux Toolkit, and REST API integration.",
    "Experienced in optimizing application performance with React Hooks, collaborating in Agile teams, and delivering user-centric interfaces across healthcare, travel, and enterprise workflows. Adept at translating business requirements into clean, maintainable, and cross-browser compatible frontend solutions.",
  ],
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Threaded Dreams",
    category: "E-Commerce / Web Development",
    description:
      "A modern e-commerce fashion storefront with a sleek UI, product browsing, cart management, and seamless checkout flow. Built for a premium shopping experience with smooth animations and responsive design.",
    tools: ["React", "TypeScript", "Vite", "CSS3", "JavaScript"],
    image: "/images/project_threaded_dreams.png",
    live: "https://threadeddreams.netlify.app/",
  },
];

export const certifications: Certificate[] = [
  {
    id: 1,
    name: "Full Stack Web Development with MERN Stack",
    issuer: "Edureka Learning Centre",
    description:
      "Comprehensive MERN stack certification covering MongoDB, Express, React, and Node.js for production-ready full-stack applications.",
    color: "#5eb3ff",
  },
];

export const experience: ExperienceItem[] = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "Mitrahsoft Solutions Private Limited",
    period: "Aug 2025 – Present",
    description:
      "Develop and maintain scalable frontend applications using React.js, Next.js, and TypeScript. Build reusable component-based UI architecture, manage state with Redux Toolkit, integrate RESTful APIs, and optimize UI performance in Agile cross-functional teams.",
  },
  {
    id: 2,
    role: "Frontend Developer Intern",
    company: "Midfin",
    period: "Apr 2024 – Oct 2024",
    description:
      "Contributed to a responsive attendance tracking system using React.js and Material-UI. Built RESTful API integrations and reusable UI components while collaborating with backend and QA teams in an Agile environment.",
  },
];

export const education: EducationItem[] = [
  {
    id: 1,
    degree: "B.E., Mechanical Engineering",
    institution: "Karpagam College of Engineering",
    period: "2020 – 2023",
    grade: "82%",
  },
];

export const aboutSkillGroups = [
  {
    title: "Languages",
    tags: ["JavaScript (ES6+)", "TypeScript"],
  },
  {
    title: "Frontend",
    tags: ["React.js", "Next.js", "HTML5", "CSS3", "SCSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "State & UI",
    tags: ["Redux Toolkit", "Zustand", "PrimeReact", "Material-UI"],
  },
  {
    title: "APIs & Data",
    tags: ["RESTful APIs", "Axios", "MySQL", "MongoDB"],
  },
  {
    title: "Tools",
    tags: ["Git", "GitHub", "VS Code", "Figma", "Swagger", "Postman"],
  },
];

export const whatIDo = [
  {
    title: "Frontend Architecture",
    description:
      "I design reusable, component-driven React and Next.js interfaces with TypeScript — clean structure, consistent UI, and long-term maintainability.",
    tools: ["React.js", "Next.js", "TypeScript", "HTML5", "CSS3", "SCSS", "Tailwind CSS"],
  },
  {
    title: "State & API Integration",
    description:
      "I connect interfaces to production data with Redux Toolkit and REST APIs — authentication flows, real-time updates, and complex enterprise workflows.",
    tools: ["Redux Toolkit", "Axios", "REST APIs", "PrimeReact", "Material-UI"],
  },
  {
    title: "Performance & Design Systems",
    description:
      "I refine UI performance with React Hooks and scalable styling, collaborating in Agile teams to ship cross-browser, user-centric frontend experiences.",
    tools: ["React Hooks", "SCSS", "Tailwind CSS", "Git", "Figma", "Agile"],
  },
];

export const techCategories: TechCategory[] = [
  {
    id: "core",
    label: "Core Frontend",
    technologies: [
      {
        id: "html",
        name: "HTML5",
        category: "Core Frontend",
        description: "Semantic and accessible interface structure",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        id: "css",
        name: "CSS3",
        category: "Core Frontend",
        description: "Responsive layouts and visual systems",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        id: "javascript",
        name: "JavaScript",
        category: "Core Frontend",
        description: "Dynamic and interactive web experiences",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        id: "typescript",
        name: "TypeScript",
        category: "Core Frontend",
        description: "Type-safe, maintainable application development",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        id: "react",
        name: "React.js",
        category: "Core Frontend",
        description: "Component-driven UI development",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        id: "nextjs",
        name: "Next.js",
        category: "Core Frontend",
        description: "Production React applications and rendering",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
    ],
  },
  {
    id: "state-ui",
    label: "State & UI",
    technologies: [
      {
        id: "redux",
        name: "Redux Toolkit",
        category: "State & UI",
        description: "Predictable state for complex interfaces",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
      },
      {
        id: "zustand",
        name: "Zustand",
        category: "State & UI",
        description: "Minimal and scalable React state management",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/zustand/zustand-original.svg",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        category: "State & UI",
        description: "Utility-first responsive interface styling",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        id: "bootstrap",
        name: "Bootstrap",
        category: "State & UI",
        description: "Reliable responsive UI foundations",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      },
      {
        id: "scss",
        name: "SCSS",
        category: "State & UI",
        description: "Structured and maintainable advanced styling",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
      },
      {
        id: "mui",
        name: "Material-UI",
        category: "State & UI",
        description: "Accessible production-ready React components",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg",
      },
    ],
  },
  {
    id: "api-data",
    label: "API & Data",
    technologies: [
      {
        id: "rest",
        name: "REST API",
        category: "API & Data",
        description: "Structured integration with backend services",
        icon: "https://cdn.simpleicons.org/openapiinitiative/6BA539",
      },
      {
        id: "axios",
        name: "Axios",
        category: "API & Data",
        description: "Resilient HTTP requests and interceptors",
        icon: "https://cdn.simpleicons.org/axios/5A29E4",
      },
      {
        id: "mysql",
        name: "MySQL",
        category: "API & Data",
        description: "Reliable relational data workflows",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        id: "mongodb",
        name: "MongoDB",
        category: "API & Data",
        description: "Flexible document-oriented data storage",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    technologies: [
      {
        id: "git",
        name: "Git",
        category: "Tools",
        description: "Version control and dependable workflows",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        id: "github",
        name: "GitHub",
        category: "Tools",
        description: "Collaboration, review and delivery workflows",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      },
      {
        id: "vscode",
        name: "VS Code",
        category: "Tools",
        description: "Focused and extensible development environment",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      },
      {
        id: "figma",
        name: "Figma",
        category: "Tools",
        description: "Design-to-code product collaboration",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      },
      {
        id: "swagger",
        name: "Swagger",
        category: "Tools",
        description: "Interactive API documentation and validation",
        icon: "https://cdn.simpleicons.org/swagger/85EA2D",
      },
      {
        id: "postman",
        name: "Postman",
        category: "Tools",
        description: "API testing, collections and collaboration",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
      },
    ],
  },
];
