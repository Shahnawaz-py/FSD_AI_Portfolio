"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { PERSONAL_INFO } from "@/data/portfolioData";
import {
  Mail,
  Send,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

const WhatsAppIcon = ({ className = "h-9 w-9 sm:h-11 sm:w-11" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Escape key closes modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.dataset.modalOpen = "true";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
      delete document.documentElement.dataset.modalOpen;
    }
    return () => {
      document.body.style.overflow = "unset";
      delete document.documentElement.dataset.modalOpen;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) {
      errors.name = "Please enter your name.";
    }
    if (!formData.email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) {
      errors.subject = "Please enter a subject.";
    }
    if (!formData.message.trim()) {
      errors.message = "Please write a message.";
    } else if (formData.message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters.";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    if (!validateForm()) return;

    setIsSubmitting(true);
    const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

    try {
      const res = await fetch(`${apiBase}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to send message.");
      }

      setIsSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Could not send message. Please try again.";
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactButtons = [
    {
      id: "github",
      label: "GitHub",
      href: PERSONAL_INFO.github,
      isExternal: true,
      icon: <GithubIcon className="h-9 w-9 sm:h-11 sm:w-11 text-[#101828] dark:text-[#f9fafb] group-hover:scale-110 transition-transform" />,
      hoverBorder: "hover:border-[#101828] dark:hover:border-[#60a5fa] hover:shadow-md",
      iconBg: "group-hover:bg-[#f8f9fb] dark:group-hover:bg-[#161e2e]",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: PERSONAL_INFO.linkedin,
      isExternal: true,
      icon: <LinkedinIcon className="h-9 w-9 sm:h-11 sm:w-11 text-[#0A66C2] group-hover:scale-110 transition-transform" />,
      hoverBorder: "hover:border-[#0A66C2] hover:shadow-md",
      iconBg: "group-hover:bg-blue-50/50 dark:group-hover:bg-[#161e2e]",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/?text=Hi%20Shahnawaz,%20I%20saw%20your%20software%20engineering%20portfolio!",
      isExternal: true,
      icon: <WhatsAppIcon className="h-9 w-9 sm:h-11 sm:w-11 text-[#25D366] group-hover:scale-110 transition-transform" />,
      hoverBorder: "hover:border-[#25D366] hover:shadow-md",
      iconBg: "group-hover:bg-emerald-50/50 dark:group-hover:bg-[#161e2e]",
    },
    {
      id: "form",
      label: "Form",
      onClick: () => setIsModalOpen(true),
      isExternal: false,
      icon: <Mail className="h-8 w-8 sm:h-10 sm:w-10 text-[#356DF3] group-hover:scale-110 transition-transform stroke-[2.2]" />,
      hoverBorder: "hover:border-[#356DF3] hover:shadow-md",
      iconBg: "group-hover:bg-blue-50/50 dark:group-hover:bg-[#161e2e]",
    },
  ];

  return (
    <section id="contact" className="relative pt-28 pb-10 lg:pt-40 lg:pb-12 bg-transparent transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Same-Line Row: Left Content & Right 4 Round Buttons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Side: Written Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-2 inline-block">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#101828] dark:text-[#f9fafb] tracking-tight leading-tight">
              Let&apos;s Build Something Meaningful
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#475467] dark:text-[#F4F6F8] leading-relaxed max-w-xl">
              Have an open software engineering role, a technical inquiry, or an interesting project idea? Let&apos;s connect
            </p>
          </div>

          {/* Right Side: The 4 Round Buttons on the Same Line */}
          <div className="lg:col-span-5 flex items-center justify-start lg:justify-end">
            <div className="grid grid-cols-4 gap-3.5 sm:gap-5 w-full max-w-md lg:max-w-none lg:w-auto">
              {contactButtons.map((btn) => {
                const ButtonContent = (
                  <div className="flex flex-col items-center group cursor-pointer text-center">
                    {/* Round Circle Button */}
                    <div
                      className={`h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-white dark:bg-[#111827] border-2 border-[#e4e7ec] dark:border-[#1f2937] shadow-xs flex items-center justify-center transition-all duration-300 ${btn.hoverBorder} ${btn.iconBg}`}
                    >
                      {btn.icon}
                    </div>

                    {/* Button Name */}
                    <span className="mt-2 text-xs sm:text-sm font-semibold text-[#101828] dark:text-[#f9fafb] group-hover:text-[#356df3] dark:group-hover:text-[#60a5fa] transition-colors">
                      {btn.label}
                    </span>
                  </div>
                );

                if (btn.isExternal) {
                  return (
                    <a
                      key={btn.id}
                      href={btn.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${btn.label}`}
                    >
                      {ButtonContent}
                    </a>
                  );
                }

                return (
                  <button
                    key={btn.id}
                    onClick={btn.onClick}
                    type="button"
                    aria-label="Open contact form popup"
                  >
                    {ButtonContent}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Contact Form Modal Popup (Portal above Footer & Navbar) */}
      {isModalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-[#070a10]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto overscroll-contain"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              data-lenis-prevent
              className="relative w-full max-w-lg bg-white dark:bg-[#111827] rounded-2xl shadow-2xl border border-[#e4e7ec] dark:border-white/10 p-6 sm:p-8 my-auto"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#f2f4f7] dark:border-[#1f2937] mb-5">
              <div>
                <h3 className="text-xl font-bold text-[#101828] dark:text-[#f9fafb] tracking-tight">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-[#667085] dark:text-[#F4F6F8] mt-0.5">
                  Reach out for roles, project queries, or architecture discussions.
                </p>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="h-8 w-8 rounded-full bg-[#f8f9fb] dark:bg-[#161e2e] hover:bg-slate-100 dark:hover:bg-[#1f2937] flex items-center justify-center text-[#667085] dark:text-[#F4F6F8] hover:text-[#101828] dark:hover:text-white transition-colors border border-[#e4e7ec] dark:border-[#27303f]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            {isSuccess ? (
              <div className="py-8 text-center flex flex-col items-center justify-center">
                <div className="h-12 w-12 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-[#101828] dark:text-[#f9fafb]">Message Sent</h4>
                <p className="mt-1 text-xs text-[#475467] dark:text-[#F4F6F8] max-w-sm leading-relaxed">
                  Thank you for reaching out. Your message has been received and I will respond to your inquiry shortly.
                </p>
                <button
                  onClick={() => {
                    setIsSuccess(false);
                    setIsModalOpen(false);
                    setFormData({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-5 btn-editorial-primary text-xs"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-mono font-medium text-[#344054] dark:text-[#F4F6F8] mb-1.5">
                      Your Name <span className="text-red-500 dark:text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Jane Doe"
                      className={`w-full px-3 py-2 rounded-lg border text-sm text-[#101828] dark:text-[#f9fafb] bg-white dark:bg-[#0b0f17] placeholder-[#98a2b3] dark:placeholder-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#356df3]/30 transition-all ${formErrors.name ? "border-red-400 dark:border-red-500/70 bg-red-50/20 dark:bg-red-950/20" : "border-[#d0d5dd] dark:border-[#374151]"
                        }`}
                    />
                    {formErrors.name && (
                      <span className="text-[11px] text-red-500 dark:text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="h-3 w-3" />
                        {formErrors.name}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-mono font-medium text-[#344054] dark:text-[#F4F6F8] mb-1.5">
                      Your Email <span className="text-red-500 dark:text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. jane@company.com"
                      className={`w-full px-3 py-2 rounded-lg border text-sm text-[#101828] dark:text-[#f9fafb] bg-white dark:bg-[#0b0f17] placeholder-[#98a2b3] dark:placeholder-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#356df3]/30 transition-all ${formErrors.email ? "border-red-400 dark:border-red-500/70 bg-red-50/20 dark:bg-red-950/20" : "border-[#d0d5dd] dark:border-[#374151]"
                        }`}
                    />
                    {formErrors.email && (
                      <span className="text-[11px] text-red-500 dark:text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="h-3 w-3" />
                        {formErrors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-mono font-medium text-[#344054] dark:text-[#F4F6F8] mb-1.5">
                    Subject <span className="text-red-500 dark:text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Software Engineer Role / Project Inquiry"
                    className={`w-full px-3 py-2 rounded-lg border text-sm text-[#101828] dark:text-[#f9fafb] bg-white dark:bg-[#0b0f17] placeholder-[#98a2b3] dark:placeholder-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#356df3]/30 transition-all ${formErrors.subject ? "border-red-400 dark:border-red-500/70 bg-red-50/20 dark:bg-red-950/20" : "border-[#d0d5dd] dark:border-[#374151]"
                      }`}
                  />
                  {formErrors.subject && (
                    <span className="text-[11px] text-red-500 dark:text-red-400 flex items-center gap-1 mt-1">
                      <AlertCircle className="h-3 w-3" />
                      {formErrors.subject}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-mono font-medium text-[#344054] dark:text-[#F4F6F8] mb-1.5">
                    Message <span className="text-red-500 dark:text-red-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share details about the role, project scope, or technical inquiry"
                    className={`w-full px-3 py-2 rounded-lg border text-sm text-[#101828] dark:text-[#f9fafb] bg-white dark:bg-[#0b0f17] placeholder-[#98a2b3] dark:placeholder-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#356df3]/30 transition-all resize-none ${formErrors.message ? "border-red-400 dark:border-red-500/70 bg-red-50/20 dark:bg-red-950/20" : "border-[#d0d5dd] dark:border-[#374151]"
                      }`}
                  />
                  {formErrors.message && (
                    <span className="text-[11px] text-red-500 dark:text-red-400 flex items-center gap-1 mt-1">
                      <AlertCircle className="h-3 w-3" />
                      {formErrors.message}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                {submitError && (
                  <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-600 flex items-center gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}
                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="btn-editorial-secondary text-xs py-2 px-3.5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-editorial-primary inline-flex items-center gap-2 text-xs py-2 px-4 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
