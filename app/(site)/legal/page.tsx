import React from "react";
import type { Metadata } from "next";
import { siteConfig, buildUrl } from "@/lib/site-config";
import { slugifyHeading as slugify } from "@/lib/slugify";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Legal Information & Corporate Disclaimer | IGR Digital",
  description: "Official corporate details, disclaimers, and legal notices for IGR Digital.",
  alternates: {
    canonical: buildUrl("/legal/"),
  },
};

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-3.5 py-1 text-xs font-bold text-blue-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Corporate Disclosure</span>
          </span>
          <h1 id={slugify("Legal Notice & Disclaimer")} className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Legal Notice & Disclaimer
          </h1>
          <p className="text-xs text-slate-500">Corporate Information</p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm space-y-6 text-sm text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 id={slugify("1. Entity Details")} className="text-lg font-bold text-slate-900">
              1. Entity Details
            </h2>
            <p>
              IGR Digital operates as a premier digital marketing and technical SEO consultancy.
            </p>
            <ul className="list-disc list-inside space-y-1 text-xs text-slate-600">
              <li><strong>Agency:</strong> {siteConfig.legalName}</li>
              <li><strong>Operating Office:</strong> {siteConfig.address.formatted}</li>
              <li><strong>Inquiries:</strong> {siteConfig.email}</li>
              <li><strong>Official Phone:</strong> {siteConfig.telephoneFormatted}</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 id={slugify("2. Third-Party Trademarks")} className="text-lg font-bold text-slate-900">
              2. Third-Party Trademarks
            </h2>
            <p>
              Google, Google Ads, Meta, Facebook, Instagram, LinkedIn, Bing, Shopify, WordPress, and Webflow are registered trademarks of their respective owners. IGR Digital is an independent digital marketing consultancy providing integration and advertising services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 id={slugify("3. Scam Warning")} className="text-lg font-bold text-slate-900">
              3. Scam Warning
            </h2>
            <p>
              Please be aware of unauthorized parties impersonating digital marketing agencies to offer paid task work or commission schemes via messaging apps. IGR Digital never requests payments for employment or task-based commission work.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

