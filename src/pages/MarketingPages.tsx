import React, { useState } from 'react';
import { Badge, Button, Card, Col, Row } from 'boodoo/react';

interface PageProps {
  onNavigate: (route: string) => void;
}

export const LandingPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-4 mb-5">
        <Row className="align-items-center g-4">
          <Col lg={6}>
            <Badge variant="primary" pill className="px-2 py-1 mb-3">
              <span>v1.4.2 React SaaS Starter</span>
            </Badge>
            <h1 className="display-4 fw-bold mb-3">
              <span>Ship your SaaS product with React &amp; BooDoo</span>
            </h1>
            <p className="lead text-body-secondary mb-4">
              <span>
                Production-ready React + TypeScript starter. Includes marketing pages, authentication flows,
                dashboard, usage meters, API key management, team roles, billing, and audit logs.
              </span>
            </p>
            <div className="d-flex flex-wrap gap-3 mb-4">
              <Button variant="primary" size="lg" onClick={() => onNavigate('/app')}>
                <span>Open Dashboard</span>
              </Button>
              <Button variant="outline-secondary" size="lg" onClick={() => onNavigate('/pricing')}>
                <span>View Pricing</span>
              </Button>
            </div>
            <div className="d-flex align-items-center gap-3 text-body-secondary small">
              <span>&#10003; BooDoo React components</span>
              <span>&#10003; Dark mode built-in</span>
              <span>&#10003; 18+ ready pages</span>
            </div>
          </Col>
          <Col lg={6}>
            <Card className="p-1 shadow-sm overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
                alt="SaaS analytics dashboard preview"
                className="img-fluid rounded"
                style={{ width: '100%', height: '360px', objectFit: 'cover' }}
              />
            </Card>
          </Col>
        </Row>

        <div className="bg-body-tertiary border rounded-4 p-2 mt-5">
          <Row className="g-4 text-center align-items-center">
            <Col xs={6} md={3} className="border-md-end">
              <div className="d-inline-flex align-items-center gap-1 text-primary small fw-semibold text-uppercase mb-1">
                <i className="hi-shield-check" aria-hidden="true" />
                <span>Reliability</span>
              </div>
              <div className="display-6 fw-bold mb-1"><span>99.99%</span></div>
              <p className="text-body-secondary small mb-0"><span>Uptime SLA</span></p>
            </Col>
            <Col xs={6} md={3} className="border-md-end">
              <div className="d-inline-flex align-items-center gap-1 text-success small fw-semibold text-uppercase mb-1">
                <i className="hi-zap" aria-hidden="true" />
                <span>Speed</span>
              </div>
              <div className="display-6 fw-bold mb-1"><span>&lt; 50ms</span></div>
              <p className="text-body-secondary small mb-0"><span>Global Edge Latency</span></p>
            </Col>
            <Col xs={6} md={3} className="border-md-end">
              <div className="d-inline-flex align-items-center gap-1 text-info small fw-semibold text-uppercase mb-1">
                <i className="hi-layers" aria-hidden="true" />
                <span>Templates</span>
              </div>
              <div className="display-6 fw-bold mb-1"><span>18 Pages</span></div>
              <p className="text-body-secondary small mb-0"><span>Production-Ready</span></p>
            </Col>
            <Col xs={6} md={3}>
              <div className="d-inline-flex align-items-center gap-1 text-warning small fw-semibold text-uppercase mb-1">
                <i className="hi-feather" aria-hidden="true" />
                <span>Type Safety</span>
              </div>
              <div className="display-6 fw-bold mb-1"><span>100%</span></div>
              <p className="text-body-secondary small mb-0"><span>TypeScript Strict</span></p>
            </Col>
          </Row>
        </div>
      </section>

      {/* Feature Spotlight 1 */}
      <section className="py-4 mb-5">
        <Row className="align-items-center g-4">
          <Col md={6}>
            <Card className="p-1 shadow-sm overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80"
                alt="Real-time usage and quota analytics"
                className="img-fluid rounded"
                style={{ width: '100%', height: '300px', objectFit: 'cover' }}
              />
            </Card>
          </Col>
          <Col md={6}>
            <span className="badge bg-primary-subtle text-primary mb-2">
              <span>Observability &amp; Quotas</span>
            </span>
            <h2 className="fw-bold mb-3"><span>Real-time usage meters &amp; API key control</span></h2>
            <p className="text-body-secondary mb-3">
              <span>
                Monitor API requests, storage consumption, and active seats with clean progress indicators. Rotate
                production and staging keys with instant copy feedback.
              </span>
            </p>
            <ul className="list-unstyled d-flex flex-column gap-2 text-body-secondary small mb-0">
              <li><span>&#10003; Per-workspace quota alerts and soft-limit warnings</span></li>
              <li><span>&#10003; One-click key reveal, copy, and revocation</span></li>
              <li><span>&#10003; Exportable CSV usage reports</span></li>
            </ul>
          </Col>
        </Row>
      </section>

      {/* Feature Spotlight 2 */}
      <section className="py-4 mb-5">
        <Row className="align-items-center g-4 flex-md-row-reverse">
          <Col md={6}>
            <Card className="p-1 shadow-sm overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
                alt="Team collaboration and workspace roles"
                className="img-fluid rounded"
                style={{ width: '100%', height: '300px', objectFit: 'cover' }}
              />
            </Card>
          </Col>
          <Col md={6}>
            <span className="badge bg-primary-subtle text-primary mb-2"><span>Teams &amp; Security</span></span>
            <h2 className="fw-bold mb-3"><span>Built for multi-user workspaces</span></h2>
            <p className="text-body-secondary mb-3">
              <span>
                Invite teammates, assign granular roles, enforce two-factor authentication, and review every
                security event in a filterable audit log.
              </span>
            </p>
            <ul className="list-unstyled d-flex flex-column gap-2 text-body-secondary small mb-0">
              <li><span>&#10003; Role-based access control (Owner, Admin, Member)</span></li>
              <li><span>&#10003; Complete audit trail with actor and timestamp</span></li>
              <li><span>&#10003; Integrated billing, invoices, and plan upgrades</span></li>
            </ul>
          </Col>
        </Row>
      </section>

      {/* Capabilities Grid */}
      <section className="py-4 mb-5">
        <div className="text-center mb-4">
          <h2 className="fw-bold"><span>Everything you need to launch</span></h2>
          <p className="text-body-secondary">
            <span>Built with React, TypeScript, and BooDoo utility &amp; component primitives.</span>
          </p>
        </div>
        <Row className="g-4">
          {[
            { title: 'Usage & Quota Meters', desc: 'Track API requests, storage, and active seats with real-time progress indicators.' },
            { title: 'API Key Management', desc: 'Reveal, copy, and rotate production and staging API keys with built-in feedback.' },
            { title: 'Team & Audit Logs', desc: 'Manage workspace members, roles, billing invoices, and security audit trails.' },
            { title: 'Auth & Onboarding', desc: 'Includes login, signup, forgot password, OTP verification, and guided onboarding.' },
            { title: 'Billing & Invoices', desc: 'Pricing tiers, payment method management, and downloadable invoice history.' },
            { title: 'Theme & Accessibility', desc: 'Light/dark mode toggle, semantic markup, and CSS custom properties throughout.' },
          ].map((item) => (
            <Col md={4} key={item.title}>
              <Card className="p-3">
                <h3 className="h5 fw-semibold mb-2"><span>{item.title}</span></h3>
                <p className="text-body-secondary small mb-0"><span>{item.desc}</span></p>
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      {/* Testimonials */}
      <section className="py-4 mb-5">
        <div className="text-center mb-4">
          <h2 className="fw-bold"><span>Trusted by fast-moving teams</span></h2>
          <p className="text-body-secondary"><span>See how developers ship SaaS products faster with BooDoo.</span></p>
        </div>
        <Row className="g-4">
          {[
            {
              quote: '“We went from zero to a full customer dashboard, billing portal, and onboarding flow in a single afternoon.”',
              name: 'Elena Rostova',
              role: 'CTO, MetricFlow',
              avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
            },
            {
              quote: '“Clean React components and BooDoo tokens that look great out of the box with zero CSS guesswork.”',
              name: 'Marcus Chen',
              role: 'Founder, EdgePulse',
              avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
            },
            {
              quote: '“The audit log, team roles, and API key patterns saved us weeks of repetitive UI boilerplate.”',
              name: 'Priya Nair',
              role: 'VP Engineering, CloudVault',
              avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
            },
          ].map((t) => (
            <Col md={4} key={t.name}>
              <Card className="p-3 d-flex flex-column justify-content-between">
                <p className="text-body-secondary small mb-3"><span>{t.quote}</span></p>
                <div className="d-flex align-items-center gap-2">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="rounded-circle"
                    style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                  />
                  <div>
                    <div className="fw-semibold small"><span>{t.name}</span></div>
                    <div className="text-body-secondary small"><span>{t.role}</span></div>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      {/* Bottom CTA */}
      <Card className="p-2 text-center shadow-sm">
        <h2 className="fw-bold mb-2"><span>Ready to launch your SaaS?</span></h2>
        <p className="text-body-secondary mb-4">
          <span>Explore the live dashboard or create an account in seconds.</span>
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Button variant="primary" size="lg" onClick={() => onNavigate('/signup')}>
            <span>Get Started Free</span>
          </Button>
          <Button variant="outline-secondary" size="lg" onClick={() => onNavigate('/app')}>
            <span>Explore Dashboard</span>
          </Button>
        </div>
      </Card>
    </>
  );
};

export const PricingPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [yearly, setYearly] = useState(false);

  const plans = [
    {
      name: 'Starter',
      desc: 'For solo founders and side projects.',
      monthly: '$0',
      yearly: '$0',
      popular: false,
      cta: 'Start Free',
      ctaVariant: 'outline-primary' as const,
      features: ['Up to 3 projects', '100K API requests / mo', '1 team member', 'Community support'],
    },
    {
      name: 'Pro',
      desc: 'For growing SaaS teams in production.',
      monthly: '$49',
      yearly: '$39',
      popular: true,
      cta: 'Start 14-day Trial',
      ctaVariant: 'primary' as const,
      features: ['Unlimited projects', '2M API requests / mo', 'Up to 10 team members', 'Audit log & 2FA', 'Priority email support'],
    },
    {
      name: 'Enterprise',
      desc: 'For organizations with custom security needs.',
      monthly: '$199',
      yearly: '$159',
      popular: false,
      cta: 'Contact Sales',
      ctaVariant: 'outline-primary' as const,
      features: ['Unlimited everything', 'Custom SLA (99.99%)', 'SAML SSO & SCIM', 'Dedicated account manager', 'Custom data retention'],
    },
  ];

  return (
    <>
      <div className="text-center mb-5">
        <Badge variant="primary" pill className="px-2 py-1 mb-3">
          <span>Simple, Transparent Pricing</span>
        </Badge>
        <h1 className="display-5 fw-bold mb-3"><span>Choose the plan that fits your team</span></h1>
        <p className="lead text-body-secondary mb-4">
          <span>Start free, upgrade as you scale. Cancel anytime.</span>
        </p>

        <div className="d-inline-flex align-items-center gap-2 p-1 border rounded-pill bg-body-tertiary">
          <Button
            size="sm"
            variant={!yearly ? 'primary' : 'ghost'}
            className="rounded-pill"
            onClick={() => setYearly(false)}
          >
            Monthly
          </Button>
          <Button
            size="sm"
            variant={yearly ? 'primary' : 'ghost'}
            className="rounded-pill"
            onClick={() => setYearly(true)}
          >
            Yearly <Badge variant="success" pill className="ms-1">Save 20%</Badge>
          </Button>
        </div>
      </div>

      <Row className="g-4 align-items-stretch mb-5">
        {plans.map((plan) => (
          <Col lg={4} key={plan.name}>
            <Card className={`p-2 pricing-card${plan.popular ? ' pricing-card--popular' : ''}`}>
              {plan.popular && (
                <span className="pricing-card__badge bg-primary text-white">Most Popular</span>
              )}
              <h2 className="h4 fw-bold mb-1">{plan.name}</h2>
              <p className="text-body-secondary small mb-0">{plan.desc}</p>
              <div className="pricing-card__price">
                <span>{yearly ? plan.yearly : plan.monthly}</span>
                <span className="pricing-card__period">/ month</span>
              </div>
              <ul className="pricing-card__features">
                {plan.features.map((f) => (
                  <li key={f}>
                    <span className="pricing-check bg-primary-subtle text-primary">&#10003;</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.ctaVariant}
                className="w-100"
                onClick={() => onNavigate('/signup')}
              >
                {plan.cta}
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="p-2">
        <h3 className="h5 fw-bold mb-3">Frequently Asked Questions</h3>
        <Row className="g-3">
          <Col md={6}>
            <h4 className="h6 fw-semibold mb-1">Can I switch plans later?</h4>
            <p className="text-body-secondary small mb-0">
              Yes, you can upgrade or downgrade your workspace plan at any time from the Billing page.
            </p>
          </Col>
          <Col md={6}>
            <h4 className="h6 fw-semibold mb-1">What happens if I exceed my API quota?</h4>
            <p className="text-body-secondary small mb-0">
              We send soft-limit alerts at 80% and 100% usage so you never experience unexpected downtime.
            </p>
          </Col>
        </Row>
      </Card>
    </>
  );
};

export const ChangelogPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <>
      <div className="changelog-header mb-4">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
          <h1 className="display-6 fw-bold mb-0"><span>Changelog</span></h1>
          <div className="d-flex align-items-center gap-2">
            <Badge variant="primary" pill className="px-2 py-1"><span>Latest: v1.4.2</span></Badge>
            <Button
              variant="outline-secondary"
              size="sm"
              className="rounded-pill d-inline-flex align-items-center gap-1"
              onClick={() => onNavigate('/pricing')}
            >
              <span>View Plans</span>
            </Button>
          </div>
        </div>
        <p className="text-body-secondary mb-0">
          <span>
            All notable updates, new SaaS components, and platform improvements for{' '}
            <strong>BooDoo SaaS</strong> are documented here.
          </span>
        </p>
      </div>

      <ul className="timeline changelog-timeline mt-4">
        <li className="timeline-item">
          <div className="timeline-badge timeline-badge-primary">
            <i className="hi-heart" aria-hidden="true" />
          </div>
          <div className="timeline-content">
            <div className="timeline-header d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2 pb-2 border-bottom">
              <h2 className="h4 border-0 mb-0 fw-bold mt-0 d-inline-flex align-items-center gap-2">
                <span>v1.4.2</span>
                <span className="badge bg-primary-subtle text-primary fs-base"><span>Latest</span></span>
              </h2>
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

        <li className="timeline-item">
          <div className="timeline-badge timeline-badge-primary">
            <i className="hi-bolt" aria-hidden="true" />
          </div>
          <div className="timeline-content">
            <div className="timeline-header d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2 pb-2 border-bottom">
              <h2 className="h4 border-0 mb-0 fw-bold mt-0 d-inline-flex align-items-center gap-2">
                <span>v1.4.0</span>
              </h2>
              <span className="text-body-secondary small"><span>November 24, 2026</span></span>
            </div>
            <div className="timeline-body">
              <h3 className="h6 text-uppercase fw-bold text-primary d-flex align-items-center gap-1 mb-2">
                <span className="badge bg-primary-subtle text-primary"><span>Minor Release</span></span>
                <span>Workspace &amp; Audit Log</span>
              </h3>
              <p className="text-body-secondary">
                <span>Introduced workspace-level role permissions, audit logging, and project detail views.</span>
              </p>
              <h4 className="h6 fw-bold text-primary mt-3 mb-2"><span>Added</span></h4>
              <ul className="mb-0">
                <li><span>Audit log table with filtering by actor, action, and timestamp.</span></li>
                <li><span>Team invitation modal and role assignment controls.</span></li>
              </ul>
            </div>
          </div>
        </li>
      </ul>
    </>
  );
};

export const TermsPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto" style={{ maxWidth: '800px' }}>
      <h1 className="display-6 fw-bold mb-2">Terms of Service</h1>
      <p className="text-body-secondary mb-4">Last updated: December 1, 2026</p>

      <Card className="p-2 d-flex flex-column gap-3">
        <section>
          <h2 className="h5 fw-bold mb-2">1. Acceptance of Terms</h2>
          <p className="text-body-secondary small mb-0">
            By accessing or using BooDoo SaaS, you agree to be bound by these Terms of Service and all applicable
            laws and regulations.
          </p>
        </section>
        <section>
          <h2 className="h5 fw-bold mb-2">2. Workspace &amp; API Usage</h2>
          <p className="text-body-secondary small mb-0">
            You are responsible for safeguarding your workspace API keys and for all activities that occur under
            your account.
          </p>
        </section>
        <section>
          <h2 className="h5 fw-bold mb-2">3. Billing &amp; Cancellation</h2>
          <p className="text-body-secondary small mb-0">
            Paid plans are billed in advance on a monthly or annual basis. You may cancel at any time from your
            workspace billing settings.
          </p>
        </section>
        <div className="pt-2">
          <Button variant="outline-primary" size="sm" onClick={() => onNavigate('/')}>
            Back to Home
          </Button>
        </div>
      </Card>
    </div>
  );
};

export const NotFoundPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <section className="py-5 text-center mx-auto saas-max-w-md">
      <span className="badge bg-primary-subtle text-primary rounded-pill px-2 py-1 mb-3">
        <i className="hi-alert-circle me-0.5" aria-hidden="true" />
        <span>Error 404</span>
      </span>
      <h1 className="display-1 fw-bold mb-2">404</h1>
      <h2 className="h4 fw-semibold mb-2">Page not found</h2>
      <p className="text-body-secondary mb-4">
        Sorry, we couldn&rsquo;t find the page you&rsquo;re looking for. It may have been moved, renamed, or deleted.
      </p>
      <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
        <Button variant="primary" className="d-inline-flex align-items-center gap-1" onClick={() => onNavigate('/')}>
          <i className="hi-home" aria-hidden="true" />
          <span>Back to Home</span>
        </Button>
        <Button
          variant="outline-secondary"
          className="d-inline-flex align-items-center gap-1"
          onClick={() => onNavigate('/app')}
        >
          <i className="hi-plangrid" aria-hidden="true" />
          <span>Go to Dashboard</span>
        </Button>
      </div>

      <Card className="p-3 text-start">
        <p className="fw-semibold small text-body-secondary text-uppercase">Popular pages</p>
        <Row className="g-1">
          {[
            { route: '/pricing', icon: 'hi-credit-card', title: 'Pricing & Plans', desc: 'Compare tiers & quotas' },
            { route: '/changelog', icon: 'hi-history', title: 'Changelog', desc: 'Latest product updates' },
            { route: '/login', icon: 'hi-login', title: 'Sign In', desc: 'Access your workspace' },
            { route: '/signup', icon: 'hi-user-plus', title: 'Create Account', desc: 'Start your free trial' },
          ].map((item) => (
            <Col sm={6} key={item.route}>
              <a
                href={`${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                className="d-flex align-items-center justify-content-between gap-1 text-decoration-none text-body border rounded p-1"
              >
                <div className="d-flex align-items-center gap-2">
                  <span className="badge bg-primary-subtle text-primary p-1">
                    <i className={item.icon} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="fw-semibold small mb-0">{item.title}</p>
                    <span className="text-body-secondary saas-meta">{item.desc}</span>
                  </div>
                </div>
                <i className="hi-arrow-right text-body-secondary small" aria-hidden="true" />
              </a>
            </Col>
          ))}
        </Row>
      </Card>
    </section>
  );
};
