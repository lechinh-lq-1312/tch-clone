"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface CountdownTimerProps {
  targetSeconds: number; // total seconds from now
  className?: string;
  variant?: "orange" | "dark" | "inline";
}

export default function CountdownTimer({
  targetSeconds,
  className,
  variant = "orange",
}: CountdownTimerProps) {
  const [remaining, setRemaining] = useState(targetSeconds);

  useEffect(() => {
    if (remaining <= 0) return;
    const id = setInterval(() => setRemaining((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [remaining]);

  const h = Math.floor(remaining / 3600);
  const m = Math.floor((remaining % 3600) / 60);
  const s = remaining % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  if (variant === "inline") {
    return (
      <span
        className={cn(
          "font-mono font-bold tabular-nums",
          "bg-brand-orange text-white px-2.5 py-0.5 rounded-full text-sm",
          className
        )}
      >
        {h > 0 ? `${pad(h)}:` : ""}{pad(m)}:{pad(s)}
      </span>
    );
  }

  const digits = h > 0
    ? [pad(h), pad(m), pad(s)]
    : [pad(m), pad(s)];
  const labels = h > 0
    ? ["giờ", "phút", "giây"]
    : ["phút", "giây"];

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {digits.map((d, i) => (
        <span key={i} className="flex items-center gap-1">
          <span
            className={cn(
              "countdown-digit",
              variant === "dark" && "bg-brand-purple"
            )}
          >
            {d}
          </span>
          {i < digits.length - 1 && (
            <span className="text-brand-orange font-bold text-xs">:</span>
          )}
        </span>
      ))}
    </div>
  );
}
