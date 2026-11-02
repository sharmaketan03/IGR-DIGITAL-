"use client";

import React, { useState } from "react";

import { submitToFormSubmit } from "@/lib/formSubmission";

export default function ContactNewsletterStrip() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || loading) return;

    setLoading(true);
    setMsg("");
    try {
      const res = await submitToFormSubmit({
        subject: "Newsletter Subscription — Weekly Growth Dispatch",
        data: {
          Email: email.trim(),
          Source: "Contact Page Newsletter Strip",
        },
      });

      if (res.success) {
        setSubscribed(true);
        setMsg("Thank you for subscribing!");
        setEmail("");
      } else {
        setMsg(res.message);
      }
    } catch {
      setMsg("Failed to subscribe. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-[#033B6C] py-9 sm:py-11 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <span className="mb-1 inline-block text-xs font-semibold uppercase tracking-wider text-sky-200">
            WEEKLY GROWTH DISPATCH
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-tight">
            Subscribe To Our Newsletter. Digest
            <br className="hidden sm:inline" />
            Excellence With These Marketing Chunks!
          </h3>
        </div>

        <form onSubmit={handleSubscribe} className="w-full max-w-md flex items-center gap-2">
          <input
            type="email"
            required
            disabled={loading}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Your Work Email"
            className="w-full rounded-sm bg-white px-4 py-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none ring-1 ring-white/20 disabled:opacity-70"
          />
          <button
            type="submit"
            disabled={loading}
            className="shrink-0 rounded-sm bg-[#FFAE00] px-6 py-3 text-xs sm:text-sm font-bold text-[#111827] shadow-md transition hover:bg-[#ffbe2e] active:scale-95 disabled:opacity-70"
          >
            {loading ? "Saving..." : subscribed ? msg : "Subscribe"}
          </button>
        </form>
      </div>
    </div>
  );
}
