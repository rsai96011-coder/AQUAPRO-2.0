import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  icon?: ReactNode;
  onChange: (v: number) => void;
}

export default function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  icon,
  onChange,
}: SliderProps) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 font-mono text-xs tracking-wider text-white/60">
          {icon && <span className="text-neon-cyan/80">{icon}</span>}
          {label}
        </label>
        <span className="font-display text-sm font-semibold neon-cyan">
          {value.toLocaleString()}
          {unit ? ` ${unit}` : ""}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="aqua-slider"
        style={{
          background: `linear-gradient(90deg, #00f3ff ${pct}%, rgba(255,255,255,0.1) ${pct}%)`,
        }}
      />
    </div>
  );
}
