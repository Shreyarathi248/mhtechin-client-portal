// Centralized dummy data for the MHTECHIN Client Portal.
// No backend — all data is seeded into localStorage by the store layer.

export const AGREEMENT_TEXT = `MHTECHIN CLIENT SERVICES AGREEMENT

This Client Services Agreement ("Agreement") is entered into between MHTECHIN Technologies Pvt. Ltd. ("MHTECHIN", "we", "us") and the client identified in the onboarding record ("Client", "you") as of the date of digital signature below.

1. SERVICES
MHTECHIN will provide software development services as selected during client onboarding, which may include web development, mobile application development, user interface and user experience design, and information technology consulting. The precise scope, deliverables, milestones, and acceptance criteria for each engagement shall be defined in a separate Statement of Work ("SOW") issued to the Client after onboarding is complete.

2. TERM
This Agreement commences on the signed date and remains in effect for the duration of all active Statements of Work, and thereafter until terminated in accordance with Section 9.

3. FEES AND PAYMENT
Fees are defined per Statement of Work. Unless otherwise stated, invoices are payable within fifteen (15) business days of issuance. Overdue balances accrue interest at one and a half percent (1.5%) per month. All fees are exclusive of applicable taxes.

4. CLIENT RESPONSIBILITIES
The Client agrees to provide timely access to required systems, data, personnel, and feedback. Delays caused by the Client may result in adjusted timelines and additional fees, which will be communicated in writing before being applied.

5. INTELLECTUAL PROPERTY
Upon full payment of all fees due under a Statement of Work, MHTECHIN assigns to the Client all right, title, and interest in the custom deliverables produced specifically for the Client under that SOW. MHTECHIN retains all rights to pre-existing components, frameworks, and tools used in the deliverables, and grants the Client a perpetual, worldwide, non-exclusive license to use them.

6. CONFIDENTIALITY
Each party agrees to protect the other party's confidential information with the same care it uses for its own, and to use it solely for the purpose of performing this Agreement. This obligation survives termination for a period of three (3) years.

7. WARRANTIES
MHTECHIN warrants that services will be performed in a professional and workmanlike manner consistent with industry standards. Except as expressly stated, all services are provided "as is". MHTECHIN does not warrant that the software will be error-free or operate without interruption.

8. LIMITATION OF LIABILITY
Except for breach of confidentiality or intellectual property infringement, neither party's aggregate liability under this Agreement shall exceed the fees paid by the Client in the twelve (12) months preceding the claim. In no event shall either party be liable for indirect, incidental, or consequential damages.

9. TERMINATION
Either party may terminate this Agreement on thirty (30) days written notice. MHTECHIN may suspend services for non-payment after fifteen (15) days past due. Upon termination, the Client pays for all services rendered up to the termination date.

10. GOVERNING LAW
This Agreement is governed by the laws of India. The courts of Bengaluru, Karnataka shall have exclusive jurisdiction over any dispute arising under this Agreement.

By signing below, the Client acknowledges that they have read, understood, and agree to be bound by the terms of this Agreement.`;

export const SERVICES = [
  'Web Development',
  'Mobile App',
  'UI/UX',
  'Consulting',
];

export const INDUSTRIES = [
  'Information Technology',
  'Finance & Banking',
  'Healthcare',
  'Education',
  'E-Commerce',
  'Manufacturing',
  'Real Estate',
  'Logistics',
  'Media & Entertainment',
  'Other',
];

export const COMPANY_SIZES = ['1-10', '11-50', '51-200', '201-500', '500+'];

export const BUDGET_RANGES = [
  'Under $5,000',
  '$5,000 - $15,000',
  '$15,000 - $50,000',
  '$50,000 - $100,000',
  '$100,000+',
];

export const TIMELINES = [
  'Less than 1 month',
  '1-3 months',
  '3-6 months',
  '6-12 months',
  'More than 12 months',
];

export const SUPPORT_CATEGORIES = [
  'General Inquiry',
  'Technical Issue',
  'Billing',
  'Project Update',
  'Bug Report',
  'Feature Request',
];

export const PROJECT_STAGES = ['Requirements', 'Design', 'Development', 'Testing', 'Deployment'];

export const FAQS = [
  {
    q: 'How do I track the progress of my project?',
    a: 'Open the My Projects page from the sidebar, then click View Details on any project. You will see the current stage, progress percentage, a stage-by-stage timeline, and the latest update from your project manager.',
  },
  {
    q: 'When will my project be assigned after I sign the agreement?',
    a: 'Once your agreement is signed, it is sent to our operations team for approval. A project manager is typically assigned within two business days. You will see the project appear in your dashboard automatically.',
  },
  {
    q: 'Can I change my project requirements after onboarding?',
    a: 'Yes. Minor changes can be discussed directly with your project manager. Substantial scope changes may require an updated Statement of Work and adjusted timeline or budget, which we will always communicate before applying.',
  },
  {
    q: 'How do referral rewards work?',
    a: 'You earn points each time a company you refer signs an agreement with MHTECHIN. Points can be redeemed for free consultations, discounts on future projects, and priority support. See the Referral page for the full reward tiers.',
  },
  {
    q: 'How do I reset my password?',
    a: 'Use the Forgot Password link on the login page. For this portal demo, a new password can be set directly. In production, a secure reset link is emailed to your registered address.',
  },
];

// Seed project used after admin "approval" is simulated.
export const SEED_PROJECTS = [
  {
    id: 'PRJ-2041',
    name: 'Customer Portal Redesign',
    service: 'Web Development',
    status: 'Active',
    progress: 62,
    expectedDelivery: '2026-10-18',
    projectManager: 'Ananya Rao',
    priority: 'High',
    currentStage: 'Development',
    lastUpdated: '2026-08-02',
    description:
      'A complete redesign of the customer-facing portal with a modern component system, improved navigation, and a refreshed brand identity. Includes migration of existing account flows to the new design language.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    timeline: { start: '2026-06-10', end: '2026-10-18' },
    latestUpdate:
      'Development sprint 4 completed. Dashboard widgets and settings screens are integrated. QA handoff scheduled for next week.',
    stages: {
      Requirements: { status: 'done', date: '2026-06-20' },
      Design: { status: 'done', date: '2026-07-12' },
      Development: { status: 'current', date: '2026-07-15' },
      Testing: { status: 'pending', date: null },
      Deployment: { status: 'pending', date: null },
    },
  },
  {
    id: 'PRJ-2038',
    name: 'Inventory Mobile App',
    service: 'Mobile App',
    status: 'Active',
    progress: 38,
    expectedDelivery: '2026-11-30',
    projectManager: 'Rahul Mehta',
    priority: 'Medium',
    currentStage: 'Design',
    lastUpdated: '2026-07-29',
    description:
      'A cross-platform mobile application for warehouse inventory management with barcode scanning, offline sync, and real-time stock dashboards for floor supervisors.',
    techStack: ['React Native', 'Expo', 'Firebase', 'SQLite'],
    timeline: { start: '2026-07-01', end: '2026-11-30' },
    latestUpdate:
      'Wireframes approved. High-fidelity designs for the scan and dashboard screens are in review.',
    stages: {
      Requirements: { status: 'done', date: '2026-07-12' },
      Design: { status: 'current', date: '2026-07-15' },
      Development: { status: 'pending', date: null },
      Testing: { status: 'pending', date: null },
      Deployment: { status: 'pending', date: null },
    },
  },
  {
    id: 'PRJ-2025',
    name: 'Analytics Dashboard',
    service: 'Web Development',
    status: 'Completed',
    progress: 100,
    expectedDelivery: '2026-06-28',
    projectManager: 'Sneha Iyer',
    priority: 'High',
    currentStage: 'Deployment',
    lastUpdated: '2026-06-28',
    description:
      'A real-time analytics dashboard aggregating sales, traffic, and conversion metrics into a single executive view with exportable reports and scheduled email summaries.',
    techStack: ['React', 'D3.js', 'Express', 'ClickHouse'],
    timeline: { start: '2026-03-05', end: '2026-06-28' },
    latestUpdate:
      'Project delivered and deployed to production. Handover documentation and admin training completed.',
    stages: {
      Requirements: { status: 'done', date: '2026-03-18' },
      Design: { status: 'done', date: '2026-04-10' },
      Development: { status: 'done', date: '2026-05-28' },
      Testing: { status: 'done', date: '2026-06-18' },
      Deployment: { status: 'done', date: '2026-06-28' },
    },
  },
];

export const SEED_REFERRALS = [
  { id: 'REF-1', company: 'Nimbus Logistics', date: '2026-07-04', status: 'Successful', points: 100 },
  { id: 'REF-2', company: 'BrightPath Edu', date: '2026-06-15', status: 'Successful', points: 100 },
  { id: 'REF-3', company: 'Vega Retail', date: '2026-07-22', status: 'Pending', points: 0 },
];

export const SEED_ACTIVITIES = [
  { id: 'a1', icon: 'CheckCircle', text: 'Project PRJ-2041 reached 62% completion', time: '2 hours ago' },
  { id: 'a2', icon: 'FileText', text: 'Agreement MH-AGR-1024 was signed', time: '1 day ago' },
  { id: 'a3', icon: 'UserPlus', text: 'Rahul Mehta assigned to Inventory Mobile App', time: '2 days ago' },
  { id: 'a4', icon: 'MessageSquare', text: 'New update on Analytics Dashboard project', time: '4 days ago' },
  { id: 'a5', icon: 'Gift', text: 'You earned 100 referral points', time: '1 week ago' },
];

export const SEED_NOTIFICATIONS = [
  { id: 'n1', title: 'Project update', body: 'Customer Portal Redesign reached the Development stage.', time: '2h', read: false },
  { id: 'n2', title: 'Agreement ready', body: 'Your agreement is ready for signature.', time: '1d', read: false },
  { id: 'n3', title: 'Welcome to MHTECHIN', body: 'Complete your onboarding to get started.', time: '3d', read: true },
];