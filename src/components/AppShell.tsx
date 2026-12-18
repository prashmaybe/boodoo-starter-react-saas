import React, { useState } from 'react';
import { Button, Badge } from 'boodoo/react';
import type { NotificationItem } from '../data/mockSaaS';

interface AppShellProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { path: '/app', label: 'Dashboard', icon: 'hi-home' },
  { path: '/app/projects', label: 'Projects', icon: 'hi-folder' },
  { path: '/app/team', label: 'Team', icon: 'hi-users' },
  { path: '/app/billing', label: 'Billing', icon: 'hi-credit-card' },
  { path: '/app/audit-log', label: 'Audit Log', icon: 'hi-file-text' },
  { path: '/app/settings/profile', label: 'Profile Settings', icon: 'hi-user' },
  { path: '/app/settings/security', label: 'Security & API Keys', icon: 'hi-shield-check' },
  { path: '/app/settings/notifications', label: 'Notifications', icon: 'hi-bell' },
];

export function AppShell({
  currentPath,
  onNavigate,
  theme,
  onToggleTheme,
  notifications,
  onMarkAllRead,
  onLogout,
  children,
}: AppShellProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="d-flex min-vh-100 w-100 bg-body">
      <aside className={`sidebar border-end p-3 d-none d-lg-flex flex-column ${sidebarCollapsed ? 'sidebar--collapsed' : ''}`}>
        <div className="d-flex align-items-center justify-content-between mb-4">
          {!sidebarCollapsed && (
            <a
              href="#/"
              className="text-decoration-none fw-bold fs-5 sidebar__brand-text"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              <span>BooDoo SaaS</span>
            </a>
          )}
          <div className="d-flex align-items-center gap-1">
            {!sidebarCollapsed && <Badge variant="primary" className="sidebar__badge">Pro</Badge>}
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary border-0 text-white"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <i className={sidebarCollapsed ? 'hi-chevron-right' : 'hi-chevron-left'} aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav className="nav flex-column gap-1 flex-grow-1" aria-label="App navigation">
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.path || (item.path === '/app/projects' && currentPath.startsWith('/app/projects/'));
            return (
              <button
                key={item.path}
                type="button"
                title={item.label}
                className={`nav-link border-0 bg-transparent rounded px-3 py-2 d-flex align-items-center gap-2 text-start ${active ? 'active fw-semibold' : ''}`}
                onClick={() => onNavigate(item.path)}
              >
                <i className={`${item.icon} sidebar__icon`} aria-hidden="true" />
                <span className="sidebar__label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-3 border-top border-secondary">
          <button
            type="button"
            className="btn btn-outline-light btn-sm w-100 d-flex align-items-center justify-content-center gap-2"
            onClick={onLogout}
            title="Sign Out"
          >
            <i className="hi-log-out" aria-hidden="true" />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      <div className="flex-grow-1 d-flex flex-column min-w-0">
        <header className="navbar border-bottom px-4 py-2 d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <Button
              variant="outline-secondary"
              size="sm"
              className="d-lg-none"
              onClick={() => setMobileNavOpen((o) => !o)}
              aria-label="Toggle navigation"
            >
              <i className="hi-menu" aria-hidden="true" />
            </Button>
            <span className="fw-semibold d-lg-none">BooDoo SaaS</span>
            <span className="text-body-secondary small d-none d-md-inline">Workspace: Acme Corp</span>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-1"
              onClick={onToggleTheme}
              title={`Switch to ${theme === 'dark' ? 'Light Mode' : 'Dark Mode'}`}
              aria-pressed={theme === 'dark'}
            >
              <i className={theme === 'dark' ? 'hi-sun' : 'hi-moon'} aria-hidden="true" />
              <span className="saas-theme-label d-none d-sm-inline">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            <div className="notification-center position-relative">
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={() => setNotifOpen((o) => !o)}
                aria-label="Notifications"
              >
                <i className="hi-bell" aria-hidden="true" />
                {unreadCount > 0 && <Badge variant="danger" className="ms-1">{unreadCount}</Badge>}
              </Button>
              {notifOpen && (
                <div className="notification-center__panel position-absolute end-0 mt-2 saas-z-dropdown">
                  <div className="notification-center__header">
                    <span className="fw-semibold small">Notifications</span>
                    <button
                      type="button"
                      className="btn btn-link btn-sm p-0 text-decoration-none"
                      onClick={onMarkAllRead}
                    >
                      Mark all read
                    </button>
                  </div>
                  <ul className="notification-center__list">
                    {notifications.map((n) => (
                      <li
                        key={n.id}
                        className={`notification-center__item ${n.unread ? 'notification-center__item--unread' : ''}`}
                      >
                        <div className="small fw-semibold">{n.title}</div>
                        <div className="saas-meta text-body-secondary">{n.time}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </header>

        {mobileNavOpen && (
          <div id="mobile-sidebar" className="d-lg-none p-3 border-bottom">
            <nav className="nav flex-column gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => {
                const active = currentPath === item.path;
                return (
                  <button
                    key={item.path}
                    type="button"
                    className={`sidebar-link btn btn-link text-start text-decoration-none px-3 py-2 rounded d-flex align-items-center gap-2 ${active ? 'active fw-semibold' : ''}`}
                    onClick={() => {
                      onNavigate(item.path);
                      setMobileNavOpen(false);
                    }}
                  >
                    <i className={item.icon} aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                className="btn btn-outline-light btn-sm mt-2"
                onClick={() => {
                  setMobileNavOpen(false);
                  onLogout();
                }}
              >
                Sign Out
              </button>
            </nav>
          </div>
        )}

        <main className="p-4 flex-grow-1">{children}</main>
      </div>
    </div>
  );
}
