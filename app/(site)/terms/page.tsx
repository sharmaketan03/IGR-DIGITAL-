import React from "react";
import type { Metadata } from "next";
import { siteConfig, buildUrl } from "@/lib/site-config";
import { slugifyHeading as slugify } from "@/lib/slugify";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions | IGR Digital",
  description: "Terms and conditions governing the use of IGR Digital services, website materials, and consulting engagements.",
  alternates: {
    canonical: buildUrl("/terms/"),
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-3.5 py-1 text-xs font-bold text-blue-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Service Agreement</span>
          </span>
          <h1 id={slugify("Terms & Conditions")} className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Terms & Conditions
          </h1>
          <p className="text-xs text-slate-500">Effective Date: {siteConfig.lastUpdatedText}</p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm space-y-6 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 id={slugify("1. Acceptance of Terms")} className="text-lg font-bold text-slate-900">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing this website or engaging IGR Digital for search engine optimization, paid media advertising, or digital marketing advisory services, you agree to comply with and be bound by these terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 id={slugify("2. Scope of Services")} className="text-lg font-bold text-slate-900">
              2. Scope of Services
            </h2>
            <p>
              IGR Digital provides professional digital growth consulting, technical SEO, link building, and paid campaign management. Service deliverables and payment schedules are governed by individually signed statements of work (SOW) or retainer agreements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 id={slugify("3. Search Engine Rankings Disclaimer")} className="text-lg font-bold text-slate-900">
              3. Search Engine Rankings Disclaimer
            </h2>
            <p>
              While IGR Digital utilizes industry-leading white-hat techniques and engineering practices, third-party search engines (e.g. Google, Bing) frequently modify proprietary algorithms. No agency can guarantee specific fixed rank placements.
            </p>
          </section>

          <section className="space-y-3">
            <h2 id={slugify("4. Intellectual Property")} className="text-lg font-bold text-slate-900">
              4. Intellectual Property
            </h2>
            <p>
              All proprietary content, brand graphics, and research publications on this site are the intellectual property of IGR Digital. Client deliverables produced under active agreements transfer to the client upon full payment.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

