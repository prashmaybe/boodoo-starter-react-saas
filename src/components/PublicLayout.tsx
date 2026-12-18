import React, { useState } from 'react';
import { Button, Container } from 'boodoo/react';
import { useSaasTheme } from './useSaasTheme';

interface PublicLayoutProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  children: React.ReactNode;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ currentRoute, onNavigate, children }) => {
  const { theme, toggleTheme } = useSaasTheme();
  const [navOpen, setNavOpen] = useState(false);

  const go = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    setNavOpen(false);
    onNavigate(route);
  };

  return (
    <div className="bg-body min-vh-100 d-flex flex-column">
      <header className="navbar navbar-expand-lg border-bottom px-1 py-0.5">
        <Container className="d-flex flex-wrap align-items-center justify-content-between">
          <a
            href="/"
            onClick={(e) => go(e, '/')}
            className="navbar-brand fw-bold fs-2xl text-decoration-none"
          >
            <span>BooDoo SaaS</span>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="saasNavbar"
            aria-expanded={navOpen}
            aria-label="Toggle navigation"
            onClick={() => setNavOpen((v) => !v)}
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className={`collapse navbar-collapse${navOpen ? ' show' : ''}`} id="saasNavbar">
            <nav className="navbar-nav ms-auto align-items-lg-center gap-1 pt-2 pt-lg-0" aria-label="Primary">
              <a
                href="/pricing"
                onClick={(e) => go(e, '/pricing')}
                className={`nav-link${currentRoute === '/pricing' ? ' active fw-semibold' : ''}`}
              >
                <span>Pricing</span>
              </a>
              <a
                href="/changelog"
                onClick={(e) => go(e, '/changelog')}
                className={`nav-link${currentRoute === '/changelog' ? ' active fw-semibold' : ''}`}
              >
                <span>Changelog</span>
              </a>
              <Button
                type="button"
                variant="outline-secondary"
                size="sm"
                className="d-inline-flex align-items-center gap-0.5"
                onClick={toggleTheme}
                title={`Switch to ${theme === 'dark' ? 'Light Mode' : 'Dark Mode'}`}
                aria-pressed={theme === 'dark'}
              >
                <i className={theme === 'dark' ? 'hi-sun' : 'hi-moon'} aria-hidden="true" />
                <span className="saas-theme-label">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </Button>
              <a
                href="/login"
                onClick={(e) => go(e, '/login')}
                className="btn btn-outline-primary btn-sm"
              >
                <span>Sign In</span>
              </a>
              <a
                href="/app"
                onClick={(e) => go(e, '/app')}
                className="btn btn-primary btn-sm"
              >
                <span>Dashboard</span>
              </a>
            </nav>
          </div>
        </Container>
      </header>

      <main className="container py-5 flex-grow-1">{children}</main>

      <footer className="border-top py-1">
        <Container className="d-flex flex-wrap justify-content-between align-items-center gap-1">
          <span className="text-body-secondary small">&copy; 2026 BooDoo SaaS. All rights reserved.</span>
          <div className="d-flex gap-1 small">
            <a href="/terms" onClick={(e) => go(e, '/terms')} className="text-decoration-none text-body-secondary">
              Terms
            </a>
            <a href="/404" onClick={(e) => go(e, '/404')} className="text-decoration-none text-body-secondary">
              404
            </a>
            <a href="/login" onClick={(e) => go(e, '/login')} className="text-decoration-none text-body-secondary">
              Sign In
            </a>
            <a href="/app" onClick={(e) => go(e, '/app')} className="text-decoration-none text-body-secondary">
              Dashboard
            </a>
          </div>
        </Container>
      </footer>
    </div>
  );
};
