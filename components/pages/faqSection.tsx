"use client";

import { slugifyHeading } from '@/lib/slugify';

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { HOMEPAGE_FAQS } from "@/lib/site-config";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  highlightText?: string;
  description?: string;
  faqs?: FAQItem[];
  supportTitle?: string;
  supportSubtitle?: string;
  supportCtaText?: string;
  supportCtaHref?: string;
}

const DEFAULT_FAQS: FAQItem[] = HOMEPAGE_FAQS;

export default function FAQSection({
  id = "faqs",
  eyebrow = "FAQ",
  title = "Frequently Asked Questions",
  highlightText = "About Our Services",
  description = "Find answers to common questions about how our SEO, AI search, PPC and digital marketing services help businesses grow online.",
  faqs = DEFAULT_FAQS,
  supportTitle,
  supportSubtitle,
  supportCtaText,
  supportCtaHref,
}: FAQSectionProps) {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleFAQ = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  // Helper to split title and highlight if highlightText not explicitly passed
  let displayTitle = title;
  let displayHighlight = highlightText;

  if (!highlightText && title.includes("About")) {
    const parts = title.split("About");
    displayTitle = parts[0] + "About";
    displayHighlight = parts.slice(1).join("About").trim();
  }

  return (
    <section id={id} className="relative overflow-hidden bg-[#fbfcfd] py-12 lg:py-16">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mx-auto max-w-4xl text-center">
          {eyebrow && (
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-wider text-slate-400">
              {eyebrow}
            </span>
          )}

          <h2 id="faq" className="text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl lg:text-[44px] lg:leading-[1.2]">
            {displayTitle}{" "}
            {displayHighlight && (
              <span>{displayHighlight}</span>
            )}
          </h2>

          {description && (
            <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 font-normal">
              {description}
            </p>
          )}
        </div>

        {/* 2-Column FAQ Cards Grid (Exact match to reference image) */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndices.includes(index);
            const answerId = `faq-answer-${index}`;

            return (
              <div
                key={index}
                className={`self-start rounded-2xl bg-white border transition-all duration-200 ${isOpen
                  ? "border-orange-200 shadow-md ring-1 ring-orange-400/20"
                  : "border-slate-100/90 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:border-slate-200 hover:shadow-md"
                  }`}
              >
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="flex w-full items-center justify-between p-5 sm:p-6 text-left transition-colors"
                >
                  <h3 id={`faq-${slugifyHeading(faq.question)}`} className="pr-4 text-base sm:text-[17px] font-bold text-[#0B1120] leading-snug">
                    {faq.question}
                  </h3>

                  <span
                    className={`ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-800 transition-colors ${isOpen ? "bg-orange-50 text-orange-600" : "bg-slate-50 text-slate-600"
                      }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4 stroke-[2.5]" />
                    ) : (
                      <Plus className="h-4 w-4 stroke-[2.5]" />
                    )}
                  </span>
                </button>

                {/* Always rendered in the DOM for SSR and search crawlers */}
                <div
                  id={answerId}
                  className={`px-5 pb-5 pt-0 sm:px-6 sm:pb-6 text-[14px] sm:text-[15px] leading-relaxed text-slate-700 ${
                    isOpen ? "block" : "hidden"
                  }`}
                >
                  <p className="border-t border-slate-100 pt-3.5">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Support Callout */}
        <div className="mt-14 rounded-2xl border border-slate-200/80 bg-white p-7 text-center shadow-sm sm:flex sm:items-center sm:justify-between sm:text-left">
          <div>
            <p className="text-base sm:text-lg font-bold text-[#0B1120]">
              {supportTitle || "Still have questions about our services?"}
            </p>
            {supportSubtitle && (
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                {supportSubtitle}
              </p>
            )}
            {!supportSubtitle && (
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Speak directly with our senior growth strategists for a custom audit and tailored answers.
              </p>
            )}
          </div>
          <Link
            href={supportCtaHref || "/contact"}
            className="mt-4 sm:mt-0 inline-flex items-center justify-center rounded-full bg-[#ea580c] px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-[#c2410c] hover:-translate-y-0.5"
          >
            {supportCtaText || "Chat with a Specialist"}
          </Link>
        </div>
      </div>
    </section>
  );
}
