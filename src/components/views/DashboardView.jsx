import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  Settings,
  Shield,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { BrandLogo } from '../BrandLogo';

function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatProvider(provider) {
  if (provider === 'local' || provider === 'password') return 'Email / Password';
  if (provider === 'google' || provider === 'google.com') return 'Google';
  if (provider === 'github' || provider === 'github.com') return 'GitHub';
  return provider;
}

function formatDateTime(value) {
  const date = value ? new Date(value) : new Date();
  if (Number.isNaN(date.getTime())) return new Date().toLocaleString();
  return date.toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
  },
};

export function DashboardView({ user, onLogout }) {
  const [loggingOut, setLoggingOut] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const initials = useMemo(() => getInitials(user.fullName), [user.fullName]);
  const loginTimeFormatted = useMemo(
    () => formatDateTime(user.loginAt),
    [user.loginAt]
  );
  const memberSinceFormatted = useMemo(
    () => formatDateTime(user.createdAt),
    [user.createdAt]
  );

  async function handleLogoutClick() {
    setLoggingOut(true);
    try {
      await onLogout();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-4 py-8 sm:px-8 lg:py-10">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        <motion.header
          variants={cardVariants}
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#0b0818]/90 px-5 py-3.5 shadow-[0_12px_35px_-10px_rgba(0,0,0,0.7)]"
        >
          <BrandLogo size="sm" />

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span>Session Verified</span>
            </div>

            <motion.button
              type="button"
              onClick={handleLogoutClick}
              disabled={loggingOut}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-200 transition-colors hover:border-rose-400/50 hover:bg-rose-500/20 disabled:opacity-60"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{loggingOut ? 'Signing out...' : 'Logout'}</span>
            </motion.button>
          </div>
        </motion.header>

        <motion.section
          variants={cardVariants}
          className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0b0818]/92 p-6 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85),0_0_55px_-12px_rgba(124,58,237,0.24)] sm:p-8"
        >
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/45 to-transparent" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-emerald-500/20 blur-md"
                  animate={{ scale: [1, 1.15, 1], opacity: [0.55, 0.85, 0.55] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/35 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
                  <svg viewBox="0 0 28 28" fill="none" className="h-8 w-8 text-emerald-400">
                    <motion.circle
                      cx="14"
                      cy="14"
                      r="11"
                      stroke="currentColor"
                      strokeOpacity="0.35"
                      strokeWidth="1.75"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.55, ease: 'easeOut' }}
                    />
                    <motion.path
                      d="M8.5 14.5L12.2 18.2L19.5 10.5"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.45, delay: 0.2, ease: 'easeOut' }}
                    />
                  </svg>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>Authentication Confirmed</span>
                </div>

                <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Login Successful!
                </h1>

                <p className="text-sm font-medium text-violet-200/90 sm:text-base">
                  Welcome back, {user.fullName}.
                </p>

                <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
                  Hello, <span className="font-semibold text-slate-200">{user.fullName}</span>!
                  Welcome to your personal dashboard. Your account is successfully authenticated.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#120d26]/85 p-4 sm:min-w-[290px]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-400/35 bg-gradient-to-br from-violet-600 to-purple-700 font-display text-sm font-bold text-white shadow-[0_8px_24px_rgba(124,58,237,0.45)]">
                {initials}
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="truncate text-sm font-semibold text-white">{user.fullName}</p>
                <p className="truncate text-xs text-slate-400">{user.email}</p>
                <div className="flex items-center gap-1.5 pt-0.5 text-[11px] text-emerald-300">
                  <Clock className="h-3 w-3 shrink-0" />
                  <span className="truncate">{loginTimeFormatted}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <div className="grid gap-6 lg:grid-cols-12">
          <motion.section
            variants={cardVariants}
            className="rounded-3xl border border-white/[0.09] bg-[#0b0818]/90 p-6 shadow-[0_20px_55px_-15px_rgba(0,0,0,0.8)] lg:col-span-7 sm:p-7"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    Account Information
                  </h2>
                  <p className="text-xs text-slate-400">
                    Loaded from your verified Firebase session
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Active
              </span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.07] bg-[#120d26]/75 p-4 transition-colors hover:border-violet-400/30">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <User className="h-3.5 w-3.5 text-violet-300" />
                  <span>Full Name</span>
                </div>
                <p className="mt-2 truncate text-sm font-semibold text-white">
                  {user.fullName}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#120d26]/75 p-4 transition-colors hover:border-violet-400/30">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <Mail className="h-3.5 w-3.5 text-violet-300" />
                  <span>Email Address</span>
                </div>
                <p className="mt-2 truncate text-sm font-semibold text-white">
                  {user.email}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#120d26]/75 p-4 transition-colors hover:border-violet-400/30">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-violet-300" />
                  <span>Authentication Provider</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-white">
                  {formatProvider(user.authProvider)}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-[#120d26]/75 p-4 transition-colors hover:border-violet-400/30">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Account Status</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-emerald-300">
                  Active &amp; Verified
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeTab !== 'overview' && (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 rounded-2xl border border-violet-400/20 bg-violet-500/[0.07] p-4 text-xs leading-relaxed text-slate-300"
                >
                  {activeTab === 'profile' && (
                    <div className="space-y-1">
                      <p className="font-semibold text-white">My Profile</p>
                      <p className="break-all">
                        User ID <span className="text-violet-300">#{user.userId}</span> • Registered on{' '}
                        <span className="text-violet-200">{memberSinceFormatted}</span>
                      </p>
                    </div>
                  )}
                  {activeTab === 'settings' && (
                    <div className="space-y-1">
                      <p className="font-semibold text-white">Account Settings</p>
                      <p>
                        Primary sign-in method:{' '}
                        <span className="text-violet-200">{formatProvider(user.authProvider)}</span>.
                        Session persistence is managed securely by Firebase Authentication.
                      </p>
                    </div>
                  )}
                  {activeTab === 'security' && (
                    <div className="space-y-1">
                      <p className="font-semibold text-white">Security Overview</p>
                      <p>
                        Protected by Firebase Authentication, TLS 1.3 encryption, and
                        automatic session persistence across browser refreshes.
                      </p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          <motion.section
            variants={cardVariants}
            className="flex flex-col justify-between rounded-3xl border border-white/[0.09] bg-[#0b0818]/90 p-6 shadow-[0_20px_55px_-15px_rgba(0,0,0,0.8)] lg:col-span-5 sm:p-7"
          >
            <div>
              <div className="mb-5 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                  <Lock className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    Quick Actions
                  </h2>
                  <p className="text-xs text-slate-400">
                    Manage your profile, settings, and session
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <motion.button
                  type="button"
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveTab((prev) => (prev === 'profile' ? 'overview' : 'profile'))}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                    activeTab === 'profile'
                      ? 'border-violet-400/45 bg-violet-500/15 text-white'
                      : 'border-white/[0.07] bg-[#120d26]/75 text-slate-200 hover:border-violet-400/30 hover:bg-[#161030]'
                  }`}
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <User className="h-4 w-4 text-violet-300" />
                    My Profile
                  </span>
                  <span className="text-xs text-slate-400">View</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveTab((prev) => (prev === 'settings' ? 'overview' : 'settings'))}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                    activeTab === 'settings'
                      ? 'border-violet-400/45 bg-violet-500/15 text-white'
                      : 'border-white/[0.07] bg-[#120d26]/75 text-slate-200 hover:border-violet-400/30 hover:bg-[#161030]'
                  }`}
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <Settings className="h-4 w-4 text-violet-300" />
                    Account Settings
                  </span>
                  <span className="text-xs text-slate-400">Manage</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveTab((prev) => (prev === 'security' ? 'overview' : 'security'))}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                    activeTab === 'security'
                      ? 'border-violet-400/45 bg-violet-500/15 text-white'
                      : 'border-white/[0.07] bg-[#120d26]/75 text-slate-200 hover:border-violet-400/30 hover:bg-[#161030]'
                  }`}
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <Shield className="h-4 w-4 text-violet-300" />
                    Security
                  </span>
                  <span className="text-xs text-emerald-300">Protected</span>
                </motion.button>
              </div>
            </div>

            <div className="mt-5 border-t border-white/[0.07] pt-4">
              <motion.button
                type="button"
                onClick={handleLogoutClick}
                disabled={loggingOut}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 text-sm font-semibold text-rose-200 transition-colors hover:border-rose-400/55 hover:bg-rose-500/20 disabled:opacity-60"
              >
                <KeyRound className="h-4 w-4" />
                <span>{loggingOut ? 'Ending Session...' : 'Logout'}</span>
              </motion.button>
            </div>
          </motion.section>
        </div>
      </motion.div>
    </div>
  );
}
