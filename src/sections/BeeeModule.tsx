import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Activity, Radio, Zap, Gauge as GaugeIcon } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import SectionBackdrop from "@/components/SectionBackdrop";
import GlassCard from "@/components/GlassCard";
import ScrollPanel from "@/components/ScrollPanel";
import RadialGauge from "@/components/RadialGauge";
import Led from "@/components/Led";
import StatCard from "@/components/StatCard";
import { paragraphs } from "@/lib/content";
import { computeTelemetry, adcQuantise, adcToVoltage, type Telemetry } from "@/lib/engine";

const CIRCUIT_BG =
  "https://images.pexels.com/photos/6636458/pexels-photo-6636458.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

export default function BeeeModule() {
  const [level, setLevel] = useState(55);
  const [telemetry, setTelemetry] = useState<Telemetry>(() => computeTelemetry(55));
  const [history, setHistory] = useState<number[]>([55]);

  // Simulated live sensor feed — updates every 3s
  useEffect(() => {
    const id = setInterval(() => {
      setLevel((prev) => {
        const delta = (Math.random() - 0.4) * 18;
        const next = Math.max(2, Math.min(100, prev + delta));
        return next;
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setTelemetry(computeTelemetry(level));
    setHistory((h) => [...h.slice(-23), level]);
  }, [level]);

  const ledState: "green" | "yellow" | "red" =
    telemetry.state === "CUT_OFF" ? "red" : telemetry.state === "BACKUP" ? "red" : telemetry.state === "FILLING" ? "green" : "yellow";

  return (
    <div className="relative space-y-8">
      <SectionBackdrop src={CIRCUIT_BG} alt="Circuit board macro" />
      <SectionTitle index="MODULE 04 · 23ES1101" title="BEEE · Electrical & Electronics" code="23ES1101" icon={<Cpu className="h-6 w-6" />} />

      <div className="grid gap-6 lg:grid-cols-3">
        <StatCard label="SPEED OF SOUND" value="343 m/s" icon={<Radio className="h-4 w-4" />} accent="cyan" />
        <StatCard label="PUMP CUT-OFF" value="90% fill" icon={<Zap className="h-4 w-4" />} accent="amber" />
        <StatCard label="BACKUP CUT-IN" value="15% fill" icon={<Activity className="h-4 w-4" />} accent="purple" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        {/* Live circular gauge */}
        <GlassCard initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col items-center p-6">
          <div className="mb-2 flex w-full items-center gap-2">
            <Activity className="h-4 w-4 text-neon-cyan" />
            <h3 className="font-display text-base font-semibold uppercase tracking-wider text-white">
              Live Sensor Feed
            </h3>
            <span className="ml-auto flex items-center gap-1.5 font-mono text-[0.6rem] text-neon-green">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-green" /> LIVE
            </span>
          </div>
          <motion.div
            key={Math.round(level)}
            initial={{ scale: 0.92 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <RadialGauge
              value={level / 100}
              display={`${Math.round(level)}%`}
              label="TANK FILL"
              color={ledState === "green" ? "#39ff8b" : ledState === "yellow" ? "#ffd23f" : "#ff4d6d"}
              size={220}
            />
          </motion.div>

          {/* Sparkline history */}
          <div className="mt-4 w-full">
            <p className="mb-1 font-mono text-[0.6rem] tracking-widest text-white/40">LEVEL HISTORY · 24 SAMPLES</p>
            <Sparkline data={history} />
          </div>
        </GlassCard>

        {/* Telemetry + status LEDs */}
        <div className="space-y-6">
          <GlassCard className="p-6">
            <h3 className="mb-4 font-display text-base font-semibold uppercase tracking-wider text-white">
              Telemetry Readout
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <TelemetryRow label="Echo Time" value={`${telemetry.echo_time_us.toFixed(0)} µs`} icon={<Radio className="h-3.5 w-3.5" />} />
              <TelemetryRow label="Distance" value={`${telemetry.distance_cm.toFixed(1)} cm`} icon={<Activity className="h-3.5 w-3.5" />} />
              <TelemetryRow label="Fill Level" value={`${telemetry.level_percent.toFixed(1)} %`} icon={<GaugeIcon className="h-3.5 w-3.5" />} />
              <TelemetryRow label="Relay State" value={telemetry.state} icon={<Zap className="h-3.5 w-3.5" />} />
            </div>

            <div className="mt-5 flex flex-wrap gap-5 rounded-lg border border-white/10 bg-white/[0.02] p-4">
              <Led state={telemetry.inlet_valve === "OPEN" ? "green" : "red"} label={`INLET ${telemetry.inlet_valve}`} />
              <Led state={telemetry.backup_supply === "OFF" ? "green" : "red"} label={`BACKUP ${telemetry.backup_supply}`} />
              <Led state={ledState} label={telemetry.state} />
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={telemetry.message}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 rounded-lg border border-neon-cyan/20 bg-neon-cyan/[0.05] px-4 py-3 font-mono text-xs text-neon-cyan/90"
              >
                {telemetry.message}
              </motion.p>
            </AnimatePresence>
          </GlassCard>

          {/* ADC demonstration */}
          <GlassCard className="p-6">
            <h3 className="mb-3 font-display text-base font-semibold uppercase tracking-wider text-white">
              ADC Quantisation Check
            </h3>
            <p className="mb-3 font-mono text-xs text-white/50">
              2.5 V on a 10-bit / 5 V converter → code → reconstructed voltage
            </p>
            <div className="flex items-center gap-3 font-mono text-sm">
              <span className="rounded-lg border border-neon-amber/40 bg-neon-amber/10 px-3 py-2 text-neon-amber">2.5 V</span>
              <span className="text-neon-cyan/60">→</span>
              <span className="rounded-lg border border-neon-cyan/40 bg-neon-cyan/10 px-3 py-2 neon-cyan">{adcQuantise(2.5)}</span>
              <span className="text-neon-cyan/60">→</span>
              <span className="rounded-lg border border-neon-purple/40 bg-neon-purple/10 px-3 py-2 neon-purple">{adcToVoltage(adcQuantise(2.5)).toFixed(2)} V</span>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* IoT write-up */}
      <GlassCard className="p-6">
        <h3 className="mb-4 font-display text-base font-semibold uppercase tracking-wider text-white/80">
          IoT Integration
        </h3>
        <ScrollPanel maxHeight={400}>
          <div className="space-y-4 pr-3">
            {paragraphs("BEEE").map((p, i) => (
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

function TelemetryRow({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5">
      <div className="flex items-center gap-1.5 font-mono text-[0.55rem] tracking-widest text-white/40">
        {icon} {label}
      </div>
      <p className="mt-1 font-display text-sm font-bold text-white">{value}</p>
    </div>
  );
}

function Sparkline({ data }: { data: number[] }) {
  const w = 280;
  const h = 50;
  const max = 100;
  const pts = data.map((d, i) => `${(i / Math.max(1, data.length - 1)) * w},${h - (d / max) * h}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none" style={{ height: 50 }}>
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00f3ff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#00f3ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {data.length > 1 && (
        <>
          <polyline points={`0,${h} ${pts} ${w},${h}`} fill="url(#spark)" stroke="none" />
          <polyline points={pts} fill="none" stroke="#00f3ff" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}
