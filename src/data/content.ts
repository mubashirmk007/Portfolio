export const profile = {
  name: "Mubshir M K",
  role: "Full stack developer",
  location: "Kozhikode, Kerala, India",
  email: "mubashirmk007@gmail.com",
  phone: "+91 8590023190",
  phoneHref: "tel:+918590023190",
  linkedin: "https://linkedin.com/in/mubshir-m-k-627183213",
  linkedinLabel: "linkedin.com/in/mubshir-m-k-627183213",
  github: "https://github.com/mubashirmk007",
  githubLabel: "github.com/mubashirmk007",
  resume: "/Mubshir_M_K_Resume_FSD.pdf",
  certificate: "https://lnkd.in/p/gRwghKWw",
};

export type Layer = {
  name: string;
  tools: string;
};

// Shown in the hero request trace. Mirrors the stack used on DotMe Fashions and Nael Constructions.
export const traceLayers: Layer[] = [
  { name: "Interface", tools: "React, Next.js, TypeScript" },
  { name: "Server", tools: "Node.js, Express.js" },
  { name: "Data", tools: "MySQL, MongoDB" },
  { name: "Delivery", tools: "AWS EC2 and S3, CI/CD" },
];

export type Project = {
  name: string;
  domain: string;
  summary: string;
  tech: string[];
  points: string[];
};

export const projects: Project[] = [
  {
    name: "Unilode Aviation Solutions",
    domain: "Customer Portal and Admin Portal for an aviation logistics leader",
    summary:
      "Production, enterprise-grade web portals for Unilode, a Zurich-headquartered aviation logistics leader in outsourced ULD management with 100,000+ ULDs and Bluetooth-based tracking. The Customer Portal gives airline users visibility of their ULD assets; the Admin Portal supports internal operations and management.",
    tech: ["Next.js", "React Query (TanStack Query)", "Chakra UI", "Context API", "OAuth", "Vitest", "Confluence"],
    points: [
      "Built and maintain both portals: a responsive Customer Portal for airline users and an Admin Portal for internal operations, with API integration for ULD tracking and management workflows.",
      "Implemented API caching and optimized data fetching with React Query (TanStack Query) to reduce redundant network calls and improve application responsiveness.",
      "Used Context API for shared state and covered logic and components with Vitest unit tests.",
      "Worked on OAuth-based authentication and role-based access control for the Customer and Admin portals.",
      "Maintain project documentation in Confluence.",
      "Conduct code reviews to enforce coding best practices and maintain code quality across the team.",
    ],
  },
  {
    name: "Nael Constructions",
    domain: "Construction management website for a UAE-based client",
    summary:
      "Construction management website built from scratch for a UAE-based client, covering employee time logging, appraisal, leave management and construction monitoring for efficient project management.",
    tech: ["ReactJS", "Micro-frontend", "Material UI (MUI)", "Node.js", "Express.js", "TypeScript", "AWS (EC2, S3)", "GitHub Actions"],
    points: [
      "Developed the full frontend from scratch on a micro-frontend architecture, with reusable MUI components covering time logging, appraisal, leave management and monitoring modules.",
      "Built the Node.js (Express.js) backend in TypeScript with REST APIs for employee, leave and project workflows, integrated with the frontend.",
    ],
  },
  {
    name: "Postguide",
    domain: "SEO platform for a US-based client",
    summary:
      "US-based SEO platform offering guides, tips and strategies for improving website visibility and ranking on search engines.",
    tech: ["ReactJS", "Redux", "Sass", "Node.js", "Express.js", "MongoDB", "JWT"],
    points: [
      "Developed responsive frontend interfaces and reusable components (Redux, Sass), and worked on the Node.js (Express.js) backend with MongoDB, JWT-based authentication and API integration.",
    ],
  },
  {
    name: "Jointly by CarersUK",
    domain: "Care management product for a UK-based client",
    summary: "UK-based care management product.",
    tech: ["ReactJS", "Redux", "Sass", "Ant Design", "Node.js", "WebSocket", "AWS (EC2, S3)", "GitLab CI"],
    points: [
      "Worked on the Ant Design, Redux and Sass frontend and the Node.js backend and API integration.",
      "Built real-time messenger and notification features using WebSocket.",
    ],
  },
  {
    name: "DotMe Fashions",
    domain: "AI-driven inventory management, POS and marketplace",
    summary: "AI-driven inventory management, POS and marketplace system that works for any type of inventory.",
    tech: ["Next.js", "Node.js", "Express.js", "MySQL", "Tailwind CSS", "Razorpay", "AWS (EC2, S3)", "GitHub"],
    points: [
      "Built across the full stack with an AI-driven development workflow: Next.js and Tailwind CSS frontend, Node.js (Express.js) backend and MySQL database, deployed on AWS EC2 with S3 for image storage.",
      "Designed the MySQL database schema and worked on inventory management, POS and marketplace flows end to end, from the data layer and API integration to the UI.",
      "Implemented session-based authentication, role-based access control and Razorpay payment gateway integration.",
    ],
  },
];

export const experience = {
  title: "Software Development Engineer 1",
  company: "Toobler Technologies Pvt Ltd, Kerala, India",
  period: "Mar 2022 to present",
  about: "Product engineering company (main product: digital twin) building web and mobile applications.",
  client: "Current client: Unilode Aviation Solutions (Bangalore). Customer and Admin Portals for ULD tracking.",
  points: [
    "Architected modular, reusable UI components with React Hooks, Redux and Context API, improving code maintainability across large codebases.",
    "Built component-driven, responsive web applications (React.js, Next.js, TypeScript) across multiple client platforms, including SEO-optimized experiences.",
    "Worked across several UI and styling stacks on client projects, including Chakra UI, Material UI, Ant Design and Sass, and across state tools such as Redux, Context API and React Query (TanStack Query).",
    "Integrated REST APIs with Node.js backends and implemented authentication (JWT, OAuth, session-based) and role-based access control across client projects; worked on full stack features with Node.js and MySQL.",
    "Delivered five projects over this tenure across aviation logistics, construction management, SEO, care management and retail inventory and POS, owning delivery from UI build to API integration.",
    "Conduct code reviews, debug and fix production issues across all projects, and maintain code quality.",
    "Use AI-assisted tools (GitHub Copilot, Claude, Antigravity) to speed up coding, debugging and refactoring.",
    "Collaborated in Agile/Scrum teams using Jira for sprint planning and delivery; deployed frontend applications to AWS (EC2/S3) through CI/CD pipelines (GitHub Actions, GitLab CI).",
  ],
};

export const stackBands: { layer: string; items: string[] }[] = [
  {
    layer: "Interface",
    items: [
      "React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Chakra UI",
      "Material UI (MUI)", "Ant Design", "Styled Components", "SCSS/Sass", "Bootstrap", "Responsive design", "WCAG",
    ],
  },
  {
    layer: "State and architecture",
    items: [
      "Redux", "Context API", "React Hooks", "React Query (TanStack Query)", "Component-driven design",
      "Micro-frontend architecture", "API response caching",
    ],
  },
  {
    layer: "Server",
    items: [
      "Node.js", "Express.js", "REST API", "WebSocket", "JWT", "OAuth", "Session-based authentication",
      "Role-based access control", "Razorpay",
    ],
  },
  { layer: "Data", items: ["MySQL (schema design)", "MongoDB", "SQL"] },
  {
    layer: "Delivery",
    items: ["Git", "GitHub Actions", "GitLab CI", "CI/CD", "AWS (EC2, S3)", "Webpack", "Babel", "npm"],
  },
  { layer: "Quality", items: ["Jest", "React Testing Library", "Vitest", "Code reviews"] },
  {
    layer: "Working practice",
    items: [
      "Agile", "Scrum", "Jira", "Confluence", "Figma", "GitHub Copilot", "Claude", "Antigravity",
      "Storyblok CMS (practice projects)",
    ],
  },
];

export const credentials = {
  education: {
    title: "B.Tech, Electrical and Electronics",
    where: "Mar Athanasius College of Engineering",
    period: "2017 to 2021",
  },
  certification: {
    title: "Certified Specialist in Full Stack Development (315 hours)",
    where: "ICT Academy of Kerala, with NORKA ROOTS",
    period: "Oct 2021 to Mar 2022",
    note: "Covered the MERN stack: MongoDB, Express.js, React.js, Node.js",
  },
};

export const about =
  "Full stack developer with 4.7 years of experience building web applications from the ground up: project structure, modular and micro-frontend architecture, reusable components and REST API integration with Node.js, Express.js, MongoDB and MySQL backends. Core stack is React.js, Next.js and TypeScript.";

export const whatIDo = [
  {
    title: "Frontend",
    text: "React.js, Next.js and TypeScript interfaces: modular, reusable components, micro-frontend architecture, responsive and accessible UI.",
    tags: ["React", "Next.js", "TypeScript", "Redux", "React Query", "Tailwind", "MUI", "Chakra UI"],
  },
  {
    title: "Backend",
    text: "Node.js and Express.js APIs with JWT and OAuth, role-based access, WebSocket real-time features and MySQL or MongoDB data models.",
    tags: ["Node.js", "Express.js", "MySQL", "MongoDB", "WebSocket", "REST", "JWT", "OAuth"],
  },
  {
    title: "Delivery",
    text: "CI/CD with GitHub Actions and GitLab CI, deployed to AWS EC2 and S3, with Jest and Vitest unit tests and code reviews.",
    tags: ["AWS", "GitHub Actions", "GitLab CI", "Jest", "Vitest"],
  },
];

export const timeline = [
  {
    when: "2017",
    title: "B.Tech, Electrical and Electronics",
    place: "Mar Athanasius College of Engineering",
    text: "2017 to 2021. The route into software started here and moved to full stack development right after graduation.",
  },
  {
    when: "2021",
    title: "Certified Specialist in Full Stack Development",
    place: "ICT Academy of Kerala, with NORKA ROOTS",
    text: "315-hour program, Oct 2021 to Mar 2022. Covered the MERN stack: MongoDB, Express.js, React.js and Node.js.",
    link: true,
  },
  {
    when: "NOW",
    title: "Software Development Engineer 1",
    place: "Toobler Technologies Pvt Ltd, Kerala, India",
    text: "Mar 2022 to present. Product engineering company (main product: digital twin) building web and mobile applications. Five client projects delivered, from aviation logistics to retail POS.",
    more: true,
  },
];

export const sphereLabels: { label: string; accent?: string; ink?: string }[] = [
  { label: "React", accent: "#61dafb", ink: "#08222b" },
  { label: "Next.js", accent: "#111111", ink: "#ffffff" },
  { label: "TypeScript", accent: "#3178c6", ink: "#ffffff" },
  { label: "JavaScript", accent: "#f7df1e", ink: "#111111" },
  { label: "Node.js", accent: "#6cc24a", ink: "#0b2a05" },
  { label: "Express" },
  { label: "MySQL", accent: "#00758f", ink: "#ffffff" },
  { label: "MongoDB", accent: "#47a248", ink: "#ffffff" },
  { label: "Redux", accent: "#764abc", ink: "#ffffff" },
  { label: "Tailwind", accent: "#38bdf8", ink: "#06293a" },
  { label: "AWS", accent: "#ff9900", ink: "#2a1800" },
  { label: "CI/CD", accent: "#8b7cff", ink: "#ffffff" },
  { label: "WebSocket" },
  { label: "REST API" },
  { label: "JWT", accent: "#d63aff", ink: "#ffffff" },
  { label: "OAuth" },
  { label: "Vitest", accent: "#fcc72b", ink: "#111111" },
  { label: "Jest", accent: "#c21325", ink: "#ffffff" },
];
