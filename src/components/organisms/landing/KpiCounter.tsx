"use client";

import { useEffect, useState } from "react";

export default function KpiCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const formattedValue = new Intl.NumberFormat("id-ID").format(value);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return;
    }

    let start: number | undefined;
    let frame = 0;
    const tick = (now: number) => {
      start ??= now;
      const progress = Math.min((now - start) / 1200, 1);
      setCount(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <>
      <span className="sr-only">
        {formattedValue}
        {suffix}
      </span>
      <span aria-hidden="true">
        {new Intl.NumberFormat("id-ID").format(count)}
        {suffix}
      </span>
    </>
  );
}
