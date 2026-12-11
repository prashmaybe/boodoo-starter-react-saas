import React, { useState } from 'react';
import { Button, Badge, Card } from 'boodoo/react';
import { AUDIT_LOGS } from '../data/mockSaaS';

export function ProfileSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [fullName, setFullName] = useState(() => localStorage.getItem('saas_profile_name') || 'Aarav Sharma');
  const [email, setEmail] = useState(() => localStorage.getItem('saas_profile_email') || 'aarav@acme.io');
  const [timezone, setTimezone] = useState(() => localStorage.getItem('saas_profile_tz') || 'Asia/Kolkata');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('saas_profile_name', fullName);
    localStorage.setItem('saas_profile_email', email);
    localStorage.setItem('saas_profile_tz', timezone);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="d-flex flex-column gap-4 w-100">
      <h1 className="h3 fw-bold mb-0">Profile Settings</h1>
      {saved && (
        <div className="alert alert-success mb-0" role="alert">
          <span>Profile updated successfully.</span>
        </div>
      )}
      <Card className="p-1">
        <form onSubmit={handleSave} className="d-flex flex-column gap-3">
          <div>
            <label htmlFor="profile-name" className="form-label">Full Name</label>
            <input id="profile-name" name="fullName" type="text" className="form-control" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          </div>
          <div>
            <label htmlFor="profile-email" className="form-label">Email Address</label>
            <input id="profile-email" name="email" type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label htmlFor="profile-tz" className="form-label">Timezone</label>
            <select id="profile-tz" name="timezone" className="form-select" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
              <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
              <option value="UTC">UTC</option>
              <option value="America/New_York">America/New_York (EST)</option>
            </select>
          </div>
          <div>
            <Button type="submit" variant="primary">Save Changes</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

export function SecuritySettingsPage() {
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const apiKey = 'bd_live_9f8e7d6c5b4a3210';

  const handleCopy = () => {
    navigator.clipboard?.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="d-flex flex-column gap-4 w-100">
      <h1 className="h3 fw-bold mb-0">Security & API Keys</h1>
      <Card className="p-1">
        <h2 className="h5 fw-semibold mb-2">Production API Key</h2>
        <p className="text-body-secondary small mb-3">Use this key to authenticate server-side requests.</p>
        <div className="api-key-field">
          <label htmlFor="prod-api-key" className="visually-hidden">Production API Key</label>
          <input id="prod-api-key" name="apiKey" type={showKey ? 'text' : 'password'} className="api-key-field__input" readOnly value={apiKey} />
          <div className="api-key-field__actions">
            <Button variant="outline-secondary" size="sm" onClick={() => setShowKey((s) => !s)}>
              {showKey ? 'Hide' : 'Show'}
            </Button>
            <Button variant="primary" size="sm" onClick={handleCopy}>
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function NotificationSettingsPage() {
  return (
    <div className="d-flex flex-column gap-4 w-100">
      <h1 className="h3 fw-bold mb-0">Notification Preferences</h1>
      <Card className="p-4 d-flex flex-column gap-3">
        {[
          { id: 'notif-billing', label: 'Billing & invoice alerts', defaultChecked: true },
          { id: 'notif-security', label: 'Security & API key activity', defaultChecked: true },
          { id: 'notif-digest', label: 'Weekly workspace digest', defaultChecked: false },
        ].map((item) => (
          <div key={item.id} className="form-check form-switch">
            <input id={item.id} name={item.id} type="checkbox" className="form-check-input" defaultChecked={item.defaultChecked} />
            <label htmlFor={item.id} className="form-check-label">{item.label}</label>
          </div>
        ))}
      </Card>
    </div>
  );
}

export function AuditLogPage() {
  return (
    <div className="d-flex flex-column gap-4">
      <h1 className="h3 fw-bold mb-0">Audit Log</h1>
      <Card className="p-1">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Actor</th>
                <th>Action</th>
                <th>Resource</th>
                <th>IP</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {AUDIT_LOGS.map((log) => (
                <tr key={log.id}>
                  <td className="fw-semibold">{log.actor}</td>
                  <td><Badge variant="secondary">{log.action}</Badge></td>
                  <td className="font-monospace small">{log.resource}</td>
                  <td className="text-body-secondary small">{log.ip}</td>
                  <td className="text-body-secondary small">{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function NotFoundPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-body p-4">
      <Card className="p-5 text-center" style={{ maxWidth: '460px' }}>
        <h1 className="display-4 fw-bold mb-2">404</h1>
        <p className="text-body-secondary mb-4">The page you are looking for does not exist.</p>
        <Button variant="primary" onClick={() => onNavigate('/')}>Go Home</Button>
      </Card>
    </div>
  );
}
