// All site content lives here. Edit this file to update the portfolio.

// Prefix for files in /public, so they resolve under the GitHub Pages sub-path.
const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const profile = {
  name: "Ahmad Asif",
  role: "Software Engineer",
  company: "Techtics.AI",
  location: "Lahore, Pakistan",
  email: "ahmadswe401@gmail.com",
  photo: asset("/ahmad.webp"),
  resume: asset("/Ahmad-Asif-Resume.pdf"),
  links: {
    github: "https://github.com/AhmadAsif2",
    linkedin: "https://www.linkedin.com/in/ahmadasif2",
  },
};

export type Role = {
  title: string;
  period: string;
};

export type Job = {
  company: string;
  url?: string;
  location: string;
  period: string;
  // Most recent role first. More than one role shows the promotion path.
  roles: Role[];
  highlights: string[];
};

export const experience: Job[] = [
  {
    company: "Techtics.AI",
    url: "https://techtics.ai",
    location: "Lahore",
    period: "Apr 2025 — Present",
    roles: [
      { title: "Senior Software Engineer", period: "Present" },
      { title: "Software Engineer", period: "Apr 2025" },
    ],
    highlights: [
      "Lead HL7 FHIR and Da Vinci interoperability work on the nAbleMD EHR: US Core FHIR R4 API, SMART App Launch 2.0, and the CRD, DTR and PAS prior-authorization workflows, validated against ONC Inferno test kits.",
      "Led two web platforms from scratch to production on a shared Nuxt.js and Laravel codebase, using Redis caching to serve 1,500+ active users at 99.9% uptime.",
      "Built a full-stack event management system (Nuxt.js, Laravel) with personalized schedules, meeting booking and registration payments: 300+ users and 250+ paid registrations.",
      "Built multi-step React workflows from Figma designs, with stepper logic, AI-based search, role-based login and third-party integrations, for a production platform with 500+ users.",
      "Cut API response times by 30% with React Query, and integrated Stripe, Socket.IO real-time messaging, Xero and SendGrid.",
      "Automated DigitalOcean deployments with GitHub Actions CI/CD, and delivered patient-management modules, APIs and EMR fixes in Core PHP and MySQL.",
    ],
  },
  {
    company: "Credminds",
    location: "Lahore",
    period: "Jul 2024 — Mar 2025",
    roles: [{ title: "Associate Software Engineer", period: "Jul 2024" }],
    highlights: [
      "Reduced initial page load by 30% and image payload by 25% in React.js through lazy loading and modern image optimization.",
      "Built RESTful APIs in Express.js following MVC patterns.",
      "Integrated the Stripe payment gateway, reducing transaction errors by 15%.",
      "Implemented NextAuth with Google, GitHub and credential login, reducing login failures by 18%.",
    ],
  },
];

export type WorkArea = {
  title: string;
  points: string[];
};

export const featuredWork = {
  title: "Healthcare interoperability for the nAbleMD EHR",
  subtitle: "HL7 FHIR R4 · Da Vinci CRD / DTR / PAS · SMART on FHIR",
  stack: "PHP · PostgreSQL · HAPI FHIR (Java / Spring Boot)",
  summary:
    "End-to-end payer–provider interoperability for an electronic health record: a US Core FHIR API, SMART app launch, and the full Da Vinci prior-authorization flow (from discovering coverage requirements, to completing payer questionnaires, to submitting and tracking the authorization), brought to passing against ONC Inferno conformance suites.",
  areas: [
    {
      title: "FHIR API and SMART on FHIR",
      points: [
        "Extended the FHIR R4 API toward US Core: Patient, Encounter, Procedure, Practitioner, Organization, DocumentReference, Provenance, MedicationRequest, AllergyIntolerance, Goal, CarePlan, DiagnosticReport and vital-sign Observations.",
        "Replaced placeholder data with real chart data: encounter status, ICD-10 reason codes, attending and referring participants, CPT/HCPCS coding, LOINC vital-sign codes and UCUM units.",
        "Built and hardened SMART App Launch 2.0: EHR launch context (fhirContext), confidential and public client registration, CORS limited to registered origins, and user/ and system/ scope enforcement.",
        "Added read-only FHIR stores for CommunicationRequest, NutritionOrder, VisionPrescription and draft orders behind a shared base selector.",
      ],
    },
    {
      title: "CRD: Coverage Requirements Discovery",
      points: [
        "Built the CDS Hooks 2.0 client for Da Vinci CRD v2.2.1 (order-sign, appointment-book). Each hook is signed with an RS384 JWT, with the public key published as a JWKS endpoint.",
        "Wrote a template-driven prefetch engine that evaluates each CDS service's FHIRPath prefetch templates, with per-service access tokens scoped to US Core types.",
        "Added payer-based hook routing, so each patient's orders reach only the CDS services of that patient's insurers.",
      ],
    },
    {
      title: "DTR: Documentation Templates and Rules",
      points: [
        "Implemented the DTR Light EHR workflow: launching the payer's SMART DTR app with order, Coverage and Questionnaire context, then storing and serving QuestionnaireResponses.",
        "Built a $questionnaire-package bridge that resolves canonicals, completes missing CQL/ELM library dependencies, pre-expands answer ValueSets and handles Practitioner prefill.",
        "Added SMART Backend Services (client_credentials with signed private_key_jwt) for EHR-to-payer calls in the DTR Full EHR flow.",
      ],
    },
    {
      title: "PAS: Prior Authorization Support",
      points: [
        "Integrated the EHR as a Da Vinci PAS v2.2.1 client: Claim $submit, $inquire, CDex attachments and pended-authorization tracking.",
        "Improved a HAPI FHIR payer server: X12-compliant review action codes, richer ClaimResponse data, CDex documentation requests, PAS Task generation and complete inquiry bundles.",
      ],
    },
    {
      title: "Multi-payer configuration and testing",
      points: [
        "Designed per-payer Da Vinci configuration with no global defaults (DTR app, PAS endpoint, payer NPI, credentials), all resolved from the patient's Coverage.",
        "Built admin screens for OAuth clients, CDS services and payers, with role-based access, CSRF protection and audit logging.",
        "Debugged conformance failures by reading the Inferno test kits' Ruby source and the results API, and wrote offline smoke tests and fixture SQL for repeatable scenarios.",
      ],
    },
  ] as WorkArea[],
  tags: [
    "HL7 FHIR R4",
    "US Core",
    "Da Vinci CRD / DTR / PAS",
    "CDS Hooks 2.0",
    "SMART App Launch 2.0",
    "OAuth 2.0 / JWT / JWKS",
    "SDC Questionnaires · CQL",
    "X12 278",
    "HAPI FHIR",
    "Inferno",
  ],
};

export type Project = {
  name: string;
  stack: string;
  description: string;
  url: string;
};

// TODO: point each url at its own repository.
export const projects: Project[] = [
  {
    name: "Live Docs",
    stack: "Next.js, Tailwind CSS, Clerk",
    description:
      "Real-time collaborative document editor with sharing, notifications and user mentions.",
    url: "https://github.com/AhmadAsif2",
  },
  {
    name: "Steamily",
    stack: "Next.js, Prisma, MongoDB, Auth0",
    description:
      "Streaming platform with authentication, personalized watchlists and fast content retrieval.",
    url: "https://github.com/AhmadAsif2",
  },
  {
    name: "Chat Web Application",
    stack: "MERN, Socket.IO",
    description:
      "Real-time chat with instant messaging, presence detection and typing indicators.",
    url: "https://github.com/AhmadAsif2",
  },
];

export const education = {
  school: "Punjab University College of Information Technology (PUCIT)",
  degree: "B.S. Information Technology",
  location: "Lahore",
  period: "Class of 2024",
  courses:
    "Data Structures & Algorithms, Design & Analysis of Algorithms, Operating Systems, Software Engineering, Web Technologies, Data Science, Machine Learning",
};

export const skills: { label: string; items: string }[] = [
  {
    label: "Frontend",
    items: "React, Next.js, Nuxt.js, Vue, TypeScript, Tailwind CSS, React Query",
  },
  {
    label: "Backend",
    items: "Node.js, Express, Laravel, PHP, Django, REST, Socket.IO",
  },
  {
    label: "Healthcare",
    items: "HL7 FHIR R4, US Core, Da Vinci CRD / DTR / PAS, SMART on FHIR, CDS Hooks",
  },
  {
    label: "Data & infra",
    items: "PostgreSQL, MySQL, MongoDB, Redis, Docker, AWS, DigitalOcean, GitHub Actions",
  },
];
