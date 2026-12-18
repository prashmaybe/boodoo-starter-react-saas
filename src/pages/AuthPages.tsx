import React, { useState } from 'react';
import { Alert, Badge, Button, Card, Checkbox, Input, Select } from 'boodoo/react';
import { useToast } from '../components/ToastContext';

interface AuthPageProps {
  onNavigate: (route: string) => void;
}

const AuthShell: React.FC<{
  title: string;
  subtitle: string;
  onNavigate: (route: string) => void;
  children: React.ReactNode;
}> = ({ title, subtitle, onNavigate, children }) => (
  <div className="bg-body min-vh-100 d-flex flex-column justify-content-center align-items-center p-3">
    <div className="w-100" style={{ maxWidth: '420px' }}>
      <div className="text-center mb-4">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="fw-bold fs-2xl text-decoration-none text-body"
        >
          BooDoo SaaS
        </a>
        <h1 className="h4 fw-bold mt-3 mb-1">{title}</h1>
        <p className="text-body-secondary small mb-0">{subtitle}</p>
      </div>
      <Card className="p-2 shadow-sm">{children}</Card>
    </div>
  </div>
);

export const LoginPage: React.FC<AuthPageProps> = ({ onNavigate }) => {
  const { showToast } = useToast();
  const [email, setEmail] = useState('aarav@acme.io');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Signed in successfully');
    onNavigate('/app');
  };

  return (
    <div className="bg-body min-vh-100">
      <main
        className="container py-5 d-flex justify-content-center align-items-center"
        style={{ minHeight: 'calc(100vh - 70px)' }}
      >
        <div className="auth-card p-3">
          <div className="text-center mb-2">
            <span className="auth-icon-badge bg-primary-subtle text-primary mb-3">
              <i className="hi-login" aria-hidden="true" />
            </span>
            <h1 className="fw-bold">Sign in to your workspace</h1>
            <p className="text-body-secondary small mb-0">Enter your workspace credentials to continue</p>
          </div>

          <div className="d-grid gap-2 mb-3">
            <a
              href="/app"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/app');
              }}
              className="btn btn-outline-secondary w-100 d-inline-flex align-items-center justify-content-center gap-2"
            >
              <i className="hi-google" aria-hidden="true" />
              <span>Continue with Google</span>
            </a>
            <a
              href="/app"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/app');
              }}
              className="btn btn-outline-secondary w-100 d-inline-flex align-items-center justify-content-center gap-2"
            >
              <i className="hi-github" aria-hidden="true" />
              <span>Continue with GitHub</span>
            </a>
          </div>

          <div className="auth-divider my-3">
            <span>or sign in with email</span>
          </div>

          <form onSubmit={handleSubmit} className="d-flex flex-column gap-2">
            <div>
              <label htmlFor="html-login-email" className="form-label small fw-semibold">Work Email</label>
              <Input
                id="html-login-email"
                name="email"
                type="email"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="d-flex justify-content-between align-items-center">
                <label htmlFor="html-login-password" className="form-label small fw-semibold mb-0">Password</label>
                <a
                  href="/forgot-password"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/forgot-password');
                  }}
                  className="small text-decoration-none"
                >
                  Forgot password?
                </a>
              </div>
              <div className="input-group">
                <Input
                  id="html-login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setPassword(e.target.value)}
                  required
                />
                <Button
                  type="button"
                  variant="outline-secondary"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                >
                  <i className={showPassword ? 'hi-hide' : 'hi-eye'} aria-hidden="true" />
                </Button>
              </div>
            </div>

            <Checkbox
              id="html-login-remember"
              name="remember"
              label="Keep me signed in for 30 days"
              checked={remember}
              onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setRemember(e.target.checked)}
            />

            <Button type="submit" variant="primary" className="w-100 fw-semibold">
              Sign In
            </Button>
          </form>

          <div className="text-center mt-2 pt-2 border-top">
            <p className="text-body-secondary small mb-0">
              <span>Don&apos;t have an account? </span>
              <a
                href="/signup"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/signup');
                }}
                className="text-decoration-none fw-semibold"
              >
                Sign up
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export const SignupPage: React.FC<AuthPageProps> = ({ onNavigate }) => {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Account created! Let’s set up your workspace.');
    onNavigate('/onboarding');
  };

  return (
    <div className="bg-body min-vh-100">
      <main className="container py-5">
        <div className="row g-5 align-items-center justify-content-center">
          {/* Left: Value Proposition */}
          <div className="col-lg-5">
            <span className="badge bg-primary-subtle text-primary rounded-pill px-2 py-1 mb-2">
              14-day Pro trial
            </span>
            <h1 className="display-6 fw-bold mb-2">Start building with BooDoo SaaS</h1>
            <p className="text-body-secondary mb-1">
              Everything you need to launch, monitor, and scale your product—without the boilerplate.
            </p>

            <ul className="list-unstyled d-flex flex-column gap-1 mb-2">
              <li className="d-flex align-items-start gap-2">
                <span className="signup-check bg-success-subtle text-success mt-1">&#10003;</span>
                <span>
                  <strong>No credit card required</strong> — start free and upgrade only when you are ready.
                </span>
              </li>
              <li className="d-flex align-items-start gap-2">
                <span className="signup-check bg-success-subtle text-success mt-1">&#10003;</span>
                <span>
                  <strong>Instant API keys</strong> — ship your first integration in under two minutes.
                </span>
              </li>
              <li className="d-flex align-items-start gap-2">
                <span className="signup-check bg-success-subtle text-success mt-1">&#10003;</span>
                <span>
                  <strong>Team-ready</strong> — invite collaborators, manage roles, and track audit logs.
                </span>
              </li>
            </ul>

            <div className="p-1 rounded-3 border bg-body-tertiary">
              <p className="small fst-italic text-body-secondary">
                &ldquo;We replaced three separate tools with BooDoo SaaS and cut our onboarding time in half.&rdquo;
              </p>
              <span className="small fw-semibold">Maya Lin &mdash; CTO at Northstar</span>
            </div>
          </div>

          {/* Right: Signup Card */}
          <div className="col-lg-5 mt-0">
            <div className="signup-card p-3">
              <h2 className="h4 fw-bold">Create your account</h2>
              <p className="text-body-secondary small mb-2">Get started in seconds with your work email or SSO.</p>

              <div className="d-grid gap-2 mb-3">
                <a
                  href="/onboarding"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/onboarding');
                  }}
                  className="btn btn-outline-secondary w-100 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <i className="hi-google fs-xl" aria-hidden="true" />
                  <span>Continue with Google</span>
                </a>
                <a
                  href="/onboarding"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/onboarding');
                  }}
                  className="btn btn-outline-secondary w-100 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <i className="hi-github fs-xl" aria-hidden="true" />
                  <span>Continue with GitHub</span>
                </a>
              </div>

              <div className="signup-divider my-3">
                <span>or sign up with email</span>
              </div>

              <form onSubmit={handleSubmit} className="d-flex flex-column gap-1">
                <div>
                  <label htmlFor="su-name" className="form-label small fw-semibold">Full Name</label>
                  <Input
                    id="su-name"
                    name="fullName"
                    type="text"
                    placeholder="Alex Rivera"
                    value={name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="su-email" className="form-label small fw-semibold">Work Email</label>
                  <Input
                    id="su-email"
                    name="email"
                    type="email"
                    placeholder="alex@company.com"
                    value={email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <div className="d-flex justify-content-between align-items-center">
                    <label htmlFor="su-pass" className="form-label small fw-semibold mb-0">Password</label>
                    <button
                      type="button"
                      className="btn btn-link btn-sm p-0 text-decoration-none"
                      onClick={() => setShowPassword((v) => !v)}
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  <Input
                    id="su-pass"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Checkbox
                  id="su-terms"
                  name="terms"
                  label="I agree to the Terms of Service and Privacy Policy"
                  checked={agree}
                  onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setAgree(e.target.checked)}
                />
                <Button type="submit" variant="primary" className="w-100 fw-semibold mt-1">
                  Create Account
                </Button>
              </form>

              <div className="text-center mt-2 pt-2 border-top">
                <p className="text-body-secondary small mb-0">
                  <span>Already have an account? </span>
                  <a
                    href="/login"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/login');
                    }}
                    className="text-decoration-none fw-semibold"
                  >
                    Sign in
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export const ForgotPasswordPage: React.FC<AuthPageProps> = ({ onNavigate }) => {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast('Password reset link sent');
  };

  return (
    <div className="bg-body min-vh-100">
      <main
        className="container py-5 d-flex justify-content-center align-items-center"
        style={{ minHeight: 'calc(100vh - 70px)' }}
      >
        <div className="auth-card p-3">
          <div className="text-center mb-2">
            <span className="auth-icon-badge bg-primary-subtle text-primary mb-1">
              <i className="hi-lock fs-2xl" aria-hidden="true" />
            </span>
            <h1 className="h4 fw-bold mb-2">Forgot your password?</h1>
            <p className="text-body-secondary small mb-0">
              Enter your work email address and we will send you a link to reset your password.
            </p>
          </div>

          {sent && (
            <div className="alert bg-success-subtle text-success border-0 mb-4" role="status">
              <p className="small fw-semibold mb-1">Reset link sent</p>
              <p className="small mb-0">
                Check <span className="fw-semibold">{email}</span> for instructions to reset your password.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="d-flex flex-column gap-2">
            <div>
              <label htmlFor="fp-email" className="form-label small fw-semibold">Work Email</label>
              <Input
                id="fp-email"
                name="email"
                type="email"
                placeholder="alex@company.com"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setEmail(e.target.value)}
                required
              />
            </div>
            <Button type="submit" variant="primary" className="w-100 fw-semibold">
              Send Reset Link
            </Button>
          </form>

          <div className="text-center mt-2 pt-2 border-top">
            <p className="small text-body-secondary mb-0">
              Remembered your password?{' '}
              <a
                href="/login"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/login');
                }}
                className="text-decoration-none fw-semibold"
              >
                Back to sign in
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export const VerifyOtpPage: React.FC<AuthPageProps> = ({ onNavigate }) => {
  const { showToast } = useToast();
  const [code, setCode] = useState('482910');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Email verified!');
    onNavigate('/onboarding');
  };

  return (
    <AuthShell title="Verify your email" subtitle="Enter the 6-digit code sent to your inbox" onNavigate={onNavigate}>
      <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
        <div>
          <label className="form-label small fw-semibold" htmlFor="otp-code">Verification code</label>
          <Input
            id="otp-code"
            type="text"
            maxLength={6}
            className="text-center fw-bold fs-4"
            value={code}
            onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setCode(e.target.value)}
            required
          />
        </div>
        <Button type="submit" variant="primary" className="w-100">
          Verify &amp; Continue
        </Button>
        <Button
          type="button"
          variant="outline-secondary"
          className="w-100"
          onClick={() => showToast('New verification code sent')}
        >
          Resend Code
        </Button>
      </form>
    </AuthShell>
  );
};

export const OnboardingPage: React.FC<AuthPageProps> = ({ onNavigate }) => {
  const { showToast } = useToast();
  const [step, setStep] = useState(1);
  const [workspaceName, setWorkspaceName] = useState('Acme Corp');
  const [region, setRegion] = useState('us-east-1');
  const [invites, setInvites] = useState('marcus@acme.dev, priya@acme.dev');

  const finish = () => {
    showToast(`Workspace "${workspaceName}" is ready!`);
    onNavigate('/app');
  };

  return (
    <AuthShell
      title="Set up your workspace"
      subtitle={`Step ${step} of 3`}
      onNavigate={onNavigate}
    >
      <div className="d-flex gap-1 mb-4">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`flex-grow-1 rounded-pill ${s <= step ? 'bg-primary' : 'bg-body-tertiary'}`}
            style={{ height: '6px' }}
          />
        ))}
      </div>

      {step === 1 && (
        <div className="d-flex flex-column gap-3">
          <Badge variant="primary" pill className="align-self-start">Workspace</Badge>
          <div>
            <label className="form-label small fw-semibold" htmlFor="ob-ws">Workspace name</label>
            <Input
              id="ob-ws"
              value={workspaceName}
              onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setWorkspaceName(e.target.value)}
            />
          </div>
          <Button variant="primary" onClick={() => setStep(2)}>
            Continue
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="d-flex flex-column gap-3">
          <Badge variant="primary" pill className="align-self-start">Region</Badge>
          <div>
            <label className="form-label small fw-semibold" htmlFor="ob-region">Primary deployment region</label>
            <Select id="ob-region" value={region} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setRegion(e.target.value)}>
              <option value="us-east-1">US East (N. Virginia)</option>
              <option value="eu-west-1">EU West (Ireland)</option>
              <option value="ap-south-1">Asia Pacific (Mumbai)</option>
            </Select>
          </div>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" className="w-50" onClick={() => setStep(1)}>Back</Button>
            <Button variant="primary" className="w-50" onClick={() => setStep(3)}>Continue</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="d-flex flex-column gap-3">
          <Badge variant="primary" pill className="align-self-start">Team</Badge>
          <div>
            <label className="form-label small fw-semibold" htmlFor="ob-invites">Invite teammates (comma-separated)</label>
            <Input
              id="ob-invites"
              value={invites}
              onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement>) => setInvites(e.target.value)}
            />
          </div>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" className="w-50" onClick={() => setStep(2)}>Back</Button>
            <Button variant="primary" className="w-50" onClick={finish}>Launch Dashboard</Button>
          </div>
        </div>
      )}
    </AuthShell>
  );
};
