"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import InfiniteScroller, { type InfiniteScrollerHandle } from "@/components/ui/infiniteScroller";
import ReviewBadgesRow from "@/components/ui/ReviewBadges";


export default function Hero({ herocontent }: { herocontent: any }) {
  const { stats } = herocontent;
  const scrollerRef = useRef<InfiniteScrollerHandle>(null);

  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {/* ===== Background video ===== */}
      <div className="absolute inset-0 -z-10">
        <video
          className="h-full w-full object-cover"
          poster="/hero/leadBanner.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/Hero.mp4" type="video/mp4" />
        </video>
        {/* Dark gradient overlay so white text stays readable over any footage */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
      </div>

      {/* ===== Content ===== */}
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:pb-28 lg:pb-32 sm:px-6 pt-8 sm:pt-12 lg:pt-14">
        {/* Eyebrow */}
        <div className="mb-5 sm:mb-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {herocontent.eyebrow}
          </span>
        </div>

        {/* Hero Header */}
        <div className="max-w-5xl">
          <h1
            id="hero-heading"
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.2] sm:leading-[1.16]"
          >
            <span className="block">{herocontent.headlineLine1} </span>
            <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-sky-200 to-emerald-300">
              {herocontent.headlineLine2}
            </span>
          </h1>

          {herocontent.subheadline ? (
            <h2 id="hero-overview" className="mt-4 sm:mt-5 max-w-3xl text-lg font-bold text-slate-100 sm:text-xl md:text-2xl leading-snug">
              {herocontent.subheadline}
            </h2>
          ) : null}

          <p
            id="hero-description"
            className="mt-4 sm:mt-6 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-slate-200/90 font-normal"
          >
            {herocontent.description}
          </p>
        </div>

        {/* CTAs + avatar stack */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5 sm:gap-5">
          {/* Button 1: White Card Button with Brand Text (Matching screenshot style) */}
          <Link
            href={herocontent.ctaPrimary.href}
            className="inline-flex items-center justify-center rounded-md bg-white px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-[#0041CD] border border-white/90 shadow-md shadow-black/15 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:bg-slate-50"
          >
            {herocontent.ctaPrimary.label}
          </Link>

          {/* Button 2: Solid Brand Filled Button (Matching screenshot style) */}
          <Link
            href={herocontent.ctaSecondary.href}
            className="inline-flex items-center justify-center rounded-md bg-[#0041CD] hover:bg-[#0034a8] px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-white shadow-md shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            {herocontent.ctaSecondary.label}
          </Link>

          <div className="flex items-center gap-3 pl-1 sm:pl-2">
            <div className="flex -space-x-2.5">
              {herocontent.clientAvatars && herocontent.clientAvatars.length > 0 ? (
                herocontent.clientAvatars.map((avatar: { src: string; alt: string }, idx: number) => (
                  <div
                    key={avatar.src || idx}
                    className="relative h-10 w-10 sm:h-11 sm:w-11 overflow-hidden rounded-full border-2 border-ink shadow-md transition-transform duration-200 hover:scale-110 hover:z-10 bg-slate-800"
                  >
                    <Image
                      src={avatar.src}
                      alt={avatar.alt || `Client ${idx + 1}`}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                ))
              ) : (
                herocontent.clientAvatarInitials.map((initial: string) => (
                  <span
                    key={initial}
                    className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-ink bg-google-blue text-xs sm:text-sm font-bold text-white shadow-sm"
                  >
                    {initial}
                  </span>
                ))
              )}
              <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-ink bg-google-red text-[11px] sm:text-xs font-bold text-white shadow-md z-10">
                {herocontent.clientCount}
              </span>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-white/90">
              Happy Clients
            </span>
          </div>
        </div>

        {/* Audience line */}
        <p className="mt-5 text-xs sm:text-sm text-white/70 font-medium max-w-2xl leading-normal">
          For business owners, founders, marketing managers, ecommerce brands and B2B teams worldwide.
        </p>

        {/* Arrow controls — drive the stats scroller below */}
        <div className="mt-6 hidden items-center gap-3 text-white/70 sm:flex">
          <button
            aria-label="Scroll stats left"
            onClick={() => scrollerRef.current?.scrollPrev()}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 transition hover:bg-white/10 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            aria-label="Scroll stats right"
            onClick={() => scrollerRef.current?.scrollNext()}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 transition hover:bg-white/10 active:scale-95"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* ===== Overlapping auto-scrolling stats strip ===== */}
      <div className="relative mx-auto -translate-y-6 sm:-translate-y-8 lg:-translate-y-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <InfiniteScroller
          ref={scrollerRef}
          items={stats.map((stat: any) => (
            <div
              key={stat.title}
              className="rounded-2xl border border-white/15 bg-ink/70 p-5 backdrop-blur-md sm:p-6"
            >
              <p className="text-base font-bold text-white sm:text-lg">{stat.title}</p>
              <p className="mt-2 text-xs text-white/70 sm:text-sm">{stat.description}</p>
            </div>
          ))}
          itemClassName="w-[85%] sm:w-[45%] lg:w-[28%] xl:w-[27%]"
          gapClassName="gap-3 sm:gap-4"
          glideSeconds={1.1}
          pauseBetweenMs={900}
          pauseAtEndMs={1200}
          pauseAtStartMs={900}
        />
      </div>

      {/* ===== Floating WhatsApp button ===== */}
      <a
        href="https://wa.me/919772925270"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-google-green text-white shadow-lg transition hover:brightness-110"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </section>
  );
}
