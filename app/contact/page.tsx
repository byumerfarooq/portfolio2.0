"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "@/components/lightswind/magnetic-button";
import { LinkPreview } from "@/components/ui/link-preview";
import {
  CheckCircle,
  ArrowRight,
  SpinnerGap,
  Envelope,
  WhatsappLogo,
  LinkedinLogo,
  InstagramLogo,
  FacebookLogo,
  YoutubeLogo,
  GithubLogo,
  Clock,
  ShieldCheck,
  Target,
} from "@phosphor-icons/react";

const contactLinks = [
  {
    icon: <Envelope size={20} weight="duotone" className="text-[var(--accent)]" />,
    label: "Direct Email",
    value: "mumerfarooq557@gmail.com",
    href: "mailto:mumerfarooq557@gmail.com",
    disablePreview: true,
  },
  {
    icon: <WhatsappLogo size={20} weight="duotone" className="text-[var(--accent)]" />,
    label: "WhatsApp Direct",
    value: "+92 301 4044102",
    href: "https://wa.me/923014044102",
  },
  {
    icon: <LinkedinLogo size={20} weight="duotone" className="text-[var(--accent)]" />,
    label: "LinkedIn Profile",
    value: "in/umer-ai-agents",
    href: "https://www.linkedin.com/in/umer-ai-agents/",
    previewImage: "/linkedin.png",
  },
  {
    icon: <GithubLogo size={20} weight="duotone" className="text-[var(--accent)]" />,
    label: "GitHub Repositories",
    value: "byumerfarooq",
    href: "https://github.com/byumerfarooq",
    disablePreview: true,
  },
  {
    icon: <InstagramLogo size={20} weight="duotone" className="text-[var(--accent)]" />,
    label: "Instagram",
    value: "@byumerfarooq",
    href: "https://www.instagram.com/byumerfarooq",
    previewImage: "/instagram.png",
  },
  {
    icon: <FacebookLogo size={20} weight="duotone" className="text-[var(--accent)]" />,
    label: "Facebook",
    value: "@byumerfarooq",
    href: "https://www.facebook.com/byumerfarooq",
    disablePreview: true,
  },
  {
    icon: <YoutubeLogo size={20} weight="duotone" className="text-[var(--accent)]" />,
    label: "YouTube",
    value: "@byumerfarooq",
    href: "https://www.youtube.com/@byumerfarooq",
    disablePreview: true,
  },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    currentTools: "",
    scope: "",
    message: "",
    honeypot: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState({ name: "", email: "", company: "" });
  const [error, setError] = useState("");
  const [invalidField, setInvalidField] = useState<"" | "name" | "email" | "message">("");
  const [showMailtoFallback, setShowMailtoFallback] = useState(false);

  const inFlightRef = useRef(false);
  const errorRef = useRef<HTMLDivElement>(null);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry from ${formData.name.trim() || "Website Visitor"}${formData.company.trim() ? ` (${formData.company.trim()})` : ""}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${formData.name.trim()}`,
        `Email: ${formData.email.trim()}`,
        `Company: ${formData.company.trim() || "N/A"}`,
        `Website: ${formData.website.trim() || "N/A"}`,
        `Current Stack: ${formData.currentTools || "N/A"}`,
        `Estimated Scope: ${formData.scope || "N/A"}`,
        "",
        "Automation Requirements:",
        formData.message.trim(),
      ].join("\n")
    );
    return `mailto:mumerfarooq557@gmail.com?subject=${subject}&body=${body}`;
  };

  const showError = (msg: string, field: "" | "name" | "email" | "message" = "", allowMailto = false) => {
    setError(msg);
    setInvalidField(field);
    setShowMailtoFallback(allowMailto);
    requestAnimationFrame(() => {
      errorRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || isSubmitting) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      showError("Please enter your full name (at least 2 characters).", "name");
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      showError("Please enter a valid work email address.", "email");
      return;
    }

    if (trimmedMessage.length < 10) {
      showError("Please describe what you need automated (at least 10 characters).", "message");
      return;
    }

    if (trimmedMessage.length > 4000) {
      showError("Please keep your project details under 4,000 characters.", "message");
      return;
    }

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      showError(
        "You appear to be offline. Check your internet connection or send your brief via your email app below.",
        "",
        true
      );
      return;
    }

    setError("");
    setInvalidField("");
    setShowMailtoFallback(false);
    setIsSubmitting(true);
    inFlightRef.current = true;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15_000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          company: formData.company.trim(),
          website: formData.website.trim(),
          currentTools: formData.currentTools,
          scope: formData.scope,
          message: trimmedMessage,
          honeypot: formData.honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        field?: "name" | "email" | "message";
      } | null;

      if (!response.ok) {
        const fallbackAllowed = response.status >= 429 || response.status === 502 || response.status === 503 || response.status === 504;
        showError(
          data?.error || "Unable to send your inquiry right now. You can retry or send directly via email below.",
          data?.field || "",
          fallbackAllowed
        );
        return;
      }

      setSubmittedInfo({
        name: trimmedName,
        email: trimmedEmail,
        company: formData.company.trim(),
      });
      setIsSubmitted(true);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        showError(
          "The request timed out. Please try again or send your brief directly via email below.",
          "",
          true
        );
      } else {
        showError(
          "Network error while sending your inquiry. Please check your connection or email directly below.",
          "",
          true
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      company: "",
      website: "",
      currentTools: "",
      scope: "",
      message: "",
      honeypot: "",
    });
    setError("");
    setInvalidField("");
    setShowMailtoFallback(false);
    setIsSubmitted(false);
  };

  return (
    <div
      role="region"
      aria-label="Contact Muhammad Umer Farooq — Book Complimentary Call"
      className="pt-24 sm:pt-32 pb-20 sm:pb-28 min-h-[100dvh] bg-[var(--background)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[var(--accent)] font-sans uppercase tracking-[0.2em] text-xs sm:text-sm font-semibold mb-3"
          >
            Get In Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-heading font-semibold text-white tracking-tight mb-4 sm:mb-6"
          >
            Tell me what needs to{" "}
            <span className="text-[var(--accent)] italic">work better</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[var(--ice)]/80 font-sans text-sm sm:text-lg max-w-2xl mx-auto"
          >
            Share the process you&apos;re trying to improve, the tools you use today, and what keeps requiring manual work. I&apos;ll review the details and let you know whether I can help. Prefer to talk first?{" "}
            <span className="text-[var(--accent)] font-medium">Book your complimentary call.</span>
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: What Happens Next & Direct Links (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Expectations & Process Card */}
            <div className="p-6 rounded-3xl bg-[var(--surface)] border border-[var(--border-subtle)] space-y-5">
              <h3 className="text-lg font-heading font-semibold text-white flex items-center gap-2">
                <Clock size={20} className="text-[var(--accent)]" />
                <span>What Happens Next</span>
              </h3>

              <div className="space-y-3.5 text-xs sm:text-sm font-sans text-[var(--ice)]/85">
                <div className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-[var(--accent)]/15 text-[var(--accent)] font-mono text-xs flex items-center justify-center shrink-0 font-bold">1</span>
                  <p><strong className="text-white">I review your project brief.</strong> I read through the process you&apos;ve described and the tools you currently use.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-[var(--accent)]/15 text-[var(--accent)] font-mono text-xs flex items-center justify-center shrink-0 font-bold">2</span>
                  <p><strong className="text-white">If the scope looks like a fit,</strong> we arrange a short conversation to clarify the workflow and constraints.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-[var(--accent)]/15 text-[var(--accent)] font-mono text-xs flex items-center justify-center shrink-0 font-bold">3</span>
                  <p><strong className="text-white">We agree on next steps</strong> and what a practical implementation would look like for your situation.</p>
                </div>
              </div>

              {/* Good Fit Checklist */}
              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2">
                <p className="text-xs font-sans font-bold uppercase tracking-wider text-[var(--accent)] flex items-center gap-1.5">
                  <Target size={16} />
                  <span>Projects That Are A Good Fit</span>
                </p>
                <ul className="text-xs text-[var(--ice)]/75 space-y-1.5 list-disc pl-4 font-sans">
                  <li>Service businesses needing automated speed-to-lead &amp; calendar bookings</li>
                  <li>Agencies seeking automated client onboarding &amp; white-label GHL setups</li>
                  <li>Companies looking to replace expensive Zapier tasks with self-hosted n8n</li>
                  <li>Real estate operators needing AI property lead qualification &amp; CRM pipeline sync</li>
                </ul>
              </div>
            </div>

            {/* Direct Contact Links */}
            <div className="space-y-3">
              <h4 className="text-sm font-heading font-semibold text-white uppercase tracking-wider text-xs">Reach Out Directly</h4>
              {contactLinks.map((link, i) => (
                <div key={i}>
                  {link.disablePreview ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith("mailto") ? "_self" : "_blank"}
                      rel="noopener noreferrer"
                      className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)]/40 hover:bg-[var(--surface-elevated)] transition-all group w-full text-left block"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center text-[var(--accent)] group-hover:bg-[var(--accent)]/20 transition-colors shrink-0">
                        {link.icon}
                      </div>
                      <div>
                        <p className="text-[11px] font-sans text-[var(--ice)]/60 uppercase tracking-wider">{link.label}</p>
                        <p className="text-xs sm:text-sm font-sans text-white group-hover:text-[var(--accent)] transition-colors break-all font-medium">{link.value}</p>
                      </div>
                    </a>
                  ) : (
                    <LinkPreview
                      url={link.href}
                      isStatic={!!link.previewImage}
                      imageSrc={link.previewImage || ""}
                      className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)]/40 hover:bg-[var(--surface-elevated)] transition-all group w-full text-left"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center text-[var(--accent)] group-hover:bg-[var(--accent)]/20 transition-colors shrink-0">
                        {link.icon}
                      </div>
                      <div>
                        <p className="text-[11px] font-sans text-[var(--ice)]/60 uppercase tracking-wider">{link.label}</p>
                        <p className="text-xs sm:text-sm font-sans text-white group-hover:text-[var(--accent)] transition-colors break-all font-medium">{link.value}</p>
                      </div>
                    </LinkPreview>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Comprehensive Strategy Intake Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 bg-[var(--surface)] border border-[var(--border-subtle)] p-6 sm:p-8 md:p-10 rounded-3xl"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <h3 className="text-xl font-heading font-semibold text-white">Discuss Your Project</h3>
                <p className="text-xs text-[var(--ice)]/70 font-sans mt-0.5">A few details will help me understand the problem. You don&apos;t need to know the exact technical solution yet.</p>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 font-sans">
                <ShieldCheck size={16} />
                <span>Confidential</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-8 rounded-2xl bg-[var(--emerald)]/10 border border-[var(--emerald)]/30 text-center space-y-4"
                >
                  <CheckCircle size={52} className="text-[var(--emerald)] mx-auto animate-bounce" />
                  <h3 className="text-2xl font-heading font-semibold text-white">Strategy Request Received!</h3>
                  <p className="text-sm font-sans text-[var(--ice)]/85 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-white font-semibold">{submittedInfo.name}</span>. I have received your operational details for <span className="text-[var(--accent)]">{submittedInfo.company || "your business"}</span>.
                  </p>
                  <p className="text-xs font-sans text-[var(--ice)]/70 max-w-md mx-auto">
                    I will analyze your requirements and reach out via <span className="text-white">{submittedInfo.email}</span> within 24 hours with next steps and call availability.
                  </p>
                  <div className="pt-3">
                    <button
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      <span>Submit Another Inquiry</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form key="form" noValidate className="space-y-4.5" onSubmit={handleSubmit}>
                  {/* Autofill-safe honeypot trap for automated bots */}
                  <div
                    aria-hidden="true"
                    style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
                  >
                    <label htmlFor="hp_referral_code">Do not fill this field</label>
                    <input
                      id="hp_referral_code"
                      name="hp_referral_code"
                      type="text"
                      tabIndex={-1}
                      autoComplete="new-password"
                      data-lpignore="true"
                      data-1p-ignore="true"
                      value={formData.honeypot}
                      onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    />
                  </div>

                  {error && (
                    <div
                      ref={errorRef}
                      role="alert"
                      className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-sans space-y-2"
                    >
                      <p>{error}</p>
                      {showMailtoFallback && (
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 text-[var(--accent)] font-semibold hover:underline"
                        >
                          <Envelope size={14} />
                          <span>Send pre-filled brief via your Email App instead →</span>
                        </a>
                      )}
                    </div>
                  )}

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-xs font-sans font-medium text-[var(--ice)]/80">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        aria-invalid={invalidField === "name"}
                        value={formData.name}
                        onChange={(e) => {
                          if (invalidField === "name") setInvalidField("");
                          setFormData({ ...formData, name: e.target.value });
                        }}
                        className={`w-full bg-[var(--background)]/60 border rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[var(--accent)] transition-colors font-sans text-sm ${
                          invalidField === "name" ? "border-red-400" : "border-[var(--border-subtle)]"
                        }`}
                        placeholder="e.g. Alex Morgan"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-xs font-sans font-medium text-[var(--ice)]/80">Work Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        aria-invalid={invalidField === "email"}
                        value={formData.email}
                        onChange={(e) => {
                          if (invalidField === "email") setInvalidField("");
                          setFormData({ ...formData, email: e.target.value });
                        }}
                        className={`w-full bg-[var(--background)]/60 border rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[var(--accent)] transition-colors font-sans text-sm ${
                          invalidField === "email" ? "border-red-400" : "border-[var(--border-subtle)]"
                        }`}
                        placeholder="alex@company.com"
                      />
                    </div>
                  </div>

                  {/* Company & Website */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="company" className="text-xs font-sans font-medium text-[var(--ice)]/80">Company / Business Name</label>
                      <input
                        type="text"
                        id="company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full bg-[var(--background)]/60 border border-[var(--border-subtle)] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[var(--accent)] transition-colors font-sans text-sm"
                        placeholder="e.g. Apex Health & Rehab"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="website" className="text-xs font-sans font-medium text-[var(--ice)]/80">Website URL</label>
                      <input
                        type="text"
                        id="website"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        className="w-full bg-[var(--background)]/60 border border-[var(--border-subtle)] rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[var(--accent)] transition-colors font-sans text-sm"
                        placeholder="https://company.com"
                      />
                    </div>
                  </div>

                  {/* Current Tools & Estimated Scope */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="currentTools" className="text-xs font-sans font-medium text-[var(--ice)]/80">Current Tech Stack</label>
                      <select
                        id="currentTools"
                        value={formData.currentTools}
                        onChange={(e) => setFormData({ ...formData, currentTools: e.target.value })}
                        className="w-full bg-[var(--background)]/60 border border-[var(--border-subtle)] rounded-xl px-3.5 py-2.5 text-[var(--ice)] focus:outline-none focus:border-[var(--accent)] transition-colors font-sans text-sm"
                      >
                        <option value="" className="bg-[var(--surface)] text-white">Select primary tool...</option>
                        <option value="GoHighLevel" className="bg-[var(--surface)] text-white">GoHighLevel (GHL)</option>
                        <option value="n8n" className="bg-[var(--surface)] text-white">n8n (Self-hosted / Cloud)</option>
                        <option value="Zapier / Make" className="bg-[var(--surface)] text-white">Zapier / Make.com</option>
                        <option value="HubSpot / Salesforce" className="bg-[var(--surface)] text-white">HubSpot / Salesforce</option>
                        <option value="Multiple Disconnected Tools" className="bg-[var(--surface)] text-white">Multiple Disconnected Tools</option>
                        <option value="Starting From Scratch" className="bg-[var(--surface)] text-white">Starting From Scratch</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="scope" className="text-xs font-sans font-medium text-[var(--ice)]/80">Estimated Scope</label>
                      <select
                        id="scope"
                        value={formData.scope}
                        onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                        className="w-full bg-[var(--background)]/60 border border-[var(--border-subtle)] rounded-xl px-3.5 py-2.5 text-[var(--ice)] focus:outline-none focus:border-[var(--accent)] transition-colors font-sans text-sm"
                      >
                        <option value="" className="bg-[var(--surface)] text-white">Select project scope...</option>
                        <option value="Complete GHL Setup" className="bg-[var(--surface)] text-white">Complete GHL CRM Architecture</option>
                        <option value="Custom n8n Workflows" className="bg-[var(--surface)] text-white">Custom n8n / API Automation</option>
                        <option value="AI Lead Qualification" className="bg-[var(--surface)] text-white">AI Lead Qualification &amp; Chatbot</option>
                        <option value="White-Label SaaS Setup" className="bg-[var(--surface)] text-white">White-Label Agency SaaS Setup</option>
                        <option value="Audit & Fix Existing Systems" className="bg-[var(--surface)] text-white">Audit &amp; Fix Existing Broken Workflows</option>
                      </select>
                    </div>
                  </div>

                  {/* What do you need automated? */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label htmlFor="message" className="text-xs font-sans font-medium text-[var(--ice)]/80">
                        What do you need automated? *
                      </label>
                      <span className="text-[11px] font-mono text-[var(--ice)]/50">
                        {formData.message.length}/4000
                      </span>
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      maxLength={4000}
                      aria-invalid={invalidField === "message"}
                      value={formData.message}
                      onChange={(e) => {
                        if (invalidField === "message") setInvalidField("");
                        setFormData({ ...formData, message: e.target.value });
                      }}
                      className={`w-full bg-[var(--background)]/60 border rounded-xl px-3.5 py-2.5 text-white focus:outline-none focus:border-[var(--accent)] transition-colors font-sans resize-none text-sm ${
                        invalidField === "message" ? "border-red-400" : "border-[var(--border-subtle)]"
                      }`}
                      placeholder="e.g. Inbound leads from Facebook ads need instant SMS response, AI qualification, calendar booking, and CRM pipeline assignment without manual staff input."
                    />
                  </div>

                  {/* Submit Button (magnetic shift disabled so target stays steady on click) */}
                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      disabled={isSubmitting}
                      strength={0}
                      fullWidth={true}
                      variant="primary"
                      className="w-full py-4 text-sm font-bold tracking-wider uppercase cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <SpinnerGap size={18} className="animate-spin" />
                          <span>SENDING...</span>
                        </span>
                      ) : (
                        <span>SEND PROJECT BRIEF →</span>
                      )}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}