/**
 * Content for the two-page "k7qx" template: the company bullets say what I did
 * and the role I played, and the specifics live under each project. Everything
 * not overridden here comes from resume.ts.
 */
import { resume, type ResumeJob, type ResumeProject } from "./resume";

const [mediusware, ...earlier] = resume.experience;

const projects: ResumeProject[] = [
  {
    name: "Qabiile",
    tagline: "Social network with an in-app economy",
    href: "https://qabiile.com",
    role: "Developer Team Lead",
    description:
      "An invite-only social platform for the Turkish market, with a feed, short video, clans, auctions and messaging sharing one in-app currency.",
    highlights: [
      "Designed an append-only wallet ledger, with bids held until won or released and concurrent bids serialised on the listing.",
      "Built a separate Go service that reads Turkish ID cards, with unclear matches sent to human review.",
      "Moved video transcoding, mail, search indexing and payment settlement onto queues.",
      "Generated a typed API client from OpenAPI for web and mobile.",
    ],
    tools: ["NestJS", "PostgreSQL", "TypeORM", "Redis / BullMQ", "Go", "Next.js", "AWS"],
  },
  {
    name: "Finzeka",
    tagline: "Multi-tenant financial SaaS platform",
    href: "https://finzeka.com",
    role: "Software Engineer, backend architecture",
    description:
      "A platform for financial-services companies, each on its own subdomain with its own users and data.",
    highlights: [
      "Isolated tenants with a PostgreSQL schema each, selected by subdomain before any query runs.",
      "Put mail and file storage behind adapters and a facade, so providers can be swapped without changing callers.",
      "Built permission-as-data RBAC for platform and tenant users, and audited staff impersonation.",
      "Moved audit logging and document parsing to Kafka consumers, off the request path.",
    ],
    tools: ["NestJS", "PostgreSQL", "TypeORM", "Kafka", "Redis / BullMQ", "Next.js", "AWS S3"],
  },
  {
    name: "Clerkal",
    tagline: "AI-powered clinical notes for dentists",
    href: "https://clerkal.com",
    role: "Frontend Engineer, editor core",
    description:
      "A clinical note editor that works like a form and copies out as prose.",
    highlights: [
      "Built the Slate.js document model and more than ten custom clinical element types.",
      "Cut unnecessary re-renders so templates with thousands of elements stay responsive.",
      "Integrated dictation and AI summarisation, cleanup and formatting without breaking template structure.",
    ],
    tools: ["React", "Slate.js", "Redux Toolkit", "RTK Query", "Node.js", "MongoDB"],
  },
  {
    name: "Busy Brains",
    tagline: "Interactive online program for kids",
    href: "https://busy-brains.com.au",
    role: "Full Stack Developer",
    description:
      "An online program created by a paediatric occupational therapist that helps kids aged 6-12, especially those with ADHD, and their families understand how brain, body and emotions work together.",
    highlights: [
      "Worked full stack on the product end to end, from the user interface to the API and database.",
      "Developed the Next.js frontend for an experience built around interactive games, videos and practical strategies.",
      "Built the NestJS backend and the APIs behind the platform.",
      "Modelled and managed application data in PostgreSQL with TypeORM.",
    ],
    tools: ["Next.js", "NestJS", "PostgreSQL", "TypeORM"],
  },
];

export const content = {
  ...resume,
  experience: [
    {
      ...mediusware,
      bullets: [
        "Led a team of six engineers across API, web and mobile as team and development lead.",
        "Handled client communication and set the technical direction the team built against.",
        "Owned costly-to-reverse decisions: module boundaries, data models and tenant isolation.",
        "Established API standards and kept clients consistent with the backend through a generated contract.",
        "Guided delivery through code reviews and iterative releases, and documented shared decisions.",
        "Built multi-tenant and transactional backend systems in NestJS and PostgreSQL.",
        "Built frontend features in React and Next.js, with close attention to rendering performance.",
        "Set up deployment with separate production and staging environments on AWS.",
      ],
    },
    ...earlier,
  ] satisfies ResumeJob[],
  projects,
};
