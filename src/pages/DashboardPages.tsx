import React, { useState } from 'react';
import { Button, Badge, Card } from 'boodoo/react';
import { INITIAL_PROJECTS, INITIAL_TEAM, INVOICES, PLANS, type Project, type TeamMember } from '../data/mockSaaS';
import { RevenueAreaChart, ApiUsageBarChart } from '../components/Charts';

export function DashboardPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const kpis = [
    { label: 'Monthly Recurring Revenue', value: '$24,850', delta: '+14.2%', variant: 'success' as const },
    { label: 'Active Users', value: '1,420', delta: '+8.1%', variant: 'success' as const },
    { label: 'API Requests (30d)', value: '420,100', delta: '84% quota', variant: 'warning' as const },
    { label: 'Net Churn', value: '0.8%', delta: '-0.3%', variant: 'primary' as const },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <div>
          <h1 className="h3 fw-bold mb-1">Dashboard</h1>
          <p className="text-body-secondary mb-0">Overview of your SaaS workspace performance</p>
        </div>
        <Button variant="primary" onClick={() => onNavigate('/app/projects')}>New Project</Button>
      </div>

      <div className="row g-3">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="col-sm-6 col-xl-3">
            <Card className="p-3">
              <p className="text-body-secondary small mb-1">{kpi.label}</p>
              <div className="d-flex align-items-baseline justify-content-between">
                <span className="h4 fw-bold mb-0">{kpi.value}</span>
                <Badge variant={kpi.variant}>{kpi.delta}</Badge>
              </div>
            </Card>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <Card className="p-1">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h5 fw-semibold mb-0">MRR Growth (6 Months)</h2>
              <Badge variant="success">+75% vs Jul</Badge>
            </div>
            <RevenueAreaChart />
          </Card>
        </div>
        <div className="col-lg-6">
          <Card className="p-1">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="h5 fw-semibold mb-0">API Requests (Last 7 Days)</h2>
              <Badge variant="primary">420.1k total</Badge>
            </div>
            <ApiUsageBarChart />
          </Card>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <Card className="p-1">
            <h2 className="h5 fw-semibold mb-3">Recent Projects</h2>
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Status</th>
                    <th>Team</th>
                    <th>Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {INITIAL_PROJECTS.slice(0, 3).map((p) => (
                    <tr key={p.id}>
                      <td>
                        <button type="button" className="btn btn-link p-0 text-decoration-none fw-semibold" onClick={() => onNavigate(`/app/projects/${p.id}`)}>
                          {p.name}
                        </button>
                      </td>
                      <td><Badge variant={p.status === 'Active' ? 'success' : 'secondary'}>{p.status}</Badge></td>
                      <td>
                        <div className="avatar-group">
                          {p.members.map((m) => (
                            <span key={m} className="avatar avatar-sm bg-primary text-white">{m}</span>
                          ))}
                        </div>
                      </td>
                      <td className="text-body-secondary small">{p.updatedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <div className="col-lg-5">
          <Card className="p-1">
            <h2 className="h5 fw-semibold mb-3">Workspace Quotas</h2>
            <div className="d-flex flex-column gap-3">
              <div className="usage-meter">
                <div className="usage-meter__header">
                  <span>API Requests</span>
                  <span>420k / 500k</span>
                </div>
                <div className="usage-meter__bar">
                  <div className="usage-meter__fill usage-meter__fill--warning" style={{ width: '84%' }} />
                </div>
              </div>
              <div className="usage-meter">
                <div className="usage-meter__header">
                  <span>Team Seats</span>
                  <span>4 / 20</span>
                </div>
                <div className="usage-meter__bar">
                  <div className="usage-meter__fill" style={{ width: '20%' }} />
                </div>
              </div>
              <div className="usage-meter">
                <div className="usage-meter__header">
                  <span>Storage</span>
                  <span>64 GB / 100 GB</span>
                </div>
                <div className="usage-meter__bar">
                  <div className="usage-meter__fill" style={{ width: '64%' }} />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function ProjectsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [query, setQuery] = useState('');
  const [newName, setNewName] = useState('');

  const filtered = projects.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setProjects((prev) => [
      { id: `prj-${Date.now()}`, name: newName.trim(), status: 'Active', members: ['AL'], updatedAt: 'Just now', usagePct: 0 },
      ...prev,
    ]);
    setNewName('');
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
        <h1 className="h3 fw-bold mb-0">Projects</h1>
        <form onSubmit={handleCreate} className="d-flex gap-2">
          <label htmlFor="new-project-name" className="visually-hidden">New project name</label>
          <input id="new-project-name" name="projectName" type="text" className="form-control" placeholder="New project name..." value={newName} onChange={(e) => setNewName(e.target.value)} />
          <Button type="submit" variant="primary">Create</Button>
        </form>
      </div>

      <Card className="p-1">
        <div className="mb-3" style={{ maxWidth: '320px' }}>
          <label htmlFor="search-projects" className="visually-hidden">Search projects</label>
          <input id="search-projects" name="search" type="search" className="form-control" placeholder="Filter projects..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-5">
            <h2 className="h5 fw-semibold mb-1">No matching projects</h2>
            <p className="text-body-secondary mb-0">Try a different search term or create a new project.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Members</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <button type="button" className="btn btn-link p-0 text-decoration-none fw-semibold" onClick={() => onNavigate(`/app/projects/${p.id}`)}>
                        {p.name}
                      </button>
                    </td>
                    <td><Badge variant={p.status === 'Active' ? 'success' : 'secondary'}>{p.status}</Badge></td>
                    <td>
                      <div className="avatar-group">
                        {p.members.map((m) => (
                          <span key={m} className="avatar avatar-sm bg-primary text-white">{m}</span>
                        ))}
                      </div>
                    </td>
                    <td className="text-body-secondary small">{p.updatedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

export function ProjectDetailPage({ projectId, onNavigate }: { projectId: string; onNavigate: (path: string) => void }) {
  const project = INITIAL_PROJECTS.find((p) => p.id === projectId) || INITIAL_PROJECTS[0];

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <button type="button" className="btn btn-link p-0 text-decoration-none small mb-1" onClick={() => onNavigate('/app/projects')}>
            ← Back to Projects
          </button>
          <h1 className="h3 fw-bold mb-0">{project.name}</h1>
        </div>
        <Badge variant={project.status === 'Active' ? 'success' : 'secondary'}>{project.status}</Badge>
      </div>
      <Card className="p-1">
        <h2 className="h5 fw-semibold mb-2">Project Overview</h2>
        <p className="text-body-secondary mb-3">Last updated {project.updatedAt}. Current quota utilization: {project.usagePct}%.</p>
        <div className="usage-meter">
          <div className="usage-meter__header">
            <span>Compute Quota</span>
            <span>{project.usagePct}%</span>
          </div>
          <div className="usage-meter__bar">
            <div className="usage-meter__fill" style={{ width: `${project.usagePct}%` }} />
          </div>
        </div>
      </Card>
    </div>
  );
}

export function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>(INITIAL_TEAM);
  const [inviteEmail, setInviteEmail] = useState('');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setMembers((prev) => [
      ...prev,
      { id: `usr-${Date.now()}`, name: inviteEmail.split('@')[0], email: inviteEmail.trim(), role: 'Viewer', status: 'Pending', lastActive: 'Invited' },
    ]);
    setInviteEmail('');
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
        <div>
          <h1 className="h3 fw-bold mb-1">Team Members</h1>
          <p className="text-body-secondary mb-0">{members.length} of 20 seats used</p>
        </div>
        <form onSubmit={handleInvite} className="d-flex gap-2">
          <label htmlFor="invite-email" className="visually-hidden">Teammate email</label>
          <input id="invite-email" name="email" type="email" className="form-control" placeholder="teammate@acme.io" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} required />
          <Button type="submit" variant="primary">Invite</Button>
        </form>
      </div>

      <Card className="p-1">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Active</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.id}>
                  <td className="fw-semibold">{m.name}</td>
                  <td className="text-body-secondary">{m.email}</td>
                  <td><Badge variant="secondary">{m.role}</Badge></td>
                  <td><Badge variant={m.status === 'Active' ? 'success' : 'warning'}>{m.status}</Badge></td>
                  <td className="text-body-secondary small">{m.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function BillingPage() {
  const currentPlan = PLANS[1];

  return (
    <div className="d-flex flex-column gap-4">
      <h1 className="h3 fw-bold mb-0">Billing & Subscription</h1>
      <Card className="p-1">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <h2 className="h5 fw-bold mb-0">{currentPlan.name} Plan</h2>
              <Badge variant="primary">Active</Badge>
            </div>
            <p className="text-body-secondary mb-0">${currentPlan.monthlyPrice}/month • Renews Jan 01, 2027</p>
          </div>
          <Button variant="outline-primary">Manage Subscription</Button>
        </div>
      </Card>

      <Card className="p-1">
        <h2 className="h5 fw-semibold mb-3">Invoices</h2>
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((inv) => (
                <tr key={inv.id}>
                  <td className="fw-semibold">{inv.id}</td>
                  <td className="text-body-secondary">{inv.date}</td>
                  <td>{inv.amount}</td>
                  <td><Badge variant="success">{inv.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
