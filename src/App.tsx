import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Droplets } from "lucide-react";
import Sidebar, { type SectionId } from "@/components/Sidebar";
import Home from "@/sections/Home";
import MathModule from "@/sections/MathModule";
import ProgrammingModule from "@/sections/ProgrammingModule";
import BcmeModule from "@/sections/BcmeModule";
import BeeeModule from "@/sections/BeeeModule";
import DemoSection from "@/sections/DemoSection";

export default function App() {
  const [active, setActive] = useState<SectionId>("home");
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-space-950 text-white">
      {/* Global background grid */}
      <div className="pointer-events-none fixed inset-0 -z-20 bg-grid opacity-40" />
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(ellipse_at_top,rgba(0,243,255,0.08),transparent_60%)]" />

      <Sidebar active={active} onSelect={setActive} open={navOpen} onClose={() => setNavOpen(false)} />

      {/* Main */}
      <div className="lg:pl-72">
        {/* Mobile topbar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-space-950/80 px-4 py-3 backdrop-blur-xl lg:hidden">
          <div className="flex items-center gap-2">
            <Droplets className="h-6 w-6 text-neon-cyan" />
            <span className="font-display text-base font-extrabold tracking-wider">
              AQUA<span className="neon-cyan">PRO</span>
            </span>
          </div>
          <button
            onClick={() => setNavOpen(true)}
            className="rounded-lg border border-white/10 p-2 text-white/70 hover:text-neon-cyan"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        <main className="relative mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {active === "home" && <Home onNavigate={setActive} />}
              {active === "math" && <MathModule />}
              {active === "ip" && <ProgrammingModule />}
              {active === "bcme" && <BcmeModule />}
              {active === "beee" && <BeeeModule />}
              {active === "demo" && <DemoSection />}
            </motion.div>
          </AnimatePresence>

          {/* Footer */}
          <footer className="mt-16 border-t border-white/10 pt-6 text-center">
            <p className="font-mono text-[0.65rem] tracking-widest text-white/40">
              AQUAPRO · JNTUK R23 B.TECH FIRST YEAR PROJECT
            </p>
            <div className="mt-2 flex justify-center">
              <div className="h-px w-32 bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent" />
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
