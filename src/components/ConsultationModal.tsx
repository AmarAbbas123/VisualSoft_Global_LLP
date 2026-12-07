"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle2, ArrowRight } from "lucide-react";

export default function ConsultationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    capability: "Software Development",
    message: ""
  });

  const openModal = () => {
    setIsOpen(true);
    setSubmitted(false);
    setErrorMsg("");
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    // Listen for custom trigger event
    const handleOpenEvent = () => openModal();
    window.addEventListener("open-consultation-modal", handleOpenEvent);

    // Listen for clicks on elements with data-open-consultation
    const handleDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const trigger = target.closest<HTMLElement>("[data-open-consultation]");
      if (trigger) {
        e.preventDefault();
        openModal();
      }
    };
    document.addEventListener("click", handleDocClick);

    return () => {
      window.removeEventListener("open-consultation-modal", handleOpenEvent);
      document.removeEventListener("click", handleDocClick);
    };
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "Consultation Modal",
          name: formData.name,
          email: formData.email,
          company: formData.company,
          enquiryType: formData.capability,
          message: formData.message,
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error || "Could not send your request. Please try again."
        );
      } else {
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          company: "",
          capability: "Software Development",
          message: "",
        });
      }
    } catch {
      setErrorMsg("Network error while sending your request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id="consultation-modal"
      className="modal-overlay open"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
    >
      <div className="modal-content relative p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#233DFF] font-mono">
              VisualSoft Global
            </span>
            <h3 id="modal-heading" className="text-xl font-bold text-slate-900 mt-1">
              Start a Conversation
            </h3>
          </div>
          <button
            id="consultation-modal-close"
            type="button"
            onClick={closeModal}
            aria-label="Close dialog"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        {submitted ? (
          <div id="consultation-success" className="py-8 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 mb-2">
              <CheckCircle2 size={32} />
            </div>
            <h4 className="text-lg font-bold text-slate-900">
              Thank You for Reaching Out
            </h4>
            <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
              Our engineering leadership will review your brief and follow up within one business day.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex items-center justify-center rounded-xl bg-[#233DFF] px-6 py-2.5 text-sm font-bold text-white hover:bg-blue-700 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form id="consultation-form" onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#233DFF]/30 focus:border-[#233DFF] transition-all placeholder:text-slate-400 text-slate-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="sarah@company.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#233DFF]/30 focus:border-[#233DFF] transition-all placeholder:text-slate-400 text-slate-900 bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Company / Organization
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Company name"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#233DFF]/30 focus:border-[#233DFF] transition-all placeholder:text-slate-400 text-slate-900 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Capability Focus
                </label>
                <select
                  value={formData.capability}
                  onChange={(e) => setFormData({ ...formData, capability: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#233DFF]/30 focus:border-[#233DFF] transition-all text-slate-900 bg-white"
                >
                  <option value="Software Development">Software Development</option>
                  <option value="Cloud Engineering">Cloud Engineering & DevOps</option>
                  <option value="Cybersecurity">Cybersecurity & Trust</option>
                  <option value="Design">Product Design & UX</option>
                  <option value="Growth Marketing">Growth Marketing & SEO</option>
                  <option value="AI Automation">AI Automation & LLMs</option>
                  <option value="DDaaS Model">DDaaS Flexible Platform</option>
                  <option value="General Enquiry">General Partnership Enquiry</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Project Overview / Requirements
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Share your goals, current challenges, or target timeline..."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#233DFF]/30 focus:border-[#233DFF] transition-all placeholder:text-slate-400 text-slate-900 bg-white resize-none"
              />
            </div>

            {errorMsg ? (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                {errorMsg}
              </p>
            ) : null}

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#233DFF] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 hover:shadow-blue-500/30 transition-all active:scale-[0.99] disabled:opacity-70 cursor-pointer"
              >
                {loading ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Submit Request</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

