import React, { useEffect, useState } from 'react';
import { BoodooProvider } from 'boodoo/react';
import { AppShell } from './components/AppShell';
import { PublicLayout } from './components/PublicLayout';
import { ToastProvider } from './components/ToastContext';
import {
  ForgotPasswordPage,
  LoginPage,
  OnboardingPage,
  SignupPage,
  VerifyOtpPage,
} from './pages/AuthPages';
import {
  AuditLogPage,
  BillingPage,
  DashboardOverviewPage,
  ProjectDetailPage,
  ProjectsPage,
  TeamPage,
} from './pages/DashboardPages';
import {
  ChangelogPage,
  LandingPage,
  NotFoundPage,
  PricingPage,
  TermsPage,
} from './pages/MarketingPages';
import {
  SettingsNotificationsPage,
  SettingsProfilePage,
  SettingsSecurityPage,
} from './pages/SettingsPages';

function getPathname(): string {
  return window.location.pathname || '/';
}

export function App() {
  const [route, setRoute] = useState<string>(getPathname);

  useEffect(() => {
    const onPopState = () => setRoute(getPathname());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: string) => {
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    // Auth & Onboarding (no PublicLayout / AppShell)
    if (route === '/login') return <LoginPage onNavigate={navigate} />;
    if (route === '/signup') return <SignupPage onNavigate={navigate} />;
    if (route === '/forgot-password') return <ForgotPasswordPage onNavigate={navigate} />;
    if (route === '/verify-otp') return <VerifyOtpPage onNavigate={navigate} />;
    if (route === '/onboarding') return <OnboardingPage onNavigate={navigate} />;

    // App Routes (AppShell)
    if (route === '/app') {
      return (
        <AppShell currentRoute={route} onNavigate={navigate} title="Dashboard">
          <DashboardOverviewPage onNavigate={navigate} />
        </AppShell>
      );
    }
    if (route === '/app/projects') {
      return (
        <AppShell currentRoute={route} onNavigate={navigate} title="Projects">
          <ProjectsPage onNavigate={navigate} />
        </AppShell>
      );
    }
    if (route.startsWith('/app/projects/')) {
      const projectId = route.replace('/app/projects/', '');
      return (
        <AppShell currentRoute={route} onNavigate={navigate} title="Project Details">
          <ProjectDetailPage projectId={projectId} onNavigate={navigate} />
        </AppShell>
      );
    }
    if (route === '/app/team') {
      return (
        <AppShell currentRoute={route} onNavigate={navigate} title="Team">
          <TeamPage />
        </AppShell>
      );
    }
    if (route === '/app/billing') {
      return (
        <AppShell currentRoute={route} onNavigate={navigate} title="Billing & Plans">
          <BillingPage />
        </AppShell>
      );
    }
    if (route === '/app/audit-log') {
      return (
        <AppShell currentRoute={route} onNavigate={navigate} title="Audit Log">
          <AuditLogPage />
        </AppShell>
      );
    }
    if (route === '/app/settings/profile' || route === '/app/settings') {
      return (
        <AppShell currentRoute="/app/settings/profile" onNavigate={navigate} title="Settings">
          <SettingsProfilePage currentRoute="/app/settings/profile" onNavigate={navigate} />
        </AppShell>
      );
    }
    if (route === '/app/settings/security') {
      return (
        <AppShell currentRoute={route} onNavigate={navigate} title="Settings">
          <SettingsSecurityPage currentRoute={route} onNavigate={navigate} />
        </AppShell>
      );
    }
    if (route === '/app/settings/notifications') {
      return (
        <AppShell currentRoute={route} onNavigate={navigate} title="Settings">
          <SettingsNotificationsPage currentRoute={route} onNavigate={navigate} />
        </AppShell>
      );
    }

    // Marketing & Public Routes (PublicLayout)
    if (route === '/') {
      return (
        <PublicLayout currentRoute={route} onNavigate={navigate}>
          <LandingPage onNavigate={navigate} />
        </PublicLayout>
      );
    }
    if (route === '/pricing') {
      return (
        <PublicLayout currentRoute={route} onNavigate={navigate}>
          <PricingPage onNavigate={navigate} />
        </PublicLayout>
      );
    }
    if (route === '/changelog') {
      return (
        <PublicLayout currentRoute={route} onNavigate={navigate}>
          <ChangelogPage onNavigate={navigate} />
        </PublicLayout>
      );
    }
    if (route === '/terms') {
      return (
        <PublicLayout currentRoute={route} onNavigate={navigate}>
          <TermsPage onNavigate={navigate} />
        </PublicLayout>
      );
    }

    return (
      <PublicLayout currentRoute={route} onNavigate={navigate}>
        <NotFoundPage onNavigate={navigate} />
      </PublicLayout>
    );
  };

  return (
    <BoodooProvider>
      <ToastProvider>{renderContent()}</ToastProvider>
    </BoodooProvider>
  );
}

export default App;
