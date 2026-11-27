"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Play, Star, Quote } from "lucide-react";
import { testimonialsContent } from "@/components/Data/testimonials";
import InfiniteScroller, { type InfiniteScrollerHandle } from "@/components/ui/infiniteScroller";
import Reveal from "@/components/ui/reveal";

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonialsContent.testimonials)[number] }) {
  return (
    <div className="group relative aspect-[9/5] w-full overflow-hidden rounded-2xl bg-slate-900 sm:aspect-[8/4] shadow-md border border-slate-200/20">
      {/* Authentic Real Human Client Photo */}
      <img
        src={testimonial.posterSrc}
        alt={testimonial.name}
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />

      {/* Modern Gradient Shade for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

      {/* Result Metric Badge on Top Left */}
      {testimonial.metric && (
        <div className="absolute top-4 left-4 rounded-full bg-blue-600/90 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-white shadow-sm border border-blue-400/30">
          {testimonial.metric}
        </div>
      )}

      {/* Verified Client Badge on Top Right */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-2.5 py-0.5 text-[10.5px] font-medium text-white border border-white/20">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        Verified Review
      </div>

      {/* Bottom Content: Name & Role on Left + Video Play Icon Button on Bottom Right */}
      <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-end justify-between gap-3">
        <div className="flex-1 pr-2">
          <p className="text-base font-bold text-white sm:text-lg leading-tight">
            {testimonial.name}
          </p>
          <p className="text-xs sm:text-sm text-white/80 mt-0.5 font-medium">
            {testimonial.role}
          </p>
          {testimonial.quote && (
            <p className="mt-2 text-[11.5px] sm:text-xs text-white/90 line-clamp-2 leading-relaxed italic border-l-2 border-blue-400 pl-2">
              "{testimonial.quote}"
            </p>
          )}
        </div>

        {/* Video Icon Badge (Matches screenshot: Circular white badge with blue play icon) */}
        <div
          aria-hidden="true"
          className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#0041CD] shadow-[0_8px_20px_rgba(0,0,0,0.3)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0041CD] group-hover:text-white"
        >
          <Play className="ml-0.5 h-4 w-4 sm:h-5 sm:w-5 fill-current" />
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const { headline, description, testimonials } = testimonialsContent;
  const scrollerRef = useRef<InfiniteScrollerHandle>(null);

  return (
    <section className="bg-white py-10 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 id="client-testimonials" className="text-3xl font-extrabold text-ink sm:text-4xl md:text-5xl">{headline}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted sm:text-lg">{description}</p>
        </Reveal>
      </div>

      <Reveal delayMs={150}>
        <div className="relative mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <InfiniteScroller
            ref={scrollerRef}
            items={testimonials.map((t) => (
              <TestimonialCard key={t.name + t.role} testimonial={t} />
            ))}
            itemClassName="w-[80%] sm:w-[46%] lg:w-[31%]"
            gapClassName="gap-4 sm:gap-5"
            autoPlay={false}
          />

          <button
            aria-label="Previous testimonial"
            onClick={() => scrollerRef.current?.scrollPrev()}
            className="absolute left-1 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full bg-google-blue p-2.5 text-white shadow-lg transition hover:brightness-110 sm:-left-4 sm:flex"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            aria-label="Next testimonial"
            onClick={() => scrollerRef.current?.scrollNext()}
            className="absolute right-1 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full bg-google-blue p-2.5 text-white shadow-lg transition hover:brightness-110 sm:-right-4 sm:flex"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </Reveal>

      {/* =========================================================
          VERIFIED CLIENT REVIEWS (Exact 1:1 match of screenshot 2)
          ========================================================= */}
      <div className="relative mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              quote:
                "“IGR Digital took our organic traffic from flat to 3x in two quarters. Their strategy, communication and execution have been outstanding.”",
              name: "D. Patel",
              location: "Austin, US",
              avatar:
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80&fm=webp",
            },
            {
              quote:
                "“They actually understand our market — not a copy-paste playbook. Working with IGR Digital has been a game changer for our brand.”",
              name: "S. Khan",
              location: "Dubai, UAE",
              avatar:
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80&fm=webp",
            },
            {
              quote:
                "“They helped us grow organically, improve our rankings and bring in quality leads. The team is professional, responsive and results-driven.”",
              name: "L. Meyer",
              location: "Berlin, DE",
              avatar:
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80&fm=webp",
            },
            {
              quote:
                "“Best SEO partner we’ve worked with across four countries. Their expertise, transparency and support are unmatched.”",
              name: "M. Chen",
              location: "Toronto, CA",
              avatar:
                "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80&fm=webp",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div>
                {/* 5 Prominent Yellow Stars + Lavender Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1.5 text-[#fbbf24]">
                    {[...Array(5)].map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        size={20}
                        className="fill-[#fbbf24] text-[#fbbf24] drop-shadow-xs"
                      />
                    ))}
                  </div>
                  <Quote
                    size={26}
                    className="fill-[#a5b4fc] text-[#a5b4fc] opacity-80"
                  />
                </div>

                {/* Review Text */}
                <p className="text-[13.5px] leading-relaxed text-slate-700 font-normal">
                  {item.quote}
                </p>
              </div>

              {/* Divider & Author Footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  width={40}
                  height={40}
                  loading="lazy"
                  className="h-10 w-10 rounded-full object-cover shrink-0 shadow-xs"
                />
                <div>
                  <h3 className="text-sm font-bold text-slate-900 leading-tight">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                    <span className="text-slate-400">📍</span>
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
