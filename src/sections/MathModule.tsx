import { motion } from "framer-motion";
import { Sigma, Ruler, CloudRain, Box, ArrowLeftRight } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import SectionBackdrop from "@/components/SectionBackdrop";
import GlassCard from "@/components/GlassCard";
import ScrollPanel from "@/components/ScrollPanel";
import StatCard from "@/components/StatCard";
import { paragraphs } from "@/lib/content";
import { SQFT_TO_SQM } from "@/lib/engine";

const MATH_BG =
  "https://images.pexels.com/photos/12755815/pexels-photo-12755815.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

// Conversion-factor points for the wireframe graph (sqft -> sqm)
const CONVERSION_POINTS = Array.from({ length: 11 }, (_, i) => ({
  sqft: i * 100,
  sqm: +(i * 100 * SQFT_TO_SQM).toFixed(2),
}));

const MAX_SQM = CONVERSION_POINTS[CONVERSION_POINTS.length - 1].sqm;

export default function MathModule() {
  return (
    <div className="relative space-y-8">
      <SectionBackdrop src={MATH_BG} alt="Abstract geometry" />
      <SectionTitle index="MODULE 01 · 23BS1101" title="Linear Algebra & Calculus" code="23BS1101" icon={<Sigma className="h-6 w-6" />} />

      <div className="grid gap-6 lg:grid-cols-3">
        <StatCard label="1 SQ FT" value="0.092903 m²" icon={<Ruler className="h-4 w-4" />} accent="cyan" />
        <StatCard label="1 MM" value="0.001 m" icon={<CloudRain className="h-4 w-4" />} accent="purple" />
        <StatCard label="1 m³" value="1000 L" icon={<Box className="h-4 w-4" />} accent="amber" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* 3D wireframe graph */}
        <GlassCard initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <ArrowLeftRight className="h-4 w-4 text-neon-cyan" />
            <h3 className="font-display text-base font-semibold uppercase tracking-wider text-white">
              sqft → sqm · Conversion Wireframe
            </h3>
          </div>
          <WireframeGraph />
        </GlassCard>

        {/* Formula box */}
        <GlassCard initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col justify-center gap-4 p-6">
          <h3 className="font-display text-base font-semibold uppercase tracking-wider text-white/80">
            Core Formula
          </h3>
          <div className="rounded-xl border border-neon-amber/50 bg-neon-amber/[0.07] px-5 py-6 text-center shadow-[0_0_30px_rgba(255,210,63,0.15)]">
            <p className="font-display text-lg font-bold tracking-wide text-neon-amber" style={{ textShadow: "0 0 14px rgba(255,210,63,0.5)" }}>
              Net Volume = Area × Rainfall × Coefficient
            </p>
            <p className="mt-3 font-mono text-[0.7rem] text-white/45">
              (Area in m² × Rainfall in m × Coefficient) × 1000 = Litres
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4 font-mono text-[0.7rem] leading-relaxed text-white/55">
            <p className="text-neon-cyan/80">// unit-consistency chain</p>
            <p>m² × m × (dimensionless) × 1000 → L</p>
          </div>
        </GlassCard>
      </div>

      {/* Scrollable write-up */}
      <GlassCard className="p-6">
        <h3 className="mb-4 font-display text-base font-semibold uppercase tracking-wider text-white/80">
          Detailed Write-up
        </h3>
        <ScrollPanel maxHeight={400}>
          <div className="space-y-4 pr-3">
            {paragraphs("Linear Algebra & Calculus").map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="font-mono text-sm leading-[1.75] text-white/65"
              >
                <span className="mr-2 font-display text-xs text-neon-cyan/60">§{i + 1}</span>
                {p}
              </motion.p>
            ))}
          </div>
        </ScrollPanel>
      </GlassCard>
    </div>
  );
}

/** Stylised isometric wireframe line graph rendered in SVG. */
function WireframeGraph() {
  const W = 460;
  const H = 280;
  const padL = 50;
  const padB = 40;
  const padT = 20;
  const plotW = W - padL - 20;
  const plotH = H - padB - padT;

  const x = (sqft: number) => padL + (sqft / 1000) * plotW;
  const y = (sqm: number) => padT + plotH - (sqm / MAX_SQM) * plotH;

  const linePath = CONVERSION_POINTS.map((p, i) => `${i === 0 ? "M" : "L"} ${x(p.sqft)} ${y(p.sqm)}`).join(" ");
  const areaPath = `${linePath} L ${x(1000)} ${padT + plotH} L ${padL} ${padT + plotH} Z`;

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ minWidth: 360 }}>
        <defs>
          <linearGradient id="wf-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00f3ff" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#00f3ff" stopOpacity="0" />
          </linearGradient>
          <filter id="wf-glow">
            <feGaussianBlur stdDeviation="2.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* grid */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <line
            key={`h${t}`}
            x1={padL}
            x2={W - 20}
            y1={padT + plotH * t}
            y2={padT + plotH * t}
            stroke="rgba(0,243,255,0.1)"
            strokeWidth="1"
          />
        ))}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <line
            key={`v${t}`}
            y1={padT}
            y2={padT + plotH}
            x1={padL + plotW * t}
            x2={padL + plotW * t}
            stroke="rgba(0,243,255,0.1)"
            strokeWidth="1"
          />
        ))}

        {/* axes */}
        <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="rgba(0,243,255,0.4)" strokeWidth="1.5" />
        <line x1={padL} y1={padT + plotH} x2={W - 20} y2={padT + plotH} stroke="rgba(0,243,255,0.4)" strokeWidth="1.5" />

        {/* area + line */}
        <motion.path
          d={areaPath}
          fill="url(#wf-area)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />
        <motion.path
          d={linePath}
          fill="none"
          stroke="#00f3ff"
          strokeWidth="2.5"
          filter="url(#wf-glow)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />

        {/* points */}
        {CONVERSION_POINTS.map((p, i) => (
          <motion.circle
            key={p.sqft}
            cx={x(p.sqft)}
            cy={y(p.sqm)}
            r="3"
            fill="#050505"
            stroke="#bc13fe"
            strokeWidth="1.5"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + i * 0.06 }}
          />
        ))}

        {/* labels */}
        <text x={padL} y={padT - 6} fill="#00f3ff" fontSize="10" fontFamily="JetBrains Mono">sqm</text>
        <text x={W - 30} y={padT + plotH + 30} fill="#00f3ff" fontSize="10" fontFamily="JetBrains Mono">sqft</text>
        {[0, 250, 500, 750, 1000].map((v) => (
          <text key={v} x={x(v)} y={padT + plotH + 16} fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="JetBrains Mono" textAnchor="middle">
            {v}
          </text>
        ))}
      </svg>
    </div>
  );
}
