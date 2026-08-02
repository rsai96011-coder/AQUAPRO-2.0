// AquaHarvest Pro — core calculation engine
// Ported from the project's Python `engine.py` / `bcme.py` / `beee.py` modules.
// Net Volume (Liters) = (Area_sqm * Rainfall_m * Coefficient) * 1000

export const SQFT_TO_SQM = 0.092903;

export const RUNOFF_COEFFICIENTS: Record<string, number> = {
  Metal: 0.95,
  Concrete: 0.85,
  Tile: 0.8,
  "Paved / Composite": 0.75,
  "Gravel / Soil": 0.6,
  "Green Roof": 0.4,
};

export function listMaterials(): string[] {
  return Object.keys(RUNOFF_COEFFICIENTS);
}

export function coefficientFor(material: string): number {
  return RUNOFF_COEFFICIENTS[material] ?? 0.85;
}

// --- BEEE: ultrasonic + ADC telemetry -------------------------------------

export const SPEED_OF_SOUND = 343; // m/s
export const TANK_HEIGHT_M = 1.5;

export function adcQuantise(voltage: number, vref = 5, bits = 10): number {
  return Math.round((voltage / vref) * (2 ** bits - 1));
}

export function adcToVoltage(code: number, vref = 5, bits = 10): number {
  return (code / (2 ** bits - 1)) * vref;
}

export interface Telemetry {
  echo_time_us: number;
  distance_cm: number;
  level_percent: number;
  state: "FILLING" | "NORMAL" | "CUT_OFF" | "BACKUP";
  inlet_valve: "OPEN" | "CLOSED";
  backup_supply: "OFF" | "ON";
  message: string;
}

export function computeTelemetry(levelPercent: number): Telemetry {
  const distanceM = TANK_HEIGHT_M * (1 - levelPercent / 100);
  const echoTimeUs = (2 * distanceM) / SPEED_OF_SOUND * 1e6;
  let state: Telemetry["state"] = "NORMAL";
  let inletValve: Telemetry["inlet_valve"] = "OPEN";
  let backupSupply: Telemetry["backup_supply"] = "OFF";
  let message: string;

  if (levelPercent >= 90) {
    state = "CUT_OFF";
    inletValve = "CLOSED";
    message = "Tank nearly full — inlet valve closed to prevent overflow.";
  } else if (levelPercent <= 15) {
    state = "BACKUP";
    backupSupply = "ON";
    message = "Tank critically low — backup supply engaged.";
  } else {
    state = "FILLING";
    message = "Tank within safe operating range — harvesting active.";
  }

  return {
    echo_time_us: echoTimeUs,
    distance_cm: distanceM * 100,
    level_percent: levelPercent,
    state,
    inlet_valve: inletValve,
    backup_supply: backupSupply,
    message,
  };
}

// --- Engine ---------------------------------------------------------------

export interface CalcInputs {
  area: number;
  areaUnit: "m2" | "ft2";
  annualRainfallMm: number;
  material: string;
  tankCapacityL: number;
  dailyDemandL: number;
  rainEventsPerYear: number;
}

export interface TankGeometry {
  diameter_m: number;
  height_m: number;
  volume_m3: number;
  footprint_m2: number;
}

export interface Results {
  area_sqm: number;
  coefficient: number;
  gross_yield_l: number;
  first_flush_loss_l: number;
  net_yield_l: number;
  recommended_storage_l: number;
  months_of_supply: number;
  tank_geometry: TankGeometry;
}

export interface Feasibility {
  coverage_ratio: number;
  grade: string;
  note: string;
}

export interface MonthlyPoint {
  month: string;
  yield_l: number;
  cumulative_l: number;
}

export interface SimRow {
  month_name: string;
  inflow_l: number;
  demand_l: number;
  stored_l: number;
  overflow_l: number;
  deficit_l: number;
}

export interface Report {
  inputs: CalcInputs;
  results: Results;
  feasibility: Feasibility;
  monthly: MonthlyPoint[];
  simulation: SimRow[];
  telemetry: Telemetry;
}

// Lightweight monthly rainfall distribution (sums ~1.0)
const MONTH_WEIGHTS = [
  0.04, 0.05, 0.07, 0.08, 0.1, 0.12, 0.13, 0.12, 0.09, 0.08, 0.07, 0.05,
];
const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function calculateReport(
  inputs: CalcInputs,
  sensorLevelPercent: number,
): Report {
  const areaSqm = inputs.areaUnit === "ft2" ? inputs.area * SQFT_TO_SQM : inputs.area;
  const coefficient = coefficientFor(inputs.material);
  const rainfallM = inputs.annualRainfallMm / 1000;

  const grossYieldL = areaSqm * rainfallM * 1000;
  // first-flush loss: ~0.2 L per m² per rain event (standard design rule)
  const firstFlushLossL = Math.min(grossYieldL * 0.95, areaSqm * 0.2 * inputs.rainEventsPerYear);
  const netYieldL = Math.max(0, grossYieldL - firstFlushLossL);

  const annualDemandL = inputs.dailyDemandL * 365;
  const monthsOfSupply = annualDemandL > 0 ? (netYieldL / annualDemandL) * 12 : 0;
  const coverageRatio = annualDemandL > 0 ? Math.min(1, netYieldL / annualDemandL) : 0;

  // Recommended storage: ~ monthly net yield (balance storage vs. cost)
  const recommendedStorageL = Math.max(1000, netYieldL / 12);

  const radius = Math.sqrt(recommendedStorageL / 1000 / (Math.PI * TANK_HEIGHT_M));
  const tankGeometry: TankGeometry = {
    diameter_m: +(2 * radius).toFixed(2),
    height_m: TANK_HEIGHT_M,
    volume_m3: +(recommendedStorageL / 1000).toFixed(2),
    footprint_m2: +(Math.PI * radius * radius).toFixed(2),
  };

  const feasibility: Feasibility = gradeFeasibility(coverageRatio);

  const monthly: MonthlyPoint[] = [];
  let cumulative = 0;
  for (let i = 0; i < 12; i++) {
    const yieldL = netYieldL * MONTH_WEIGHTS[i];
    cumulative += yieldL;
    monthly.push({
      month: MONTH_NAMES[i],
      yield_l: Math.round(yieldL),
      cumulative_l: Math.round(cumulative),
    });
  }

  const simulation: SimRow[] = [];
  const monthlyDemand = inputs.dailyDemandL * 30;
  let stored = 0;
  for (let i = 0; i < 12; i++) {
    const inflow = netYieldL * MONTH_WEIGHTS[i];
    const space = Math.max(0, inputs.tankCapacityL - stored);
    const overflow = Math.max(0, inflow - space);
    const available = stored + inflow - overflow;
    const demand = monthlyDemand;
    const deficit = Math.max(0, demand - available);
    stored = Math.max(0, available - demand);
    simulation.push({
      month_name: MONTH_NAMES[i],
      inflow_l: Math.round(inflow),
      demand_l: Math.round(demand),
      stored_l: Math.round(stored),
      overflow_l: Math.round(overflow),
      deficit_l: Math.round(deficit),
    });
  }

  const telemetry = computeTelemetry(sensorLevelPercent);

  return {
    inputs,
    results: {
      area_sqm: +areaSqm.toFixed(2),
      coefficient,
      gross_yield_l: Math.round(grossYieldL),
      first_flush_loss_l: Math.round(firstFlushLossL),
      net_yield_l: Math.round(netYieldL),
      recommended_storage_l: Math.round(recommendedStorageL),
      months_of_supply: +monthsOfSupply.toFixed(1),
      tank_geometry: tankGeometry,
    },
    feasibility,
    monthly,
    simulation,
    telemetry,
  };
}

function gradeFeasibility(coverage: number): Feasibility {
  if (coverage >= 0.9)
    return { coverage_ratio: coverage, grade: "EXCELLENT", note: "System covers nearly all annual demand." };
  if (coverage >= 0.6)
    return { coverage_ratio: coverage, grade: "VIABLE", note: "System covers most demand — supplement in dry months." };
  if (coverage >= 0.3)
    return { coverage_ratio: coverage, grade: "MARGINAL", note: "Partial coverage — enlarge catchment or storage." };
  return { coverage_ratio: coverage, grade: "INSUFFICIENT", note: "Catchment too small for the stated demand." };
}

// Convenience single-shot used by the Demo section live counter.
export function quickNetLiters(
  area: number,
  areaUnit: "m2" | "ft2",
  rainfallMm: number,
  material: string,
): number {
  const areaSqm = areaUnit === "ft2" ? area * SQFT_TO_SQM : area;
  const gross = areaSqm * (rainfallMm / 1000) * 1000;
  const loss = Math.min(gross * 0.95, areaSqm * 0.2 * 60);
  return Math.max(0, Math.round(gross - loss)) * coefficientFor(material);
}
