import { motion } from "framer-motion";

interface RadialGaugeProps {
  /** 0 - 1 */
  value: number;
  label?: string;
  display?: string;
  color?: string;
  size?: number;
}

/**
 * Circular progress gauge with neon gradient stroke.
 */
export default function RadialGauge({
  value,
  label,
  display,
  color = "#00f3ff",
  size = 160,
}: RadialGaugeProps) {
  const clamped = Math.max(0, Math.min(1, value));
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ * (1 - clamped);
  const id = `gauge-${color.replace("#", "")}`;

  return (
    <div className="relative flex flex-col items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor="#bc13fe" />
          </linearGradient>
          <filter id={`${id}-glow`}>
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          filter={`url(#${id}-glow)`}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="font-display text-2xl font-bold"
          style={{ color, textShadow: `0 0 10px ${color}80` }}
        >
          {display ?? `${Math.round(clamped * 100)}%`}
        </span>
        {label && <span className="mt-1 font-mono text-[0.6rem] tracking-widest text-white/50">{label}</span>}
      </div>
    </div>
  );
}
