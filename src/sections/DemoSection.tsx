import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  PlayCircle,
  Ruler,
  CloudRain,
  Layers,
  Cylinder as TankIcon,
  Droplets,
  Gauge as GaugeIcon,
  Calendar,
  TrendingUp,
  Download,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  Cell,
} from "recharts";
import SectionTitle from "@/components/SectionTitle";
import SectionBackdrop from "@/components/SectionBackdrop";
import GlassCard from "@/components/GlassCard";
import Slider from "@/components/Slider";
import Tank3D from "@/components/Tank3D";
import NeonCounter from "@/components/NeonCounter";
import StatCard from "@/components/StatCard";
import ScrollPanel from "@/components/ScrollPanel";
import { paragraphs } from "@/lib/content";
import {
  calculateReport,
  listMaterials,
  type CalcInputs,
} from "@/lib/engine";

const TANK_BG =
  "https://images.pexels.com/photos/12619710/pexels-photo-12619710.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

export default function DemoSection() {
  const [area, setArea] = useState(150);
  const [areaUnit, setAreaUnit] = useState<"m2" | "ft2">("m2");
  const [rainfall, setRainfall] = useState(950);
  const [material, setMaterial] = useState("Metal");
  const [tankCapacity, setTankCapacity] = useState(8000);
  const [dailyDemand, setDailyDemand] = useState(250);
  const [rainEvents, setRainEvents] = useState(60);
  const [sensorLevel, setSensorLevel] = useState(55);

  const materials = listMaterials();

  const inputs: CalcInputs = useMemo(
    () => ({
      area,
      areaUnit,
      annualRainfallMm: rainfall,
      material,
      tankCapacityL: tankCapacity,
      dailyDemandL: dailyDemand,
      rainEventsPerYear: rainEvents,
    }),
    [area, areaUnit, rainfall, material, tankCapacity, dailyDemand, rainEvents],
  );

  const report = useMemo(
    () => calculateReport(inputs, sensorLevel),
    [inputs, sensorLevel],
  );
  const { results, feasibility, monthly, simulation, telemetry } = report;

  const tankFillPct = Math.min(100, (results.net_yield_l / 12 / tankCapacity) * 100);

  const feasibilityColor =
    feasibility.grade === "EXCELLENT"
      ? "#39ff8b"
      : feasibility.grade === "VIABLE"
        ? "#00f3ff"
        : feasibility.grade === "MARGINAL"
          ? "#ffd23f"
          : "#ff4d6d";

  const chartData = monthly.map((m, i) => ({
    name: `${String(i + 1).padStart(2, "0")} ${m.month}`,
    yield: m.yield_l,
    cumulative: m.cumulative_l,
  }));

  const downloadReport = () => {
    const payload = JSON.stringify(report, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aquapro_report.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative space-y-8">
      <SectionBackdrop src={TANK_BG} alt="Water storage tanks" />
      <SectionTitle index="MODULE 05 · LIVE SIMULATION" title="Demo · Interactive Calculator" icon={<PlayCircle className="h-6 w-6" />} />

      {/* Live counter + tank hero */}
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <GlassCard className="relative overflow-hidden p-6">
          <p className="font-mono text-[0.6rem] tracking-widest text-neon-cyan/60">REAL-TIME OUTPUT</p>
          <p className="mt-1 font-display text-sm uppercase tracking-wider text-white/70">
            Net Harvestable Volume
          </p>
          <div className="mt-4 flex items-end gap-3">
            <NeonCounter
              value={results.net_yield_l}
              className="text-5xl font-black sm:text-7xl"
              suffix=" L"
            />
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="font-mono text-xs text-white/50">≈ {(results.net_yield_l / 1000).toFixed(1)} kL / year</span>
            <span className="text-neon-cyan/40">·</span>
            <span className="font-mono text-xs neon-amber">Gross {results.gross_yield_l.toLocaleString()} L</span>
          </div>

          {/* feasibility bar */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <span className="text-white/50">DEMAND COVERAGE</span>
              <span style={{ color: feasibilityColor }} className="font-display font-bold">
                {feasibility.grade} · {Math.round(feasibility.coverage_ratio * 100)}%
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${feasibilityColor}, #bc13fe)` }}
                animate={{ width: `${Math.max(2, feasibility.coverage_ratio * 100)}%` }}
                transition={{ duration: 0.6 }}
              />
            </div>
            <p className="mt-2 font-mono text-[0.7rem] text-white/45">{feasibility.note}</p>
          </div>
        </GlassCard>

        {/* 3D Tank */}
        <GlassCard className="flex flex-col items-center justify-center p-6">
          <div className="mb-3 flex items-center gap-2 self-start">
            <TankIcon className="h-4 w-4 text-neon-cyan" />
            <h3 className="font-display text-base font-semibold uppercase tracking-wider text-white">
              Tank Visualization
            </h3>
          </div>
          <Tank3D level={tankFillPct} capacityL={tankCapacity} />
          <p className="mt-4 font-mono text-[0.65rem] text-white/45">
            Monthly fill vs. capacity · {tankFillPct.toFixed(0)}%
          </p>
        </GlassCard>
      </div>

      {/* Controls */}
      <GlassCard className="p-6">
        <h3 className="mb-5 font-display text-base font-semibold uppercase tracking-wider text-white">
          Input Parameters
        </h3>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-5">
            <Slider label="Roof Area" value={area} min={1} max={2000} step={1} unit={areaUnit} icon={<Ruler className="h-4 w-4" />} onChange={setArea} />
            <div className="flex gap-2">
              {(["m2", "ft2"] as const).map((u) => (
                <button
                  key={u}
                  onClick={() => setAreaUnit(u)}
                  className={`rounded-lg border px-4 py-1.5 font-mono text-xs transition-all ${
                    areaUnit === u
                      ? "border-neon-cyan/60 bg-neon-cyan/10 text-neon-cyan"
                      : "border-white/10 text-white/50 hover:text-white"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
            <Slider label="Annual Rainfall" value={rainfall} min={100} max={3000} step={25} unit="mm" icon={<CloudRain className="h-4 w-4" />} onChange={setRainfall} />
            <Slider label="Rain Events / Year" value={rainEvents} min={10} max={150} step={1} icon={<Calendar className="h-4 w-4" />} onChange={setRainEvents} />
          </div>
          <div className="space-y-5">
            {/* Material */}
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 font-mono text-xs tracking-wider text-white/60">
                <Layers className="h-4 w-4 text-neon-cyan/80" /> Roofing Material
              </label>
              <div className="flex flex-wrap gap-2">
                {materials.map((m) => (
                  <button
                    key={m}
                    onClick={() => setMaterial(m)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-[0.7rem] transition-all ${
                      material === m
                        ? "border-neon-cyan/60 bg-neon-cyan/10 text-neon-cyan shadow-neon"
                        : "border-white/10 text-white/50 hover:border-neon-cyan/30"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <Slider label="Tank Capacity" value={tankCapacity} min={100} max={50000} step={100} unit="L" icon={<TankIcon className="h-4 w-4" />} onChange={setTankCapacity} />
            <Slider label="Daily Demand" value={dailyDemand} min={1} max={2000} step={10} unit="L/day" icon={<Droplets className="h-4 w-4" />} onChange={setDailyDemand} />
            <Slider label="Simulated Sensor Level" value={sensorLevel} min={0} max={100} step={1} unit="%" icon={<GaugeIcon className="h-4 w-4" />} onChange={setSensorLevel} />
          </div>
        </div>
      </GlassCard>

      {/* Results grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="NET ANNUAL YIELD" value={`${(results.net_yield_l / 1000).toFixed(1)} kL`} icon={<Droplets className="h-4 w-4" />} accent="cyan" delay={0} />
        <StatCard label="GROSS YIELD" value={`${(results.gross_yield_l / 1000).toFixed(1)} kL`} hint={`-${results.first_flush_loss_l.toLocaleString()} L first flush`} icon={<TrendingUp className="h-4 w-4" />} accent="purple" delay={0.08} />
        <StatCard label="RECOMMENDED STORAGE" value={`${(results.recommended_storage_l / 1000).toFixed(1)} kL`} icon={<TankIcon className="h-4 w-4" />} accent="amber" delay={0.16} />
        <StatCard label="MONTHS OF SUPPLY" value={results.months_of_supply.toFixed(1)} icon={<Calendar className="h-4 w-4" />} accent="cyan" delay={0.24} />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard className="p-6">
          <h3 className="mb-4 font-display text-base font-semibold uppercase tracking-wider text-white">
            Monthly Harvest Profile
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,243,255,0.08)" />
                <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10, fontFamily: "JetBrains Mono" }} interval={1} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10, fontFamily: "JetBrains Mono" }} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(10,10,18,0.95)",
                    border: "1px solid rgba(0,243,255,0.3)",
                    borderRadius: 12,
                    fontFamily: "JetBrains Mono",
                    fontSize: 12,
                  }}
                  labelStyle={{ color: "#00f3ff" }}
                />
                <Bar dataKey="yield" radius={[4, 4, 0, 0]}>
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={`url(#bar-${i})`} />
                  ))}
                </Bar>
                <defs>
                  {chartData.map((_, i) => (
                    <linearGradient key={i} id={`bar-${i}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00f3ff" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#bc13fe" stopOpacity={0.5} />
                    </linearGradient>
                  ))}
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="mb-4 font-display text-base font-semibold uppercase tracking-wider text-white">
            Cumulative Yield
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,243,255,0.08)" />
                <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10, fontFamily: "JetBrains Mono" }} interval={1} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10, fontFamily: "JetBrains Mono" }} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(10,10,18,0.95)",
                    border: "1px solid rgba(0,243,255,0.3)",
                    borderRadius: 12,
                    fontFamily: "JetBrains Mono",
                    fontSize: 12,
                  }}
                  labelStyle={{ color: "#00f3ff" }}
                />
                <Line
                  type="monotone"
                  dataKey="cumulative"
                  stroke="#00f3ff"
                  strokeWidth={2.5}
                  dot={{ fill: "#bc13fe", r: 3 }}
                  activeDot={{ r: 5, fill: "#00f3ff" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Simulation table + telemetry */}
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <GlassCard className="p-6">
          <h3 className="mb-4 font-display text-base font-semibold uppercase tracking-wider text-white">
            Mass-Balance Simulation
          </h3>
          <div className="scroll-neon overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[0.6rem] tracking-widest text-white/40">
                  <th className="py-2 pr-3">MONTH</th>
                  <th className="py-2 pr-3 text-right">INFLOW</th>
                  <th className="py-2 pr-3 text-right">DEMAND</th>
                  <th className="py-2 pr-3 text-right">STORED</th>
                  <th className="py-2 pr-3 text-right">OVERFLOW</th>
                  <th className="py-2 text-right">DEFICIT</th>
                </tr>
              </thead>
              <tbody>
                {simulation.map((row) => (
                  <tr key={row.month_name} className="border-b border-white/5 transition-colors hover:bg-white/[0.03]">
                    <td className="py-2 pr-3 text-white/70">{row.month_name}</td>
                    <td className="py-2 pr-3 text-right text-neon-cyan">{row.inflow_l.toLocaleString()}</td>
                    <td className="py-2 pr-3 text-right text-white/50">{row.demand_l.toLocaleString()}</td>
                    <td className="py-2 pr-3 text-right text-white/80">{row.stored_l.toLocaleString()}</td>
                    <td className="py-2 pr-3 text-right text-neon-amber">{row.overflow_l.toLocaleString()}</td>
                    <td className="py-2 text-right text-neon-red">{row.deficit_l.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="mb-4 font-display text-base font-semibold uppercase tracking-wider text-white">
            Sensor Telemetry
          </h3>
          <div className="space-y-3 font-mono text-sm">
            <TelemetryLine label="Echo Time" value={`${telemetry.echo_time_us.toFixed(0)} µs`} />
            <TelemetryLine label="Distance" value={`${telemetry.distance_cm.toFixed(1)} cm`} />
            <TelemetryLine label="Fill Level" value={`${telemetry.level_percent.toFixed(1)} %`} />
            <TelemetryLine label="State" value={telemetry.state} accent />
            <TelemetryLine label="Inlet Valve" value={telemetry.inlet_valve} />
            <TelemetryLine label="Backup Supply" value={telemetry.backup_supply} />
          </div>
          <p className="mt-4 rounded-lg border border-neon-cyan/20 bg-neon-cyan/[0.05] px-3 py-2 font-mono text-[0.7rem] text-neon-cyan/90">
            {telemetry.message}
          </p>

          {/* Tank geometry */}
          <div className="mt-4 border-t border-white/10 pt-4">
            <p className="font-mono text-[0.6rem] tracking-widest text-white/40">RECOMMENDED CYLINDRICAL TANK</p>
            <p className="mt-1 font-mono text-xs text-white/70">
              Ø {results.tank_geometry.diameter_m} m × {results.tank_geometry.height_m} m
            </p>
            <p className="font-mono text-xs text-white/50">
              {results.tank_geometry.volume_m3} m³ · {results.tank_geometry.footprint_m2} m² footprint
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Download + about */}
      <div className="flex flex-wrap items-center gap-4">
        <button
          onClick={downloadReport}
          className="inline-flex items-center gap-2 rounded-xl border border-neon-cyan/50 bg-neon-cyan/10 px-5 py-3 font-mono text-sm tracking-wider text-neon-cyan transition-all hover:bg-neon-cyan/20 hover:shadow-neon-strong"
        >
          <Download className="h-4 w-4" /> Download Report JSON
        </button>
      </div>

      <GlassCard className="p-6">
        <h3 className="mb-4 font-display text-base font-semibold uppercase tracking-wider text-white/80">
          About this Demo
        </h3>
        <ScrollPanel maxHeight={320}>
          <div className="space-y-4 pr-3">
            {paragraphs("Live Demo").map((p, i) => (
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

function TelemetryLine({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 pb-2">
      <span className="text-[0.65rem] tracking-widest text-white/40">{label}</span>
      <span className={`font-display text-sm font-bold ${accent ? "neon-cyan" : "text-white"}`}>{value}</span>
    </div>
  );
}
