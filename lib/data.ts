// LegalFlow mock data layer.
// Structured to mirror the intended relationships:
// Users -> Clients -> Cases -> (Hearings, Deadlines, Documents, Payments, Notes, Timeline Events)

export type CaseStatus = 'active' | 'closed' | 'on-hold'
export type CasePriority = 'high' | 'medium' | 'low'
export type CourtLevel = 'High Court' | 'District Court' | 'Supreme Court' | 'Tribunal'
export type CaseType = 'Civil' | 'Criminal' | 'Corporate' | 'Family' | 'Property'

export type StageStatus = 'completed' | 'in-progress' | 'pending' | 'not-started'

export interface Lawyer {
  id: string
  name: string
  initials: string
  role: string
}

export interface Client {
  id: string
  name: string
  company?: string
  phone: string
  email: string
  address: string
  since: string
  lastVisit: string
  avatarColor: string
}

export interface TimelineEvent {
  id: string
  type:
    | 'client-created'
    | 'case-filed'
    | 'evidence'
    | 'hearing'
    | 'adjourned'
    | 'note'
    | 'document'
    | 'payment'
    | 'judgment'
    | 'closed'
  title: string
  description: string
  date: string
  actor: string
}

export interface Hearing {
  id: string
  date: string
  time: string
  courtroom: string
  judge: string
  outcome: string
  notes: string
  status: 'upcoming' | 'completed' | 'adjourned'
}

export type DocType =
  | 'Orders'
  | 'Judgments'
  | 'Evidence'
  | 'Petitions'
  | 'Contracts'
  | 'Photos'
  | 'Other'

export interface CaseDocument {
  id: string
  name: string
  type: DocType
  size: string
  uploadedAt: string
  uploadedBy: string
  aiSummary: boolean
}

export interface Note {
  id: string
  author: string
  authorInitials: string
  timestamp: string
  content: string
}

export type PaymentStatus = 'paid' | 'pending' | 'overdue' | 'partial'

export interface Payment {
  id: string
  invoice: string
  description: string
  amount: number
  paidAmount: number
  date: string
  dueDate: string
  status: PaymentStatus
}

export type ReminderKind =
  | 'Court Hearing'
  | 'Stay Order Expiry'
  | 'Limitation Period'
  | 'Payment Due'
  | 'Evidence Submission'
  | 'Filing Deadline'

export type ReminderUrgency = 'upcoming' | 'soon' | 'overdue'

export interface Reminder {
  id: string
  kind: ReminderKind
  title: string
  date: string
  urgency: ReminderUrgency
}

export interface CaseStage {
  name: string
  status: StageStatus
}

export interface Case {
  id: string
  number: string
  title: string
  clientId: string
  type: CaseType
  court: CourtLevel
  courtroom: string
  judge: string
  status: CaseStatus
  priority: CasePriority
  lawyerId: string
  nextHearing: string | null
  lastUpdated: string
  filedOn: string
  outstandingFees: number
  healthScore: number
  progress: number
  stages: CaseStage[]
  summary: string
  timeline: TimelineEvent[]
  hearings: Hearing[]
  documents: CaseDocument[]
  notes: Note[]
  payments: Payment[]
  reminders: Reminder[]
}

export const lawyers: Lawyer[] = [
  { id: 'l1', name: 'Rehan Husain', initials: 'RH', role: 'Managing Partner' },
  { id: 'l2', name: 'David Okafor', initials: 'DO', role: 'Senior Associate' },
  { id: 'l3', name: 'Priya Nair', initials: 'PN', role: 'Associate' },
  { id: 'l4', name: 'Marcus Webb', initials: 'MW', role: 'Associate' },
]

export const currentUser = lawyers[0]

export const clients: Client[] = [
  {
    id: 'c1',
    name: 'Meridian Textiles Ltd.',
    company: 'Meridian Textiles Ltd.',
    phone: '+1 (415) 555-0182',
    email: 'legal@meridiantextiles.com',
    address: '210 Harbor Blvd, Suite 900, San Francisco, CA',
    since: '2022-03-14',
    lastVisit: '2026-07-24',
    avatarColor: 'bg-chart-1/15 text-chart-1',
  },
  {
    id: 'c2',
    name: 'Eleanor Whitfield',
    phone: '+1 (415) 555-0143',
    email: 'e.whitfield@gmail.com',
    address: '88 Maple Grove Ave, Oakland, CA',
    since: '2023-09-02',
    lastVisit: '2026-07-28',
    avatarColor: 'bg-chart-2/15 text-chart-2',
  },
  {
    id: 'c3',
    name: 'Northgate Developers',
    company: 'Northgate Developers LLC',
    phone: '+1 (415) 555-0110',
    email: 'contact@northgatedev.com',
    address: '1400 Market St, San Francisco, CA',
    since: '2021-11-20',
    lastVisit: '2026-07-19',
    avatarColor: 'bg-chart-3/20 text-warning-foreground',
  },
  {
    id: 'c4',
    name: 'Julian Ortega',
    phone: '+1 (415) 555-0167',
    email: 'julian.ortega@outlook.com',
    address: '55 Cedar Lane, Berkeley, CA',
    since: '2024-01-08',
    lastVisit: '2026-07-15',
    avatarColor: 'bg-chart-4/15 text-destructive',
  },
  {
    id: 'c5',
    name: 'Sunrise Logistics',
    company: 'Sunrise Logistics Inc.',
    phone: '+1 (415) 555-0198',
    email: 'ops@sunriselogistics.com',
    address: '600 Industrial Pkwy, Hayward, CA',
    since: '2023-05-17',
    lastVisit: '2026-07-30',
    avatarColor: 'bg-chart-5/20 text-chart-5',
  },
  {
    id: 'c6',
    name: 'Grace Adeyemi',
    phone: '+1 (415) 555-0175',
    email: 'grace.adeyemi@gmail.com',
    address: '32 Willow St, San Jose, CA',
    since: '2024-06-11',
    lastVisit: '2026-07-10',
    avatarColor: 'bg-chart-1/15 text-chart-1',
  },
]

function stages(active: number): CaseStage[] {
  const names = [
    'Client Intake',
    'Case Filed',
    'Evidence Collection',
    'Hearings',
    'Judgment',
    'Case Closed',
  ]
  return names.map((name, i) => ({
    name,
    status:
      i < active
        ? 'completed'
        : i === active
          ? 'in-progress'
          : i === active + 1
            ? 'pending'
            : 'not-started',
  }))
}

export const cases: Case[] = [
  {
    id: 'case-2041',
    number: 'CV-2026-2041',
    title: 'Meridian Textiles v. Coastal Freight',
    clientId: 'c1',
    type: 'Civil',
    court: 'High Court',
    courtroom: 'Courtroom 4B',
    judge: 'Hon. Justice R. Kapoor',
    status: 'active',
    priority: 'high',
    lawyerId: 'l1',
    nextHearing: '2026-08-03',
    lastUpdated: '2026-07-30',
    filedOn: '2026-01-12',
    outstandingFees: 8400,
    healthScore: 92,
    progress: 65,
    stages: stages(3),
    summary:
      'Breach of contract claim regarding delayed shipment of raw materials causing production losses. Seeking damages of $420,000 plus interest.',
    timeline: [
      { id: 't1', type: 'client-created', title: 'Client onboarded', description: 'Meridian Textiles Ltd. added as a client.', date: '2025-12-20', actor: 'Aisha Rahman' },
      { id: 't2', type: 'case-filed', title: 'Case filed at High Court', description: 'Plaint filed and case number CV-2026-2041 assigned.', date: '2026-01-12', actor: 'Aisha Rahman' },
      { id: 't3', type: 'document', title: 'Contract & invoices uploaded', description: '12 supporting documents added to Evidence.', date: '2026-02-04', actor: 'David Okafor' },
      { id: 't4', type: 'evidence', title: 'Evidence submitted to court', description: 'Documentary evidence bundle submitted.', date: '2026-03-18', actor: 'Aisha Rahman' },
      { id: 't5', type: 'hearing', title: 'First hearing held', description: 'Preliminary arguments heard. Defense sought time.', date: '2026-05-09', actor: 'Aisha Rahman' },
      { id: 't6', type: 'adjourned', title: 'Hearing adjourned', description: 'Adjourned to August for cross-examination.', date: '2026-06-22', actor: 'Court Registry' },
    ],
    hearings: [
      { id: 'h1', date: '2026-05-09', time: '10:30', courtroom: 'Courtroom 4B', judge: 'Hon. Justice R. Kapoor', outcome: 'Arguments heard', notes: 'Defense counsel requested additional time to file reply.', status: 'completed' },
      { id: 'h2', date: '2026-06-22', time: '11:00', courtroom: 'Courtroom 4B', judge: 'Hon. Justice R. Kapoor', outcome: 'Adjourned', notes: 'Matter adjourned for cross-examination of witnesses.', status: 'adjourned' },
      { id: 'h3', date: '2026-08-03', time: '10:00', courtroom: 'Courtroom 4B', judge: 'Hon. Justice R. Kapoor', outcome: 'Pending', notes: 'Cross-examination of plaintiff witnesses scheduled.', status: 'upcoming' },
    ],
    documents: [
      { id: 'd1', name: 'Supply Agreement 2024.pdf', type: 'Contracts', size: '2.4 MB', uploadedAt: '2026-02-04', uploadedBy: 'David Okafor', aiSummary: true },
      { id: 'd2', name: 'Delayed Shipment Invoices.pdf', type: 'Evidence', size: '1.1 MB', uploadedAt: '2026-02-04', uploadedBy: 'David Okafor', aiSummary: true },
      { id: 'd3', name: 'Plaint - Filed Copy.pdf', type: 'Petitions', size: '860 KB', uploadedAt: '2026-01-12', uploadedBy: 'Aisha Rahman', aiSummary: false },
      { id: 'd4', name: 'Warehouse Photos.zip', type: 'Photos', size: '18.2 MB', uploadedAt: '2026-03-01', uploadedBy: 'Priya Nair', aiSummary: false },
    ],
    notes: [
      { id: 'n1', author: 'Aisha Rahman', authorInitials: 'AR', timestamp: '2026-07-28 16:20', content: 'Client confirmed availability of two witnesses for the August hearing. Need to prepare examination-in-chief questions.' },
      { id: 'n2', author: 'David Okafor', authorInitials: 'DO', timestamp: '2026-06-23 09:10', content: 'Adjournment granted. Update deadline tracker and notify client about the new date.' },
    ],
    payments: [
      { id: 'p1', invoice: 'INV-1042', description: 'Retainer fee', amount: 15000, paidAmount: 15000, date: '2026-01-15', dueDate: '2026-01-15', status: 'paid' },
      { id: 'p2', invoice: 'INV-1088', description: 'Court filing & documentation', amount: 6400, paidAmount: 6400, date: '2026-03-02', dueDate: '2026-03-10', status: 'paid' },
      { id: 'p3', invoice: 'INV-1131', description: 'Hearing appearances (Q2)', amount: 8400, paidAmount: 0, date: '2026-07-01', dueDate: '2026-07-25', status: 'overdue' },
    ],
    reminders: [
      { id: 'r1', kind: 'Court Hearing', title: 'Cross-examination hearing', date: '2026-08-03', urgency: 'soon' },
      { id: 'r2', kind: 'Payment Due', title: 'INV-1131 overdue', date: '2026-07-25', urgency: 'overdue' },
      { id: 'r3', kind: 'Evidence Submission', title: 'File witness affidavits', date: '2026-08-01', urgency: 'soon' },
    ],
  },
  {
    id: 'case-1987',
    number: 'CR-2026-1987',
    title: 'State v. Julian Ortega',
    clientId: 'c4',
    type: 'Criminal',
    court: 'District Court',
    courtroom: 'Courtroom 2A',
    judge: 'Hon. Justice L. Mensah',
    status: 'active',
    priority: 'high',
    lawyerId: 'l2',
    nextHearing: '2026-08-01',
    lastUpdated: '2026-07-29',
    filedOn: '2026-02-28',
    outstandingFees: 0,
    healthScore: 74,
    progress: 50,
    stages: stages(3),
    summary:
      'Defense against charges of alleged financial misconduct. Bail granted; matter now at evidence stage with strong documentary defense.',
    timeline: [
      { id: 't1', type: 'client-created', title: 'Client onboarded', description: 'Julian Ortega retained the firm.', date: '2026-02-24', actor: 'David Okafor' },
      { id: 't2', type: 'case-filed', title: 'Charges filed', description: 'State filed charges; case registered.', date: '2026-02-28', actor: 'Court Registry' },
      { id: 't3', type: 'hearing', title: 'Bail hearing', description: 'Bail granted with conditions.', date: '2026-03-15', actor: 'David Okafor' },
      { id: 't4', type: 'evidence', title: 'Defense evidence prepared', description: 'Bank statements and audit reports compiled.', date: '2026-06-30', actor: 'Priya Nair' },
    ],
    hearings: [
      { id: 'h1', date: '2026-03-15', time: '09:30', courtroom: 'Courtroom 2A', judge: 'Hon. Justice L. Mensah', outcome: 'Bail granted', notes: 'Conditions: surrender passport, weekly reporting.', status: 'completed' },
      { id: 'h2', date: '2026-08-01', time: '14:00', courtroom: 'Courtroom 2A', judge: 'Hon. Justice L. Mensah', outcome: 'Pending', notes: 'Prosecution to present first witness.', status: 'upcoming' },
    ],
    documents: [
      { id: 'd1', name: 'Bank Statements 2023-2025.pdf', type: 'Evidence', size: '4.6 MB', uploadedAt: '2026-06-30', uploadedBy: 'Priya Nair', aiSummary: true },
      { id: 'd2', name: 'Independent Audit Report.pdf', type: 'Evidence', size: '2.0 MB', uploadedAt: '2026-06-30', uploadedBy: 'Priya Nair', aiSummary: true },
      { id: 'd3', name: 'Bail Order.pdf', type: 'Orders', size: '420 KB', uploadedAt: '2026-03-16', uploadedBy: 'David Okafor', aiSummary: false },
    ],
    notes: [
      { id: 'n1', author: 'David Okafor', authorInitials: 'DO', timestamp: '2026-07-29 11:45', content: 'Prepare cross for prosecution witness. The audit report strongly supports our position.' },
    ],
    payments: [
      { id: 'p1', invoice: 'INV-1210', description: 'Criminal defense retainer', amount: 22000, paidAmount: 22000, date: '2026-02-26', dueDate: '2026-02-26', status: 'paid' },
    ],
    reminders: [
      { id: 'r1', kind: 'Court Hearing', title: 'Prosecution witness hearing', date: '2026-08-01', urgency: 'soon' },
      { id: 'r2', kind: 'Limitation Period', title: 'File response to charge sheet', date: '2026-08-10', urgency: 'upcoming' },
    ],
  },
  {
    id: 'case-2210',
    number: 'CV-2026-2210',
    title: 'Northgate Developers — Land Dispute',
    clientId: 'c3',
    type: 'Property',
    court: 'High Court',
    courtroom: 'Courtroom 1C',
    judge: 'Hon. Justice S. Bello',
    status: 'active',
    priority: 'medium',
    lawyerId: 'l1',
    nextHearing: '2026-08-14',
    lastUpdated: '2026-07-27',
    filedOn: '2025-10-05',
    outstandingFees: 12500,
    healthScore: 61,
    progress: 40,
    stages: stages(2),
    summary:
      'Boundary and title dispute over a 4-acre commercial plot. A stay order is currently in effect; expiry is approaching.',
    timeline: [
      { id: 't1', type: 'case-filed', title: 'Suit filed', description: 'Title suit filed at High Court.', date: '2025-10-05', actor: 'Aisha Rahman' },
      { id: 't2', type: 'hearing', title: 'Stay order granted', description: 'Interim stay on construction granted.', date: '2025-11-18', actor: 'Aisha Rahman' },
      { id: 't3', type: 'document', title: 'Survey report uploaded', description: 'Government survey report added.', date: '2026-04-12', actor: 'Marcus Webb' },
    ],
    hearings: [
      { id: 'h1', date: '2025-11-18', time: '10:00', courtroom: 'Courtroom 1C', judge: 'Hon. Justice S. Bello', outcome: 'Stay granted', notes: 'Interim stay valid until August 2026.', status: 'completed' },
      { id: 'h2', date: '2026-08-14', time: '11:30', courtroom: 'Courtroom 1C', judge: 'Hon. Justice S. Bello', outcome: 'Pending', notes: 'Arguments on continuation of stay.', status: 'upcoming' },
    ],
    documents: [
      { id: 'd1', name: 'Title Deed.pdf', type: 'Contracts', size: '1.3 MB', uploadedAt: '2025-10-04', uploadedBy: 'Aisha Rahman', aiSummary: false },
      { id: 'd2', name: 'Government Survey Report.pdf', type: 'Evidence', size: '3.1 MB', uploadedAt: '2026-04-12', uploadedBy: 'Marcus Webb', aiSummary: true },
      { id: 'd3', name: 'Stay Order.pdf', type: 'Orders', size: '380 KB', uploadedAt: '2025-11-19', uploadedBy: 'Aisha Rahman', aiSummary: false },
    ],
    notes: [
      { id: 'n1', author: 'Aisha Rahman', authorInitials: 'AR', timestamp: '2026-07-27 15:00', content: 'Stay order expires Aug 20. Must file extension application before Aug 12 to avoid a gap.' },
    ],
    payments: [
      { id: 'p1', invoice: 'INV-0921', description: 'Retainer + filing', amount: 18000, paidAmount: 18000, date: '2025-10-02', dueDate: '2025-10-02', status: 'paid' },
      { id: 'p2', invoice: 'INV-1150', description: 'Survey coordination & appearances', amount: 20000, paidAmount: 7500, date: '2026-05-10', dueDate: '2026-06-01', status: 'partial' },
    ],
    reminders: [
      { id: 'r1', kind: 'Stay Order Expiry', title: 'Stay order expires', date: '2026-08-20', urgency: 'soon' },
      { id: 'r2', kind: 'Filing Deadline', title: 'File stay extension application', date: '2026-08-12', urgency: 'soon' },
      { id: 'r3', kind: 'Payment Due', title: 'INV-1150 balance', date: '2026-08-05', urgency: 'upcoming' },
    ],
  },
  {
    id: 'case-2255',
    number: 'FM-2026-2255',
    title: 'Whitfield — Estate Settlement',
    clientId: 'c2',
    type: 'Family',
    court: 'District Court',
    courtroom: 'Courtroom 3D',
    judge: 'Hon. Justice A. Cole',
    status: 'active',
    priority: 'low',
    lawyerId: 'l3',
    nextHearing: '2026-08-19',
    lastUpdated: '2026-07-26',
    filedOn: '2026-04-22',
    outstandingFees: 3200,
    healthScore: 88,
    progress: 35,
    stages: stages(2),
    summary:
      'Probate and distribution of a family estate among four beneficiaries. Largely uncontested; awaiting valuation report.',
    timeline: [
      { id: 't1', type: 'client-created', title: 'Client onboarded', description: 'Eleanor Whitfield retained the firm.', date: '2026-04-18', actor: 'Priya Nair' },
      { id: 't2', type: 'case-filed', title: 'Probate petition filed', description: 'Petition for probate filed.', date: '2026-04-22', actor: 'Priya Nair' },
      { id: 't3', type: 'note', title: 'Beneficiaries aligned', description: 'All four beneficiaries agreed to mediation.', date: '2026-06-15', actor: 'Priya Nair' },
    ],
    hearings: [
      { id: 'h1', date: '2026-08-19', time: '09:00', courtroom: 'Courtroom 3D', judge: 'Hon. Justice A. Cole', outcome: 'Pending', notes: 'Directions hearing for valuation timeline.', status: 'upcoming' },
    ],
    documents: [
      { id: 'd1', name: 'Last Will & Testament.pdf', type: 'Contracts', size: '540 KB', uploadedAt: '2026-04-20', uploadedBy: 'Priya Nair', aiSummary: true },
      { id: 'd2', name: 'Probate Petition.pdf', type: 'Petitions', size: '720 KB', uploadedAt: '2026-04-22', uploadedBy: 'Priya Nair', aiSummary: false },
    ],
    notes: [
      { id: 'n1', author: 'Priya Nair', authorInitials: 'PN', timestamp: '2026-07-26 10:30', content: 'Valuation report expected first week of August. Follow up with the assessor.' },
    ],
    payments: [
      { id: 'p1', invoice: 'INV-1301', description: 'Probate filing & advisory', amount: 9200, paidAmount: 6000, date: '2026-04-25', dueDate: '2026-07-30', status: 'partial' },
    ],
    reminders: [
      { id: 'r1', kind: 'Court Hearing', title: 'Directions hearing', date: '2026-08-19', urgency: 'upcoming' },
      { id: 'r2', kind: 'Payment Due', title: 'INV-1301 balance', date: '2026-07-30', urgency: 'soon' },
    ],
  },
  {
    id: 'case-1802',
    number: 'CO-2025-1802',
    title: 'Sunrise Logistics — Vendor Arbitration',
    clientId: 'c5',
    type: 'Corporate',
    court: 'Tribunal',
    courtroom: 'Arbitration Hall 2',
    judge: 'Arb. Panel (3)',
    status: 'closed',
    priority: 'medium',
    lawyerId: 'l4',
    nextHearing: null,
    lastUpdated: '2026-06-30',
    filedOn: '2025-06-14',
    outstandingFees: 0,
    healthScore: 100,
    progress: 100,
    stages: stages(6),
    summary:
      'Commercial arbitration over a terminated vendor agreement. Concluded with a favorable settlement award for the client.',
    timeline: [
      { id: 't1', type: 'case-filed', title: 'Arbitration initiated', description: 'Notice of arbitration served.', date: '2025-06-14', actor: 'Marcus Webb' },
      { id: 't2', type: 'hearing', title: 'Final hearing', description: 'Closing submissions made.', date: '2026-05-20', actor: 'Marcus Webb' },
      { id: 't3', type: 'judgment', title: 'Award issued', description: 'Panel awarded $180,000 to the client.', date: '2026-06-28', actor: 'Arb. Panel' },
      { id: 't4', type: 'closed', title: 'Case closed', description: 'Matter concluded and archived.', date: '2026-06-30', actor: 'Marcus Webb' },
    ],
    hearings: [
      { id: 'h1', date: '2026-05-20', time: '10:00', courtroom: 'Arbitration Hall 2', judge: 'Arb. Panel (3)', outcome: 'Closing heard', notes: 'Both parties made final submissions.', status: 'completed' },
    ],
    documents: [
      { id: 'd1', name: 'Arbitration Award.pdf', type: 'Judgments', size: '1.0 MB', uploadedAt: '2026-06-28', uploadedBy: 'Marcus Webb', aiSummary: true },
      { id: 'd2', name: 'Vendor Agreement.pdf', type: 'Contracts', size: '1.6 MB', uploadedAt: '2025-06-10', uploadedBy: 'Marcus Webb', aiSummary: false },
    ],
    notes: [
      { id: 'n1', author: 'Marcus Webb', authorInitials: 'MW', timestamp: '2026-06-30 17:00', content: 'Favorable award received. Send closing report and final invoice to client.' },
    ],
    payments: [
      { id: 'p1', invoice: 'INV-0755', description: 'Arbitration representation (full)', amount: 45000, paidAmount: 45000, date: '2026-06-29', dueDate: '2026-06-29', status: 'paid' },
    ],
    reminders: [],
  },
  {
    id: 'case-2280',
    number: 'CV-2026-2280',
    title: 'Adeyemi v. Metro Insurance',
    clientId: 'c6',
    type: 'Civil',
    court: 'District Court',
    courtroom: 'Courtroom 5A',
    judge: 'Hon. Justice T. Ford',
    status: 'active',
    priority: 'medium',
    lawyerId: 'l3',
    nextHearing: '2026-08-07',
    lastUpdated: '2026-07-25',
    filedOn: '2026-05-30',
    outstandingFees: 4500,
    healthScore: 79,
    progress: 30,
    stages: stages(1),
    summary:
      'Insurance claim dispute following denial of a legitimate accident claim. Seeking full settlement plus statutory interest.',
    timeline: [
      { id: 't1', type: 'client-created', title: 'Client onboarded', description: 'Grace Adeyemi retained the firm.', date: '2026-05-26', actor: 'Priya Nair' },
      { id: 't2', type: 'case-filed', title: 'Suit filed', description: 'Consumer suit filed against insurer.', date: '2026-05-30', actor: 'Priya Nair' },
    ],
    hearings: [
      { id: 'h1', date: '2026-08-07', time: '11:00', courtroom: 'Courtroom 5A', judge: 'Hon. Justice T. Ford', outcome: 'Pending', notes: 'First appearance and framing of issues.', status: 'upcoming' },
    ],
    documents: [
      { id: 'd1', name: 'Insurance Policy.pdf', type: 'Contracts', size: '900 KB', uploadedAt: '2026-05-28', uploadedBy: 'Priya Nair', aiSummary: true },
      { id: 'd2', name: 'Claim Denial Letter.pdf', type: 'Evidence', size: '210 KB', uploadedAt: '2026-05-28', uploadedBy: 'Priya Nair', aiSummary: true },
    ],
    notes: [
      { id: 'n1', author: 'Priya Nair', authorInitials: 'PN', timestamp: '2026-07-25 13:15', content: 'Denial letter cites an exclusion clause that does not apply. Strong case on merits.' },
    ],
    payments: [
      { id: 'p1', invoice: 'INV-1288', description: 'Retainer', amount: 8000, paidAmount: 3500, date: '2026-05-30', dueDate: '2026-07-20', status: 'partial' },
    ],
    reminders: [
      { id: 'r1', kind: 'Court Hearing', title: 'First appearance', date: '2026-08-07', urgency: 'upcoming' },
      { id: 'r2', kind: 'Payment Due', title: 'INV-1288 balance', date: '2026-07-20', urgency: 'overdue' },
    ],
  },
]

// ---- Derived helpers ----

export function getClient(id: string) {
  return clients.find((c) => c.id === id)
}

export function getLawyer(id: string) {
  return lawyers.find((l) => l.id === id)
}

export function getCase(id: string) {
  return cases.find((c) => c.id === id)
}

export function getCasesForClient(clientId: string) {
  return cases.filter((c) => c.clientId === clientId)
}

export function clientOutstanding(clientId: string) {
  return getCasesForClient(clientId).reduce((sum, c) => sum + c.outstandingFees, 0)
}

export interface ScheduleItem {
  id: string
  caseId: string
  caseTitle: string
  type: 'Hearing' | 'Meeting' | 'Deadline'
  title: string
  time: string
  date: string
  location: string
}

export const todaySchedule: ScheduleItem[] = [
  { id: 's1', caseId: 'case-1987', caseTitle: 'State v. Julian Ortega', type: 'Hearing', title: 'Prosecution witness examination', time: '14:00', date: '2026-08-01', location: 'Courtroom 2A' },
  { id: 's2', caseId: 'case-2041', caseTitle: 'Meridian Textiles v. Coastal Freight', type: 'Meeting', title: 'Witness prep with client', time: '16:30', date: '2026-08-01', location: 'Office — Room 2' },
  { id: 's3', caseId: 'case-2255', caseTitle: 'Whitfield — Estate Settlement', type: 'Meeting', title: 'Call with valuation assessor', time: '11:00', date: '2026-08-01', location: 'Phone' },
]

export interface Deadline {
  id: string
  caseId: string
  caseTitle: string
  kind: ReminderKind
  title: string
  date: string
  urgency: ReminderUrgency
}

export const upcomingDeadlines: Deadline[] = [
  { id: 'dl1', caseId: 'case-2210', caseTitle: 'Northgate Developers — Land Dispute', kind: 'Filing Deadline', title: 'File stay extension application', date: '2026-08-12', urgency: 'soon' },
  { id: 'dl2', caseId: 'case-2210', caseTitle: 'Northgate Developers — Land Dispute', kind: 'Stay Order Expiry', title: 'Stay order expires', date: '2026-08-20', urgency: 'soon' },
  { id: 'dl3', caseId: 'case-2041', caseTitle: 'Meridian Textiles v. Coastal Freight', kind: 'Evidence Submission', title: 'File witness affidavits', date: '2026-08-01', urgency: 'overdue' },
  { id: 'dl4', caseId: 'case-1987', caseTitle: 'State v. Julian Ortega', kind: 'Limitation Period', title: 'Response to charge sheet', date: '2026-08-10', urgency: 'upcoming' },
]

export interface ActivityItem {
  id: string
  actor: string
  initials: string
  action: string
  target: string
  caseId: string
  time: string
}

export const recentActivity: ActivityItem[] = [
  { id: 'a1', actor: 'David Okafor', initials: 'DO', action: 'uploaded a document to', target: 'State v. Julian Ortega', caseId: 'case-1987', time: '2h ago' },
  { id: 'a2', actor: 'Aisha Rahman', initials: 'AR', action: 'added a note on', target: 'Meridian Textiles v. Coastal Freight', caseId: 'case-2041', time: '5h ago' },
  { id: 'a3', actor: 'Priya Nair', initials: 'PN', action: 'recorded a payment on', target: 'Whitfield — Estate Settlement', caseId: 'case-2255', time: 'Yesterday' },
  { id: 'a4', actor: 'Marcus Webb', initials: 'MW', action: 'closed', target: 'Sunrise Logistics — Vendor Arbitration', caseId: 'case-1802', time: '2 days ago' },
  { id: 'a5', actor: 'Aisha Rahman', initials: 'AR', action: 'scheduled a hearing for', target: 'Northgate Developers — Land Dispute', caseId: 'case-2210', time: '3 days ago' },
]

export interface Notification {
  id: string
  title: string
  description: string
  time: string
  type: 'hearing' | 'payment' | 'deadline' | 'document' | 'client'
  unread: boolean
}

export const notifications: Notification[] = [
  { id: 'nt1', title: 'Hearing tomorrow', description: 'State v. Julian Ortega at 14:00, Courtroom 2A', time: '1h ago', type: 'hearing', unread: true },
  { id: 'nt2', title: 'Payment received', description: 'INV-0755 paid in full by Sunrise Logistics', time: '3h ago', type: 'payment', unread: true },
  { id: 'nt3', title: 'Deadline approaching', description: 'Stay extension for Northgate due Aug 12', time: '6h ago', type: 'deadline', unread: true },
  { id: 'nt4', title: 'Document uploaded', description: 'Audit report added to State v. Ortega', time: 'Yesterday', type: 'document', unread: false },
  { id: 'nt5', title: 'Client assigned', description: 'Grace Adeyemi assigned to Priya Nair', time: '2 days ago', type: 'client', unread: false },
]

export function money(n: number) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

export function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function formatDateShort(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
