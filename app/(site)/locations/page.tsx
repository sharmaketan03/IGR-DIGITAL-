import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Globe2,
  MapPin,
  Building2,
  Phone,
  Mail,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { siteConfig, buildUrl } from "@/lib/site-config";
import { TARGET_COUNTRIES } from "@/components/Data/locations";
import { slugifyHeading as slugify } from "@/lib/slugify";

export const metadata: Metadata = {
  title: "Global Locations & Service Territories | IGR Digital",
  description:
    "Explore the international commercial hubs and cities served by IGR Digital across the United States, United Kingdom, UAE, Australia, Canada, and Europe.",
  alternates: {
    canonical: buildUrl("/locations/"),
  },
  openGraph: {
    title: "Global Locations & Service Territories | IGR Digital",
    description:
      "Explore the international commercial hubs and cities served by IGR Digital across the United States, United Kingdom, UAE, Australia, Canada, and Europe.",
    url: buildUrl("/locations/"),
    siteName: siteConfig.name,
    type: "website",
  },
};

const COUNTRY_FLAGS: Record<string, string> = {
  usa: "🇺🇸",
  uk: "🇬🇧",
  uae: "🇦🇪",
  australia: "🇦🇺",
  canada: "🇨🇦",
  germany: "🇩🇪",
  singapore: "🇸🇬",
  netherlands: "🇳🇱",
  ireland: "🇮🇪",
  "new-zealand": "🇳🇿",
};

export default function LocationsDirectoryPage() {
  const countries = Object.values(TARGET_COUNTRIES);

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
            <Globe2 className="h-3.5 w-3.5 text-blue-300" />
            <span>International Growth Operations</span>
          </div>

          <h1
            id={slugify("Worldwide Search & Performance Footprint")}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight"
          >
            Worldwide Search &{" "}
            <span className="bg-gradient-to-r from-blue-300 via-emerald-300 to-teal-200 bg-clip-text text-transparent">
              Performance Footprint
            </span>
          </h1>

          <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-3xl mx-auto">
            From our headquarters in India, we engineer high-velocity SEO and paid acquisition campaigns for enterprise brands across North America, Europe, the Middle East, and Asia-Pacific.
          </p>
        </div>
      </section>

      {/* 2. HEADQUARTERS HIGHLIGHT */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-r from-blue-50/70 to-slate-50 p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 text-center sm:text-left">
              <span className="inline-block rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white uppercase tracking-wider">
                Headquarters
              </span>
              <h2
                id={slugify("India Global Operations Hub")}
                className="text-2xl font-extrabold text-slate-900"
              >
                India Global Operations Hub
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                {siteConfig.address.formatted}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${siteConfig.telephone}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0041CD] hover:bg-blue-800 text-white px-5 py-2.5 text-xs font-bold shadow-md transition"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{siteConfig.telephoneFormatted}</span>
              </a>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 px-5 py-2.5 text-xs font-bold transition"
              >
                <span>Contact HQ</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COUNTRIES & CITIES DIRECTORY */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0041CD]">
              Commercial Hubs We Serve
            </span>
            <h2
              id={slugify("Territories & Regional Centers")}
              className="text-3xl sm:text-4xl font-extrabold text-slate-900"
            >
              Territories & Regional Centers
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Explore localized digital marketing and SEO services tailored to specific regional economies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {countries.map((country) => (
              <div
                key={country.slug}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl" role="img" aria-label={country.name}>
                        {COUNTRY_FLAGS[country.slug] || "🌐"}
                      </span>
                      <div>
                        <h3
                          id={slugify(country.name)}
                          className="text-xl font-bold text-slate-900"
                        >
                          {country.name}
                        </h3>
                        <span className="text-[11px] text-slate-500 font-medium">We Serve</span>
                      </div>
                    </div>
                    <Link
                      href={`/${country.slug}/`}
                      className="text-xs font-bold text-[#0041CD] hover:underline"
                    >
                      View Hub →
                    </Link>
                  </div>

                  {country.cities && country.cities.length > 0 && (
                    <div className="mt-5 space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        Featured Metropolitan Cities:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {country.cities.map((city) => (
                          <Link
                            key={city.slug}
                            href={`/${city.slug}/`}
                            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition"
                          >
                            {city.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    href={`/${country.slug}/seo/`}
                    className="inline-flex items-center justify-between w-full text-xs font-bold text-slate-700 hover:text-[#0041CD] transition"
                  >
                    <span>Explore {country.name} SEO Services</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
