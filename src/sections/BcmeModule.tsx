import { useState } from "react";
import { motion } from "framer-motion";
import { HardHat, Layers, Gauge, Database } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import SectionBackdrop from "@/components/SectionBackdrop";
import GlassCard from "@/components/GlassCard";
import ScrollPanel from "@/components/ScrollPanel";
import RadialGauge from "@/components/RadialGauge";
import { paragraphs } from "@/lib/content";
import { RUNOFF_COEFFICIENTS, listMaterials } from "@/lib/engine";

const ROOF_BG =
  "https://images.pexels.com/photos/5391969/pexels-photo-5391969.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

export default function BcmeModule() {
  const materials = listMaterials();
  const [selected, setSelected] = useState("Metal");
  const coefficient = RUNOFF_COEFFICIENTS[selected];

  return (
    <div className="relative space-y-8">
      <SectionBackdrop src={ROOF_BG} alt="Concrete rooftop catchment" />
      <SectionTitle index="MODULE 03 · 23ES1102" title="BCME · Civil & Mechanical" code="23ES1102" icon={<HardHat className="h-6 w-6" />} />

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        {/* Material selector */}
        <GlassCard initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Layers className="h-4 w-4 text-neon-cyan" />
            <h3 className="font-display text-base font-semibold uppercase tracking-wider text-white">
              Interactive Material Selector
            </h3>
          </div>
          <p className="mb-4 font-mono text-xs text-white/50">
            Select a roofing material to see its runoff coefficient and efficiency.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {materials.map((mat) => {
              const isActive = selected === mat;
              return (
                <button
                  key={mat}
                  onClick={() => setSelected(mat)}
                  className={`relative rounded-xl border p-4 text-center transition-all duration-300 ${
                    isActive
                      ? "border-neon-cyan/60 bg-neon-cyan/10 shadow-neon"
                      : "border-white/10 bg-white/[0.02] hover:border-neon-cyan/30"
                  }`}
                >
                  <span className={`block font-mono text-xs ${isActive ? "text-neon-cyan" : "text-white/70"}`}>
                    {mat}
                  </span>
                  <span className="mt-1 block font-display text-lg font-bold text-white">
                    {RUNOFF_COEFFICIENTS[mat].toFixed(2)}
                  </span>
                </button>
              );
            })}
          </div>
        </GlassCard>

        {/* Gauge */}
        <GlassCard initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col items-center justify-center p-6">
          <div className="mb-4 flex items-center gap-2 self-start">
            <Gauge className="h-4 w-4 text-neon-purple" />
            <h3 className="font-display text-base font-semibold uppercase tracking-wider text-white">
              Efficiency Coefficient
            </h3>
          </div>
          <motion.div
            key={selected}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <RadialGauge
              value={coefficient}
              display={`${(coefficient * 100).toFixed(0)}%`}
              label={selected.toUpperCase()}
              color={coefficient >= 0.85 ? "#39ff8b" : coefficient >= 0.7 ? "#ffd23f" : "#ff4d6d"}
              size={200}
            />
          </motion.div>
          <div className="mt-4 flex gap-6 text-center">
            <div>
              <p className="font-mono text-[0.6rem] tracking-widest text-white/40">METAL</p>
              <p className="font-display text-sm font-bold neon-cyan">0.95</p>
            </div>
            <div className="border-l border-white/10 pl-6">
              <p className="font-mono text-[0.6rem] tracking-widest text-white/40">CONCRETE</p>
              <p className="font-display text-sm font-bold neon-amber">0.85</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Full coefficients table */}
      <GlassCard className="p-6">
        <div className="mb-4 flex items-center gap-2">
          <Database className="h-4 w-4 text-neon-cyan" />
          <h3 className="font-display text-base font-semibold uppercase tracking-wider text-white">
            Runoff Coefficients — All Materials
          </h3>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {materials.map((mat) => (
            <div
              key={mat}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3"
            >
              <span className="font-mono text-sm text-white/75">{mat}</span>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${RUNOFF_COEFFICIENTS[mat] * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
                <span className="font-display text-sm font-bold neon-cyan">
                  {RUNOFF_COEFFICIENTS[mat].toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Scrollable physics write-up */}
      <GlassCard className="p-6">
        <h3 className="mb-4 font-display text-base font-semibold uppercase tracking-wider text-white/80">
          The Physics of Runoff
        </h3>
        <ScrollPanel maxHeight={400}>
          <div className="space-y-4 pr-3">
            {paragraphs("BCME").map((p, i) => (
              <p key={i} className="font-mono text-sm leading-[1.75] text-white/65">
                <span className="mr-2 font-display text-xs text-neon-cyan/60">§{i + 1}</span>
                {p}
              </p>
            ))}
          </div>
        </ScrollPanel>
      </GlassCard>
    </div>
  );
}
