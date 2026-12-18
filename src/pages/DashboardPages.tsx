import React, { useState } from 'react';
import {
  ApiKeyField,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Col,
  Dialog,
  Input,
  Pagination,
  Progress,
  Row,
  Select,
  StatWidget,
} from 'boodoo/react';
import { MrrChart } from '../components/Charts';
import { useToast } from '../components/ToastContext';
import {
  AuditEntry,
  INITIAL_AUDIT_LOGS,
  INITIAL_PROJECTS,
  INITIAL_TEAM,
  INVOICES,
  Project,
  TeamMember,
} from '../data/mockSaaS';

interface AppPageProps {
  onNavigate: (route: string) => void;
}

export const DashboardOverviewPage: React.FC<AppPageProps> = ({ onNavigate }) => {
  const { showToast } = useToast();
  return (
    <div className="container-fluid d-flex flex-column gap-3">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h1 className="fw-bold mb-1">Dashboard</h1>
          <p className="text-body-secondary small mb-0">Welcome back here is an overview of your workspace.</p>
        </div>
        <div className="d-flex align-items-center gap-1">
          <Button variant="outline-secondary" size="sm" onClick={() => onNavigate('/app/team')}>
            Invite Member
          </Button>
          <Button variant="primary" size="sm" onClick={() => onNavigate('/app/projects')}>
            + New Project
          </Button>
        </div>
      </div>

      <Row className="g-3">
        <Col sm={6} xl={3}>
          <Card>
            <p className="text-body-secondary small mb-1">Monthly Recurring Revenue</p>
            <div className="d-flex align-items-baseline justify-content-between">
              <span className="fw-bold fs-2xl">$24,850</span>
              <Badge variant="success">+14.2%</Badge>
            </div>
          </Card>
        </Col>
        <Col sm={6} xl={3}>
          <Card>
            <p className="text-body-secondary small mb-1">Active Users</p>
            <div className="d-flex align-items-baseline justify-content-between">
              <span className="fw-bold fs-2xl">1,420</span>
              <Badge variant="success">+8.1%</Badge>
            </div>
          </Card>
        </Col>
        <Col sm={6} xl={3}>
          <Card>
            <p className="text-body-secondary small mb-1">API Requests (30d)</p>
            <div className="d-flex align-items-baseline justify-content-between">
              <span className="fw-bold fs-2xl">420,100</span>
              <Badge variant="warning">84% quota</Badge>
            </div>
          </Card>
        </Col>
        <Col sm={6} xl={3}>
          <Card>
            <p className="text-body-secondary small mb-1">Net Churn</p>
            <div className="d-flex align-items-baseline justify-content-between">
              <span className="fw-bold fs-2xl">0.8%</span>
              <Badge variant="primary">-0.3%</Badge>
            </div>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        <Col lg={6}>
          <Card className="p-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h2 className="h6 fw-semibold mb-0">MRR Growth (6 Months)</h2>
              <Badge variant="success">+75% vs Jul</Badge>
            </div>
            <MrrChart />
          </Card>
        </Col>
        <Col lg={6}>
          <Card className="p-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h2 className="h6 fw-semibold mb-0">API Requests (Last 7 Days)</h2>
              <Badge variant="primary">420.1k total</Badge>
            </div>
            <MrrChart />
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        <Col lg={6}>
          <Card className="p-3">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h6 fw-semibold mb-0">Workspace Quotas</h2>
              <a
                href="/app/billing"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/app/billing');
                }}
                className="small text-decoration-none"
              >
                Manage Plan
              </a>
            </div>
            <div className="mb-3">
              <div className="d-flex justify-content-between small mb-1">
                <span>API Requests</span>
                <span>85,000 / 100,000</span>
              </div>
              <Progress value={85} variant="primary" />
            </div>
            <div className="mb-3">
              <div className="d-flex justify-content-between small mb-1">
                <span>Storage</span>
                <span>14.2 GB / 50 GB</span>
              </div>
              <Progress value={28} variant="info" />
            </div>
            <div>
              <div className="d-flex justify-content-between small mb-1">
                <span>Team Seats</span>
                <span>8 / 15 seats</span>
              </div>
              <Progress value={53} variant="success" />
            </div>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="p-3">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h6 fw-semibold mb-0">Production API Key</h2>
              <a
                href="/app/settings/security"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/app/settings/security');
                }}
                className="small text-decoration-none"
              >
                Security Settings
              </a>
            </div>
            <ApiKeyField
              label="API Key"
              value="bd_live_9f8e7d6c5b4a3210"
              onCopy={() => showToast('API key copied to clipboard')}
            />
            <p className="text-body-secondary small mb-0 mt-2">
              Use this key to authenticate server-side requests to the BooDoo API.
            </p>
          </Card>
        </Col>
      </Row>

      <Row className="g-4">
        <Col xs={12}>
          <Card className="p-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h2 className="h6 fw-semibold mb-0">Recent Projects</h2>
              <a
                href="/app/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/app/projects');
                }}
                className="small text-decoration-none"
              >
                View all
              </a>
            </div>
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th><span className="small text-body-secondary">Project</span></th>
                    <th><span className="small text-body-secondary">Status</span></th>
                    <th><span className="small text-body-secondary">Environment</span></th>
                    <th><span className="small text-body-secondary">Updated</span></th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: 'prj_1', name: 'Customer Portal', status: 'Healthy', variant: 'success' as const, env: 'Production', updated: '2h ago' },
                    { id: 'prj_2', name: 'Billing Webhook', status: 'Healthy', variant: 'success' as const, env: 'Production', updated: '5h ago' },
                    { id: 'prj_3', name: 'Analytics Worker', status: 'Degraded', variant: 'warning' as const, env: 'Staging', updated: '1d ago' },
                  ].map((item) => (
                    <tr key={item.name}>
                      <td>
                        <a
                          href={`/app/projects/${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/app/projects/${item.id}`);
                          }}
                          className="fw-semibold text-decoration-none"
                        >
                          {item.name}
                        </a>
                      </td>
                      <td><Badge variant={item.variant}>{item.status}</Badge></td>
                      <td><span className="small text-body-secondary">{item.env}</span></td>
                      <td><span className="small text-body-secondary">{item.updated}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </Col>

        <Col xs={12}>
          <Card className="p-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h2 className="h6 fw-semibold mb-0">Recent Activity</h2>
              <a
                href="/app/audit-log"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/app/audit-log');
                }}
                className="small text-decoration-none"
              >
                View audit log
              </a>
            </div>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              {[
                { title: 'Deployed Customer Portal v2.4.1', actor: 'by Alex Rivera', time: '2h ago' },
                { title: 'Invited Maya Lin as Developer', actor: 'by Sarah Chen', time: '3h ago' },
                { title: 'Rotated Staging API Key', actor: 'by Alex Rivera', time: '1d ago' },
              ].map((act) => (
                <li key={act.title} className="d-flex justify-content-between align-items-start gap-2">
                  <div>
                    <p className="mb-0 small fw-semibold">{act.title}</p>
                    <span className="text-body-secondary" style={{ fontSize: '0.75rem' }}>{act.actor}</span>
                  </div>
                  <span className="text-body-secondary" style={{ fontSize: '0.75rem' }}>{act.time}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export const ProjectsPage: React.FC<AppPageProps> = ({ onNavigate }) => {
  const { showToast } = useToast();
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const pageSize = 3;
  const [modalOpen, setModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRegion, setNewRegion] = useState('us-east-1');

  const filtered = projects.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedProjects = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created: Project = {
      id: `prj_${Date.now()}`,
      name: newName.trim(),
      slug: newName.trim().toLowerCase().replace(/\s+/g, '-'),
      status: 'Active',
      region: newRegion,
      requests: '0',
      uptime: '100%',
      updated: 'Just now',
      description: 'Newly created workspace project.',
      prodKey: `bd_live_${Math.random().toString(36).slice(2, 18)}`,
      stagingKey: `bd_test_${Math.random().toString(36).slice(2, 18)}`,
    };
    setProjects((prev) => [created, ...prev]);
    setNewName('');
    setModalOpen(false);
    showToast(`Project "${created.name}" created`);
  };

  return (
    <div className="d-flex flex-column gap-2">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <div className="d-flex flex-wrap gap-2">
          <Input
            id="projects-search"
            placeholder="Search projects..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setSearch(e.target.value)}
            style={{ width: '240px' }}
          />
          <Select
            id="projects-status"
            value={statusFilter}
            onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setStatusFilter(e.target.value)}
            style={{ width: '150px' }}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Staging">Staging</option>
            <option value="Paused">Paused</option>
          </Select>
        </div>
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          <i className="hi-plus me-1" aria-hidden="true" />
          New Project
        </Button>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Status</th>
                <th>Region</th>
                <th>Requests (30d)</th>
                <th>Uptime</th>
                <th>Updated</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {pagedProjects.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="fw-semibold">{p.name}</div>
                    <div className="text-body-secondary small">{p.slug}</div>
                  </td>
                  <td>
                    <Badge
                      variant={p.status === 'Active' ? 'success' : p.status === 'Staging' ? 'warning' : 'secondary'}
                      pill
                    >
                      {p.status}
                    </Badge>
                  </td>
                  <td className="small text-body-secondary">{p.region}</td>
                  <td className="small">{p.requests}</td>
                  <td className="small">{p.uptime}</td>
                  <td className="small text-body-secondary">{p.updated}</td>
                  <td className="text-end">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => onNavigate(`/app/projects/${p.id}`)}
                    >
                      Manage
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-1">
          <span className="text-body-secondary small">
            Showing {filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filtered.length)} of {filtered.length} projects
          </span>
          <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </Card>

      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} title="Create New Project">
        <form onSubmit={handleCreate} className="d-flex flex-column gap-3">
          <div>
            <label className="form-label small fw-semibold" htmlFor="new-prj-name">Project Name</label>
            <Input
              id="new-prj-name"
              placeholder="e.g. Payments Gateway"
              value={newName}
              onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setNewName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="form-label small fw-semibold" htmlFor="new-prj-region">Region</label>
            <Select id="new-prj-region" value={newRegion} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setNewRegion(e.target.value)}>
              <option value="us-east-1">us-east-1</option>
              <option value="eu-west-1">eu-west-1</option>
              <option value="ap-south-1">ap-south-1</option>
            </Select>
          </div>
          <div className="d-flex justify-content-end gap-2">
            <Button type="button" variant="outline-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create Project
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
};

export const ProjectDetailPage: React.FC<AppPageProps & { projectId: string }> = ({
  projectId,
  onNavigate,
}) => {
  const { showToast } = useToast();
  const project = INITIAL_PROJECTS.find((p) => p.id === projectId) || INITIAL_PROJECTS[0];

  return (
    <div className="d-flex flex-column gap-2">
      <Breadcrumb
        items={[
          { label: 'Projects', href: '/app/projects' },
          { label: project.name },
        ]}
      />

      <Card className="p-2">
        <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <h2 className="h4 fw-bold mb-0">{project.name}</h2>
              <Badge variant={project.status === 'Active' ? 'success' : 'warning'} pill>
                {project.status}
              </Badge>
            </div>
            <p className="text-body-secondary small mb-0">{project.description}</p>
          </div>
          <Button variant="outline-secondary" size="sm" onClick={() => onNavigate('/app/projects')}>
            Back to Projects
          </Button>
        </div>

        <Row className="g-3 mt-2">
          <Col md={4}>
            <div className="border rounded p-3">
              <div className="text-body-secondary small">Region</div>
              <div className="fw-bold">{project.region}</div>
            </div>
          </Col>
          <Col md={4}>
            <div className="border rounded p-3">
              <div className="text-body-secondary small">30d Requests</div>
              <div className="fw-bold">{project.requests}</div>
            </div>
          </Col>
          <Col md={4}>
            <div className="border rounded p-3">
              <div className="text-body-secondary small">Uptime</div>
              <div className="fw-bold">{project.uptime}</div>
            </div>
          </Col>
        </Row>
      </Card>

      <Card className="p-2">
        <h3 className="h6 fw-bold mb-3">API Keys</h3>
        <ApiKeyField
          label="Production Key"
          value={project.prodKey}
          onCopy={() => showToast('API key copied to clipboard')}
        />
        <ApiKeyField
          label="Staging Key"
          value={project.stagingKey}
          onCopy={() => showToast('API key copied to clipboard')}
        />
        <Button
          variant="outline-primary"
          size="sm"
          onClick={() => showToast('API keys rotated successfully')}
        >
          Rotate Keys
        </Button>
      </Card>
    </div>
  );
};

export const TeamPage: React.FC = () => {
  const { showToast } = useToast();
  const [members, setMembers] = useState<TeamMember[]>(INITIAL_TEAM);
  const [page, setPage] = useState(1);
  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(members.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedMembers = members.slice((safePage - 1) * pageSize, safePage * pageSize);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'Admin' | 'Member'>('Member');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    const newMember: TeamMember = {
      id: `usr_${Date.now()}`,
      name: inviteEmail.split('@')[0],
      email: inviteEmail.trim(),
      role: inviteRole,
      status: 'Pending',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      lastActive: 'Invited just now',
    };
    setMembers((prev) => [...prev, newMember]);
    setInviteEmail('');
    setInviteOpen(false);
    showToast(`Invitation sent to ${newMember.email}`);
  };

  return (
    <div className="d-flex flex-column gap-2">
      <div className="d-flex justify-content-between align-items-center">
        <p className="text-body-secondary small mb-0">
          Manage workspace members, roles, and pending invitations.
        </p>
        <Button variant="primary" onClick={() => setInviteOpen(true)}>
          <i className="hi-user-plus me-1" aria-hidden="true" />
          Invite Member
        </Button>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Member</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Active</th>
              </tr>
            </thead>
            <tbody>
              {pagedMembers.map((m) => (
                <tr key={m.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <Avatar src={m.avatar} alt={m.name} size="sm" />
                      <div>
                        <div className="fw-semibold small">{m.name}</div>
                        <div className="text-body-secondary small">{m.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <Badge variant={m.role === 'Owner' ? 'primary' : 'secondary'} pill>
                      {m.role}
                    </Badge>
                  </td>
                  <td>
                    <Badge variant={m.status === 'Active' ? 'success' : 'warning'} pill>
                      {m.status}
                    </Badge>
                  </td>
                  <td className="small text-body-secondary">{m.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-1">
          <span className="text-body-secondary small">
            Showing {members.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, members.length)} of {members.length} members
          </span>
          <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </Card>

      <Dialog open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite Team Member">
        <form onSubmit={handleInvite} className="d-flex flex-column gap-3">
          <div>
            <label className="form-label small fw-semibold" htmlFor="inv-email">Email Address</label>
            <Input
              id="inv-email"
              type="email"
              placeholder="colleague@company.com"
              value={inviteEmail}
              onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setInviteEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="form-label small fw-semibold" htmlFor="inv-role">Role</label>
            <Select
              id="inv-role"
              value={inviteRole}
              onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setInviteRole(e.target.value as 'Admin' | 'Member')}
            >
              <option value="Member">Member</option>
              <option value="Admin">Admin</option>
            </Select>
          </div>
          <div className="d-flex justify-content-end gap-2">
            <Button type="button" variant="outline-secondary" onClick={() => setInviteOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Send Invite
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
};

export const BillingPage: React.FC = () => {
  const { showToast } = useToast();

  return (
    <div className="d-flex flex-column gap-2">
      <Row className="g-4">
        <Col md={6}>
          <Card className="p-2">
            <div className="d-flex justify-content-between align-items-start mb-2">
              <div>
                <Badge variant="primary" pill className="mb-2">Current Plan</Badge>
                <h2 className="h4 fw-bold mb-0">Pro Plan</h2>
              </div>
              <div className="text-end">
                <div className="h4 fw-bold mb-0">$49</div>
                <span className="text-body-secondary small">/ month</span>
              </div>
            </div>
            <p className="text-body-secondary small mb-3">
              Includes unlimited projects, 2M API requests/mo, and 10 team seats.
            </p>
            <Button variant="outline-primary" size="sm" onClick={() => showToast('Plan upgrade modal opened')}>
              Upgrade to Enterprise
            </Button>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="p-2">
            <h2 className="h6 fw-bold mb-3">Payment Method</h2>
            <div className="d-flex align-items-center justify-content-between border rounded p-3 mb-3">
              <div className="d-flex align-items-center gap-2">
                <i className="hi-credit-card fs-4 text-primary" aria-hidden="true" />
                <div>
                  <div className="fw-semibold small">Visa ending in 4242</div>
                  <div className="text-body-secondary small">Expires 08/2028</div>
                </div>
              </div>
              <Badge variant="success" pill>Default</Badge>
            </div>
            <Button variant="outline-secondary" size="sm" onClick={() => showToast('Payment method updated')}>
              Update Card
            </Button>
          </Card>
        </Col>
      </Row>

      <Card className="p-0 overflow-hidden">
        <div className="p-3 border-bottom">
          <h2 className="h6 fw-bold mb-0">Invoice History</h2>
        </div>
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Date</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Status</th>
                <th className="text-end">Download</th>
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((inv) => (
                <tr key={inv.id}>
                  <td className="fw-semibold small">{inv.id}</td>
                  <td className="small text-body-secondary">{inv.date}</td>
                  <td className="small">{inv.plan}</td>
                  <td className="small fw-semibold">{inv.amount}</td>
                  <td>
                    <Badge variant="success" pill>{inv.status}</Badge>
                  </td>
                  <td className="text-end">
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      onClick={() => showToast(`Downloaded ${inv.id}.pdf`)}
                    >
                      PDF
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export const AuditLogPage: React.FC = () => {
  const [category, setCategory] = useState<'all' | AuditEntry['category']>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 4;

  const filtered = INITIAL_AUDIT_LOGS.filter((entry) => {
    const matchesCat = category === 'all' || entry.category === category;
    const matchesSearch =
      entry.actor.toLowerCase().includes(search.toLowerCase()) ||
      entry.action.toLowerCase().includes(search.toLowerCase()) ||
      entry.target.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedLogs = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className="d-flex flex-column gap-2">
      <div className="d-flex flex-wrap gap-2">
        <Input
          id="audit-search"
          placeholder="Filter by actor, action, or target..."
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setSearch(e.target.value)}
          style={{ width: '280px' }}
        />
        <Select
          id="audit-category"
          value={category}
          onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setCategory(e.target.value as 'all' | AuditEntry['category'])}
          style={{ width: '160px' }}
        >
          <option value="all">All Events</option>
          <option value="auth">Authentication</option>
          <option value="key">API Keys</option>
          <option value="team">Team</option>
          <option value="billing">Billing</option>
        </Select>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Actor</th>
                <th>Action</th>
                <th>Target</th>
                <th>IP Address</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {pagedLogs.map((a) => (
                <tr key={a.id}>
                  <td className="fw-semibold small">{a.actor}</td>
                  <td className="small">{a.action}</td>
                  <td className="small text-body-secondary">{a.target}</td>
                  <td className="small font-monospace text-body-secondary">{a.ip}</td>
                  <td className="small text-body-secondary">{a.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-1">
          <span className="text-body-secondary small">
            Showing {filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filtered.length)} of {filtered.length} events
          </span>
          <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </Card>
    </div>
  );
};
