import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Sigma,
  Code2,
  HardHat,
  Cpu,
  PlayCircle,
  Droplets,
  X,
  ChevronRight,
} from "lucide-react";

export type SectionId =
  | "home"
  | "math"
  | "ip"
  | "bcme"
  | "beee"
  | "demo";

interface NavItem {
  id: SectionId;
  label: string;
  short: string;
  icon: typeof Home;
}

const NAV: NavItem[] = [
  { id: "home", label: "Home", short: "00", icon: Home },
  { id: "math", label: "Linear Algebra & Calculus", short: "01", icon: Sigma },
  { id: "ip", label: "Python Programming", short: "02", icon: Code2 },
  { id: "bcme", label: "BCME · Civil & Mech", short: "03", icon: HardHat },
  { id: "beee", label: "BEEE · Electrical", short: "04", icon: Cpu },
  { id: "demo", label: "Live Demo", short: "05", icon: PlayCircle },
];

interface SidebarProps {
  active: SectionId;
  onSelect: (id: SectionId) => void;
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ active, onSelect, open, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-72 flex-col border-r border-white/10 bg-space-950/85 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Droplets className="h-8 w-8 text-neon-cyan drop-shadow-[0_0_10px_rgba(0,243,255,0.8)]" />
              <span className="absolute -right-1 -top-1 h-2 w-2 animate-pulse-glow rounded-full bg-neon-cyan" />
            </div>
            <div>
              <p className="font-display text-lg font-extrabold tracking-wider text-white">
                AQUA<span className="neon-cyan">PRO</span>
              </p>
              <p className="font-mono text-[0.6rem] tracking-[0.25em] text-neon-cyan/60">
                JNTUK R23
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-white/60 hover:text-neon-cyan lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="no-scrollbar flex-1 overflow-y-auto px-3 py-4">
          <p className="mb-2 px-2 font-mono text-[0.6rem] tracking-[0.3em] text-white/40">
            MODULES
          </p>
          <ul className="space-y-1">
            {NAV.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onSelect(item.id);
                      onClose();
                    }}
                    className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all duration-200 ${
                      isActive
                        ? "bg-neon-cyan/10 text-white"
                        : "text-white/55 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-glow"
                        className="absolute inset-0 -z-10 rounded-xl border border-neon-cyan/40 shadow-neon"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <Icon
                      className={`h-5 w-5 shrink-0 transition-colors ${
                        isActive ? "text-neon-cyan" : "text-white/40 group-hover:text-neon-cyan/80"
                      }`}
                    />
                    <span className="flex-1">
                      <span className="block font-mono text-[0.6rem] tracking-widest text-neon-cyan/50">
                        {item.short}
                      </span>
                      <span className="block text-sm font-medium leading-tight">{item.label}</span>
                    </span>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${
                        isActive ? "translate-x-0 text-neon-cyan" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="border-t border-white/10 px-5 py-4">
          <p className="font-mono text-[0.6rem] tracking-[0.25em] text-white/40">
            AQUAPRO · RAINWATER HARVESTING
          </p>
          <p className="mt-1 font-display text-sm font-semibold text-neon-cyan">
            JNTUK R23 B.TECH
          </p>
        </div>
      </aside>
    </>
  );
}
