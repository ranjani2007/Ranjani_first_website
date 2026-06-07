import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Apple,
  Eye,
  EyeOff,
  Lock,
  Mail,
  SunMoon,
  User,
} from 'lucide-react';

const emailPattern = /^\S+@\S+\.\S+$/;

const validateForm = (values, mode) => {
  const errors = {};

  if (mode === 'signup' && !values.name.trim()) {
    errors.name = 'Enter your full name to continue.';
  }

  if (!values.email.trim() || !emailPattern.test(values.email)) {
    errors.email = 'Please use a valid email address.';
  }

  if (!values.password || values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  }

  if (mode === 'signup' && !values.acceptTerms) {
    errors.acceptTerms = 'You need to accept the terms before signing up.';
  }

  return errors;
};

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [darkMode, setDarkMode] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    keepSignedIn: true,
    acceptTerms: false,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleModeChange = (value) => {
    setMode(value);
    setForm({
      name: '',
      email: '',
      password: '',
      keepSignedIn: true,
      acceptTerms: false,
    });
    setErrors({});
    setSubmitted(false);
    setShowPassword(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateForm(form, mode);
    setErrors(validation);
    setSubmitted(true);

    if (Object.keys(validation).length === 0) {
      window.alert(
        mode === 'login'
          ? 'Login successful — welcome back to the game launcher!'
          : 'Account created — welcome to the premium gaming platform!'
      );
    }
  };

  const formTitle = mode === 'login' ? 'Welcome Back' : 'Create your account';
  const buttonText = mode === 'login' ? 'Continue with Login' : 'Create Account';

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top_left,rgba(168,85,255,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(113,63,255,0.14),transparent_25%)] blur-3xl dark:bg-[radial-gradient(circle_at_top_left,rgba(168,85,255,0.24),transparent_28%),radial-gradient(circle_at_top_right,rgba(99,102,241,0.18),transparent_25%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-96 bg-[radial-gradient(circle_at_bottom_left,rgba(236,207,255,0.14),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(199,210,255,0.16),transparent_26%)] blur-3xl dark:bg-[radial-gradient(circle_at_bottom_left,rgba(168,85,255,0.14),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(84,54,255,0.16),transparent_24%)]" />
      <main className="relative mx-auto flex min-h-screen w-full max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative w-full overflow-hidden rounded-[2rem] border border-slate-200/20 bg-white/90 shadow-[0_40px_120px_rgba(55,22,105,0.12)] backdrop-blur-3xl dark:border-white/10 dark:bg-slate-950/30 dark:shadow-[0_40px_120px_rgba(55,22,105,0.22)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(168,85,255,0.14),transparent_35%),radial-gradient(circle_at_90%_10%,rgba(217,225,255,0.12),transparent_32%)] dark:bg-[radial-gradient(circle_at_10%_20%,rgba(192,132,255,0.18),transparent_35%),radial-gradient(circle_at_90%_10%,rgba(204,214,255,0.15),transparent_32%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative flex flex-col justify-between gap-8 p-8 sm:p-10 lg:order-1">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/30 bg-slate-100/75 px-4 py-2 text-sm text-violet-700 shadow-[0_12px_45px_rgba(126,67,255,0.12)] dark:border-white/15 dark:bg-white/10 dark:text-violet-100 dark:shadow-[0_12px_45px_rgba(126,67,255,0.18)]">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-fuchsia-400 shadow-[0_0_12px_rgba(255,136,213,0.35)]" />
                  Secure Access
                </div>

                <div className="space-y-4">
                  <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl dark:text-slate-50">
                    Login or Sign Up in One Place
                  </h1>
                  <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-300">
                    Enter your premium gaming zone with a clean authentication flow designed for AAA launchers and high-end platform experiences.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 rounded-[2rem] border border-slate-200/30 bg-slate-100/75 p-5 shadow-[0_18px_60px_rgba(17,8,49,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/20 dark:shadow-[0_18px_60px_rgba(17,8,49,0.24)]">
                <div className="flex items-center justify-between gap-4 text-sm text-slate-700 sm:text-base dark:text-slate-200">
                  <div>
                    <p className="font-semibold text-slate-950 dark:text-slate-100">Premium launcher feel</p>
                    <p className="mt-1 text-slate-500 dark:text-slate-400">Designed for gamers who expect polished UI.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDarkMode((current) => !current)}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300/40 bg-white/80 px-4 py-2 text-slate-950 transition hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
                  >
                    <SunMoon size={16} />
                    {darkMode ? 'Light mode' : 'Dark mode'}
                  </button>
                </div>

                <div className="grid gap-3 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
                  <div className="rounded-3xl border border-slate-200/30 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
                    <p className="font-semibold text-slate-950 dark:text-slate-100">Glassmorphism</p>
                    <p className="mt-2 text-slate-500 dark:text-slate-400">Soft blur, rounded edges, and elegant translucency.</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200/30 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
                    <p className="font-semibold text-slate-950 dark:text-slate-100">Fast interactions</p>
                    <p className="mt-2 text-slate-500 dark:text-slate-400">Responsive animations for every tap and click.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative flex flex-col justify-center rounded-[2rem] border-l border-slate-200/30 bg-white/90 p-8 sm:p-10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35)] dark:border-white/10 dark:bg-slate-950/30 dark:shadow-none">
              <div className="relative mb-8 rounded-[2rem] bg-slate-100/80 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:bg-slate-950/15 dark:shadow-[0_18px_50px_rgba(0,0,0,0.12)]">
                <div className="grid grid-cols-2 gap-1 rounded-[1.5rem] bg-slate-100/80 p-1 dark:bg-slate-950/10">
                  {['login', 'signup'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleModeChange(item)}
                      className={`relative z-10 rounded-[1.25rem] px-5 py-3 text-sm font-semibold transition ${
                        mode === item
                          ? 'bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-white shadow-[0_12px_40px_rgba(179,90,255,0.28)]'
                          : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {item === 'login' ? 'Login' : 'Sign Up'}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="grid gap-6">
                <div className="space-y-3">
                  <p className="text-sm uppercase tracking-[0.28em] text-violet-500 dark:text-violet-300">{formTitle}</p>
                  <h2 className="text-2xl font-semibold text-slate-950 dark:text-slate-50">{mode === 'login' ? 'Secure sign in' : 'Start your journey'}</h2>
                </div>

                <AnimatePresence mode="wait">
                  {mode === 'signup' && (
                    <motion.div
                      key="name"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-2"
                    >
                      <label className="block text-sm font-semibold text-slate-900 dark:text-slate-200" htmlFor="name">
                        Full name
                      </label>
                      <div className="relative rounded-3xl border border-slate-200/30 bg-white/90 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.04)] dark:border-white/10 dark:bg-slate-950/55">
                        <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-violet-500" />
                        <input
                          id="name"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Jane Doe"
                          className="w-full bg-transparent pl-11 text-sm text-slate-950 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                          autoComplete="name"
                        />
                      </div>
                      {errors.name && (
                        <p className="text-sm text-rose-500">{errors.name}</p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-900 dark:text-slate-200" htmlFor="email">
                    Email address
                  </label>
                  <div className="relative rounded-3xl border border-slate-200/30 bg-white/90 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.04)] dark:border-white/10 dark:bg-slate-950/55">
                    <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-violet-500" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full bg-transparent pl-11 text-sm text-slate-950 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                      autoComplete="email"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-rose-500">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-900 dark:text-slate-200" htmlFor="password">
                    Password
                  </label>
                  <div className="relative rounded-3xl border border-slate-200/30 bg-white/90 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.04)] dark:border-white/10 dark:bg-slate-950/55">
                    <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-violet-500" />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Create a strong password"
                      className="w-full bg-transparent pl-11 pr-20 text-sm text-slate-950 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((current) => !current)}
                      className="absolute right-4 top-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100/70 text-slate-950 transition hover:bg-slate-100 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-sm text-rose-500">{errors.password}</p>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <label className="inline-flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      name="keepSignedIn"
                      checked={form.keepSignedIn}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-slate-300 bg-white text-violet-500 accent-violet-500 dark:border-slate-600 dark:bg-slate-900"
                    />
                    Keep me signed in
                  </label>
                  {mode === 'login' ? (
                    <a href="#forgot" className="text-sm font-semibold text-violet-600 transition hover:text-violet-500 dark:text-violet-300 dark:hover:text-violet-200">
                      Forgot password?
                    </a>
                  ) : (
                    <label className="inline-flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        name="acceptTerms"
                        checked={form.acceptTerms}
                        onChange={handleChange}
                        className="h-4 w-4 rounded border-slate-300 bg-white text-violet-500 accent-violet-500 dark:border-slate-600 dark:bg-slate-900"
                      />
                      <span>
                        I agree to the <a href="#terms" className="text-violet-600 hover:text-violet-500 dark:text-violet-300 dark:hover:text-violet-200">Terms & Conditions</a>
                      </span>
                    </label>
                  )}
                </div>
                {errors.acceptTerms && (
                  <p className="text-sm text-rose-500">{errors.acceptTerms}</p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-3 rounded-[1.45rem] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-6 py-4 text-base font-semibold text-white shadow-[0_24px_60px_rgba(161,86,255,0.32)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_26px_70px_rgba(161,86,255,0.4)]"
                >
                  {buttonText}
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                    <ArrowRightIcon />
                  </span>
                </button>

                <AnimatePresence>
                  {submitted && Object.keys(errors).length === 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="rounded-3xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-950 dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-emerald-100"
                    >
                      {mode === 'login'
                        ? 'Your login looks great — ready to launch the platform.'
                        : 'Sign up looks good. Your premium game experience is ready.'}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>

              <div className="mt-8">
                <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                  <span className="h-px flex-1 bg-slate-300/20 dark:bg-white/10" />
                  Continue with
                  <span className="h-px flex-1 bg-slate-300/20 dark:bg-white/10" />
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-200/30 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-100 dark:hover:bg-white/10"
                  >
                    <GoogleLogo className="h-5 w-5" />
                    Google
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-200/30 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-100 dark:hover:bg-white/10"
                  >
                    <DiscordLogo className="h-5 w-5" />
                    Discord
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-200/30 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-100 dark:hover:bg-white/10"
                  >
                    <Apple className="h-5 w-5 text-slate-700 dark:text-slate-200" />
                    Apple
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function GoogleLogo({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21.6 12.23c0-.7-.06-1.38-.18-2.04H12v3.86h5.8c-.25 1.37-1 2.53-2.08 3.31v2.76h3.37c1.97-1.82 3.11-4.48 3.11-7.89Z" fill="#4285F4"/>
      <path d="M12 22c2.7 0 4.96-.9 6.61-2.45l-3.37-2.76c-.93.63-2.12 1-3.24 1-2.5 0-4.62-1.68-5.38-3.94H3.04v2.47C4.65 19.7 8.05 22 12 22Z" fill="#34A853"/>
      <path d="M6.62 13.85c-.2-.6-.32-1.24-.32-1.9s.12-1.3.32-1.9V7.58H3.04c-.66 1.3-1.04 2.77-1.04 4.37s.38 3.07 1.04 4.37l3.58-2.47Z" fill="#FBBC05"/>
      <path d="M12 6.18c1.47 0 2.8.51 3.84 1.5l2.87-2.87C16.94 2.97 14.7 2 12 2 8.05 2 4.65 4.3 3.04 7.58l3.58 2.47C7.38 7.86 9.5 6.18 12 6.18Z" fill="#EA4335"/>
    </svg>
  );
}

function DiscordLogo({ className }) {
  return (
    <svg viewBox="0 0 71 55" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M60.4 4.5c-5.4-2.8-11-4.7-16.6-5.6-.2.4-.5 1-1 .8-2.3-1.2-4.7-2.3-7.2-3.2-.3-.1-.5-.3-.8-.3-1.1-.1-2.1-.2-3.1-.2s-2 .1-3.1.2c-.3 0-.6.2-.8.3-2.4.9-4.7 2-7.1 3.2-.5.2-.8-.4-1-.8-5.7.9-11.3 2.7-16.7 5.6-5.6 3.1-10.1 7.1-14 11.9-4.1 5-6.1 10.6-5.2 16.4 2.1 1.6 4.1 3.2 6.1 4.7.2.1.4.2.6.1 1.4-.6 2.7-1.2 4-1.8.4-.2.6-.5.5-.9-.5-1.8-.8-3.5-.9-5.2 1.1.8 2.2 1.6 3.4 2.3 6.8 4.1 13.7 6.4 20.8 7.2.7.1 1.3.1 2 .1.7 0 1.3-.1 2-.1 7.1-.8 14-3.1 20.8-7.2 1.2-.7 2.4-1.5 3.5-2.3-.1 1.7-.4 3.4-.9 5.2-.1.4.1.7.5.9 1.3.6 2.6 1.2 4 1.8.2.1.4 0 .6-.1 2-1.5 4-3.1 6.1-4.7.9-6-1.1-11.4-5.2-16.4-3.9-4.8-8.4-8.8-14-11.9Zm-31.8 29.2c-3.1 0-5.6-2.8-5.6-6.3s2.5-6.3 5.6-6.3c3.1 0 5.6 2.8 5.6 6.3s-2.5 6.3-5.6 6.3Zm22.8 0c-3.1 0-5.6-2.8-5.6-6.3s2.5-6.3 5.6-6.3c3.1 0 5.6 2.8 5.6 6.3s-2.5 6.3-5.6 6.3Z" fill="#7289DA"/>
    </svg>
  );
}
