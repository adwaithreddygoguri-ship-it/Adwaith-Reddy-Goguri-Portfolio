import type {
  EducationItem,
  FeaturedProject,
  HobbyItem,
  JourneyGoal,
  PersonalInfo,
  SkillGroup,
} from "@/types/portfolio";

export const PERSONAL_INFO: PersonalInfo = {
  name: "Adwaith Reddy Goguri",
  shortName: "Adwaith Reddy",
  roleTitle: "B.Tech AI & ML Student",
  university: "Anurag University",
  degree: "B.Tech in Artificial Intelligence and Machine Learning",
  academicLevel: "Second Year, Second Semester",
  headline:
    "Second-year AI & ML student building programming fundamentals and learning AI-assisted software development.",
  summary:
    "I am currently in my second year, second semester of B.Tech in Artificial Intelligence and Machine Learning at Anurag University. My focus right now is on strengthening my core fundamentals in Python and C while learning how to use AI tools and agents responsibly in software development.",
  careerObjective:
    "Working toward becoming an AI Engineer by building a solid foundation in programming, understanding how AI systems work, and learning to collaborate effectively with AI coding tools.",
  contact: {
    email: "adwaithreddy.goguri@gmail.com",
    githubUrl: "https://github.com/adwaithreddygoguri-ship-it",
    githubHandle: "adwaithreddygoguri-ship-it",
    linkedinUrl: "https://www.linkedin.com/in/adwaith-reddy-goguri-4135b2380/",
  },
};

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: "anurag-university",
    stage: "Undergraduate",
    status: "Current",
    degree: "B.Tech – Artificial Intelligence and Machine Learning",
    institution: "Anurag University",
    details: "Second Year, Second Semester",
  },
  {
    id: "resonance-junior-college",
    stage: "Higher Secondary",
    status: "Completed",
    degree: "Intermediate – MPC",
    institution: "Resonance Junior College",
    details: "Mathematics, Physics, and Chemistry",
  },
  {
    id: "st-andrews-school",
    stage: "Schooling",
    status: "Completed",
    degree: "School Education",
    institution: "St. Andrew's School",
    details: "Studied from Nursery to Class 10",
  },
];

export const PERSONAL_SKILLS: SkillGroup[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    subtitle: "Core languages I am actively learning and practicing",
    items: [
      {
        name: "Python",
        description:
          "Practicing structured problem-solving, core syntax, and foundational scripting as part of my AI & ML coursework.",
      },
      {
        name: "C",
        description:
          "Building a grounded understanding of procedural programming, pointers, memory basics, and logic.",
      },
    ],
  },
  {
    id: "ai-assisted-development",
    title: "Learning Focus & AI-Assisted Development",
    subtitle: "How I approach modern software workflows as a student",
    items: [
      {
        name: "AI-assisted application development",
        description:
          "Learning how to structure ideas, inspect generated code carefully, and iterate on practical web applications.",
      },
      {
        name: "Learning to use AI tools effectively",
        description:
          "Using AI assistants for research, understanding unfamiliar codebases, debugging, and documentation review.",
      },
      {
        name: "Using AI agents to support programming and development tasks",
        description:
          "Working with AI coding agents to scaffold, test, and refine features while verifying every change.",
      },
      {
        name: "Strengthening programming fundamentals",
        description:
          "Focusing on core computer science concepts alongside AI tooling so I understand what the code is doing.",
      },
    ],
  },
];

export const PORTFOLIO_BUILD_STACK: string[] = [
  "Next.js (App Router)",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Lucide Icons",
];

export const FEATURED_PROJECT: FeaturedProject = {
  name: "CoverWise",
  tagline:
    "An education-first Indian Health & Life Insurance discovery, comparison, and policy-explanation web application.",
  repoUrl: "https://github.com/adwaithreddygoguri-ship-it/CoverWIse",
  introduction:
    "CoverWise is an independent, education-first web application built to help people understand, explore, compare, and plan Indian health and life insurance without sales pressure or forced lead-capture forms.",
  problemStatement:
    "First-time insurance buyers in India often face unfamiliar terms—such as sum insured versus sum assured, room-rent proportionate deductions, and 36-month pre-existing disease waiting periods—inside dense 40-page policy PDFs. Most existing platforms focus on lead generation rather than helping users understand what they are buying.",
  solution:
    "CoverWise brings policy discovery, side-by-side comparison, deterministic readiness calculators, and plain-language PDF policy explanation into one neutral workspace—guiding users through Understand, Discover, Compare, and Plan.",
  implementedFeatures: [
    {
      title: "Health & Life Policy Explorers",
      description:
        "Browse Indian health and life insurance policies with multi-filtering, sorting, IRDAI UINs, eligibility, waiting periods, exclusions, riders, and official brochure links.",
    },
    {
      title: "Separate Policy Comparison Hub",
      description:
        "Side-by-side comparison of up to 3 Health or 3 Life policies with a Highlight Differences Only toggle and PDF comparison report export.",
    },
    {
      title: "AI Policy Explainer & Learning Mentor",
      description:
        "Ephemeral in-memory PDF text extraction paired with a 3-tier architecture: Google Gemini API (gemini-2.5-flash) when configured, pre-loaded sample demos, and automatic deterministic local document fallback.",
    },
    {
      title: "Readiness Check & Deterministic Calculators",
      description:
        "A 5-question insurance readiness check and Health/Life coverage calculators built with explicit assumptions and limitations.",
    },
    {
      title: "Interactive Learn Hub & Family Planner",
      description:
        "Educational tracks, real-life simulators, Insurance Lab, and a browser-local Family Planner (localStorage) for tracking policies, coverage gaps, and renewals.",
    },
    {
      title: "External Registry & Regulatory Updates",
      description:
        "Connects to the keyless IndiaInsurances Open API (v1) and IRDAI circulars portal using TTL caching and clear data-freshness indicators.",
    },
  ],
  plannedOrGated: [
    "Direct insurer live quote APIs and SBI Life Developer API portal integration are currently stubbed as credential-gated (requires authorized partner credentials).",
    "Future roadmap items noted in the repository include smarter claim guidance, multilingual education (Telugu and Hindi), life-event planning, and renewal alerts.",
  ],
  techStack: [
    "Next.js 15 (App Router)",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "Zod",
    "Lucide React",
    "@google/genai (Gemini API)",
    "pdf-parse",
    "jsPDF",
    "Vitest",
    "Playwright & Axe",
  ],
  screenshots: [
    {
      src: "/images/coverwise/01_homepage.png",
      alt: "CoverWise homepage showing the Understand Before You Protect hero section and navigation",
      title: "Homepage & Guided Entry",
      caption:
        "Education-first landing page introducing the Understand, Discover, Compare, and Plan workflow.",
    },
    {
      src: "/images/coverwise/02_health_explorer.png",
      alt: "CoverWise Health Insurance Explorer with filters and policy cards",
      title: "Health Policy Explorer",
      caption:
        "Filterable catalog displaying IRDAI UINs, waiting periods, and key policy attributes without forced questionnaires.",
    },
    {
      src: "/images/coverwise/03_comparison_hub.png",
      alt: "CoverWise side-by-side policy comparison hub",
      title: "Policy Comparison Hub",
      caption:
        "Side-by-side comparison for up to 3 policies with difference highlighting and PDF export.",
    },
    {
      src: "/images/coverwise/04_policy_explainer.png",
      alt: "CoverWise AI Policy Explainer interface for PDF analysis",
      title: "AI Policy Explainer",
      caption:
        "PDF policy breakdown powered by Google Gemini API with automatic deterministic local fallback.",
    },
    {
      src: "/images/coverwise/05_family_planner.png",
      alt: "CoverWise Family Planner dashboard for tracking policies and renewals",
      title: "Family Planner",
      caption:
        "Browser-local policy locker, coverage gap overview, and renewal checklist.",
    },
    {
      src: "/images/coverwise/06_interactive_learn.png",
      alt: "CoverWise Interactive Learn hub with academy tracks and simulators",
      title: "Interactive Learn Hub",
      caption:
        "Structured insurance academy lessons, real-life simulators, and interactive quizzes.",
    },
  ],
};


export const BUSINESS_BUDDY_PROJECT = {
  name: "BusinessBuddy",
  tagline: "An AI-assisted business proposal generator designed for Micro, Small and Medium Enterprises (MSMEs).",
  repoUrl: "https://github.com/adwaithreddygoguri-ship-it/BusinessBuddy",
  introduction: "BusinessBuddy turns owner-provided business information into a structured, reviewable proposal while keeping assumptions, projections, and missing information visible.",
  problemStatement: "MSME owners may struggle to organize business information into formal proposals. Unrestricted AI generation can also introduce unsupported market statistics, revenue figures, or other claims.",
  solution: "A guided five-step intake, server-side AI generation with deterministic fallback, and a human review workflow give owners more control over what enters their proposal.",
  implementedFeatures: [
    { title: "Guided proposal creation", description: "A five-step wizard collects business identity, products and customers, goals, financial information, and market information." },
    { title: "AI-assisted generation", description: "Generates five proposal sections using Gemini when configured, with a controlled fallback when generation is unavailable or invalid." },
    { title: "TruthGuard", description: "Classifies information by provenance and flags missing data or forward-looking projections for review." },
    { title: "Owner review and editing", description: "Owners can edit, regenerate, approve, or restore individual sections without replacing the entire proposal." },
    { title: "PDF export", description: "Exports a multi-page proposal with an audit summary and supports browser printing." },
    { title: "Local persistence", description: "Stores active proposals, section history, and theme preferences in browser localStorage." },
  ],
  truthGuard: [
    { label: "Owner verified", description: "Information supplied by the business owner." },
    { label: "Source verified", description: "Information associated with an identifiable source." },
    { label: "Assumption", description: "An explicitly identified planning assumption." },
    { label: "Projection", description: "A forward-looking estimate, target, or forecast." },
    { label: "Missing", description: "Essential information not supplied and not fabricated." },
  ],
  techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Gemini API", "jsPDF", "Browser localStorage"],
  screenshots: [
    {
      "src": "/images/businessbuddy/01_dashboard.jpg",
      "title": "Dashboard",
      "alt": "BusinessBuddy dashboard with illustrative demo proposal summaries",
      "caption": "Dashboard and recent proposals using illustrative demo values, not real business metrics."
    },
    {
      "src": "/images/businessbuddy/02_guided_intake.jpg",
      "title": "Guided Intake",
      "alt": "Five-step proposal wizard filled with sample business information",
      "caption": "A guided intake collects business, customer, goals, financial and market information."
    },
    {
      "src": "/images/businessbuddy/03_proposal_workspace.jpg",
      "title": "Proposal Workspace",
      "alt": "Three-column demo proposal workspace with review and PDF export controls",
      "caption": "Review the five proposal sections, inspect readiness, and access PDF export."
    },
    {
      "src": "/images/businessbuddy/04_truthguard_audit.jpg",
      "title": "TruthGuard Audit",
      "alt": "TruthGuard audit panel showing provenance categories",
      "caption": "The audit panel separates owner-provided information, source-labelled claims, assumptions, projections and missing information."
    },
    {
      "src": "/images/businessbuddy/05_financial_visualizations.jpg",
      "title": "Financial Visualizations",
      "alt": "Budget section with demonstration charts and audit distribution",
      "caption": "Charts visualize supplied or explicitly labelled demonstration data and mark missing information."
    },
    {
      "src": "/images/businessbuddy/06_section_editing.jpg",
      "title": "Section Editing",
      "alt": "Budget section open in the inline editor",
      "caption": "Edit individual sections and review their information before approval."
    },
    {
      "src": "/images/businessbuddy/07_owner_approval.jpg",
      "title": "Owner Approval",
      "alt": "Budget section approved with updated readiness checklist",
      "caption": "The demo checklist updates after one section receives explicit owner approval."
    }
  ],
  limitations: "TruthGuard uses structured prompts, deterministic checks, and owner review. It reduces unsupported claims but does not guarantee zero hallucinations or independently fact-check external sources. The current project has no database or authentication.",
};

export const FEATURED_PROJECTS = [FEATURED_PROJECT, BUSINESS_BUDDY_PROJECT];

export const JOURNEY_GOALS: JourneyGoal[] = [
  {
    index: "01",
    title: "Becoming an AI Engineer",
    description:
      "Working steadily toward a career in artificial intelligence engineering through coursework and practical projects.",
  },
  {
    index: "02",
    title: "Strengthening Python & C Fundamentals",
    description:
      "Building fluency in problem-solving, data structures, and core programming concepts in Python and C.",
  },
  {
    index: "03",
    title: "Understanding AI & Machine Learning",
    description:
      "Developing a clear foundation in how machine learning and AI systems operate as I advance through my degree.",
  },
  {
    index: "04",
    title: "Using AI Tools & Agents Effectively",
    description:
      "Learning how to guide, review, and collaborate with AI coding tools and agents to build reliable software.",
  },
  {
    index: "05",
    title: "Building Practical Applications",
    description:
      "Applying my learning to real-world, user-focused applications that solve clear problems cleanly.",
  },
  {
    index: "06",
    title: "Continuous Technical Improvement",
    description:
      "Staying curious, reading documentation, testing carefully, and improving my engineering habits over time.",
  },
];

export const HOBBIES: HobbyItem[] = [
  {
    id: "gaming",
    title: "Playing Video Games",
    description:
      "Unwinding with story-driven and competitive games outside of study hours.",
  },
  {
    id: "watching-football",
    title: "Watching Football",
    description: "Following matches, tactics, and major tournaments.",
  },
  {
    id: "playing-football",
    title: "Playing Football",
    description:
      "Getting out on the pitch with friends to stay active and recharge.",
  },
];

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#project" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

