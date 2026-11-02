import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Award,
  Terminal,
  Cpu,
  TrendingUp,
} from "lucide-react";
import { siteConfig, buildUrl } from "@/lib/site-config";
import { slugifyHeading as slugify } from "@/lib/slugify";

export const metadata: Metadata = {
  title: "Core Growth Leadership & SEO Engineering Team | IGR Digital",
  description:
    "Meet the senior search directors, technical SEO engineers, content architects, and performance marketers driving revenue at IGR Digital.",
  alternates: {
    canonical: buildUrl("/team/"),
  },
  openGraph: {
    title: "Core Growth Leadership & SEO Engineering Team | IGR Digital",
    description:
      "Meet the senior search directors, technical SEO engineers, content architects, and performance marketers driving revenue at IGR Digital.",
    url: buildUrl("/team/"),
    siteName: siteConfig.name,
    type: "website",
  },
};

const TEAM_MEMBERS = [
  {
    name: "Garvet Sharma",
    role: "Founder & Chief Growth Strategist",
    discipline: "Search Architecture & ARR Strategy",
    bio: "Over a decade directing organic revenue engines, zero-click answer optimization, and high-velocity search acquisition for international enterprise brands.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80&fm=webp",
    badges: ["Enterprise SEO", "Search Systems", "ROI Engineering"],
  },
  {
    name: "Pooja Pareek",
    role: "Director of Technical SEO & Infrastructure",
    discipline: "Crawl Engine & Core Web Vitals",
    bio: "Specializes in complex headless website migrations, JavaScript rendering remediation, structured data graphs, and programmatic crawl budget optimization.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80&fm=webp",
    badges: ["Code Architecture", "JSON-LD Schema", "LCP / INP Optimization"],
  },
  {
    name: "Ankit Kumawat",
    role: "Head of Editorial Authority & Digital PR",
    discipline: "High-Tier Link Acquisition",
    bio: "Directs white-hat digital PR campaigns, data-driven journalism studies, and tier-1 publication coverage for SaaS and B2B leaders.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80&fm=webp",
    badges: ["Digital PR", "Editorial Placement", "Brand Mentions"],
  },
  {
    name: "Deepak Sharma",
    role: "Principal Performance & PPC Lead",
    discipline: "Paid Acquisition & Funnel Attribution",
    bio: "Manages scalable Google Ads, Meta Ads, and LinkedIn ABM acquisition channels with deep conversion tracking and server-side telemetry.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80&fm=webp",
    badges: ["Google Ads", "ABM LinkedIn", "ROAS Optimization"],
  },
];

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-[#0041CD] selection:text-white">
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#00174A] via-[#00267A] to-[#0A3D78] text-white py-16 sm:py-24 lg:py-28">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-200">
            <Users className="h-3.5 w-3.5 text-blue-300" />
            <span>Senior Search Strategists & Engineers</span>
          </div>

          <h1
            id={slugify("The Minds Behind Your Search Compounding")}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            The Minds Behind Your{" "}
            <span className="bg-gradient-to-r from-blue-300 via-emerald-300 to-teal-200 bg-clip-text text-transparent">
              Search Compounding
            </span>
          </h1>

          <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-3xl mx-auto">
            We don&apos;t pass client accounts off to interns. Every campaign at IGR Digital is directed by experienced technical SEO directors, data engineers, and editorial PR specialists.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0041CD] hover:bg-[#0034a8] px-7 py-3.5 text-sm font-bold text-white shadow-xl transition transform hover:-translate-y-0.5"
            >
              <span>Speak with a Search Strategist</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about/"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition"
            >
              <span>Our Agency Story</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. TEAM VALUES STRIP */}
      <section className="bg-white border-b border-slate-200 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4 border-b md:border-b-0 md:border-r border-slate-100">
              <div className="flex h-10 w-10 mx-auto items-center justify-center rounded-xl bg-blue-50 text-blue-600 mb-3">
                <Terminal className="h-5 w-5" />
              </div>
              <div className="text-base font-bold text-slate-900">Engineering-First Search</div>
              <div className="text-xs text-slate-600 mt-1">Code-level diagnostics, not generic checklist advice.</div>
            </div>
            <div className="p-4 border-b md:border-b-0 md:border-r border-slate-100">
              <div className="flex h-10 w-10 mx-auto items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mb-3">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div className="text-base font-bold text-slate-900">Direct North-Star ROI</div>
              <div className="text-xs text-slate-600 mt-1">Focused purely on qualified pipeline and revenue growth.</div>
            </div>
            <div className="p-4">
              <div className="flex h-10 w-10 mx-auto items-center justify-center rounded-xl bg-purple-50 text-purple-600 mb-3">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="text-base font-bold text-slate-900">100% White-Hat Standards</div>
              <div className="text-xs text-slate-600 mt-1">Sustainable links and search equity built to last algorithm updates.</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE LEADERS SHOWCASE */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0041CD]">
              Leadership Roster
            </span>
            <h2
              id={slugify("Senior Practice Directors")}
              className="text-3xl sm:text-4xl font-extrabold text-slate-900"
            >
              Senior Practice Directors & Technical Leads
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              The specialists directly responsible for designing your strategy, inspecting your code, and delivering results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col sm:flex-row gap-6 items-center sm:items-start"
              >
                <div className="relative h-32 w-32 sm:h-36 sm:w-36 rounded-2xl overflow-hidden shrink-0 shadow-md">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>

                <div className="space-y-3 text-center sm:text-left flex-1">
                  <div>
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
                      {member.discipline}
                    </span>
                    <h3
                      id={slugify(member.name)}
                      className="text-xl font-bold text-slate-900 mt-0.5"
                    >
                      {member.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-500">{member.role}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {member.bio}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-1.5 justify-center sm:justify-start">
                    {member.badges.map((b, bIdx) => (
                      <span
                        key={bIdx}
                        className="rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-700"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

