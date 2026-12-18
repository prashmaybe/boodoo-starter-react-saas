import React, { useState } from 'react';
import { Button, Badge, Card } from 'boodoo/react';

interface MarketingProps {
  onNavigate: (path: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  currentPath?: string;
}

function PublicNavbar({ onNavigate, theme, onToggleTheme, currentPath }: MarketingProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar navbar-expand-lg border-bottom px-1 py-0.5">
      <div className="container d-flex flex-wrap align-items-center justify-content-between">
        <a
          href="#/"
          className="navbar-brand fw-bold fs-2xl text-decoration-none"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
        >
          <span>BooDoo SaaS</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="saasNavbar">
          <nav className="navbar-nav ms-auto align-items-lg-center gap-1 pt-2 pt-lg-0" aria-label="Primary">
            <a
              href="#/pricing"
              className={`nav-link ${currentPath === '/pricing' ? 'active fw-semibold' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/pricing');
              }}
            >
              <span>Pricing</span>
            </a>
            <a
              href="#/changelog"
              className={`nav-link ${currentPath === '/changelog' ? 'active fw-semibold' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/changelog');
              }}
            >
              <span>Changelog</span>
            </a>
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-0.5"
              onClick={onToggleTheme}
              title={`Switch to ${theme === 'dark' ? 'Light Mode' : 'Dark Mode'}`}
              aria-pressed={theme === 'dark'}
            >
              <i className={theme === 'dark' ? 'hi-sun' : 'hi-moon'} aria-hidden="true" />
              <span className="saas-theme-label">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <Button variant="outline-primary" size="sm" onClick={() => onNavigate('/login')}>
              <span>Sign In</span>
            </Button>
            <Button variant="primary" size="sm" onClick={() => onNavigate('/app')}>
              <span>Dashboard</span>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}

function PublicFooter({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <footer className="border-top py-1 mt-auto">
      <div className="container d-flex flex-wrap justify-content-between align-items-center gap-1">
        <span className="text-body-secondary small">&copy; 2026 BooDoo SaaS. All rights reserved.</span>
        <div className="d-flex gap-1 small">
          <a href="#/terms" className="text-decoration-none text-body-secondary" onClick={(e) => { e.preventDefault(); onNavigate('/terms'); }}>
            Terms
          </a>
          <a href="#/404" className="text-decoration-none text-body-secondary" onClick={(e) => { e.preventDefault(); onNavigate('/404'); }}>
            404
          </a>
          <a href="#/login" className="text-decoration-none text-body-secondary" onClick={(e) => { e.preventDefault(); onNavigate('/login'); }}>
            Sign In
          </a>
          <a href="#/app" className="text-decoration-none text-body-secondary" onClick={(e) => { e.preventDefault(); onNavigate('/app'); }}>
            Dashboard
          </a>
        </div>
      </div>
    </footer>
  );
}

export function LandingPage(props: MarketingProps) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicNavbar {...props} currentPath="/" />
      <main className="container py-5 flex-grow-1">
        {/* Hero Section */}
        <section className="py-4 mb-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <Badge variant="primary" className="rounded-pill px-2 py-1 mb-3">
                <span>v1.4.2 React SaaS Starter</span>
              </Badge>
              <h1 className="display-4 fw-bold mb-3">
                <span>Ship your SaaS product with React &amp; BooDoo</span>
              </h1>
              <p className="lead text-body-secondary mb-4">
                <span>
                  Includes marketing pages, authentication flows, dashboard, usage meters, API key management, team roles, billing, and audit logs.
                </span>
              </p>
              <div className="d-flex flex-wrap gap-3 mb-4">
                <Button variant="primary" size="lg" onClick={() => props.onNavigate('/app')}>
                  <span>Open Dashboard</span>
                </Button>
                <Button variant="outline-secondary" size="lg" onClick={() => props.onNavigate('/pricing')}>
                  <span>View Pricing</span>
                </Button>
              </div>
              <div className="d-flex align-items-center gap-3 text-body-secondary small flex-wrap">
                <span>&#10003; TypeScript ready</span>
                <span>&#10003; Dark mode built-in</span>
                <span>&#10003; 18+ ready pages</span>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card p-1 shadow-sm overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
                  alt="SaaS analytics dashboard preview"
                  className="img-fluid rounded"
                  style={{ width: '100%', height: '360px', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>

          <div className="bg-body-tertiary border rounded-4 p-4 mt-5">
            <div className="row g-4 text-center align-items-center">
              <div className="col-6 col-md-3 border-md-end">
                <div className="d-inline-flex align-items-center gap-1 text-primary small fw-semibold text-uppercase mb-1">
                  <i className="hi-shield-check" aria-hidden="true" />
                  <span>Reliability</span>
                </div>
                <div className="display-6 fw-bold mb-1"><span>99.99%</span></div>
                <p className="text-body-secondary small mb-0"><span>Uptime SLA</span></p>
              </div>
              <div className="col-6 col-md-3 border-md-end">
                <div className="d-inline-flex align-items-center gap-1 text-success small fw-semibold text-uppercase mb-1">
                  <i className="hi-zap" aria-hidden="true" />
                  <span>Speed</span>
                </div>
                <div className="display-6 fw-bold mb-1"><span>&lt; 50ms</span></div>
                <p className="text-body-secondary small mb-0"><span>Global Edge Latency</span></p>
              </div>
              <div className="col-6 col-md-3 border-md-end">
                <div className="d-inline-flex align-items-center gap-1 text-info small fw-semibold text-uppercase mb-1">
                  <i className="hi-layers" aria-hidden="true" />
                  <span>Templates</span>
                </div>
                <div className="display-6 fw-bold mb-1"><span>18 Pages</span></div>
                <p className="text-body-secondary small mb-0"><span>Production-Ready</span></p>
              </div>
              <div className="col-6 col-md-3">
                <div className="d-inline-flex align-items-center gap-1 text-warning small fw-semibold text-uppercase mb-1">
                  <i className="hi-feather" aria-hidden="true" />
                  <span>Footprint</span>
                </div>
                <div className="display-6 fw-bold mb-1"><span>0 KB</span></div>
                <p className="text-body-secondary small mb-0"><span>CSS Bloat</span></p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Spotlight 1 */}
        <section className="py-4 mb-5">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <div className="card p-1 shadow-sm overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80"
                  alt="Real-time usage and quota analytics"
                  className="img-fluid rounded"
                  style={{ width: '100%', height: '300px', objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="col-md-6">
              <span className="badge bg-primary-subtle text-primary mb-2"><span>Observability &amp; Quotas</span></span>
              <h2 className="fw-bold mb-3"><span>Real-time usage meters &amp; API key control</span></h2>
              <p className="text-body-secondary mb-3">
                <span>
                  Monitor API requests, storage consumption, and active seats with clean progress indicators. Rotate production and staging keys with instant copy feedback.
                </span>
              </p>
              <ul className="list-unstyled d-flex flex-column gap-2 text-body-secondary small mb-0">
                <li><span>&#10003; Per-workspace quota alerts and soft-limit warnings</span></li>
                <li><span>&#10003; One-click key reveal, copy, and revocation</span></li>
                <li><span>&#10003; Exportable CSV usage reports</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* Feature Spotlight 2 */}
        <section className="py-4 mb-5">
          <div className="row align-items-center g-4 flex-md-row-reverse">
            <div className="col-md-6">
              <div className="card p-1 shadow-sm overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
                  alt="Team collaboration and workspace roles"
                  className="img-fluid rounded"
                  style={{ width: '100%', height: '300px', objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="col-md-6">
              <span className="badge bg-primary-subtle text-primary mb-2"><span>Teams &amp; Security</span></span>
              <h2 className="fw-bold mb-3"><span>Built for multi-user workspaces</span></h2>
              <p className="text-body-secondary mb-3">
                <span>
                  Invite teammates, assign granular roles, enforce two-factor authentication, and review every security event in a filterable audit log.
                </span>
              </p>
              <ul className="list-unstyled d-flex flex-column gap-2 text-body-secondary small mb-0">
                <li><span>&#10003; Role-based access control (Owner, Admin, Member)</span></li>
                <li><span>&#10003; Complete audit trail with actor and timestamp</span></li>
                <li><span>&#10003; Integrated billing, invoices, and plan upgrades</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* Capabilities Grid */}
        <section className="py-4 mb-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold"><span>Everything you need to launch</span></h2>
            <p className="text-body-secondary"><span>Built with semantic markup and BooDoo utility &amp; component primitives.</span></p>
          </div>
          <div className="row g-4">
            {[
              { title: 'Usage & Quota Meters', desc: 'Track API requests, storage, and active seats with real-time progress indicators.' },
              { title: 'API Key Management', desc: 'Reveal, copy, and rotate production and staging API keys with built-in feedback.' },
              { title: 'Team & Audit Logs', desc: 'Manage workspace members, roles, billing invoices, and security audit trails.' },
              { title: 'Auth & Onboarding', desc: 'Includes login, signup, forgot password, OTP verification, and guided onboarding.' },
              { title: 'Billing & Invoices', desc: 'Pricing tiers, payment method management, and downloadable invoice history.' },
              { title: 'Theme & Accessibility', desc: 'Light/dark mode toggle, semantic markup, and CSS custom properties throughout.' },
            ].map((item) => (
              <div key={item.title} className="col-md-4">
                <Card className="p-3 h-100">
                  <h3 className="h5 fw-semibold mb-2"><span>{item.title}</span></h3>
                  <p className="text-body-secondary small mb-0"><span>{item.desc}</span></p>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-4 mb-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold"><span>Trusted by fast-moving teams</span></h2>
            <p className="text-body-secondary"><span>See how developers ship SaaS products faster with BooDoo.</span></p>
          </div>
          <div className="row g-4">
            {[
              {
                quote: '“We went from zero to a full customer dashboard, billing portal, and onboarding flow in a single afternoon.”',
                name: 'Elena Rostova',
                role: 'CTO, MetricFlow',
                img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
              },
              {
                quote: '“No CSS config headaches, no dependency hell. Just clean components and BooDoo tokens that look great out of the box.”',
                name: 'Marcus Chen',
                role: 'Founder, EdgePulse',
                img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
              },
              {
                quote: '“The audit log, team roles, and API key patterns saved us weeks of repetitive UI boilerplate.”',
                name: 'Priya Nair',
                role: 'VP Engineering, CloudVault',
                img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
              },
            ].map((t) => (
              <div key={t.name} className="col-md-4">
                <Card className="p-3 h-100 d-flex flex-column justify-content-between">
                  <p className="text-body-secondary small mb-3"><span>{t.quote}</span></p>
                  <div className="d-flex align-items-center gap-2">
                    <img src={t.img} alt={t.name} className="rounded-circle" style={{ width: '40px', height: '40px', objectFit: 'cover' }} />
                    <div>
                      <div className="fw-semibold small"><span>{t.name}</span></div>
                      <div className="text-body-secondary small"><span>{t.role}</span></div>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="card p-4 text-center shadow-sm">
          <h2 className="fw-bold mb-2"><span>Ready to launch your SaaS?</span></h2>
          <p className="text-body-secondary mb-4"><span>Explore the live dashboard or create an account in seconds.</span></p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Button variant="primary" size="lg" onClick={() => props.onNavigate('/signup')}>
              <span>Get Started Free</span>
            </Button>
            <Button variant="outline-secondary" size="lg" onClick={() => props.onNavigate('/app')}>
              <span>Explore Dashboard</span>
            </Button>
          </div>
        </section>
      </main>
      <PublicFooter onNavigate={props.onNavigate} />
    </div>
  );
}

export function PricingPage(props: MarketingProps) {
  const [annual, setAnnual] = useState(false);

  const plans = [
    {
      name: 'Starter',
      desc: 'For solo founders & side projects',
      monthly: '$0',
      annual: '$0',
      note: 'Free forever',
      popular: false,
      cta: 'Get Started',
      ctaVariant: 'outline-primary' as const,
      ctaPath: '/signup',
      features: ['Up to 3 projects', '100,000 API requests / mo', '1 team member', 'Community support'],
    },
    {
      name: 'Pro',
      desc: 'For growing teams & production apps',
      monthly: '$49',
      annual: '$39',
      note: annual ? 'Billed annually' : 'Billed monthly',
      popular: true,
      cta: 'Upgrade to Pro',
      ctaVariant: 'primary' as const,
      ctaPath: '/signup',
      features: ['Unlimited projects', '1,000,000 API requests / mo', 'Up to 10 team members', 'Audit logs & priority support'],
    },
    {
      name: 'Enterprise',
      desc: 'For organizations at custom scale',
      monthly: '$199',
      annual: '$159',
      note: annual ? 'Billed annually' : 'Billed monthly',
      popular: false,
      cta: 'Contact Sales',
      ctaVariant: 'outline-primary' as const,
      ctaPath: '/login',
      features: ['Unlimited projects & seats', 'Custom API rate limits', 'SAML SSO & SCIM provisioning', 'Dedicated SLA & account manager'],
    },
  ];

  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicNavbar {...props} currentPath="/pricing" />
      <main className="container py-5 flex-grow-1">
        <section className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary rounded-pill px-2 py-1 mb-3">Pricing</span>
          <h1 className="display-5 fw-bold mb-3">Simple, transparent pricing</h1>
          <p className="text-body-secondary mx-auto mb-4" style={{ maxWidth: '560px' }}>
            Start free and scale as your team grows. No hidden fees, cancel anytime.
          </p>

          <div className="d-inline-flex align-items-center gap-3 px-3 py-2 rounded-pill border bg-body">
            <label htmlFor="billingToggle" className="small fw-semibold mb-0">Monthly</label>
            <div className="form-check form-switch m-0">
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="billingToggle"
                name="billingToggle"
                checked={annual}
                onChange={(e) => setAnnual(e.target.checked)}
                aria-label="Toggle annual billing"
              />
            </div>
            <label htmlFor="billingToggle" className="small fw-semibold mb-0">Annual</label>
            <span className="badge bg-success-subtle text-success rounded-pill">Save 20%</span>
          </div>
        </section>

        <section className="row g-4 mb-5 align-items-stretch">
          {plans.map((plan) => (
            <div key={plan.name} className="col-md-4">
              <div
                className={`card h-100 p-4 d-flex flex-column position-relative ${
                  plan.popular ? 'border-primary border-2 shadow' : ''
                }`}
              >
                {plan.popular && (
                  <span className="badge bg-primary position-absolute" style={{ top: '-0.75rem', right: '1.5rem' }}>
                    Most Popular
                  </span>
                )}
                <div>
                  <h2 className="fw-bold">{plan.name}</h2>
                  <p className="text-body-secondary small mb-0">{plan.desc}</p>
                </div>
                <div className="d-flex align-items-baseline gap-1 mt-4 mb-1">
                  <span className="display-5 fw-bold">{annual ? plan.annual : plan.monthly}</span>
                  <span className="text-body-secondary small">/month</span>
                </div>
                <p className="text-body-secondary small mb-0">{plan.note}</p>
                <ul className="list-unstyled d-flex flex-column gap-2 my-4 flex-grow-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="d-flex align-items-center gap-2 small">
                      <span className="badge bg-success-subtle text-success rounded-circle">&#10003;</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Button variant={plan.ctaVariant} className="w-100" onClick={() => props.onNavigate(plan.ctaPath)}>
                  {plan.cta}
                </Button>
              </div>
            </div>
          ))}
        </section>

        <section className="my-5 pt-3">
          <div className="text-center mb-4">
            <h2 className="h3 fw-bold mb-2">Compare plans</h2>
            <p className="text-body-secondary mb-0">Everything you need to know about what is included in each tier.</p>
          </div>
          <div className="table-responsive border rounded-3">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col"><span>Feature</span></th>
                  <th scope="col" className="text-center"><span>Starter</span></th>
                  <th scope="col" className="text-center"><span>Pro</span></th>
                  <th scope="col" className="text-center"><span>Enterprise</span></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span>Projects</span></td>
                  <td className="text-center"><span>3</span></td>
                  <td className="text-center"><span>Unlimited</span></td>
                  <td className="text-center"><span>Unlimited</span></td>
                </tr>
                <tr>
                  <td><span>API Requests / mo</span></td>
                  <td className="text-center"><span>100,000</span></td>
                  <td className="text-center"><span>1,000,000</span></td>
                  <td className="text-center"><span>Custom</span></td>
                </tr>
                <tr>
                  <td><span>Team Members</span></td>
                  <td className="text-center"><span>1</span></td>
                  <td className="text-center"><span>Up to 10</span></td>
                  <td className="text-center"><span>Unlimited</span></td>
                </tr>
                <tr>
                  <td><span>Audit Logs</span></td>
                  <td className="text-center"><span className="text-body-secondary">&mdash;</span></td>
                  <td className="text-center"><span className="text-success fw-bold">&#10003;</span></td>
                  <td className="text-center"><span className="text-success fw-bold">&#10003;</span></td>
                </tr>
                <tr>
                  <td><span>SAML SSO &amp; SCIM</span></td>
                  <td className="text-center"><span className="text-body-secondary">&mdash;</span></td>
                  <td className="text-center"><span className="text-body-secondary">&mdash;</span></td>
                  <td className="text-center"><span className="text-success fw-bold">&#10003;</span></td>
                </tr>
                <tr>
                  <td><span>Support</span></td>
                  <td className="text-center"><span>Community</span></td>
                  <td className="text-center"><span>Priority</span></td>
                  <td className="text-center"><span>Dedicated SLA</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <PublicFooter onNavigate={props.onNavigate} />
    </div>
  );
}

export function ChangelogPage(props: MarketingProps) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicNavbar {...props} currentPath="/changelog" />
      <main className="container py-5 flex-grow-1">
        <div className="changelog-header mb-4">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
            <h1 className="display-6 fw-bold mb-0"><span>Changelog</span></h1>
            <div className="d-flex align-items-center gap-2">
              <span className="badge bg-primary rounded-pill px-2 py-1"><span>Latest: v1.4.2</span></span>
              <Button variant="outline-secondary" size="sm" className="rounded-pill" onClick={() => props.onNavigate('/pricing')}>
                <span>View Plans</span>
              </Button>
            </div>
          </div>
          <p className="text-body-secondary mb-0">
            <span>All notable updates, new SaaS components, and platform improvements for <strong>BooDoo SaaS</strong> are documented here.</span>
          </p>
        </div>

        <ul className="timeline changelog-timeline mt-4">
          <li className="timeline-item">
            <div className="timeline-badge timeline-badge-primary">
              <i className="hi-heart" aria-hidden="true" />
            </div>
            <div className="timeline-content">
              <div className="timeline-header d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2 pb-2 border-bottom">
                <div>
                  <h2 className="h4 border-0 mb-0 fw-bold mt-0 d-inline-flex align-items-center gap-2">
                    <span>v1.4.2</span>
                    <span className="badge bg-primary-subtle text-primary fs-base"><span>Latest</span></span>
                  </h2>
                </div>
                <span className="text-body-secondary small"><span>December 11, 2026</span></span>
              </div>
              <div className="timeline-body">
                <h3 className="h6 text-uppercase fw-bold text-primary d-flex align-items-center gap-1 mb-2">
                  <span className="badge bg-primary-subtle text-primary"><span>Patch Release</span></span>
                  <span>SaaS Components &amp; Starter Kits</span>
                </h3>
                <p className="text-body-secondary">
                  <span>Expanded the BooDoo SaaS starter kit with production-ready billing, team management, and security modules.</span>
                </p>
                <h4 className="h6 fw-bold text-primary mt-3 mb-2"><span>Added</span></h4>
                <ul className="mb-2">
                  <li><span>Added <code>PricingCard</code>, <code>UsageMeter</code>, <code>ApiKeyField</code>, <code>NotificationCenter</code>, and <code>AvatarGroup</code> patterns.</span></li>
                  <li><span>New multi-step onboarding flow and OTP verification screens.</span></li>
                </ul>
                <h4 className="h6 fw-bold text-primary mt-3 mb-2"><span>Improved</span></h4>
                <ul className="mb-0">
                  <li><span>Refined dark mode contrast tokens across dashboard cards and tables.</span></li>
                </ul>
              </div>
            </div>
          </li>
        </ul>
      </main>
      <PublicFooter onNavigate={props.onNavigate} />
    </div>
  );
}

export function TermsPage(props: MarketingProps) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicNavbar {...props} currentPath="/terms" />
      <main className="container py-5 flex-grow-1">
        <div className="mx-auto saas-max-w-lg">
          <div className="mb-2">
            <span className="badge bg-primary-subtle text-primary rounded-pill px-2 py-1 mb-2">Legal</span>
            <h1 className="fw-bold">Terms of Service</h1>
            <p className="text-body-secondary small mb-0">Last updated: December 14, 2026</p>
          </div>
          <div className="card p-3 d-flex flex-column gap-3">
            <section>
              <h2 className="fw-bold">1. Acceptance of Terms</h2>
              <p className="text-body-secondary small mb-0">
                By accessing or using BooDoo SaaS (&ldquo;Service&rdquo;), you agree to be bound by these Terms of Service and all applicable laws and regulations.
              </p>
            </section>
            <section>
              <h2 className="fw-bold">2. Accounts &amp; Workspaces</h2>
              <p className="text-body-secondary small mb-0">
                You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your workspace.
              </p>
            </section>
            <section>
              <h2 className="fw-bold">3. Subscriptions &amp; Billing</h2>
              <p className="text-body-secondary small mb-0">
                Paid plans are billed in advance on a monthly or annual basis. You may upgrade, downgrade, or cancel your subscription at any time from your Billing settings.
              </p>
            </section>
            <section>
              <h2 className="fw-bold">4. Contact</h2>
              <p className="text-body-secondary small mb-0">
                If you have any questions about these Terms of Service, please contact us at{' '}
                <a href="mailto:legal@boodoo.example" className="text-decoration-none">legal@boodoo.example</a>.
              </p>
            </section>
          </div>
        </div>
      </main>
      <PublicFooter onNavigate={props.onNavigate} />
    </div>
  );
}
