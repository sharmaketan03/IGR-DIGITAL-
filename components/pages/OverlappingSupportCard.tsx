"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { submitToFormSubmit } from "@/lib/formSubmission";
import { slugifyHeading as slugify } from "@/lib/slugify";

export default function OverlappingSupportCard() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    monthlyBudget: "",
    country: "",
    websiteUrl: "",
    phoneCode: "+91",
    phoneNumber: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email.trim() || loading) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const res = await submitToFormSubmit({
        subject: "Quote Request — Discover How We Can Help (Home Card)",
        data: {
          "First Name": formData.firstName.trim(),
          "Last Name": formData.lastName.trim() || "N/A",
          Email: formData.email.trim(),
          Phone: `${formData.phoneCode} ${formData.phoneNumber.trim()}`,
          "Monthly Budget": formData.monthlyBudget || "Not specified",
          Country: formData.country || "Not specified",
          "Website URL": formData.websiteUrl || "Not specified",
          Message: formData.message.trim() || "N/A",
        },
      });

      if (res.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(res.message);
      }
    } catch {
      setErrorMessage("Failed to send message. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* 2-Column Floating Card (Rounded, White, Drop Shadow) matching Screenshot */}
      <div className="overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.2)] border border-slate-200/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">

          {/* Left Column (7 cols): Clean form */}
          <div className="p-6 sm:p-10 lg:p-12 lg:col-span-7 flex flex-col justify-center">
            <h2 id={slugify("Discover How We Can Help Your Business Grow.")} className="text-2xl sm:text-3xl font-extrabold text-[#0B1120] tracking-tight leading-tight">
              Discover How We Can Help Your Business Grow.
            </h2>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-emerald-50 p-6 text-center border border-emerald-200 py-8">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 mb-2" />
                <h3 className="text-lg font-bold text-emerald-950">Thank you for requesting a quote!</h3>
                <p className="mt-1 text-xs text-emerald-800">Our senior team will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                {errorMessage && (
                  <div role="alert" aria-live="polite" className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700">
                    {errorMessage}
                  </div>
                )}
                {/* Row 1: First Name & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="support-first-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      First Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="support-first-name"
                      name="firstName"
                      autoComplete="given-name"
                      type="text"
                      required
                      aria-required="true"
                      placeholder="E.g., John's Coffee Shop"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-[#0041CD] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="support-last-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      Last Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="support-last-name"
                      name="lastName"
                      autoComplete="family-name"
                      type="text"
                      required
                      aria-required="true"
                      placeholder="Enter last Name"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-[#0041CD] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Row 2: Email Address & Monthly Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="support-email" className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="support-email"
                      name="email"
                      autoComplete="email"
                      type="email"
                      required
                      aria-required="true"
                      placeholder="E.g., john@doe.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-[#0041CD] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="support-budget" className="block text-xs font-semibold text-slate-700 mb-1">
                      Monthly Budget for Search Marketing
                    </label>
                    <input
                      id="support-budget"
                      name="monthlyBudget"
                      type="text"
                      placeholder="E.g., $750"
                      value={formData.monthlyBudget}
                      onChange={(e) => setFormData({ ...formData, monthlyBudget: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-[#0041CD] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Row 3: Country/Region & Website URL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="support-country" className="block text-xs font-semibold text-slate-700 mb-1">
                      Country/Region <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="support-country"
                      name="country"
                      autoComplete="country-name"
                      type="text"
                      required
                      aria-required="true"
                      placeholder="E.g., India"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-[#0041CD] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="support-url" className="block text-xs font-semibold text-slate-700 mb-1">
                      Website URL <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="support-url"
                      name="websiteUrl"
                      autoComplete="url"
                      type="url"
                      required
                      aria-required="true"
                      placeholder="Enter your website URL (e.g., https://yourwebsite.com)"
                      value={formData.websiteUrl}
                      onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-[#0041CD] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Row 4: Phone Code & Phone Number */}
                <div>
                  <label htmlFor="support-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <select
                      id="support-phone-code"
                      name="phoneCode"
                      aria-label="Country calling code"
                      value={formData.phoneCode}
                      onChange={(e) => setFormData({ ...formData, phoneCode: e.target.value })}
                      className="rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs text-slate-700 focus:border-[#0041CD] focus:outline-none"
                    >
                      <option value="+91">+91 (India)</option>
                      <option value="+1">+1 (US)</option>
                      <option value="+44">+44 (UK)</option>
                      <option value="+61">+61 (AU)</option>
                      <option value="+971">+971 (UAE)</option>
                    </select>
                    <input
                      id="support-phone"
                      name="phoneNumber"
                      autoComplete="tel"
                      type="tel"
                      required
                      aria-required="true"
                      placeholder="Enter phone number"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      className="sm:col-span-2 rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-[#0041CD] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Row 5: Message */}
                <div>
                  <label htmlFor="support-message" className="block text-xs font-semibold text-slate-700 mb-1">
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="support-message"
                    name="message"
                    rows={2}
                    placeholder="Enter your message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-[#0041CD] focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50/60 hover:bg-rose-100/80 px-6 py-2.5 text-xs font-bold text-rose-600 transition hover:shadow-sm"
                  >
                    <ArrowRight className="h-4 w-4 -rotate-45 text-rose-500" />
                    <span>Request Quote</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column (5 cols): Call Specialist Photo matching exact screenshot */}
          <div className="relative min-h-[350px] lg:min-h-full lg:col-span-5 bg-gradient-to-br from-amber-50 to-slate-200 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80&fm=webp"
              alt="Growth Strategist Specialist"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5 right-5 text-white backdrop-blur-md bg-black/40 p-3.5 rounded-2xl border border-white/20">
              <p className="text-xs font-bold">1-on-1 Growth Strategy Session</p>
              <p className="text-[11px] text-slate-200">Connect directly with our search marketing consultants.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
