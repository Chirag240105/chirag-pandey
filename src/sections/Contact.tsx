import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { SectionHeader } from '../components/SectionHeader';
import { SocialIconRow } from '../components/SocialIconRow';
import { CONTACT_CONFIG, PERSONAL_INFO } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useReveal } from '../hooks/useReveal';

export function Contact() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const prefersReduced = usePrefersReducedMotion();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please write a brief message (at least 10 characters).');
      return;
    }

    setSubmitting(true);

    try {
      if (CONTACT_CONFIG.formEndpoint.trim().length > 0) {
        const res = await fetch(CONTACT_CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
        });
        if (!res.ok) throw new Error('Submission failed');
      } else {
        const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
        const body = encodeURIComponent(
          `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
        );
        window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Unable to submit right now. Please email directly using the button on the left.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <SectionHeader number="07" label="Contact" title={CONTACT_CONFIG.headline} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left direct details */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          animate={isVisible ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5 space-y-6"
        >
          <p className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
            {CONTACT_CONFIG.subcopy}
          </p>

          <MagneticButton
            href={`mailto:${PERSONAL_INFO.email}`}
            className="px-6 py-3.5 rounded-xl text-sm font-semibold bg-[var(--accent-primary)] text-[#0A0F1C] hover:opacity-95 transition-opacity gap-2 shadow-lg"
          >
            <span>Email me</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>

          <div className="pt-4 space-y-3">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-3 text-sm text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors truncate"
              >
                <Mail className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                <span className="truncate">{PERSONAL_INFO.email}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                aria-label="Copy email address"
                className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors shrink-0"
              >
                {copiedField === 'email' ? (
                  <Check className="w-4 h-4 text-[var(--accent-primary)]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5">
              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-3 text-sm font-mono tabular-nums text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <Phone className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                aria-label="Copy phone number"
                className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors shrink-0"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-4 h-4 text-[var(--accent-primary)]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <SocialIconRow />
          </div>
        </motion.div>

        {/* Right validated form */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          animate={isVisible ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-[var(--accent-primary)]/15 border border-[var(--accent-primary)]/40 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 text-[var(--accent-primary)]" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Message ready to send
                </h3>
                <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
                  {CONTACT_CONFIG.formEndpoint
                    ? "Thanks for reaching out! I'll reply as soon as I can."
                    : 'Your mail client has been opened with your message prefilled. You can also copy my email directly on the left.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]/60 transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-[var(--text-muted)] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-[var(--text-muted)] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-[var(--text-muted)] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the internship role, team, or project..."
                    required
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-primary)] focus:outline-none transition-colors resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-400">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {CONTACT_CONFIG.formEndpoint
                      ? 'Submits directly via configured endpoint'
                      : 'Opens your default email client'}
                  </span>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[var(--accent-primary)] text-[#0A0F1C] hover:opacity-90 disabled:opacity-60 transition-opacity"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending...' : 'Send message'}</span>
                  </button>
                </div>
              </>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
