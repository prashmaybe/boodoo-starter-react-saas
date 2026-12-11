import React, { useState } from 'react';
import { Button, Badge, Card } from 'boodoo/react';
import { PLANS } from '../data/mockSaaS';

interface MarketingProps {
  onNavigate: (path: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

function PublicNavbar({ onNavigate, theme, onToggleTheme }: MarketingProps) {
  return (
    <header className="navbar border-bottom px-4 py-3">
      <div className="container d-flex align-items-center justify-content-between">
        <button type="button" className="btn btn-link text-decoration-none fw-bold fs-4 p-0" onClick={() => onNavigate('/')}>
          BooDoo SaaS
        </button>
        <nav className="d-flex align-items-center gap-3" aria-label="Public navigation">
          <button type="button" className="btn btn-link text-decoration-none text-body" onClick={() => onNavigate('/pricing')}>
            Pricing
          </button>
          <button type="button" className="btn btn-link text-decoration-none text-body" onClick={() => onNavigate('/changelog')}>
            Changelog
          </button>
          <Button variant="outline-secondary" size="sm" onClick={onToggleTheme}>
            {theme === 'dark' ? 'Light' : 'Dark'}
          </Button>
          <Button variant="outline-primary" size="sm" onClick={() => onNavigate('/login')}>
            Sign In
          </Button>
          <Button variant="primary" size="sm" onClick={() => onNavigate('/signup')}>
            Get Started
          </Button>
        </nav>
      </div>
    </header>
  );
}

export function LandingPage(props: MarketingProps) {
  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicNavbar {...props} />
      <main className="flex-grow-1">
        <section className="py-5 text-center border-bottom">
          <div className="container py-4">
            <Badge variant="primary" className="mb-3">v1.4.2 SaaS Starter</Badge>
            <h1 className="display-4 fw-bold mb-3">Ship your SaaS product in days, not months</h1>
            <p className="lead text-body-secondary mx-auto mb-4" style={{ maxWidth: '640px' }}>
              Complete authentication, team management, billing, analytics, and API keys built with Boodoo Framework. Zero runtime bloat, full dark mode.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Button variant="primary" size="lg" onClick={() => props.onNavigate('/app')}>
                Open Live Dashboard
              </Button>
              <Button variant="outline-secondary" size="lg" onClick={() => props.onNavigate('/pricing')}>
                View Pricing
              </Button>
            </div>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <h2 className="h3 fw-bold text-center mb-4">Everything included out of the box</h2>
            <div className="row g-4">
              {[
                { title: 'Auth & Onboarding', desc: 'Login, signup, password reset, 2FA OTP, and multi-step workspace onboarding.' },
                { title: 'Team & RBAC', desc: 'Invite members, manage roles, and track seat usage with real-time quotas.' },
                { title: 'Billing & API Keys', desc: 'Subscription tiers, invoice history, usage meters, and masked API key fields.' },
              ].map((feat) => (
                <div key={feat.title} className="col-md-4">
                  <Card className="h-100 p-4">
                    <h3 className="h5 fw-semibold mb-2">{feat.title}</h3>
                    <p className="text-body-secondary mb-0">{feat.desc}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export function PricingPage(props: MarketingProps) {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicNavbar {...props} />
      <main className="container py-5">
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold mb-2">Simple, transparent pricing</h1>
          <p className="text-body-secondary mb-4">Start free, upgrade as your team scales.</p>
          <div className="d-inline-flex align-items-center gap-2">
            <Button variant={!annual ? 'primary' : 'outline-secondary'} size="sm" onClick={() => setAnnual(false)}>
              Monthly
            </Button>
            <Button variant={annual ? 'primary' : 'outline-secondary'} size="sm" onClick={() => setAnnual(true)}>
              Annual (Save 20%)
            </Button>
          </div>
        </div>

        <div className="row g-4">
          {PLANS.map((plan) => (
            <div key={plan.id} className="col-md-4">
              <div className={`pricing-card h-100 ${plan.popular ? 'pricing-card--popular' : ''}`}>
                {plan.popular && <span className="badge bg-primary pricing-card__badge">Most Popular</span>}
                <div className="pricing-card__header">
                  <h2 className="h5 fw-bold mb-1">{plan.name}</h2>
                  <p className="text-body-secondary small mb-0">{plan.description}</p>
                </div>
                <div className="pricing-card__price">
                  <span>${annual ? plan.annualPrice : plan.monthlyPrice}</span>
                  <span className="pricing-card__period">/month</span>
                </div>
                <ul className="pricing-card__features">
                  {plan.features.map((f) => (
                    <li key={f}>
                      <span>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.popular ? 'primary' : 'outline-primary'}
                  className="w-100"
                  onClick={() => props.onNavigate('/signup')}
                >
                  Get Started
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export function ChangelogPage(props: MarketingProps) {
  const releases = [
    { version: 'v1.4.2', date: 'Dec 11, 2026', title: 'SaaS Components & Starter Kits', notes: 'Added PricingCard, UsageMeter, ApiKeyField, NotificationCenter, and AvatarGroup.' },
    { version: 'v1.4.0', date: 'Nov 20, 2026', title: 'TimePicker, Sortable & OKLCH Tokens', notes: 'Introduced native TimePicker, drag-and-drop Sortable, and OKLCH color scales.' },
  ];

  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <PublicNavbar {...props} />
      <main className="container py-5" style={{ maxWidth: '760px' }}>
        <h1 className="display-6 fw-bold mb-4">Changelog</h1>
        <div className="d-flex flex-column gap-4">
          {releases.map((rel) => (
            <Card key={rel.version} className="p-4">
              <div className="d-flex align-items-center gap-2 mb-2">
                <Badge variant="primary">{rel.version}</Badge>
                <span className="text-body-secondary small">{rel.date}</span>
              </div>
              <h2 className="h5 fw-semibold mb-2">{rel.title}</h2>
              <p className="text-body-secondary mb-0">{rel.notes}</p>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
