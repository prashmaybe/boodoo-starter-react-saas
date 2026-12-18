import React, { useState } from 'react';
import { Button, Sidebar } from 'boodoo/react';
import { useSaasTheme } from './useSaasTheme';
import { INITIAL_NOTIFICATIONS, NotificationItem } from '../data/mockSaaS';
import { useToast } from './ToastContext';

interface AppShellProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  title?: string;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { route: '/app', label: 'Dashboard', icon: 'hi-plangrid' },
  { route: '/app/projects', label: 'Projects', icon: 'hi-folder' },
  { route: '/app/team', label: 'Team', icon: 'hi-users' },
  { route: '/app/billing', label: 'Billing', icon: 'hi-credit-card' },
  { route: '/app/audit-log', label: 'Audit Log', icon: 'hi-history' },
  { route: '/app/settings/profile', label: 'Settings', icon: 'hi-settings' },
];

export const AppShell: React.FC<AppShellProps> = ({ currentRoute, onNavigate, children }) => {
  const { theme, toggleTheme } = useSaasTheme();
  const { showToast } = useToast();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const isActive = (route: string) => {
    if (route === '/app') return currentRoute === '/app';
    if (route === '/app/settings/profile') return currentRoute.startsWith('/app/settings');
    if (route === '/app/projects') return currentRoute.startsWith('/app/projects');
    return currentRoute === route;
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('All notifications marked as read');
  };

  const makeItems = (closeMobile: boolean) =>
    NAV_ITEMS.map((item) => ({
      ...item,
      href: item.route,
      active: isActive(item.route),
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        if (closeMobile) setMobileOpen(false);
        onNavigate(item.route);
      },
    }));

  const makeFooterItems = (closeMobile: boolean) => [
    {
      label: 'Visit Website',
      href: '/',
      icon: 'hi-globe',
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        if (closeMobile) setMobileOpen(false);
        onNavigate('/');
      },
    },
    {
      label: 'Sign Out',
      href: '/login',
      icon: 'hi-logout',
      onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        if (closeMobile) setMobileOpen(false);
        onNavigate('/login');
      },
    },
  ];

  return (
    <div className="d-flex min-vh-100 bg-body">
      {/* Desktop Sidebar (from boodoo/react) */}
      <Sidebar
        brand="BooDoo SaaS"
        brandHref="/"
        onBrandClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
          e.preventDefault();
          onNavigate('/');
        }}
        badge="Pro"
        collapsed={collapsed}
        items={makeItems(false)}
        footerItems={makeFooterItems(false)}
        className="px-0.5 py-1"
      />

      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column min-w-0">
        <header className="navbar border-bottom px-2 py-0.5 d-flex align-items-center justify-content-between sticky-top">
          <div className="d-flex align-items-center gap-2">
            <Button
              type="button"
              variant="outline-secondary"
              size="sm"
              className="d-none d-lg-inline-flex align-items-center justify-content-center"
              onClick={() => setCollapsed((c) => !c)}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!collapsed}
              aria-label="Toggle sidebar"
            >
              <i className="hi-menu" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline-secondary"
              size="sm"
              className="d-lg-none d-inline-flex align-items-center gap-1"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-sidebar"
              aria-label="Toggle navigation"
            >
              <i className="hi-menu" aria-hidden="true" />
              <span>Menu</span>
            </Button>
            <span className="text-body-secondary small">Workspace: Acme Corp</span>
          </div>

          <div className="d-flex align-items-center gap-2 position-relative">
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

            {/* Notification Center */}
            <div className="notification-center position-relative">
              <Button
                type="button"
                variant="outline-secondary"
                size="sm"
                className="d-inline-flex align-items-center gap-0.5 position-relative"
                onClick={() => setNotifOpen((o) => !o)}
                aria-label="Alerts"
              >
                <i className="hi-bell1" aria-hidden="true" />
                <span>Alerts</span>
                {unreadCount > 0 && (
                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                    style={{ fontSize: '0.65rem' }}
                  >
                    {unreadCount}
                  </span>
                )}
              </Button>

              {notifOpen && (
                <div
                  className="notification-center__panel card shadow-lg position-absolute end-0 mt-2 p-3"
                  style={{ width: '320px', zIndex: 1060 }}
                >
                  <div className="d-flex justify-content-between align-items-center pb-2 mb-2 border-bottom">
                    <span className="fw-semibold small">Notifications</span>
                    <button
                      type="button"
                      className="btn btn-link btn-sm p-0 text-decoration-none"
                      onClick={markAllRead}
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="d-flex flex-column gap-2">
                    {notifications.map((n) => (
                      <div key={n.id} className={`p-2 rounded ${n.unread ? 'bg-body-tertiary' : ''}`}>
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="fw-semibold small">{n.title}</span>
                          <span className="text-body-secondary" style={{ fontSize: '0.7rem' }}>
                            {n.time}
                          </span>
                        </div>
                        <p className="text-body-secondary small mb-0">{n.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Mobile Sidebar */}
        {mobileOpen && (
          <nav
            id="mobile-sidebar"
            className="d-lg-none border-bottom p-3 bg-body"
            aria-label="Mobile navigation"
          >
            <div className="d-flex flex-column gap-1">
              {makeItems(true).map((item) => (
                <a
                  key={item.route}
                  href={item.href}
                  onClick={item.onClick}
                  className={`sidebar-link rounded px-2 py-2 d-flex align-items-center gap-2 text-decoration-none${item.active ? ' active fw-semibold' : ''
                    }`}
                >
                  <i className={`${item.icon} sidebar-icon`} aria-hidden="true" />
                  <span className="sidebar-text">{item.label}</span>
                </a>
              ))}
              {makeFooterItems(true).map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={item.onClick}
                  className="sidebar-link rounded px-2 py-2 d-flex align-items-center gap-2 text-decoration-none"
                >
                  <i className={`${item.icon} sidebar-icon`} aria-hidden="true" />
                  <span className="sidebar-text">{item.label}</span>
                </a>
              ))}
            </div>
          </nav>
        )}

        <main className="p-3 p-md-4 flex-grow-1">{children}</main>
      </div>
    </div>
  );
};
