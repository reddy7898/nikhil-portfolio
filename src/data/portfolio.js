// All portfolio content lives here – edit this file to update the site.

export const CAREER_START_YEAR = 2021;

export const profile = {
  name: "Nikhil Duluri",
  location: "Hyderabad, India",
  roles: [
    "Full Stack Developer",
    "Laravel & PHP Developer",
    "React & TypeScript Developer",
    "AI-Assisted Developer",
  ],
  summary:
    "I build secure, scalable web applications with PHP (Laravel, Symfony), React and TypeScript, deployed on Google Cloud and AWS.",
  email: "nikhilduluri@gmail.com",
  linkedin: "https://linkedin.com/in/nikhil-duluri",
  github: "https://github.com/reddy7898",
  website: "https://reddy7898.github.io/nikhil-portfolio/",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const aboutItems = [
  {
    title: "Backend",
    text: "Laravel and Symfony applications with REST and GraphQL APIs, role-based access control, queues and jobs, Microsoft SSO, OTP authentication and audit logging, with Pest and PHPUnit tests.",
  },
  {
    title: "Frontend",
    text: "React 19, TypeScript, Redux Toolkit, Vue.js, Inertia.js and Tailwind CSS. I build responsive dashboards, role-based portals and bilingual English/Arabic (RTL) interfaces.",
  },
  {
    title: "Cloud & DevOps",
    text: "Google Cloud (Cloud Run, Cloud SQL, Artifact Registry, Secret Manager), AWS, Docker, GitHub Actions and Jenkins CI/CD. I also fix VAPT findings and harden apps against the OWASP Top 10.",
  },
  {
    title: "AI-Assisted Development",
    text: "AI-first workflow with Claude Code, GitHub Copilot and Cursor, including MCP servers and project rules, for faster code generation, test writing and code review.",
  },
];

export const experience = [
  {
    company: "Wrexim Technologies",
    client: "Client: Alramz Real Estate",
    role: "Full Stack Developer",
    period: "Jun 2026 – Dec 2026",
    location: "Hyderabad, India",
    points: [
      "Delivered 400+ commits across seven products in six months, including an employee portal, a KPI performance platform, a broker portal and a CRM API.",
      "Built a configurable service-request workflow engine with multi-level approvals, group assignment, resubmission, delegation and email/in-app notifications.",
      "Built the KPI platform frontend from scratch in React 19, TypeScript and Redux Toolkit: 56 pages, 4 role-based portals and full English/Arabic RTL support.",
      "Integrated the broker portal with the CRM for project sync, automatic lead creation and duplicate-lead prevention, plus Firebase push notifications.",
      "Hardened GCP infrastructure (private-IP Cloud SQL, deployments pinned to image digests) and fixed VAPT findings such as IDOR and broken access control.",
    ],
    tech: ["Laravel", "React 19", "TypeScript", "Vue.js", "GCP", "Pest"],
  },
  {
    company: "Safran India Pvt Ltd",
    role: "Web Application Developer",
    period: "Jun 2024 – Feb 2026",
    location: "Hyderabad, India",
    points: [
      "Led system design and full-stack development of ONESPEC, an enterprise analytics platform built on Laravel REST APIs and React.",
      "Added Redis caching and session storage, which cut database load and sped up data-heavy dashboards.",
      "Set up AWS hosting and Jenkins CI/CD pipelines for automated testing and releases.",
      "Owned the full SDLC, from requirements and sprint planning through code review and production deployment.",
    ],
    tech: ["Laravel", "React", "Redis", "AWS", "Jenkins"],
  },
  {
    company: "LTIMindtree",
    role: "Software Engineer",
    period: "Apr 2021 – May 2024",
    location: "Hyderabad, India",
    points: [
      "Built features for Allegiant Air's high-traffic U.S. airline booking platform using PHP (Symfony 4), React and GraphQL.",
      "Improved page load times with lazy loading, code splitting and memoization (Hooks, Redux, Context API).",
      "Designed MySQL and MongoDB schemas, optimized queries on large datasets and added unit tests to reduce regressions.",
    ],
    tech: ["Symfony", "React", "GraphQL", "MySQL", "MongoDB"],
  },
];

export const education = {
  degree: "B.Tech in Computer Science",
  school: "Sri Indu College of Engineering, Hyderabad",
  year: "2020",
};

// Each project card shows a green badge with the project's initials.
export const projects = [
  {
    title: "Alramz Employee Portal",
    org: "Wrexim Technologies",
    link: "https://alramzre.com/en/",
    linkLabel: "Visit Alramz",
    period: "Jul 2026 – Dec 2026",
    description:
      "Employee self-service platform for service requests, multi-level approvals, HR and attendance sync, surveys, policies and reports.",
    tech: ["Laravel 11", "React 19", "TypeScript", "MySQL", "Pest", "Docker", "Cloud Run"],
  },
  {
    title: "KPI Performance Management Platform",
    org: "Wrexim Technologies",
    link: "https://alramzre.com/en/",
    linkLabel: "Visit Alramz",
    period: "Sep 2026 – Dec 2026",
    description:
      "Evaluation cycles, reviews, objections and results for HR, sector managers, managers and employees, in English and Arabic.",
    tech: ["React 19", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Laravel", "Microsoft SSO"],
  },
  {
    title: "Broker Portal & CRM",
    org: "Wrexim Technologies",
    link: "https://alramzre.com/en/",
    linkLabel: "Visit Alramz",
    period: "Jun 2026 – Sep 2026",
    description:
      "Broker onboarding, contracts and client submissions synced to the CRM as leads, with mobile push notifications.",
    tech: ["Laravel", "Vue.js", "Inertia.js", "MySQL", "Redis", "Firebase"],
  },
  {
    title: "ONESPEC Analytics Platform",
    org: "Safran India",
    period: "Jun 2024 – Feb 2026",
    description:
      "Enterprise analytics platform with Laravel REST APIs and a React frontend, Redis caching for data-heavy dashboards and Jenkins CI/CD on AWS.",
    link: "https://www.safran-group.com",
    linkLabel: "Visit company",
    tech: ["Laravel", "React", "Redis", "AWS", "Jenkins"],
  },
  {
    title: "Allegiant Air Booking Platform",
    org: "LTIMindtree",
    period: "Apr 2021 – May 2024",
    description:
      "High-traffic U.S. airline e-commerce platform where customers bundle flights, seats, bags, hotels and car rentals.",
    link: "https://allegiantair.com",
    linkLabel: "Visit site",
    tech: ["PHP", "Symfony 4", "React", "Redux", "GraphQL", "MySQL", "MongoDB"],
  },
];
