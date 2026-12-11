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
  { path: '/app', label: 'Dashboard' },
  { path: '/app/projects', label: 'Projects' },
  { path: '/app/team', label: 'Team' },
  { path: '/app/billing', label: 'Billing' },
  { path: '/app/audit-log', label: 'Audit Log' },
  { path: '/app/settings/profile', label: 'Profile Settings' },
  { path: '/app/settings/security', label: 'Security & API Keys' },
  { path: '/app/settings/notifications', label: 'Notifications' },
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
      <aside className="sidebar border-end p-2 d-none d-lg-flex flex-column" style={{ width: sidebarCollapsed ? '64px' : '230px', flexShrink: 0, transition: 'width 0.2s ease' }}>
        <div className="d-flex align-items-center justify-content-between mb-4">
          {!sidebarCollapsed && (
            <button type="button" className="btn btn-link text-decoration-none fw-bold fs-5 p-0" onClick={() => onNavigate('/')}>
              BooDoo SaaS
            </button>
          )}
          <div className="d-flex align-items-center gap-1">
            {!sidebarCollapsed && <Badge variant="primary">Pro</Badge>}
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {sidebarCollapsed ? '»' : '«'}
            </Button>
          </div>
        </div>
        <nav className="nav flex-column gap-1 flex-grow-1" aria-label="App navigation">
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.path;
            return (
              <button
                key={item.path}
                type="button"
                title={item.label}
                className={`nav-link border-0 bg-transparent rounded px-2 py-1 ${sidebarCollapsed ? 'text-center' : 'text-start'} ${active ? 'active fw-semibold bg-primary text-white' : 'text-body'}`}
                style={{ padding: '0.4rem 0.65rem' }}
                onClick={() => onNavigate(item.path)}
              >
                {sidebarCollapsed ? item.label.slice(0, 2).toUpperCase() : item.label}
              </button>
            );
          })}
        </nav>
        <div className="pt-3 border-top">
          <Button variant="outline-secondary" className="w-100" onClick={onLogout} title="Sign Out">
            {sidebarCollapsed ? 'Out' : 'Sign Out'}
          </Button>
        </div>
      </aside>

      <div className="flex-grow-1 d-flex flex-column min-w-0">
        <header className="navbar border-bottom px-4 py-2 d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <Button variant="outline-secondary" size="sm" className="d-lg-none" onClick={() => setMobileNavOpen((o) => !o)} aria-label="Toggle navigation">
              Menu
            </Button>
            <span className="fw-semibold d-lg-none">BooDoo SaaS</span>
            <span className="text-body-secondary small d-none d-md-inline">Workspace: Acme Corp</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Button variant="outline-secondary" size="sm" onClick={onToggleTheme}>
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </Button>

            <div className="notification-center">
              <Button
                variant="outline-secondary"
                size="sm"
                className="notification-center__trigger"
                onClick={() => setNotifOpen((o) => !o)}
              >
                <span>Alerts</span>
                {unreadCount > 0 && (
                  <span className="badge bg-danger rounded-pill notification-center__badge">{unreadCount}</span>
                )}
              </Button>
              {notifOpen && (
                <div className="notification-center__panel position-absolute end-0 mt-2" style={{ zIndex: 1050 }}>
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
                        <div>
                          <p className="mb-1 small">{n.title}</p>
                          <span className="text-body-secondary" style={{ fontSize: '0.75rem' }}>{n.time}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </header>

        {mobileNavOpen && (
          <nav className="d-lg-none border-bottom p-3 d-flex flex-column gap-1 bg-body" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  className={`nav-link text-start border-0 bg-transparent rounded px-3 py-2 ${active ? 'active fw-semibold bg-primary text-white' : 'text-body'}`}
                  onClick={() => {
                    onNavigate(item.path);
                    setMobileNavOpen(false);
                  }}
                >
                  {item.label}
                </button>
              );
            })}
            <Button variant="outline-secondary" size="sm" className="mt-2" onClick={onLogout}>
              Sign Out
            </Button>
          </nav>
        )}

        <main className="flex-grow-1 p-4">
          <div className="container-fluid">{children}</div>
        </main>
      </div>
    </div>
  );
}
