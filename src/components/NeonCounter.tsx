import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";

interface NeonCounterProps {
  value: number;
  className?: string;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

/**
 * Neon number that flips / counts up to `value`.
 * Uses a smoothed animation and a subtle per-digit flicker glow.
 */
export default function NeonCounter({
  value,
  className = "",
  suffix = "",
  prefix = "",
  duration = 0.8,
}: NeonCounterProps) {
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => {
        setDisplay(formatNumber(v));
      },
    });
    return () => controls.stop();
  }, [value, duration, motionValue]);

  return (
    <span
      ref={ref}
      className={`font-display tabular-nums ${className}`}
      style={{
        textShadow:
          "0 0 8px rgba(0,243,255,0.6), 0 0 20px rgba(0,243,255,0.35)",
      }}
    >
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

function formatNumber(v: number): string {
  if (v >= 1_000_000) return (v / 1_000_000).toFixed(2) + "M";
  if (v >= 10_000) return Math.round(v).toLocaleString("en-US");
  if (v >= 1000) return Math.round(v).toLocaleString("en-US");
  return Math.round(v).toString();
}
