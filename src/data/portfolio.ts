export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  architectureSummary: string;
  coreModules: string[];
  engineeringFocus: string;
  schematicType: 'finflow' | 'aocore' | 'infiniknit' | 'vian';
}

export interface CapabilityRow {
  index: string;
  title: string;
  subtitle: string;
  items: string[];
  iconName: 'code' | 'layers' | 'workflow';
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export const PROJECT_TYPES = [
  'Web & Full-Stack Application',
  'SaaS / ERP / Business System',
  'E-commerce & Automation',
  'Architecture Consultation',
] as const;

export interface InquiryDraft {
  selectedType: string;
  name: string;
  email: string;
  brief: string;
}

export const BRAND_INFO = {
  brand: 'MSR SOLUTIONS',
  founder: 'Soundhararajan Muthuvel',
  shortIdentity: 'MSR',
  positioning: 'Full-Stack Developer | SaaS & ERP Builder | Digital Solutions Developer',
  githubUrl: 'https://github.com/soundhararajanmuthuvel-hub',
  githubHandle: 'soundhararajanmuthuvel-hub',
  email: 'soundhararajanmuthuvel@gmail.com',
  whatsappNumber: '919489417493',
  whatsappDisplay: '+91 94894 17493',
  siteUrl: 'https://msr-solutions.vercel.app',
  year: 2026,
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'finflow-erp',
    index: '01',
    name: 'FINFLOW ERP',
    category: 'Finance / ERP Platform',
    description:
      'A modular finance and operations platform designed around clear workflows, reliable records and a focused business interface.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'REST API'],
    architectureSummary:
      'Structured around double-entry ledger integrity, role-scoped financial approvals, and unified operational reporting without interface clutter.',
    coreModules: [
      'Chart of Accounts & General Ledger',
      'Invoicing, Receivables & Payables',
      'Expense Tracking & Approval Workflows',
      'Audit-Ready Financial Statements',
    ],
    engineeringFocus:
      'Deterministic transaction states, relational data modeling, and a keyboard-friendly interface built for daily financial operations.',
    schematicType: 'finflow',
  },
  {
    id: 'ao-core',
    index: '02',
    name: 'AO CORE',
    category: 'Business Operations / SaaS',
    description:
      'An operations platform connecting sales, inventory, purchasing, production and business workflows.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    architectureSummary:
      'A centralized operational backbone linking customer orders directly to procurement, stock movement, and production scheduling.',
    coreModules: [
      'Sales Order & Pipeline Management',
      'Multi-Location Inventory & Stock Ledger',
      'Vendor Purchasing & Goods Receipt',
      'Production & Dispatch Coordination',
    ],
    engineeringFocus:
      'Event-consistent inventory updates, modular domain boundaries, and real-time operational visibility across departments.',
    schematicType: 'aocore',
  },
  {
    id: 'infiniknit-apparel',
    index: '03',
    name: 'INFINIKNIT APPAREL',
    category: 'B2B E-commerce / Wholesale',
    description:
      'A wholesale enquiry and catalogue platform built around sample orders, bulk quantities, custom pricing and design approval.',
    stack: ['React', 'WooCommerce', 'Node.js', 'REST API', 'Custom UI'],
    architectureSummary:
      'Tailored B2B ordering architecture replacing generic retail checkout with structured sample requests, tiered bulk quoting, and buyer sign-off.',
    coreModules: [
      'Interactive Wholesale Catalogue & Specs',
      'Sample Order & Prototype Tracking',
      'Tiered Bulk Quantity & Custom Pricing',
      'Design Artwork & Buyer Approval Flow',
    ],
    engineeringFocus:
      'Custom B2B pricing rules, seamless catalogue filtering, and structured enquiry capture connected to fulfillment workflows.',
    schematicType: 'infiniknit',
  },
  {
    id: 'vian-erp',
    index: '04',
    name: 'VIAN ERP',
    category: 'Architecture / Business Management',
    description:
      'A tailored ERP platform concept for architecture business operations and structured data management.',
    stack: ['TypeScript', 'React', 'Express', 'SQL', 'System Architecture'],
    architectureSummary:
      'Designed specifically for architectural practices to unify project phases, client deliverables, consultant coordination, and internal resource records.',
    coreModules: [
      'Project Phase & Milestone Registry',
      'Drawing Revision & Document Control',
      'Client, Vendor & Consultant Directory',
      'Milestone Billing & Cost Allocation',
    ],
    engineeringFocus:
      'Clean hierarchical data structures, disciplined document state tracking, and an editorial workspace suited to studio teams.',
    schematicType: 'vian',
  },
];

export const CAPABILITIES: CapabilityRow[] = [
  {
    index: '01',
    title: 'Web & Full-Stack Development',
    subtitle: 'End-to-end engineering from responsive interfaces to resilient backend systems.',
    items: [
      'Responsive websites',
      'Web applications',
      'Backend APIs',
      'Database architecture',
      'Third-party integrations',
    ],
    iconName: 'code',
  },
  {
    index: '02',
    title: 'SaaS, ERP & Business Platforms',
    subtitle: 'Custom operational software structured around how real teams work.',
    items: [
      'Business management systems',
      'Billing and inventory',
      'CRM and ERP',
      'Workflow automation',
      'Custom dashboards',
    ],
    iconName: 'layers',
  },
  {
    index: '03',
    title: 'E-commerce & Automation',
    subtitle: 'Commerce platforms and connected processes built to reduce manual friction.',
    items: [
      'WordPress',
      'WooCommerce',
      'Shopify',
      'E-commerce development',
      'Business process automation',
    ],
    iconName: 'workflow',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'UNDERSTAND',
    description: 'Understand the problem, users and business requirements.',
  },
  {
    index: '02',
    title: 'SHAPE',
    description: 'Define the architecture, experience and technology.',
  },
  {
    index: '03',
    title: 'BUILD',
    description: 'Develop, integrate and validate the solution.',
  },
  {
    index: '04',
    title: 'IMPROVE',
    description: 'Refine, support and prepare the system to grow.',
  },
];

export const ROLE_TAGS = [
  'Full-Stack Developer',
  'SaaS & ERP Builder',
  'Digital Solutions Developer',
];

export const TECHNICAL_INTERESTS = [
  'Full-Stack Architecture',
  'SaaS & ERP Systems',
  'Relational Data Modeling',
  'Workflow Automation',
  'Interface Engineering',
];
