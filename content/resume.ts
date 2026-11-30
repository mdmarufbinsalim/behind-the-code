export type ResumeBullet =
  | string
  | {
      text: string;
      /** The product the bullet is about, linked in front of the text. */
      project: { name: string; domain: string };
    };

export type ResumeJob = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  bullets: ResumeBullet[];
};

export type ResumeSchool = {
  institution: string;
  qualification: string;
  location?: string;
  date: string;
};

export type ResumeLink = {
  /** Which mark sits in front of the label. */
  kind: "site" | "linkedin" | "github";
  label: string;
  href: string;
};

export type ResumeReference = {
  name: string;
  title: string;
  organization: string;
  email: string;
};

export const resume = {
  name: "Md. Maruf Bin Salim Bhuiyan",
  headline: "Software Engineer",
  location: "Dhaka, Bangladesh",
  phone: "+880 1726 442155",
  email: "mdmarufbinsalim@gmail.com",
  links: [
    { kind: "site", label: "Portfolio", href: "https://marufspace.vercel.app/" },
    {
      kind: "linkedin",
      label: "Md Maruf Bin Salim",
      href: "https://www.linkedin.com/in/md-maruf-bin-salim-bhuiyan/",
    },
    { kind: "github", label: "mdmarufbinsalim", href: "https://github.com/mdmarufbinsalim" },
  ] satisfies ResumeLink[],
  summary:
    "I am a full-stack software engineer with a backend focus, building production systems in NestJS, Node.js, PostgreSQL and Go, with React and Next.js on the front end. I have architected multi-tenant SaaS platforms, designed complex APIs and transactional financial workflows, and optimised data-intensive applications. I take ownership of technical decisions, system reliability and delivery, turning complex requirements into maintainable, production-ready systems from database to interface.",
  skills: [
    { group: "Backend", items: ["NestJS", "Node.js", "Express", "Go", "REST API design", "WebSockets"] },
    { group: "Frontend", items: ["React", "Next.js", "Vue", "Nuxt.js", "TypeScript", "Redux Toolkit"] },
    { group: "Data & platform", items: ["PostgreSQL", "MongoDB", "TypeORM", "Redis", "Docker", "AWS", "CI/CD (GitHub Actions)", "Git"] },
    { group: "Practice", items: ["Agile / Scrum", "Technical leadership", "Code review", "Scalable architecture", "Multi-tenancy", "Queues & background jobs"] },
  ],
  experience: [
    {
      company: "Mediusware Ltd.",
      role: "Software Engineer",
      location: "Dhaka, Bangladesh",
      start: "May 2025",
      end: "Present",
      bullets: [
        {
          project: { name: "Qabiile", domain: "qabiile.com" },
          text: "Team lead for six engineers delivering a cross-platform product across backend, web and mobile. Handled client communication, set technical direction and API standards, and guided the team through code reviews and iterative releases. Also owned backend architecture, including ledger-based financial workflows with concurrency controls that prevent double-spending.",
        },
        {
          project: { name: "Finzeka", domain: "finzeka.com" },
          text: "Architected a multi-tenant SaaS backend in NestJS with tenant isolation enforced at the framework level, alongside a modular, maintainable structure for an enterprise-grade product.",
        },
        {
          project: { name: "Clerkal", domain: "clerkal.com" },
          text: "Designed and developed a custom Slate.js-based rich text editor for clinical workflows, implementing domain-specific components and optimising its rendering architecture to minimise unnecessary re-renders and maintain responsive editing performance in large, complex documents.",
        },
        {
          project: { name: "Busy Brains", domain: "busy-brains.com.au" },
          text: "Worked on an interactive online learning platform for kids, especially those with ADHD.",
        },
      ],
    },
    {
      company: "abectiv s.r.o",
      role: "Full Stack Software Developer",
      location: "Czech Republic (remote)",
      start: "November 2023",
      end: "December 2024",
      bullets: [
        "Architected backend services in NestJS and PostgreSQL - scalable APIs, background jobs and automation workflows.",
        "Built internal tools in React and NestJS with role-based access and real-time data handling.",
        "Designed database schemas and optimised queries across trading and operational systems, improving performance and protecting data integrity.",
      ],
    },
    {
      company: "Kiuub Studio",
      role: "Full Stack Software Developer",
      location: "Slovakia (remote)",
      start: "April 2022",
      end: "August 2023",
      bullets: [
        "Architected Node.js backend systems integrated with WeWeb - scalable APIs, authentication flows and business logic for low-code and fully custom platforms.",
        "Built web scraping and automation tools for structured data extraction, feeding PostgreSQL and NoSQL systems.",
        "Worked with a distributed team of designers, low-code builders and product stakeholders on architecture and delivery.",
      ],
    },
    {
      company: "Independent - Fiverr / Upwork",
      role: "Software Engineer",
      location: "Remote",
      start: "January 2022",
      end: "November 2023",
      bullets: [
        "Delivered custom software and technical consulting for clients and enterprises using Next.js, Vue.js and modern JavaScript frameworks.",
        "Built backend systems in Node.js, NestJS and Python, with REST APIs and automation workflows over SQL and NoSQL databases.",
        // "Translated client requirements into scoped, delivered applications, from first conversation to handover.",
      ],
    },
  ] satisfies ResumeJob[],
  education: [
    {
      institution: "North South University",
      qualification: "BSc in Computer Science and Engineering",
      location: "Dhaka, Bangladesh",
      date: "January 2024",
    },
  ] satisfies ResumeSchool[],
  // references: [
    // {
      // name: "Martin Nemeček",
      // title: "CTO",
      // organization: "Kiuub Studio",
      // email: "hey@martinnemecek.com",
    // },
    // {
      // name: "Ondrej Stepanek",
      // title: "Founder",
      // organization: "abectiv s.r.o",
      // email: "obchod@abectiv.com",
    // },
  // ] satisfies ResumeReference[],
};
