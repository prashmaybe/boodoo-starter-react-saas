export interface Project {
  id: string;
  name: string;
  slug: string;
  status: 'Active' | 'Staging' | 'Paused';
  region: string;
  requests: string;
  uptime: string;
  updated: string;
  description: string;
  prodKey: string;
  stagingKey: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Member';
  status: 'Active' | 'Pending';
  avatar: string;
  lastActive: string;
}

export interface AuditEntry {
  id: string;
  actor: string;
  action: string;
  target: string;
  ip: string;
  time: string;
  category: 'auth' | 'billing' | 'key' | 'team';
}

export interface Invoice {
  id: string;
  date: string;
  amount: string;
  status: 'Paid' | 'Pending';
  plan: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  desc: string;
  time: string;
  unread: boolean;
}

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'prj_1',
    name: 'EdgePulse API',
    slug: 'edgepulse-api',
    status: 'Active',
    region: 'us-east-1',
    requests: '1.2M',
    uptime: '99.99%',
    updated: '2 mins ago',
    description: 'Primary production edge gateway handling real-time telemetry and webhook ingestion.',
    prodKey: 'bd_live_98a7f6c5e4d3b2a109f8e7d6c5b4a3',
    stagingKey: 'bd_test_11b2c3d4e5f60718293a4b5c6d7e8f',
  },
  {
    id: 'prj_2',
    name: 'MetricFlow Analytics',
    slug: 'metricflow-analytics',
    status: 'Active',
    region: 'eu-west-1',
    requests: '640K',
    uptime: '99.95%',
    updated: '18 mins ago',
    description: 'Event aggregation pipeline and customer-facing analytics query engine.',
    prodKey: 'bd_live_44e5f6a7b8c9d0e1f2a3b4c5d6e7f8',
    stagingKey: 'bd_test_99a8b7c6d5e4f3a2b1c0d9e8f7a6b5',
  },
  {
    id: 'prj_3',
    name: 'CloudVault Storage',
    slug: 'cloudvault-storage',
    status: 'Staging',
    region: 'ap-south-1',
    requests: '84K',
    uptime: '99.90%',
    updated: '3 hours ago',
    description: 'Encrypted object storage proxy with signed URL generation and CDN caching.',
    prodKey: 'bd_live_77c8d9e0f1a2b3c4d5e6f7a8b9c0d1',
    stagingKey: 'bd_test_22d3e4f5a6b7c8d9e0f1a2b3c4d5e6',
  },
  {
    id: 'prj_4',
    name: 'AuthShield SSO',
    slug: 'authshield-sso',
    status: 'Active',
    region: 'us-west-2',
    requests: '412K',
    uptime: '100%',
    updated: '1 day ago',
    description: 'SAML 2.0 and OIDC identity broker for enterprise workspace logins.',
    prodKey: 'bd_live_55f6a7b8c9d0e1f2a3b4c5d6e7f8a9',
    stagingKey: 'bd_test_33e4f5a6b7c8d9e0f1a2b3c4d5e6f7',
  },
  {
    id: 'prj_5',
    name: 'Webhook Relay',
    slug: 'webhook-relay',
    status: 'Paused',
    region: 'eu-central-1',
    requests: '0',
    uptime: '—',
    updated: '5 days ago',
    description: 'Outbound webhook delivery worker with exponential backoff and dead-letter queue.',
    prodKey: 'bd_live_12a3b4c5d6e7f8a9b0c1d2e3f4a5b6',
    stagingKey: 'bd_test_65f4e3d2c1b0a9f8e7d6c5b4a3f2e1',
  },
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'usr_1',
    name: 'Elena Rostova',
    email: 'elena@boodoo.dev',
    role: 'Owner',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    lastActive: 'Online now',
  },
  {
    id: 'usr_2',
    name: 'Marcus Chen',
    email: 'marcus@boodoo.dev',
    role: 'Admin',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    lastActive: '14 mins ago',
  },
  {
    id: 'usr_3',
    name: 'Priya Nair',
    email: 'priya@boodoo.dev',
    role: 'Admin',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
    lastActive: '1 hour ago',
  },
  {
    id: 'usr_4',
    name: 'Liam O’Connor',
    email: 'liam@boodoo.dev',
    role: 'Member',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    lastActive: 'Yesterday',
  },
  {
    id: 'usr_5',
    name: 'Sofia Alvarez',
    email: 'sofia@boodoo.dev',
    role: 'Member',
    status: 'Pending',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    lastActive: 'Invited 2d ago',
  },
];

export const INITIAL_AUDIT_LOGS: AuditEntry[] = [
  { id: 'aud_1', actor: 'Elena Rostova', action: 'Rotated production API key', target: 'EdgePulse API', ip: '192.168.1.42', time: '2 mins ago', category: 'key' },
  { id: 'aud_2', actor: 'Marcus Chen', action: 'Invited team member', target: 'sofia@boodoo.dev', ip: '10.0.4.18', time: '1 hour ago', category: 'team' },
  { id: 'aud_3', actor: 'Priya Nair', action: 'Updated billing payment method', target: 'Visa •••• 4242', ip: '172.16.0.9', time: '4 hours ago', category: 'billing' },
  { id: 'aud_4', actor: 'Elena Rostova', action: 'Enabled 2FA enforcement', target: 'Workspace Security', ip: '192.168.1.42', time: 'Yesterday', category: 'auth' },
  { id: 'aud_5', actor: 'Liam O’Connor', action: 'Deployed staging build', target: 'CloudVault Storage', ip: '10.0.8.71', time: '2 days ago', category: 'key' },
  { id: 'aud_6', actor: 'Marcus Chen', action: 'Changed role to Admin', target: 'priya@boodoo.dev', ip: '10.0.4.18', time: '4 days ago', category: 'team' },
];

export const INVOICES: Invoice[] = [
  { id: 'INV-2026-012', date: 'Dec 01, 2026', amount: '$49.00', status: 'Paid', plan: 'Pro Plan' },
  { id: 'INV-2026-011', date: 'Nov 01, 2026', amount: '$49.00', status: 'Paid', plan: 'Pro Plan' },
  { id: 'INV-2026-010', date: 'Oct 01, 2026', amount: '$49.00', status: 'Paid', plan: 'Pro Plan' },
  { id: 'INV-2026-009', date: 'Sep 01, 2026', amount: '$0.00', status: 'Paid', plan: 'Starter Plan' },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: 'n1', title: 'API quota at 78%', desc: 'EdgePulse API reached 780K of 1M monthly requests.', time: '5m ago', unread: true },
  { id: 'n2', title: 'New team member joined', desc: 'Liam O’Connor accepted the workspace invitation.', time: '2h ago', unread: true },
  { id: 'n3', title: 'Invoice paid', desc: 'Payment of $49.00 for December was processed.', time: '1d ago', unread: false },
];

export const MRR_DATA = [
  { m: 'Jul', v: 14200 },
  { m: 'Aug', v: 16800 },
  { m: 'Sep', v: 18500 },
  { m: 'Oct', v: 20900 },
  { m: 'Nov', v: 22400 },
  { m: 'Dec', v: 24850 },
];
