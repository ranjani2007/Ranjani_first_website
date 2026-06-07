import React, { useState } from 'react';
import './App.css';

const Icon = ({ type }) => {
  const icons = {
    email: (
      <svg width="20" height="16" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M2 2h16v12H2z" stroke="#8175C7" strokeWidth="1.5" fill="none" />
        <path d="M2 2l8 6 8-6" stroke="#8175C7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    lock: (
      <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="8" width="14" height="10" rx="3" stroke="#8175C7" strokeWidth="1.5" fill="none" />
        <path d="M5 8V6a4 4 0 0 1 8 0v2" stroke="#8175C7" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    user: (
      <svg width="20" height="18" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="10" cy="5" r="4" stroke="#8175C7" strokeWidth="1.5" fill="none" />
        <path d="M2 17c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#8175C7" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  };

  return icons[type] || null;
};

export default function App() {
  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="app-shell">
      <section className="auth-card" aria-labelledby="auth-heading">
        <div className="auth-header">
          <span className="eyebrow">Secure access</span>
          <h1 id="auth-heading">Login or sign up in one place</h1>
          <p>One elegant authentication experience with premium styling and fast interactions.</p>
        </div>

        <div className="auth-toggle" role="tablist" aria-label="Authentication switch">
          <button
            type="button"
            className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
            role="tab"
            aria-selected={mode === 'login'}
            onClick={() => setMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={`auth-tab ${mode === 'signup' ? 'active' : ''}`}
            role="tab"
            aria-selected={mode === 'signup'}
            onClick={() => setMode('signup')}
          >
            Sign Up
          </button>
          <span className="auth-slider" style={{ transform: mode === 'signup' ? 'translateX(100%)' : 'translateX(0)' }} />
        </div>

        <div className="auth-panel">
          <form className={`auth-form ${mode === 'login' ? 'visible' : ''}`} onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label htmlFor="login-email">Email</label>
              <div className="field-input">
                <Icon type="email" />
                <input id="login-email" type="email" placeholder="you@company.com" required />
              </div>
            </div>

            <div className="field">
              <label htmlFor="login-password">Password</label>
              <div className="field-input">
                <Icon type="lock" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="form-row">
              <span className="form-note" />
              <a href="#forgot" className="form-link">Forgot Password?</a>
            </div>

            <button type="submit" className="primary-button">Continue with Login</button>
          </form>

          <form className={`auth-form ${mode === 'signup' ? 'visible' : ''}`} onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label htmlFor="signup-name">Full Name</label>
              <div className="field-input">
                <Icon type="user" />
                <input id="signup-name" type="text" placeholder="Jane Doe" required />
              </div>
            </div>

            <div className="field">
              <label htmlFor="signup-email">Email</label>
              <div className="field-input">
                <Icon type="email" />
                <input id="signup-email" type="email" placeholder="you@company.com" required />
              </div>
            </div>

            <div className="field">
              <label htmlFor="signup-password">Password</label>
              <div className="field-input">
                <Icon type="lock" />
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a strong password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <label className="checkbox-field">
              <input type="checkbox" required />
              <span>I agree to the <a href="#terms">Terms & Conditions</a></span>
            </label>

            <button type="submit" className="primary-button">Create Account</button>
          </form>
        </div>

        <div className="auth-divider"><span>Continue with</span></div>

        <div className="auth-social">
          <button type="button" className="social-button google">
            <span className="social-icon">G</span>
            Google
          </button>
          <button type="button" className="social-button facebook">
            <span className="social-icon">f</span>
            Facebook
          </button>
        </div>
      </section>
    </div>
  );
}

