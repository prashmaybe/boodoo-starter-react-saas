export interface Plan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  features: string[];
}

export interface Project {
  id: string;
  name: string;
  status: 'Active' | 'Paused' | 'Archived';
  members: string[];
  updatedAt: string;
  usagePct: number;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Editor' | 'Viewer';
  status: 'Active' | 'Pending';
  lastActive: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  unread: boolean;
}

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Starter',
    description: 'For solo founders and small experiments',
    monthlyPrice: 0,
    annualPrice: 0,
    features: ['Up to 3 projects', '2 team members', '10,000 API requests/mo', 'Community support'],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For growing SaaS teams in production',
    monthlyPrice: 49,
    annualPrice: 39,
    popular: true,
    features: ['Unlimited projects', 'Up to 20 team members', '500,000 API requests/mo', 'Priority email support', 'Audit logs & SSO'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Custom scale, SLAs, and dedicated support',
    monthlyPrice: 199,
    annualPrice: 159,
    features: ['Unlimited everything', 'Custom SAML SSO', '99.99% Uptime SLA', 'Dedicated account manager'],
  },
];

export const INITIAL_PROJECTS: Project[] = [
  { id: 'prj-1', name: 'Customer Portal v2', status: 'Active', members: ['AL', 'BK', 'CM'], updatedAt: '2 hours ago', usagePct: 68 },
  { id: 'prj-2', name: 'Billing Webhook Engine', status: 'Active', members: ['AL', 'DS'], updatedAt: 'Yesterday', usagePct: 84 },
  { id: 'prj-3', name: 'Analytics Pipeline', status: 'Paused', members: ['BK', 'CM', 'ER'], updatedAt: '3 days ago', usagePct: 42 },
  { id: 'prj-4', name: 'Legacy Auth Bridge', status: 'Archived', members: ['DS'], updatedAt: '2 weeks ago', usagePct: 12 },
];

export const INITIAL_TEAM: TeamMember[] = [
  { id: 'usr-1', name: 'Aarav Sharma', email: 'aarav@acme.io', role: 'Owner', status: 'Active', lastActive: 'Just now' },
  { id: 'usr-2', name: 'Bhavna Patel', email: 'bhavna@acme.io', role: 'Admin', status: 'Active', lastActive: '14m ago' },
  { id: 'usr-3', name: 'Chirag Mehta', email: 'chirag@acme.io', role: 'Editor', status: 'Active', lastActive: '2h ago' },
  { id: 'usr-4', name: 'Divya Nair', email: 'divya@acme.io', role: 'Viewer', status: 'Pending', lastActive: 'Invited' },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: 'n-1', title: 'Bhavna Patel deployed Customer Portal v2', time: '5m ago', unread: true },
  { id: 'n-2', title: 'API usage reached 84% of monthly quota', time: '1h ago', unread: true },
  { id: 'n-3', title: 'Invoice #INV-2026-11 paid ($49.00)', time: '2d ago', unread: false },
];

export const INVOICES = [
  { id: 'INV-2026-12', date: 'Dec 01, 2026', amount: '$49.00', status: 'Paid' },
  { id: 'INV-2026-11', date: 'Nov 01, 2026', amount: '$49.00', status: 'Paid' },
  { id: 'INV-2026-10', date: 'Oct 01, 2026', amount: '$49.00', status: 'Paid' },
];

export const AUDIT_LOGS = [
  { id: 'aud-1', actor: 'aarav@acme.io', action: 'api_key.created', resource: 'bd_live_***3210', ip: '103.21.44.12', time: 'Today, 11:42 AM' },
  { id: 'aud-2', actor: 'bhavna@acme.io', action: 'member.invited', resource: 'divya@acme.io', ip: '49.36.120.88', time: 'Yesterday, 4:15 PM' },
  { id: 'aud-3', actor: 'aarav@acme.io', action: 'billing.plan_upgraded', resource: 'Pro Monthly', ip: '103.21.44.12', time: 'Dec 01, 2026' },
];
