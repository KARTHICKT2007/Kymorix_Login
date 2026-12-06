import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Cloud, ShieldCheck, Zap } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatedBackground } from './components/AnimatedBackground';
import { BrandLogo } from './components/BrandLogo';
import { ErrorBoundary } from './components/ErrorBoundary';
import { IsometricVisual } from './components/IsometricVisual';
import { DashboardView } from './components/views/DashboardView';
import { LoginView } from './components/views/LoginView';
import {
  consumeGoogleRedirectResult,
  isFirebaseClientConfigured,
  signOutFirebase,
  subscribeFirebaseAuthState,
} from './services/firebaseClient';

const ForgotPasswordView = lazy(() =>
  import('./components/views/ForgotPasswordView').then((m) => ({ default: m.ForgotPasswordView }))
);
const SignupView = lazy(() =>
  import('./components/views/SignupView').then((m) => ({ default: m.SignupView }))
);

const FEATURE_PILLS = [
  { icon: ShieldCheck, label: 'Bank-Grade Security' },
  { icon: Zap, label: 'Blazing Fast Performance' },
  { icon: Cloud, label: 'Cloud Powered Reliability' },
];

export function App() {
  const [view, setView] = useState('login');
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const loggingOutRef = useRef(false);

  const showToast = useCallback((message) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
      toastTimerRef.current = null;
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    if (isFirebaseClientConfigured()) {
      void consumeGoogleRedirectResult()
        .then((redirectUser) => {
          if (redirectUser && !cancelled) {
            setUser(redirectUser);
            if (window.location.pathname !== '/dashboard') {
              window.history.replaceState({}, '', '/dashboard');
            }
            showToast(`Signed in as ${redirectUser.email}`);
            setCheckingSession(false);
          }
        })
        .catch((err) => {
          if (!cancelled && err instanceof Error) {
            showToast(err.message);
          }
        });
    }

    const unsubscribe = subscribeFirebaseAuthState((firebaseUser) => {
      if (cancelled || loggingOutRef.current) return;
      if (firebaseUser) {
        setUser(firebaseUser);
        if (window.location.pathname !== '/dashboard') {
          window.history.replaceState({}, '', '/dashboard');
        }
      } else {
        setUser(null);
        if (window.location.pathname === '/dashboard') {
          window.history.replaceState({}, '', '/');
          showToast('Please sign in to access the dashboard.');
        }
      }
      setCheckingSession(false);
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [showToast]);

  useEffect(() => {
    function handlePopState() {
      if (window.location.pathname === '/dashboard' && !user) {
        window.history.replaceState({}, '', '/');
        showToast('Please sign in to access the dashboard.');
      }
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [user, showToast]);

  useEffect(() => {
    document.title = user ? 'Kymorix — Dashboard' : 'Kymorix — Login';
  }, [user]);

  function handleAuthSuccess(authenticatedUser, message) {
    setUser(authenticatedUser);
    window.history.pushState({}, '', '/dashboard');
    showToast(message);
  }

  async function handleLogout() {
    loggingOutRef.current = true;
    try {
      await signOutFirebase();
    } finally {
      setUser(null);
      setView('login');
      window.history.replaceState({}, '', '/');
      showToast('You have been signed out.');
      loggingOutRef.current = false;
    }
  }

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen w-full overflow-x-hidden bg-[#06050e] text-slate-100">
        <AnimatedBackground />

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-400/40 bg-[#0d1924]/95 px-4 py-3 text-xs font-medium text-emerald-200 shadow-[0_14px_38px_rgba(0,0,0,0.65)] sm:inset-x-auto sm:bottom-auto sm:right-5 sm:top-5"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {checkingSession ? (
          <div className="relative z-10 flex min-h-screen items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-400/30 border-t-violet-400" />
          </div>
        ) : user ? (
          <DashboardView user={user} onLogout={handleLogout} />
        ) : (
          <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10 lg:py-6">
            <section className="hidden lg:col-span-6 lg:flex lg:flex-col lg:justify-between lg:py-4 xl:col-span-7 xl:pr-8">
              <div className="space-y-6">
                <BrandLogo />

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-100 shadow-[0_0_24px_rgba(139,92,246,0.2)]">
                    <Zap className="h-3.5 w-3.5 text-violet-300" />
                    <span>Next-Gen Identity Platform</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-300 shadow-[0_0_8px_#e9d5ff]" />
                  </div>

                  <h1 className="font-display text-4xl font-extrabold tracking-tight text-white xl:text-[46px] xl:leading-[1.12]">
                    Ultra Fast &amp; Secure Access with{' '}
                    <span className="relative inline-block">
                      <span className="animate-gradient-x bg-gradient-to-r from-violet-400 via-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
                        Kymorix
                      </span>
                      <svg
                        viewBox="0 0 180 12"
                        fill="none"
                        className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 8.5C48 2.5 128 2.5 177 8.5"
                          stroke="url(#kymorix-underline)"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                        />
                        <defs>
                          <linearGradient id="kymorix-underline" x1="3" y1="6" x2="177" y2="6" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#a855f7" />
                            <stop offset="100%" stopColor="#e879f9" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </span>
                  </h1>

                  <p className="max-w-lg text-[15px] leading-relaxed text-slate-300/80">
                    Your digital identity, our priority. Experience seamless, biometric-ready
                    authentication with next-level security.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex flex-wrap items-center gap-3 pt-1"
                >
                  {FEATURE_PILLS.map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-[#100b22]/85 px-3.5 py-2 text-xs font-medium text-slate-200 shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="leading-tight">{label}</span>
                    </div>
                  ))}
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2"
              >
                <IsometricVisual />
              </motion.div>
            </section>

            <section className="flex flex-1 flex-col items-center justify-center px-3.5 py-6 sm:px-8 sm:py-10 lg:col-span-6 lg:px-0 xl:col-span-5">
              <div className="mb-5 flex flex-col items-center gap-2 lg:hidden">
                <BrandLogo size="sm" />
                <p className="text-center text-xs text-slate-400">
                  Ultra Fast &amp; Secure Access with{' '}
                  <span className="font-semibold text-violet-300">Kymorix</span>
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-[440px]"
              >
                <div className="pointer-events-none absolute -inset-0.5 rounded-[26px] bg-gradient-to-b from-violet-500/25 via-purple-500/10 to-transparent blur-sm" />

                <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0b0818]/92 p-5 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85),0_0_50px_-12px_rgba(124,58,237,0.22)] sm:p-8">
                  <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/45 to-transparent" />
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-600/15 blur-3xl" />

                  <div className="mb-5 flex items-center justify-between">
                    <div className="inline-flex rounded-xl border border-white/[0.08] bg-[#120d26] p-1">
                      {['login', 'signup'].map((tab) => {
                        const active = view === tab;
                        return (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setView(tab)}
                            className={`relative rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                              active
                                ? 'bg-gradient-to-r from-violet-600/85 to-purple-600/85 text-white shadow-[0_2px_10px_rgba(124,58,237,0.4)]'
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {tab === 'login' ? 'Sign In' : 'Sign Up'}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <Suspense
                    fallback={
                      <div className="flex min-h-[260px] items-center justify-center">
                        <div className="h-6 w-6 animate-spin rounded-full border-2 border-violet-400/30 border-t-violet-400" />
                      </div>
                    }
                  >
                    <AnimatePresence mode="wait">
                      {view === 'login' && (
                        <LoginView
                          key="login"
                          onNavigate={setView}
                          onAuthSuccess={handleAuthSuccess}
                        />
                      )}
                      {view === 'signup' && (
                        <SignupView
                          key="signup"
                          onNavigate={setView}
                          onAuthSuccess={handleAuthSuccess}
                          onSuccessToast={showToast}
                        />
                      )}
                      {view === 'forgot' && (
                        <ForgotPasswordView key="forgot" onNavigate={setView} />
                      )}
                    </AnimatePresence>
                  </Suspense>
                </div>
              </motion.div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400 lg:hidden">
                {FEATURE_PILLS.map(({ icon: Icon, label }) => (
                  <span key={label} className="inline-flex items-center gap-1.5">
                    <Icon className="h-3 w-3 text-violet-400" />
                    {label}
                  </span>
                ))}
              </div>
            </section>
          </main>
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;
