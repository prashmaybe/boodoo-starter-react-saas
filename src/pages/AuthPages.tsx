import React, { useState } from 'react';
import { Button, Card } from 'boodoo/react';

interface AuthProps {
  onNavigate: (path: string) => void;
  onLogin: () => void;
}

function AuthLayout({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-body p-4">
      <Card className="p-4 w-100" style={{ maxWidth: '440px' }}>
        <div className="mb-4">
          <h1 className="h4 fw-bold mb-1">{title}</h1>
          <p className="text-body-secondary small mb-0">{subtitle}</p>
        </div>
        {children}
      </Card>
    </div>
  );
}

export function LoginPage({ onNavigate, onLogin }: AuthProps) {
  const [email, setEmail] = useState('aarav@acme.io');
  const [password, setPassword] = useState('••••••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    onNavigate('/app');
  };

  return (
    <AuthLayout title="Sign in to BooDoo SaaS" subtitle="Enter your workspace credentials">
      <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
        <div>
          <label htmlFor="login-email" className="form-label">Work Email</label>
          <input id="login-email" name="email" type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="login-password" className="form-label">Password</label>
          <input id="login-password" name="password" type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <div className="d-flex justify-content-between align-items-center">
          <div className="form-check">
            <input id="login-remember" name="remember" type="checkbox" className="form-check-input" defaultChecked />
            <label htmlFor="login-remember" className="form-check-label small">Remember me</label>
          </div>
          <button type="button" className="btn btn-link btn-sm p-0 text-decoration-none" onClick={() => onNavigate('/forgot-password')}>
            Forgot password?
          </button>
        </div>
        <Button type="submit" variant="primary" className="w-100">Sign In</Button>
        <p className="text-center small text-body-secondary mb-0">
          <span>No account? </span>
          <button type="button" className="btn btn-link btn-sm p-0 text-decoration-none" onClick={() => onNavigate('/signup')}>
            Create one
          </button>
        </p>
      </form>
    </AuthLayout>
  );
}

export function SignupPage({ onNavigate, onLogin }: AuthProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    onNavigate('/onboarding');
  };

  return (
    <AuthLayout title="Create your account" subtitle="Start your 14-day Pro trial">
      <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
        <div>
          <label htmlFor="signup-name" className="form-label">Full Name</label>
          <input id="signup-name" name="fullName" type="text" className="form-control" placeholder="Aarav Sharma" required />
        </div>
        <div>
          <label htmlFor="signup-email" className="form-label">Work Email</label>
          <input id="signup-email" name="email" type="email" className="form-control" placeholder="aarav@acme.io" required />
        </div>
        <div>
          <label htmlFor="signup-password" className="form-label">Password</label>
          <input id="signup-password" name="password" type="password" className="form-control" minLength={8} required />
        </div>
        <Button type="submit" variant="primary" className="w-100">Create Account</Button>
        <p className="text-center small text-body-secondary mb-0">
          <span>Already have an account? </span>
          <button type="button" className="btn btn-link btn-sm p-0 text-decoration-none" onClick={() => onNavigate('/login')}>
            Sign in
          </button>
        </p>
      </form>
    </AuthLayout>
  );
}

export function ForgotPasswordPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [sent, setSent] = useState(false);

  return (
    <AuthLayout title="Reset your password" subtitle="We'll send a recovery link to your email">
      {sent ? (
        <div className="d-flex flex-column gap-3">
          <div className="alert alert-success mb-0" role="alert">
            <span>Recovery link sent! Check your inbox.</span>
          </div>
          <Button variant="primary" className="w-100" onClick={() => onNavigate('/login')}>Back to Sign In</Button>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="d-flex flex-column gap-3">
          <div>
            <label htmlFor="forgot-email" className="form-label">Work Email</label>
            <input id="forgot-email" name="email" type="email" className="form-control" required />
          </div>
          <Button type="submit" variant="primary" className="w-100">Send Reset Link</Button>
        </form>
      )}
    </AuthLayout>
  );
}

export function VerifyOtpPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <AuthLayout title="Two-factor verification" subtitle="Enter the 6-digit code from your authenticator app">
      <form onSubmit={(e) => { e.preventDefault(); onNavigate('/app'); }} className="d-flex flex-column gap-3">
        <div>
          <label htmlFor="otp-code" className="form-label">Verification Code</label>
          <input id="otp-code" name="otp" type="text" inputMode="numeric" maxLength={6} className="form-control text-center fs-4" placeholder="123456" required />
        </div>
        <Button type="submit" variant="primary" className="w-100">Verify & Continue</Button>
      </form>
    </AuthLayout>
  );
}

export function OnboardingPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [step, setStep] = useState(1);

  return (
    <AuthLayout title={`Workspace Setup (${step}/2)`} subtitle="Configure your team workspace">
      {step === 1 ? (
        <div className="d-flex flex-column gap-3">
          <div>
            <label htmlFor="onboard-ws" className="form-label">Workspace Name</label>
            <input id="onboard-ws" name="workspaceName" type="text" className="form-control" defaultValue="Acme Corp" />
          </div>
          <Button variant="primary" className="w-100" onClick={() => setStep(2)}>Continue</Button>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          <div>
            <label htmlFor="onboard-invite" className="form-label">Invite Teammates (comma-separated)</label>
            <input id="onboard-invite" name="invites" type="text" className="form-control" placeholder="bhavna@acme.io, chirag@acme.io" />
          </div>
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" className="w-50" onClick={() => setStep(1)}>Back</Button>
            <Button variant="primary" className="w-50" onClick={() => onNavigate('/app')}>Finish</Button>
          </div>
        </div>
      )}
    </AuthLayout>
  );
}
