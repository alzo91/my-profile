"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion, useInView } from "@/utils/use-in-view";

const DURATION_MS = 1200;

/** ease-out-quint, matching the site's motion curve. */
const easeOut = (t: number) => 1 - Math.pow(1 - t, 5);

/**
 * Counts up from 0 to `value` once visible (R-06 AC3).
 * Server HTML and no-JS/reduced-motion render the final value; screen readers
 * always get the final value via the sr-only copy.
 */
export function CountUp({
  value,
  suffix,
  localeTag,
}: {
  value: number;
  suffix: string;
  /** BCP 47 tag for number formatting ("10.000" vs "10,000"). */
  localeTag: string;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.15);
  const [current, setCurrent] = useState(value);
  const format = (n: number) =>
    `${new Intl.NumberFormat(localeTag).format(Math.round(n))}${suffix}`;

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    let frame = 0;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const progress = Math.min((now - start) / DURATION_MS, 1);
      setCurrent(value * easeOut(progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      setCurrent(value);
    };
  }, [inView, value]);

  return (
    <span ref={ref}>
      <span aria-hidden className="tabular-nums">
        {format(current)}
      </span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
