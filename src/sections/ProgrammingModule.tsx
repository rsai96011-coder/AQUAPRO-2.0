import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Terminal, BookOpen, Workflow } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import SectionBackdrop from "@/components/SectionBackdrop";
import GlassCard from "@/components/GlassCard";
import ScrollPanel from "@/components/ScrollPanel";
import CodeWindow, { K, S, C, N, F, V } from "@/components/CodeWindow";
import { paragraphs } from "@/lib/content";

const CODE_BG =
  "https://images.pexels.com/photos/6424591/pexels-photo-6424591.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

type Tab = "code" | "theory";

export default function ProgrammingModule() {
  const [tab, setTab] = useState<Tab>("code");

  return (
    <div className="relative space-y-8">
      <SectionBackdrop src={CODE_BG} alt="Code on screen" />
      <SectionTitle index="MODULE 02 · 23ES1103" title="Python Programming" code="23ES1103" icon={<Code2 className="h-6 w-6" />} />

      {/* Pipeline overview */}
      <GlassCard className="p-6">
        <div className="mb-4 flex items-center gap-2">
          <Workflow className="h-4 w-4 text-neon-cyan" />
          <h3 className="font-display text-base font-semibold uppercase tracking-wider text-white">
            Core Programming Pipeline
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {["Inputs", "Normalise", "Gross Yield", "First-Flush", "Net Yield", "Monthly Sim", "Feasibility", "Report"].map((step, i, arr) => (
            <div key={step} className="flex items-center gap-2">
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="rounded-lg border border-neon-cyan/30 bg-neon-cyan/[0.06] px-3 py-1.5 font-mono text-[0.7rem] text-neon-cyan"
              >
                {String(i).padStart(2, "0")} · {step}
              </motion.span>
              {i < arr.length - 1 && <span className="text-neon-purple/60">→</span>}
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Tabbed interface */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Tabs */}
        <div className="lg:col-span-2">
          <div className="mb-4 inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
            <TabButton active={tab === "code"} onClick={() => setTab("code")} icon={<Terminal className="h-4 w-4" />}>
              Code Logic
            </TabButton>
            <TabButton active={tab === "theory"} onClick={() => setTab("theory")} icon={<BookOpen className="h-4 w-4" />}>
              Theoretical Explanation
            </TabButton>
          </div>

          <AnimatePresence mode="wait">
            {tab === "code" ? (
              <motion.div
                key="code"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <CodeWindow title="engine.py · RainwaterHarvestingCalculator">
                  <CodeContent />
                </CodeWindow>
              </motion.div>
            ) : (
              <motion.div
                key="theory"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard className="p-6">
                  <ScrollPanel maxHeight={460}>
                    <div className="space-y-4 pr-3">
                      {paragraphs("Introduction to Programming").map((p, i) => (
                        <p key={i} className="font-mono text-sm leading-[1.75] text-white/65">
                          <span className="mr-2 font-display text-xs text-neon-cyan/60">§{i + 1}</span>
                          {p}
                        </p>
                      ))}
                    </div>
                  </ScrollPanel>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs tracking-wider transition-all ${
        active ? "bg-neon-cyan/15 text-neon-cyan shadow-neon" : "text-white/50 hover:text-white"
      }`}
    >
      {icon}
      {children}
    </button>
  );
}

function CodeContent() {
  return (
    <div>
      <span className="block"><C>{`# engine.py — Rainwater Harvesting Calculator`}</C></span>
      <span className="block"><C>{`# JNTUK R23 · Rainwater Harvesting Calculator`}</C></span>
      <span className="block">&nbsp;</span>
      <span className="block"><K>import</K> json</span>
      <span className="block"><K>import</K> bcme</span>
      <span className="block">&nbsp;</span>
      <span className="block"><K>class</K> <V>RainwaterHarvestingCalculator</V>:</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;<C>{`# conversion factor from international foot`}</C></span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;SQFT_TO_SQM = <N>0.092903</N></span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;TANK_HEIGHT_M = <N>1.5</N></span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;SPEED_OF_SOUND = <N>343</N>  <C>{`# m/s`}</C></span>
      <span className="block">&nbsp;</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;<K>def</K> <F>__init__</F>(<K>self</K>, area, area_unit, annual_rainfall_mm,</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;material, tank_capacity_l, daily_demand_l,</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;rain_events_per_year):</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<K>self</K>.area = area</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<K>self</K>.area_unit = area_unit</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<K>self</K>.annual_rainfall_mm = annual_rainfall_mm</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<K>self</K>.material = material</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<K>self</K>.tank_capacity_l = tank_capacity_l</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<K>self</K>.daily_demand_l = daily_demand_l</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<K>self</K>.rain_events_per_year = rain_events_per_year</span>
      <span className="block">&nbsp;</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;<K>def</K> <F>report</F>(<K>self</K>, sensor_level_percent=<N>55.0</N>):</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<C>{`# 1. normalise inputs to SI`}</C></span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;area_sqm = <K>self</K>.area <K>if</K> <K>self</K>.area_unit == <S>"m2"</S> \</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<K>else</K> <K>self</K>.area * <K>self</K>.SQFT_TO_SQM</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;rainfall_m = <K>self</K>.annual_rainfall_mm / <N>1000</N></span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;coeff = bcme.RUNOFF_COEFFICIENTS[<K>self</K>.material]</span>
      <span className="block">&nbsp;</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<C>{`# 2. gross & net yield (litres)`}</C></span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;gross = area_sqm * rainfall_m * <N>1000</N></span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;first_flush = area_sqm * <N>0.2</N> * <K>self</K>.rain_events_per_year</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;net = <F>max</F>(<N>0</N>, gross - <F>min</F>(gross * <N>0.95</N>, first_flush))</span>
      <span className="block">&nbsp;</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<C>{`# 3. feasibility grade`}</C></span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;coverage = net / (<K>self</K>.daily_demand_l * <N>365</N>)</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;grade = (<S>"EXCELLENT"</S> <K>if</K> coverage &gt;= <N>0.9</N> <K>else</K></span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<S>"VIABLE"</S> <K>if</K> coverage &gt;= <N>0.6</N> <K>else</K></span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<S>"MARGINAL"</S> <K>if</K> coverage &gt;= <N>0.3</N> <K>else</K> <S>"INSUFFICIENT"</S>)</span>
      <span className="block">&nbsp;</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<C>{`# 4. monthly mass-balance simulation`}</C></span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;stored, sim = <N>0</N>, []</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<K>for</K> w <K>in</K> MONTH_WEIGHTS:  <C>{`# sums ~1.0`}</C></span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;inflow = net * w</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;overflow = <F>max</F>(<N>0</N>, inflow - (<K>self</K>.tank_capacity_l - stored))</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;stored = <F>max</F>(<N>0</N>, stored + inflow - overflow - demand)</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;sim.append({"{"}inflow, overflow, stored{"}"})</span>
      <span className="block">&nbsp;</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<K>return</K> {"{"}<S>"results"</S>: {"{...}"}, <S>"feasibility"</S>: {"{...}"},</span>
      <span className="block">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<S>"simulation"</S>: sim, <S>"telemetry"</S>: telemetry{"}"}</span>
    </div>
  );
}
