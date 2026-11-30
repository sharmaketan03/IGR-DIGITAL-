"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";

export default function FloatingActions() {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const pathname = usePathname();
  const isContactPage = pathname === "/contact" || pathname === "/contact/";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <aside aria-label="Quick contact and navigation options">
      {/* 1. TALK TO US — Hidden when user is already on the contact page */}
      {!isContactPage && (
        <Link
          href="/contact"
          aria-label="Talk to us"
          className="fixed bottom-[32%] sm:bottom-[24%] right-0 z-40 rounded-l-xl border border-r-0 border-slate-200/90 bg-white px-1.5 sm:px-2.5 py-3 sm:py-4 shadow-[-3px_4px_16px_rgba(0,0,0,0.08)] transition-all duration-300 hover:bg-slate-50 hover:shadow-[-5px_6px_22px_rgba(0,0,0,0.14)] hover:-translate-x-1"
        >
          <span
            className="block text-xs sm:text-[15px] font-bold tracking-tight text-[#0070e0] select-none"
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
            }}
          >
            Talk To us
          </span>
        </Link>
      )}

      {/* 2. BOTTOM RIGHT CONTROLS: "To Top" Capsule + Animated WhatsApp Icon */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-end gap-2 sm:gap-3 select-none">
        {/* "To Top" Capsule Button — Exact match of screenshot:
            White pill capsule, subtle lavender/slate border (#b8c4d6), black text, crisp arrow */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top of page"
          className={`group flex flex-col items-center justify-center gap-1 sm:gap-1.5 rounded-full border-[1.5px] border-[#9baac3] bg-white text-slate-900 px-2 sm:px-2.5 py-2.5 sm:py-3.5 shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-all duration-300 hover:border-slate-700 hover:shadow-[0_6px_22px_rgba(0,0,0,0.15)] active:scale-95 ${
            showTopBtn
              ? "translate-y-0 opacity-100 pointer-events-auto"
              : "translate-y-4 opacity-0 pointer-events-none"
          }`}
        >
          {/* Arrow with subtle upward hover pulse */}
          <ArrowUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-900 stroke-[2.8] transition-transform duration-300 group-hover:-translate-y-0.5" />
          
          <span
            className="text-[11px] sm:text-[12.5px] font-bold tracking-normal text-slate-900 select-none"
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
            }}
          >
            To Top
          </span>
        </button>

        {/* Animated WhatsApp Button with Continuous Waves/Tarangein (Untouched) */}
        <div className="relative flex items-center justify-center">
          {/* Wave / Ripple Ring 1 (Trang animation) */}
          <span
            className="pointer-events-none absolute h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#25D366] opacity-75 animate-ping"
            style={{ animationDuration: "2s" }}
            aria-hidden="true"
          />

          {/* Wave / Ripple Ring 2 (Staggered larger wave) */}
          <span
            className="pointer-events-none absolute h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-[#25D366]/40 animate-pulse"
            style={{ animationDuration: "2.5s" }}
            aria-hidden="true"
          />

          {/* Main WhatsApp Button */}
          <a
            href="https://wa.me/919772925270"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="group relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_25px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-110 hover:shadow-[0_12px_32px_rgba(37,211,102,0.6)] active:scale-95"
          >
            {/* Subtle Online Status Dot */}
            <span
              className="absolute -top-0.5 -right-0.5 flex h-3 w-3 sm:h-3.5 sm:w-3.5"
              aria-hidden="true"
            >
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full border-2 border-white bg-emerald-500" />
            </span>

            {/* Official WhatsApp SVG Icon */}
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6 sm:h-7 sm:w-7 fill-current transition-transform duration-300 group-hover:rotate-6"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.53 7.35C9.36 7.35 9.09 7.41 8.86 7.66C8.63 7.91 7.99 8.51 7.99 9.74C7.99 10.97 8.89 12.16 9.01 12.33C9.13 12.5 10.74 15.11 13.27 16.11C15.38 16.94 15.81 16.78 16.27 16.74C16.72 16.7 17.73 16.14 17.94 15.56C18.15 14.97 18.15 14.47 18.09 14.37C18.03 14.26 17.86 14.2 17.61 14.08C17.36 13.95 16.14 13.35 15.91 13.27C15.68 13.19 15.52 13.14 15.35 13.39C15.18 13.64 14.71 14.2 14.56 14.37C14.42 14.53 14.27 14.56 14.02 14.43C13.77 14.31 12.97 14.05 12.02 13.2C11.28 12.54 10.78 11.73 10.63 11.48C10.49 11.23 10.62 11.1 10.74 10.97C10.86 10.86 11 10.67 11.12 10.53C11.25 10.38 11.29 10.28 11.37 10.11C11.45 9.95 11.41 9.8 11.35 9.68C11.29 9.55 10.8 8.35 10.59 7.86C10.39 7.37 10.19 7.44 10.04 7.43C9.9 7.43 9.73 7.35 9.53 7.35Z" />
            </svg>
          </a>
        </div>
      </div>
    </aside>
  );
}
