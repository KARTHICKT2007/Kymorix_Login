import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, CheckCircle2, Mail, RefreshCw, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sendFirebasePasswordReset } from '../../services/firebaseClient';
import { AuthButton } from '../AuthButton';
import { FloatingInput } from '../FloatingInput';

export function ForgotPasswordView({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [cooldown, setCooldown] = useState(0);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function submitResetRequest() {
    setFeedback(null);

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid email address associated with your account.',
      });
      return;
    }

    setStatus('loading');
    try {
      await sendFirebasePasswordReset(email);
      setStatus('success');
      setCooldown(60);
      setFeedback({
        type: 'success',
        message:
          'If an account with that email exists, a Firebase password reset link has been sent to your inbox.',
      });
    } catch (err) {
      setStatus('idle');
      setFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Unable to send reset email.',
      });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    void submitResetRequest();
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
        <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.2)]">
          <Mail className="h-5 w-5" />
        </div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-[26px]">
          Reset Password
        </h2>
        <p className="text-sm leading-relaxed text-slate-400">
          Enter your registered email and Firebase will send a secure password recovery link.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {feedback && (
          <motion.div
            key={feedback.type}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
              feedback.type === 'success'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                : 'border-rose-500/30 bg-rose-500/10 text-rose-200'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            )}
            <span>{feedback.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FloatingInput
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (feedback) setFeedback(null);
            if (status === 'success') setStatus('idle');
          }}
          icon={<Mail className="h-4 w-4" />}
        />

        <AuthButton status={status} successLabel="Reset Email Sent">
          <span>Send Reset Link</span>
          <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </AuthButton>
      </form>

      {feedback?.type === 'success' && (
        <div className="text-center">
          <button
            type="button"
            disabled={cooldown > 0 || status === 'loading'}
            onClick={() => void submitResetRequest()}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-violet-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw className="h-3 w-3" />
            <span>
              {cooldown > 0
                ? `Resend reset email in ${cooldown}s`
                : 'Resend reset email'}
            </span>
          </button>
        </div>
      )}

      <div className="pt-1 text-center">
        <motion.button
          type="button"
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate('login')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 transition-colors hover:text-violet-200 focus:outline-none focus-visible:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Login</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
