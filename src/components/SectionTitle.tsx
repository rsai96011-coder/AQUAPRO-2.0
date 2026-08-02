import { type ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionTitleProps {
  index: string;
  title: string;
  code?: string;
  icon?: ReactNode;
}

export default function SectionTitle({ index, title, code, icon }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-2"
    >
      <div className="flex items-center gap-3">
        {icon && (
          <span className="text-neon-cyan drop-shadow-[0_0_8px_rgba(0,243,255,0.6)]">{icon}</span>
        )}
        <span className="font-mono text-xs tracking-[0.3em] text-neon-cyan/70">
          {index}
        </span>
      </div>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h1 className="font-display text-3xl font-bold uppercase tracking-wider text-white sm:text-4xl">
          {title}
        </h1>
        {code && (
          <span className="rounded-full border border-neon-cyan/40 bg-neon-cyan/10 px-3 py-1 font-mono text-[0.7rem] tracking-[0.2em] text-neon-cyan">
            JNTUK R23 · {code}
          </span>
        )}
      </div>
      <div className="mt-1 h-px w-full bg-gradient-to-r from-neon-cyan/60 via-neon-purple/40 to-transparent" />
    </motion.div>
  );
}
