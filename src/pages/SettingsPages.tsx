import React, { useState } from 'react';
import { Avatar, Badge, Button, Card, Col, Input, Row, Switch } from 'boodoo/react';
import { useToast } from '../components/ToastContext';

interface SettingsPageProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

const SettingsTabs: React.FC<SettingsPageProps> = ({ currentRoute, onNavigate }) => {
  const tabs = [
    { route: '/app/settings/profile', label: 'Profile' },
    { route: '/app/settings/security', label: 'Security' },
    { route: '/app/settings/notifications', label: 'Notifications' },
  ];

  return (
    <ul className="nav nav-tabs mb-4">
      {tabs.map((t) => (
        <li className="nav-item" key={t.route}>
          <a
            href={`${t.route}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(t.route);
            }}
            className={`nav-link${currentRoute === t.route ? ' active fw-semibold' : ''}`}
          >
            {t.label}
          </a>
        </li>
      ))}
    </ul>
  );
};

export const SettingsProfilePage: React.FC<SettingsPageProps> = (props) => {
  const { showToast } = useToast();
  const [name, setName] = useState('Elena Rostova');
  const [email, setEmail] = useState('elena@boodoo.dev');
  const [roleTitle, setRoleTitle] = useState('CTO & Co-founder');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Profile settings saved');
  };

  return (
    <div style={{ maxWidth: '720px' }}>
      <SettingsTabs {...props} />
      <Card className="p-2">
        <div className="d-flex align-items-center gap-3 mb-4">
          <Avatar
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
            alt="Elena Rostova"
            size="lg"
          />
          <div>
            <h2 className="h6 fw-bold mb-1">Profile Photo</h2>
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => showToast('Avatar upload dialog opened')}
            >
              Change Photo
            </Button>
          </div>
        </div>

        <form onSubmit={handleSave} className="d-flex flex-column gap-3">
          <Row className="g-3">
            <Col md={6}>
              <label className="form-label small fw-semibold" htmlFor="prof-name">Full Name</label>
              <Input id="prof-name" value={name} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setName(e.target.value)} />
            </Col>
            <Col md={6}>
              <label className="form-label small fw-semibold" htmlFor="prof-email">Email</label>
              <Input id="prof-email" type="email" value={email} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setEmail(e.target.value)} />
            </Col>
          </Row>
          <div>
            <label className="form-label small fw-semibold" htmlFor="prof-role">Job Title</label>
            <Input id="prof-role" value={roleTitle} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setRoleTitle(e.target.value)} />
          </div>
          <div>
            <Button type="submit" variant="primary">Save Changes</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export const SettingsSecurityPage: React.FC<SettingsPageProps> = (props) => {
  const { showToast } = useToast();
  const [twoFactor, setTwoFactor] = useState(true);

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Password updated');
  };

  return (
    <div style={{ maxWidth: '720px' }}>
      <SettingsTabs {...props} />
      <div className="d-flex flex-column gap-2">
        <Card className="p-2">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <h2 className="h6 fw-bold mb-0">Two-Factor Authentication (2FA)</h2>
                <Badge variant={twoFactor ? 'success' : 'secondary'} pill>
                  {twoFactor ? 'Enabled' : 'Disabled'}
                </Badge>
              </div>
              <p className="text-body-secondary small mb-0">
                Require an authenticator app code when signing in.
              </p>
            </div>
            <Switch
              checked={twoFactor}
              onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => {
                setTwoFactor(e.target.checked);
                showToast(e.target.checked ? '2FA enabled' : '2FA disabled');
              }}
            />
          </div>
        </Card>

        <Card className="p-2">
          <h2 className="h6 fw-bold mb-3">Change Password</h2>
          <form onSubmit={handlePasswordSave} className="d-flex flex-column gap-3">
            <div>
              <label className="form-label small fw-semibold" htmlFor="sec-curr">Current Password</label>
              <Input id="sec-curr" type="password" placeholder="••••••••" required />
            </div>
            <div>
              <label className="form-label small fw-semibold" htmlFor="sec-new">New Password</label>
              <Input id="sec-new" type="password" placeholder="At least 8 characters" required />
            </div>
            <div>
              <Button type="submit" variant="primary">Update Password</Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export const SettingsNotificationsPage: React.FC<SettingsPageProps> = (props) => {
  const { showToast } = useToast();
  const [quotaAlerts, setQuotaAlerts] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  return (
    <div style={{ maxWidth: '720px' }}>
      <SettingsTabs {...props} />
      <Card className="p-2 d-flex flex-column gap-3">
        <div className="d-flex justify-content-between align-items-center py-2 border-bottom">
          <div>
            <div className="fw-semibold small">API Quota Alerts</div>
            <div className="text-body-secondary small">Notify when workspace usage reaches 80% or 100%.</div>
          </div>
          <Switch checked={quotaAlerts} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setQuotaAlerts(e.target.checked)} />
        </div>
        <div className="d-flex justify-content-between align-items-center py-2 border-bottom">
          <div>
            <div className="fw-semibold small">Security &amp; Audit Alerts</div>
            <div className="text-body-secondary small">Email alerts for API key rotations and new logins.</div>
          </div>
          <Switch checked={securityAlerts} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setSecurityAlerts(e.target.checked)} />
        </div>
        <div className="d-flex justify-content-between align-items-center py-2">
          <div>
            <div className="fw-semibold small">Weekly Analytics Digest</div>
            <div className="text-body-secondary small">Summary of MRR, requests, and uptime every Monday.</div>
          </div>
          <Switch checked={weeklyDigest} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setWeeklyDigest(e.target.checked)} />
        </div>
        <div>
          <Button variant="primary" onClick={() => showToast('Notification preferences saved')}>
            Save Preferences
          </Button>
        </div>
      </Card>
    </div>
  );
};
