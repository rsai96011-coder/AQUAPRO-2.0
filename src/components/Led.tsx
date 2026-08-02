import { motion } from "framer-motion";

interface LedProps {
  state: "green" | "yellow" | "red";
  label: string;
}

const COLORS = {
  green: { bg: "#39ff8b", glow: "rgba(57,255,139,0.7)" },
  yellow: { bg: "#ffd23f", glow: "rgba(255,210,63,0.7)" },
  red: { bg: "#ff4d6d", glow: "rgba(255,77,109,0.7)" },
};

export default function Led({ state, label }: LedProps) {
  const c = COLORS[state];
  return (
    <div className="flex items-center gap-2.5">
      <motion.span
        className="relative inline-block h-3 w-3 rounded-full"
        style={{ background: c.bg }}
        animate={{ opacity: [1, 0.5, 1] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        <span
          className="absolute inset-0 rounded-full"
          style={{ boxShadow: `0 0 10px ${c.glow}, 0 0 20px ${c.glow}` }}
        />
      </motion.span>
      <span className="font-mono text-[0.65rem] tracking-widest text-white/60">{label}</span>
    </div>
  );
}
