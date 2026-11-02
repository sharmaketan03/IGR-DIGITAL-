import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, buildUrl } from "@/lib/site-config";
import { slugifyHeading as slugify } from "@/lib/slugify";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | IGR Digital",
  description: "IGR Digital privacy policy explaining data collection, cookies, analytics, and data protection practices.",
  alternates: {
    canonical: buildUrl("/privacy-policy/"),
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-3.5 py-1 text-xs font-bold text-blue-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Compliance & Data Protection</span>
          </span>
          <h1 id={slugify("Privacy Policy")} className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500">Last updated: {siteConfig.lastUpdatedText}</p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm space-y-6 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 id={slugify("1. Information We Collect")} className="text-lg font-bold text-slate-900">
              1. Information We Collect
            </h2>
            <p>
              When you visit IGR Digital or submit an inquiry for a free website audit, strategy call, or quote, we may collect your name, email address, phone number, website URL, and project requirements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 id={slugify("2. How We Use Your Data")} className="text-lg font-bold text-slate-900">
              2. How We Use Your Data
            </h2>
            <p>
              We use the collected information solely to provide requested search marketing audits, communicate regarding project inquiries, analyze website traffic to improve user experience, and send relevant service updates. We do not sell or rent personal information to third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 id={slugify("3. Cookies & Tracking Technologies")} className="text-lg font-bold text-slate-900">
              3. Cookies & Tracking Technologies
            </h2>
            <p>
              Our website may utilize standard analytical cookies (such as Google Analytics) to assess user journeys, aggregate page performance, and optimize technical Core Web Vitals. You may adjust your browser settings to decline cookies at any time.
            </p>
          </section>

          <section className="space-y-3">
            <h2 id={slugify("4. Contact Information")} className="text-lg font-bold text-slate-900">
              4. Contact Information
            </h2>
            <p>
              For any questions regarding this Privacy Policy or your personal data, please contact our data governance team at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-[#0041CD] font-semibold underline">
                {siteConfig.email}
              </a>{" "}
              or by mail at {siteConfig.address.formatted}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

