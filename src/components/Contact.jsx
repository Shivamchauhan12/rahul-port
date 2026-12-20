import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, AlertCircle, Info, CheckCircle2 } from 'lucide-react';
import SectionWrapper, { SectionHeader } from './ui/SectionWrapper';
import GlowCard from './ui/GlowCard';
import { ActionButton } from './ui/Primitives';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const [hoveredChannel, setHoveredChannel] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle'); // idle | needs_integration

  const { contact } = portfolioData;

  const channels = [
    {
      icon: Github,
      label: 'GitHub',
      href: contact.socialLinks.github,
      port: '443',
      detail: contact.socialLinks.github,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: contact.socialLinks.linkedin,
      port: '8080',
      detail: contact.socialLinks.linkedin,
    },
    {
      icon: Mail,
      label: 'Email',
      href: `mailto:${contact.email}`,
      port: '25',
      detail: contact.email,
    },
  ];

  const activeChannel = hoveredChannel
    ? {
        label: hoveredChannel.toUpperCase(),
        line: channels.find((c) => c.label === hoveredChannel)?.detail || '',
      }
    : {
        label: 'AWAITING SELECTION',
        line: 'Hover a channel to inspect endpoint.',
      };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a short subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitState !== 'idle') {
      setSubmitState('idle');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // Honest static-site behavior: do not pretend a message was sent without backend integration
    setSubmitState('needs_integration');
  };

  return (
    <SectionWrapper id="contact">
      <SectionHeader
        subtitle="Secure Transmission Link"
        title="Get In"
        highlight="Touch"
        description={contact.availability}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: SOCIAL_CONNECTIVITY.sh Terminal Hub (Reference Design) */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="glass-premium-dark rounded-2xl border border-[var(--edge-2)] overflow-hidden flex-1 flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--edge-1)] bg-bg-sub/60">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted">
                <span className="text-accent">&gt;</span> SOCIAL_CONNECTIVITY.sh
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(12,251,255,0.8)]" />
            </div>

            <div className="p-6 flex flex-col justify-between gap-6 flex-1">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-accent font-semibold tracking-widest text-[9px] uppercase bg-accent/10 px-2.5 py-1 rounded w-fit font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
                  transmitting_nodes
                </div>

                <div>
                  <h3 className="text-xl font-bold tracking-[0.12em] text-text-base uppercase font-mono">
                    FIND_ME_ON
                  </h3>
                  <p className="text-[11px] text-text-muted uppercase tracking-wider font-mono mt-1">
                    Placeholder links active until confirmed
                  </p>
                </div>

                {/* Terminal Status Box */}
                <div className="bg-[var(--well)] rounded-xl border border-[var(--edge-1)] p-4 font-mono text-[11px] leading-relaxed text-text-muted space-y-3">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-secondary font-bold">$</span>
                      <span className="text-text-base font-semibold">
                        open {activeChannel.label.toLowerCase()}
                      </span>
                    </div>
                    <div className="text-text-muted/80 pl-3 break-all mt-1">
                      {activeChannel.line}
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--edge-1)] pt-2 text-[9px] tracking-wider uppercase">
                    <span>CHANNEL</span>
                    <span className="text-accent font-bold tracking-widest">
                      {activeChannel.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Channel Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                {channels.map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <motion.a
                      key={ch.label}
                      href={ch.href}
                      target={ch.label === 'Email' ? undefined : '_blank'}
                      rel={ch.label === 'Email' ? undefined : 'noopener noreferrer'}
                      onMouseEnter={() => setHoveredChannel(ch.label)}
                      onMouseLeave={() => setHoveredChannel(null)}
                      whileHover={{ scale: 1.01, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="surface-interactive relative group flex items-center gap-3.5 px-4 py-3.5"
                    >
                      <div className="p-2 rounded-lg bg-bg-base/70 border border-[var(--edge-1)] group-hover:border-accent/40 text-text-muted group-hover:text-accent transition">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-bold text-text-base group-hover:text-accent uppercase tracking-wider font-mono">
                          {ch.label}
                        </span>
                        <span className="text-[10px] font-mono text-text-muted truncate">
                          PORT // {ch.port}
                        </span>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Validated Contact Form */}
        <div className="lg:col-span-7">
          <GlowCard variant="dark" hover={false} className="h-full p-6 md:p-8">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--edge-1)]">
              <div>
                <h3 className="text-lg font-bold text-text-base font-mono uppercase tracking-wider">
                  Send a Message
                </h3>
                <p className="text-xs text-text-muted mt-0.5">
                  Validated client-side form — ready for EmailJS, Formspree, or custom API endpoint.
                </p>
              </div>
              <CheckCircle2 className="w-5 h-5 text-accent hidden sm:block" />
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-mono uppercase tracking-wider text-text-muted mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--well)] border border-[var(--edge-1)] focus:border-accent/60 focus:outline-none font-mono text-xs text-text-base placeholder:text-text-muted/60"
                  />
                  {errors.name && (
                    <span className="text-[10px] font-mono text-red-400 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.name}
                    </span>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-mono uppercase tracking-wider text-text-muted mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--well)] border border-[var(--edge-1)] focus:border-accent/60 focus:outline-none font-mono text-xs text-text-base placeholder:text-text-muted/60"
                  />
                  {errors.email && (
                    <span className="text-[10px] font-mono text-red-400 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-mono uppercase tracking-wider text-text-muted mb-1.5"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Full-Stack / AI Engineering Opportunity"
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--well)] border border-[var(--edge-1)] focus:border-accent/60 focus:outline-none font-mono text-xs text-text-base placeholder:text-text-muted/60"
                />
                {errors.subject && (
                  <span className="text-[10px] font-mono text-red-400 flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3 h-3" /> {errors.subject}
                  </span>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-mono uppercase tracking-wider text-text-muted mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share project scope, role details, or collaboration ideas..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--well)] border border-[var(--edge-1)] focus:border-accent/60 focus:outline-none font-mono text-xs text-text-base placeholder:text-text-muted/60 resize-none"
                />
                {errors.message && (
                  <span className="text-[10px] font-mono text-red-400 flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3 h-3" /> {errors.message}
                  </span>
                )}
              </div>

              {submitState === 'needs_integration' && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/40 text-xs text-text-base flex items-start gap-3"
                >
                  <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold text-amber-300 font-mono text-[11px] uppercase">
                      Backend Integration Required
                    </p>
                    <p className="text-text-muted leading-relaxed">
                      Form validation passed, but no email/API backend is connected yet. Wire this
                      handler to Formspree, EmailJS, or a custom REST endpoint—or reach out directly
                      via the email channel once your address is configured.
                    </p>
                  </div>
                </div>
              )}

              <ActionButton type="submit" variant="primary" className="w-full">
                <Send className="w-4 h-4" />
                <span>Validate &amp; Prepare Message</span>
              </ActionButton>
            </form>
          </GlowCard>
        </div>
      </div>
    </SectionWrapper>
  );
}
