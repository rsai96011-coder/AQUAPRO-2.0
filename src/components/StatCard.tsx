import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: ReactNode;
  accent?: "cyan" | "purple" | "amber";
  delay?: number;
}

const accentMap = {
  cyan: "text-neon-cyan",
  purple: "text-neon-purple",
  amber: "text-neon-amber",
};

export default function StatCard({
  label,
  value,
  hint,
  icon,
  accent = "cyan",
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4 }}
      className="glass border-glow rounded-xl p-4"
    >
      <div className="flex items-start justify-between">
        <span className="font-mono text-[0.6rem] tracking-widest text-white/45">{label}</span>
        {icon && <span className={accentMap[accent]}>{icon}</span>}
      </div>
      <div className={`mt-2 font-display text-2xl font-bold ${accentMap[accent]}`}>
        {value}
      </div>
      {hint && <p className="mt-1 font-mono text-[0.65rem] text-white/40">{hint}</p>}
    </motion.div>
  );
}
