export type ResumeJob = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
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
    "I am a software engineer with a strong focus on system architecture, backend engineering, and building scalable software products. I have experience designing multi-tenant SaaS platforms, architecting complex APIs, optimising data-intensive applications, and building domain-specific solutions. Beyond implementation, I take ownership of technical decisions, system reliability, and delivery, working across the stack to turn complex requirements into maintainable, production-ready systems.",
  skills: [
    { group: "Backend", items: ["NestJS", "Node.js", "Express", "Go", "REST API design", "WebSockets"] },
    { group: "Frontend", items: ["React", "Next.js", "Vue", "Nuxt.js", "TypeScript", "Redux Toolkit"] },
    { group: "Data & platform", items: ["PostgreSQL", "MongoDB", "TypeORM", "Redis", "Docker", "AWS", "CI/CD (GitHub Actions)", "Git"] },
    { group: "Practice", items: ["Agile / Scrum", "Technical leadership", "Code review", "Scalable architecture", "Multi-tenancy", "Queues & background jobs"] },
  ],
  experience: [
    {
      company: "Mediusware",
      role: "Software Engineer",
      location: "Dhaka, Bangladesh",
      start: "May 2025",
      end: "Present",
      bullets: [
        "Led the engineering delivery of a cross-platform product spanning backend, web, and mobile. Owned backend architecture and technical direction, established API standards, and guided implementation through code reviews and iterative releases. Designed transactional financial workflows with ledger-based accounting and concurrency controls to ensure consistency and prevent double-spending.",
        "Architected a multi-tenant SaaS backend in NestJS with tenant isolation enforced at the framework level, alongside a modular, maintainable structure for an enterprise-grade product.",
        "Designed and developed a custom Slate.js-based rich text editor for clinical workflows, implementing domain-specific components and optimising its rendering architecture to minimise unnecessary re-renders and maintain responsive editing performance in large, complex documents.",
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
        // "Designed database schemas and optimised queries across trading and operational systems, improving performance and protecting data integrity.",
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
  references: [
    {
      name: "Martin Nemeček",
      title: "CTO",
      organization: "Kiuub Studio",
      email: "hey@martinnemecek.com",
    },
    {
      name: "Ondrej Stepanek",
      title: "Founder",
      organization: "abectiv s.r.o",
      email: "obchod@abectiv.com",
    },
  ] satisfies ResumeReference[],
};
