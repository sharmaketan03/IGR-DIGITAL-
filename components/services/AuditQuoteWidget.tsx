"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileSearch,
  Lock,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface AuditQuoteWidgetProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  formTitle?: string;
  buttonText?: string;
  isLinkAudit?: boolean;
  isPpcAudit?: boolean;
  isAiAudit?: boolean;
  bullets?: string[];
}

import { submitToFormSubmit } from "@/lib/formSubmission";

export default function AuditQuoteWidget({
  eyebrow = "GET YOUR FREE GROWTH BLUEPRINT",
  title = "Discover What's Holding Your Website Back from Page #1",
  description = "Enter your details below to receive a custom 15-page diagnostic audit prepared by a senior growth strategist, not an automated report generator.",
  formTitle = "Request Your Free Custom Audit",
  buttonText = "Generate My Custom Blueprint",
  isLinkAudit = false,
  isPpcAudit = false,
  isAiAudit = false,
  bullets,
}: AuditQuoteWidgetProps) {
  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const [targetKeywords, setTargetKeywords] = useState("");
  const [monthlySpend, setMonthlySpend] = useState("$2k - $5k");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!website || !email || loading) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const res = await submitToFormSubmit({
        subject: `Free Audit Request — ${website}`,
        data: {
          Name: name || "Website Inquirer",
          "Website URL": website.trim(),
          Email: email.trim(),
          "Monthly Spend": monthlySpend,
          "Target Keywords / Focus": targetKeywords.trim() || "N/A",
          "Audit Type": isLinkAudit ? "Link & Backlink Audit" : "Full SEO & Technical Audit",
        },
      });

      if (res.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(res.message);
      }
    } catch {
      setErrorMessage("Failed to send audit request. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-[#16213a] via-[#1b2a4a] to-[#0f172a] p-8 text-white shadow-2xl sm:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-300">
                <FileSearch className="h-3.5 w-3.5 text-blue-400" />
                {eyebrow}
              </span>
              <h2 id="free-custom-audit" className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl text-white">
                {title}
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300">
                {description}
              </p>

              {/* Bullet Features */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {(bullets || [
                  "Detailed Competitor Keyword Gap Analysis",
                  "Core Web Vitals & Technical Speed Breakdown",
                  "Missing Schema & Canonical Error Audit",
                  "High-Converting Organic Revenue Forecast",
                ]).map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34A853]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Trust Tag */}
              <div className="mt-8 flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <ShieldCheck className="h-4 w-4" />
                  100% Free & Confidential
                </span>
                <span>•</span>
                <span>Delivered within 24-48 business hours</span>
              </div>
            </div>

            {/* Right Interactive Form Box */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-6 sm:p-8 backdrop-blur-xl shadow-xl">
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <p className="mt-4 text-xl font-bold text-white">
                      Audit Request Received!
                    </p>
                    <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                      Our senior strategist is inspecting {website}. We will email your custom growth blueprint to {email} within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <p className="text-lg font-bold text-white">
                      {formTitle}
                    </p>

                    {errorMessage && (
                      <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
                        {errorMessage}
                      </div>
                    )}

                    {/* Name Field (for PPC / Link / AI Audit) */}
                    {(isLinkAudit || isPpcAudit || isAiAudit) && (
                      <div>
                        <label htmlFor="audit-growth-budget" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                          Name
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                        />
                      </div>
                    )}

                    <div>
                      <label htmlFor="audit-work-email" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        {isLinkAudit || isPpcAudit || isAiAudit ? "Email" : "Work Email"}
                      </label>
                      <input
                        id="audit-work-email"
                        autoComplete="email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        aria-label={isLinkAudit || isPpcAudit || isAiAudit ? "Email" : "Work Email"}
                        className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                      />
                    </div>

                    <div>
                      <label htmlFor="audit-website-url" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Website URL
                      </label>
                      <input
                        id="audit-website-url"
                        autoComplete="url"
                        name="website"
                        type="text"
                        required
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="e.g. yourcompany.com"
                        aria-label="Website URL"
                        className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                      />
                    </div>

                    {isLinkAudit ? (
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                          Target Keywords <span className="text-slate-400 font-normal lowercase">(optional)</span>
                        </label>
                        <input
                          type="text"
                          value={targetKeywords}
                          onChange={(e) => setTargetKeywords(e.target.value)}
                          placeholder="e.g. link building services, B2B SEO"
                          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                        />
                      </div>
                    ) : isAiAudit ? (
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                          Main Competitors <span className="text-slate-400 font-normal lowercase">(optional)</span>
                        </label>
                        <input
                          type="text"
                          value={targetKeywords}
                          onChange={(e) => setTargetKeywords(e.target.value)}
                          placeholder="e.g. competitor1.com, competitor2.com"
                          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                          {isPpcAudit ? "Monthly Ad Spend" : "Monthly Growth Budget"}{" "}
                          {isPpcAudit && <span className="text-slate-400 font-normal lowercase">(optional)</span>}
                        </label>
                        <select
                          id="audit-growth-budget"
                          name="growthBudget"
                          aria-label={isPpcAudit ? "Monthly Ad Spend" : "Monthly Growth Budget"}
                          autoComplete="off"
                          value={monthlySpend}
                          onChange={(e) => setMonthlySpend(e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-[#16213a] px-4 py-3 text-sm text-white outline-none focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                        >
                          <option value="under-$2k">Under $2,000 / mo</option>
                          <option value="$2k-$5k">$2,000 - $5,000 / mo</option>
                          <option value="$5k-$10k">$5,000 - $10,000 / mo</option>
                          <option value="$10k-$25k">$10,000 - $25,000 / mo</option>
                          <option value="$25k+">$25,000+ / mo (Scale)</option>
                        </select>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#4285F4] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-blue-500"
                    >
                      <span>{buttonText}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <p className="text-center text-[10px] text-slate-400">
                      No sales pressure. No automated fluff. Just hard data.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
