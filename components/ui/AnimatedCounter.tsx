"use client";

import React, { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  value: string | number;
  className?: string;
  duration?: number;
}

/**
 * AnimatedCounter parses numeric values with prefixes/suffixes (e.g., "15+", "500+", "4.9/5", "$45M+", "98%", "18,500+")
 * and runs a smooth count-up animation when scrolled into view.
 */
export default function AnimatedCounter({
  value,
  className = "",
  duration = 1600,
}: AnimatedCounterProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState<string>(() => String(value));
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const raw = String(value).trim();
    // Match prefix (like '$'), number with optional decimals, and suffix (like '+', '/5', '%', 'M+')
    const match = raw.match(/^([^0-9.]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);

    if (!match) {
      setDisplayValue(raw);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const prefersReduced =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

          if (prefersReduced) {
            setDisplayValue(raw);
            return;
          }

          let startTimestamp: number | null = null;

          const step = (currentTimestamp: number) => {
            if (startTimestamp === null) startTimestamp = currentTimestamp;
            const progress = Math.min(
              (currentTimestamp - startTimestamp) / duration,
              1
            );
            // Ease-out cubic
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            const currentNum = easedProgress * target;

            const formattedNum = decimals > 0
              ? currentNum.toFixed(decimals)
              : Math.round(currentNum).toLocaleString();

            setDisplayValue(`${prefix}${formattedNum}${suffix}`);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(raw);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration, hasAnimated]);

  return (
    <span ref={containerRef} className={className}>
      {displayValue}
    </span>
  );
}

