import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Lock, Mail, ShieldCheck, User } from 'lucide-react';
import { useState } from 'react';
import {
  registerWithEmailFirebase,
  signInWithGithubPopup,
  signInWithGooglePopup,
} from '../../services/firebaseClient';
import { getPasswordStrength } from '../../utils/passwordStrength';
import { AnimatedCheckbox } from '../AnimatedCheckbox';
import { AuthButton, GithubButton, GoogleButton } from '../AuthButton';
import { FloatingInput } from '../FloatingInput';
import { PasswordStrength } from '../PasswordStrength';

export function SignupView({ onNavigate, onAuthSuccess, onSuccessToast }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [status, setStatus] = useState('idle');
  const [socialLoading, setSocialLoading] = useState(null);

  function validate() {
    const next = {};
    if (!fullName.trim()) {
      next.fullName = 'Full name is required';
    }
    if (!email.trim()) {
      next.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address';
    }
    if (!password) {
      next.password = 'Password is required';
    } else if (getPasswordStrength(password) < 4) {
      next.password = 'Use 8+ chars with uppercase, lowercase, number & symbol';
    }
    if (confirmPassword !== password) {
      next.confirmPassword = 'Passwords do not match';
    }
    if (!acceptedTerms) {
      next.terms = 'Please accept the Terms and Conditions';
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
      await registerWithEmailFirebase(fullName, email, password);
      setStatus('success');
      onSuccessToast('Account created! A verification email was sent — please sign in.');
      window.setTimeout(() => {
        setStatus('idle');
        onNavigate('login');
      }, 900);
    } catch (err) {
      setStatus('idle');
      setServerError(err instanceof Error ? err.message : 'Unable to create account.');
    }
  }

  async function handleSocialSignup(provider) {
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
          : `${provider === 'google' ? 'Google' : 'GitHub'} sign-up failed.`
      );
    } finally {
      setSocialLoading(null);
    }
  }

  return (
    <motion.div
      key="signup-details"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4"
    >
      <div className="space-y-1">
        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-[26px]">
          Create Account
        </h2>
        <p className="text-sm text-slate-400">
          Start building with zero-trust authentication in seconds.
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

      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <FloatingInput
          label="Full name"
          name="fullName"
          type="text"
          autoComplete="name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            if (serverError) setServerError(null);
          }}
          error={errors.fullName}
          icon={<User className="h-4 w-4" />}
        />

        <FloatingInput
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            if (serverError) setServerError(null);
          }}
          error={errors.email}
          icon={<Mail className="h-4 w-4" />}
        />

        <div className="space-y-1.5">
          <FloatingInput
            label="Password"
            name="password"
            isPassword
            autoComplete="new-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
              if (serverError) setServerError(null);
            }}
            error={errors.password}
            icon={<Lock className="h-4 w-4" />}
          />
          <AnimatePresence>
            {password && <PasswordStrength password={password} />}
          </AnimatePresence>
        </div>

        <FloatingInput
          label="Confirm password"
          name="confirmPassword"
          isPassword
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
            if (serverError) setServerError(null);
          }}
          error={errors.confirmPassword}
          icon={<ShieldCheck className="h-4 w-4" />}
        />

        <div className="pt-0.5">
          <AnimatedCheckbox
            checked={acceptedTerms}
            onChange={(checked) => {
              setAcceptedTerms(checked);
              if (errors.terms) setErrors((prev) => ({ ...prev, terms: undefined }));
            }}
            label={
              <span>
                I agree to the{' '}
                <a
                  href="#terms"
                  onClick={(e) => e.preventDefault()}
                  className="font-medium text-violet-300 underline decoration-violet-400/40 underline-offset-2 hover:text-violet-200"
                >
                  Terms &amp; Conditions
                </a>{' '}
                and{' '}
                <a
                  href="#privacy"
                  onClick={(e) => e.preventDefault()}
                  className="font-medium text-violet-300 underline decoration-violet-400/40 underline-offset-2 hover:text-violet-200"
                >
                  Privacy Policy
                </a>
              </span>
            }
          />
          <AnimatePresence>
            {errors.terms && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-1 pl-1 text-xs font-medium text-rose-400"
              >
                {errors.terms}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="pt-1">
          <AuthButton status={status} successLabel="Account created!">
            <span>Create Account</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </AuthButton>
        </div>
      </form>

      <div className="relative flex items-center py-0.5">
        <div className="flex-grow border-t border-white/[0.08]" />
        <span className="mx-3 shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          OR CONTINUE WITH
        </span>
        <div className="flex-grow border-t border-white/[0.08]" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <GoogleButton
          label="Google"
          onClick={() => void handleSocialSignup('google')}
          loading={socialLoading === 'google'}
        />
        <GithubButton
          label="GitHub"
          onClick={() => void handleSocialSignup('github')}
          loading={socialLoading === 'github'}
        />
      </div>

      <p className="text-center text-xs text-slate-400">
        Already have an account?{' '}
        <motion.button
          type="button"
          whileHover={{ x: 1 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate('login')}
          className="font-semibold text-violet-300 transition-colors hover:text-violet-200 focus:outline-none focus-visible:underline"
        >
          Sign in
        </motion.button>
      </p>
    </motion.div>
  );
}
