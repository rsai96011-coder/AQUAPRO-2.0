import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { Circle, X as Dot } from "lucide-react";

interface CodeWindowProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

/**
 * VS Code-style terminal window shell.
 * Renders syntax-highlighted code in a dark, captioned frame.
 */
export default function CodeWindow({ title = "aquapro.py", children, className = "" }: CodeWindowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`overflow-hidden rounded-xl border border-white/10 bg-[#0b0d14]/90 shadow-2xl ${className}`}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
        <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        <span className="ml-3 flex items-center gap-1.5 font-mono text-xs text-white/50">
          <Circle className="h-3 w-3 fill-current text-neon-cyan/60" />
          {title}
        </span>
      </div>
      {/* Body */}
      <div className="scroll-neon overflow-x-auto p-4 text-left">
        <pre className="font-mono text-[0.78rem] leading-relaxed text-white/85">
          <code>{children}</code>
        </pre>
      </div>
    </motion.div>
  );
}

// Lightweight syntax token helpers -----------------------------------------
export const K = ({ children }: { children: ReactNode }) => (
  <span className="text-[#bc13fe]">{children}</span>
); // keyword
export const S = ({ children }: { children: ReactNode }) => (
  <span className="text-[#39ff8b]">{children}</span>
); // string
export const C = ({ children }: { children: ReactNode }) => (
  <span className="text-white/35 italic">{children}</span>
); // comment
export const N = ({ children }: { children: ReactNode }) => (
  <span className="text-[#ffd23f]">{children}</span>
); // number
export const F = ({ children }: { children: ReactNode }) => (
  <span className="text-[#00f3ff]">{children}</span>
); // function
export const V = ({ children }: { children: ReactNode }) => (
  <span className="text-[#ff8a65]">{children}</span>
); // variable / class
export const D = ({ children }: { children: ReactNode }) => (
  <Dot className="inline h-2 w-2 fill-current text-neon-cyan/70" />
);
