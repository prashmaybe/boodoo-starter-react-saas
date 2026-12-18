import React, { useEffect, useState } from 'react';
import { BoodooProvider } from 'boodoo/react';
import { INITIAL_NOTIFICATIONS, type NotificationItem } from './data/mockSaaS';
import { AppShell } from './components/AppShell';
import { LandingPage, PricingPage, ChangelogPage, TermsPage } from './pages/MarketingPages';
import { LoginPage, SignupPage, ForgotPasswordPage, VerifyOtpPage, OnboardingPage } from './pages/AuthPages';
import { DashboardPage, ProjectsPage, ProjectDetailPage, TeamPage, BillingPage } from './pages/DashboardPages';
import { ProfileSettingsPage, SecuritySettingsPage, NotificationSettingsPage, AuditLogPage, NotFoundPage } from './pages/SettingsPages';

export default function App() {
  const [path, setPath] = useState<string>(() => window.location.hash.replace(/^#/, '') || '/');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const navigate = (next: string) => {
    window.location.hash = next;
    setPath(next);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const onHash = () => setPath(window.location.hash.replace(/^#/, '') || '/');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-boodoo-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));

  const renderRoute = () => {
    if (path === '/') return <LandingPage onNavigate={navigate} theme={theme} onToggleTheme={toggleTheme} />;
    if (path === '/pricing') return <PricingPage onNavigate={navigate} theme={theme} onToggleTheme={toggleTheme} />;
    if (path === '/changelog') return <ChangelogPage onNavigate={navigate} theme={theme} onToggleTheme={toggleTheme} />;
    if (path === '/terms') return <TermsPage onNavigate={navigate} theme={theme} onToggleTheme={toggleTheme} />;
    if (path === '/login') return <LoginPage onNavigate={navigate} onLogin={() => {}} />;
    if (path === '/signup') return <SignupPage onNavigate={navigate} onLogin={() => {}} />;
    if (path === '/forgot-password') return <ForgotPasswordPage onNavigate={navigate} />;
    if (path === '/verify-otp') return <VerifyOtpPage onNavigate={navigate} />;
    if (path === '/onboarding') return <OnboardingPage onNavigate={navigate} />;

    if (path.startsWith('/app')) {
      let inner: React.ReactNode = <NotFoundPage onNavigate={navigate} />;
      if (path === '/app') inner = <DashboardPage onNavigate={navigate} />;
      else if (path === '/app/projects') inner = <ProjectsPage onNavigate={navigate} />;
      else if (path.startsWith('/app/projects/')) inner = <ProjectDetailPage projectId={path.replace('/app/projects/', '')} onNavigate={navigate} />;
      else if (path === '/app/team') inner = <TeamPage />;
      else if (path === '/app/billing') inner = <BillingPage />;
      else if (path === '/app/settings/profile') inner = <ProfileSettingsPage />;
      else if (path === '/app/settings/security') inner = <SecuritySettingsPage />;
      else if (path === '/app/settings/notifications') inner = <NotificationSettingsPage />;
      else if (path === '/app/audit-log') inner = <AuditLogPage />;

      return (
        <AppShell
          currentPath={path}
          onNavigate={navigate}
          theme={theme}
          onToggleTheme={toggleTheme}
          notifications={notifications}
          onMarkAllRead={markAllRead}
          onLogout={() => navigate('/login')}
        >
          {inner}
        </AppShell>
      );
    }

    return <NotFoundPage onNavigate={navigate} />;
  };

  return <BoodooProvider>{renderRoute()}</BoodooProvider>;
}
