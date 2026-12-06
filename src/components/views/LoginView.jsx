import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Lock, Mail } from 'lucide-react';
import { useState } from 'react';
import {
  signInWithEmailFirebase,
  signInWithGithubPopup,
  signInWithGooglePopup,
} from '../../services/firebaseClient';
import { AnimatedCheckbox } from '../AnimatedCheckbox';
import { AuthButton, GithubButton, GoogleButton } from '../AuthButton';
import { FloatingInput } from '../FloatingInput';

export function LoginView({ onNavigate, onAuthSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [allowTyping, setAllowTyping] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [status, setStatus] = useState('idle');
  const [socialLoading, setSocialLoading] = useState(null);

  function validate() {
    const next = {};
    if (!email.trim()) {
      next.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address';
    }
    if (!password) {
      next.password = 'Password is required';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setStatus('loading');
    try {
      const authenticatedUser = await signInWithEmailFirebase(email, password, rememberMe);
      setStatus('success');
      setTimeout(() => {
        onAuthSuccess(authenticatedUser, `Signed in as ${authenticatedUser.email}`);
      }, 450);
    } catch (err) {
      setStatus('idle');
      setServerError(err instanceof Error ? err.message : 'Unable to sign in.');
    }
  }

  async function handleSocialLogin(provider) {
    setServerError(null);
    setSocialLoading(provider);
    try {
      const authenticatedUser =
        provider === 'google'
          ? await signInWithGooglePopup()
          : await signInWithGithubPopup();
      onAuthSuccess(authenticatedUser, `Signed in as ${authenticatedUser.email}`);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : `${provider === 'google' ? 'Google' : 'GitHub'} sign-in failed.`
      );
    } finally {
      setSocialLoading(null);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      <div className="space-y-1.5">
        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-[26px]">
          Welcome Back
        </h2>
        <p className="text-sm text-slate-400">
          Enter your credentials to access your Kymorix workspace.
        </p>
      </div>

      <AnimatePresence>
        {serverError && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs leading-relaxed text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            <span>{serverError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} noValidate autoComplete="off" className="space-y-4">
        <FloatingInput
          label="Email address"
          name="email"
          type="email"
          autoComplete="off"
          readOnly={!allowTyping}
          onPointerDown={() => setAllowTyping(true)}
          onFocus={() => setAllowTyping(true)}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            if (serverError) setServerError(null);
          }}
          error={errors.email}
          icon={<Mail className="h-4 w-4" />}
        />

        <FloatingInput
          label="Password"
          name="password"
          isPassword
          autoComplete="new-password"
          readOnly={!allowTyping}
          onPointerDown={() => setAllowTyping(true)}
          onFocus={() => setAllowTyping(true)}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            if (serverError) setServerError(null);
          }}
          error={errors.password}
          icon={<Lock className="h-4 w-4" />}
        />

        <div className="flex items-center justify-between pt-0.5">
          <AnimatedCheckbox
            checked={rememberMe}
            onChange={setRememberMe}
            label="Remember me"
          />

          <motion.button
            type="button"
            whileHover={{ x: 1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate('forgot')}
            className="text-xs font-medium text-violet-300 transition-colors hover:text-violet-200 focus:outline-none focus-visible:underline"
          >
            Forgot password?
          </motion.button>
        </div>

        <div className="pt-1">
          <AuthButton status={status} successLabel="Welcome back!">
            <span>Sign In</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </AuthButton>
        </div>
      </form>

      <div className="relative flex items-center py-1">
        <div className="flex-grow border-t border-white/[0.08]" />
        <span className="mx-3 shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          OR CONTINUE WITH
        </span>
        <div className="flex-grow border-t border-white/[0.08]" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <GoogleButton
          label="Google"
          onClick={() => void handleSocialLogin('google')}
          loading={socialLoading === 'google'}
        />
        <GithubButton
          label="GitHub"
          onClick={() => void handleSocialLogin('github')}
          loading={socialLoading === 'github'}
        />
      </div>

      <p className="text-center text-xs text-slate-400">
        Don&apos;t have an account?{' '}
        <motion.button
          type="button"
          whileHover={{ x: 1 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate('signup')}
          className="font-semibold text-violet-300 transition-colors hover:text-violet-200 focus:outline-none focus-visible:underline"
        >
          Create an account
        </motion.button>
      </p>
    </motion.div>
  );
}
