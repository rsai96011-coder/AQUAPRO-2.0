import { motion } from "framer-motion";
import { Droplets, ArrowRight } from "lucide-react";
import ParticleField from "@/components/ParticleField";
import SectionBackdrop from "@/components/SectionBackdrop";
import GlassCard from "@/components/GlassCard";
import { paragraphs } from "@/lib/content";
import type { SectionId } from "@/components/Sidebar";

const RAIN_BG = "https://images.pexels.com/photos/8858709/pexels-photo-8858709.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

const MODULE_HIGHLIGHTS = [
  { code: "01", name: "Linear Algebra & Calculus", desc: "Unit conversion & numerical computation" },
  { code: "02", name: "Python Programming", desc: "Object-oriented calculation pipeline" },
  { code: "03", name: "BCME", desc: "Runoff coefficients & catchment physics" },
  { code: "04", name: "BEEE", desc: "Ultrasonic sensor telemetry & automation" },
];

interface HomeProps {
  onNavigate: (id: SectionId) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="relative">
      <SectionBackdrop src={RAIN_BG} alt="Rain on glass" />
      <ParticleField className="opacity-60" />

      <div className="relative space-y-12">
        {/* Hero */}
        <section className="flex flex-col items-center pt-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <Droplets className="h-20 w-20 text-neon-cyan drop-shadow-[0_0_25px_rgba(0,243,255,0.9)] animate-float-slow" />
            <span className="absolute inset-0 animate-pulse-glow rounded-full bg-neon-cyan/10 blur-2xl" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 font-display text-5xl font-black uppercase tracking-[0.15em] text-white sm:text-7xl"
            style={{ textShadow: "0 0 30px rgba(0,243,255,0.5)" }}
          >
            AQUA<span className="neon-cyan">PRO</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-4 max-w-2xl font-mono text-sm leading-relaxed text-white/60"
          >
            A futuristic rainwater harvesting calculator that tells you whether a roof
            is worth harvesting from — and exactly how many litres it will deliver.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 flex flex-wrap justify-center gap-2"
          >
            {["JNTUK R23", "FIRST YEAR PROJECT"].map((b) => (
              <span
                key={b}
                className="rounded-full border border-neon-cyan/40 bg-neon-cyan/10 px-4 py-1.5 font-mono text-[0.7rem] tracking-[0.2em] text-neon-cyan"
              >
                {b}
              </span>
            ))}
          </motion.div>

          {/* Formula */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 rounded-xl border border-neon-amber/50 bg-neon-amber/[0.07] px-6 py-4"
          >
            <p className="font-display text-sm tracking-wider text-neon-amber sm:text-base">
              Net Harvestable Volume = Area × Rainfall × Runoff Coefficient
            </p>
          </motion.div>
        </section>

        {/* Hero image + overlay stats */}
        <section>
          <GlassCard initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="overflow-hidden p-0">
            <div className="relative h-full min-h-[280px]">
              <img
                src={RAIN_BG}
                alt="Raindrops on glass"
                className="h-full w-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-space-950/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-mono text-[0.65rem] tracking-widest text-neon-cyan/70">
                  CATCHMENT · STORAGE · TELEMETRY
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  Roof catchment feeding a storage tank
                </p>
                <button
                  onClick={() => onNavigate("demo")}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-neon-cyan/50 bg-neon-cyan/10 px-4 py-2 font-mono text-xs tracking-wider text-neon-cyan transition-all hover:bg-neon-cyan/20 hover:shadow-neon"
                >
                  Launch Live Demo <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </GlassCard>
        </section>

        {/* Module highlights */}
        <section>
          <h2 className="mb-4 font-display text-lg font-bold uppercase tracking-wider text-white/80">
            Project Modules
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MODULE_HIGHLIGHTS.map((m, i) => (
              <GlassCard
                key={m.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="cursor-pointer p-5"
                onClick={() => onNavigate(["home", "math", "ip", "bcme", "beee", "demo"][Number(m.code)] as SectionId)}
              >
                <span className="font-mono text-[0.6rem] tracking-widest text-neon-cyan/50">
                  MODULE {m.code}
                </span>
                <p className="mt-2 font-display text-base font-semibold text-white">{m.name}</p>
                <p className="mt-1 font-mono text-[0.7rem] leading-relaxed text-white/50">{m.desc}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* About project */}
        <section>
          <h2 className="mb-4 font-display text-lg font-bold uppercase tracking-wider text-white/80">
            How our project works
          </h2>
          <GlassCard className="p-6">
            <div className="space-y-4">
              {paragraphs("Home").map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="font-mono text-sm leading-[1.75] text-white/65"
                >
                  {p}
                </motion.p>
              ))}
            </div>
          </GlassCard>
        </section>
      </div>
    </div>
  );
}
