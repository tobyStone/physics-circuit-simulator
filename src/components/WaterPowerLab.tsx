"use client";

import { Play, Pause, RotateCcw, Flame, Zap, Gauge, Clock, SlidersHorizontal, Droplets } from "lucide-react";

export type WaterLabMode = "water-only" | "basic" | "power";
export type WaterHoldMode = "voltage" | "current";

export interface WaterExperimentPreset {
  id: string;
  label: string;
  detail: string;
  voltage: number;
  resistance: number;
  highlight: string;
}

export const WATER_EXPERIMENT_PRESETS: WaterExperimentPreset[] = [
  { id: "original", label: "Original", detail: "12 V, 6 Ω", voltage: 12, resistance: 6, highlight: "2 A • 24 W" },
  { id: "double-v", label: "2× Voltage", detail: "24 V, 6 Ω", voltage: 24, resistance: 6, highlight: "4 A • 96 W (4× P)" },
  { id: "double-r", label: "2× Resistance", detail: "12 V, 12 Ω", voltage: 12, resistance: 12, highlight: "1 A • 12 W (½ P)" },
  { id: "halve-r", label: "½ Resistance", detail: "12 V, 3 Ω", voltage: 12, resistance: 3, highlight: "4 A • 48 W (2× P)" },
  { id: "double-vr", label: "2× V & 2× R", detail: "24 V, 12 Ω", voltage: 24, resistance: 12, highlight: "2 A • 48 W (same I!)" },
];

interface WaterTopBarProps {
  mode: WaterLabMode;
  onModeChange: (mode: WaterLabMode) => void;
  voltage: number;
  current: number;
  resistance: number;
  power: number;
  isValveOpen: boolean;
  elapsedTime: number;
  totalCharge: number;
  totalEnergy: number;
  isRunning: boolean;
  onToggleRun: () => void;
  onSnapshot10s: () => void;
  onResetTimer: () => void;
}

export function WaterTopBar({
  mode,
  onModeChange,
  voltage,
  current,
  resistance,
  power,
  isValveOpen,
  elapsedTime,
  totalCharge,
  totalEnergy,
  isRunning,
  onToggleRun,
  onSnapshot10s,
  onResetTimer,
}: WaterTopBarProps) {
  const isWaterOnly = mode === "water-only";
  const isBasicMode = mode === "basic";
  const isPowerMode = mode === "power";
  const powerHeat = power > 0 ? Math.min(1, Math.pow(power / 96, 0.65)) : 0;

  return (
    <div className="flex-shrink-0 z-20 border-b border-border/70 bg-[rgba(10,14,24,0.88)] backdrop-blur-md px-5 py-3 flex flex-col gap-3">
      {/* Row 1: Mode switcher + scaling note + stopwatch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg bg-black/50 p-1 border border-border/70">
            <button
              type="button"
              onClick={() => onModeChange("water-only")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                isWaterOnly
                  ? "bg-sky-500/25 text-sky-300 border border-sky-400/40 shadow-[0_0_10px_rgba(56,189,248,0.18)]"
                  : "text-text-muted hover:text-text border border-transparent"
              }`}
            >
              <Droplets size={13} /> Water Only
            </button>
            <button
              type="button"
              onClick={() => onModeChange("basic")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                isBasicMode
                  ? "bg-cyan-500/25 text-cyan-300 border border-cyan-400/40 shadow-[0_0_10px_rgba(0,240,255,0.15)]"
                  : "text-text-muted hover:text-text border border-transparent"
              }`}
            >
              Ohm&apos;s Law (V = IR)
            </button>
            <button
              type="button"
              onClick={() => onModeChange("power")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                isPowerMode
                  ? "bg-amber-500/20 text-amber-300 border border-amber-400/40 shadow-[0_0_10px_rgba(255,165,0,0.15)]"
                  : "text-text-muted hover:text-text border border-transparent"
              }`}
            >
              <Flame size={13} /> Power &amp; Energy Lab
            </button>
          </div>
          <span className="text-[11px] text-text-muted hidden xl:inline">
            {isWaterOnly
              ? "Pure water system — explore pump pressure, pipe narrowing, and flow rate"
              : "Simplified 1:1 teaching scale (1 bar ↔ 1 V, 1 L/s ↔ 1 A)"}
          </span>
        </div>

        {isPowerMode && (
          <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-lg border border-border/70">
            <Clock size={14} className="text-cyan-400" />
            <span className="text-xs text-text-muted">Time:</span>
            <span className="text-sm font-mono font-bold text-text tabular-nums min-w-[52px]">
              {elapsedTime.toFixed(1)} s
            </span>
            <button
              type="button"
              onClick={onToggleRun}
              className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                isRunning
                  ? "bg-amber-500/20 text-amber-300 border border-amber-400/40 hover:bg-amber-500/30"
                  : "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 hover:bg-emerald-500/30"
              }`}
            >
              {isRunning ? <><Pause size={12} /> Pause</> : <><Play size={12} /> Run Live</>}
            </button>
            <button
              type="button"
              onClick={onSnapshot10s}
              title="Set elapsed time to 10.0 s snapshot"
              className="px-2 py-1 rounded text-xs font-mono text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-colors cursor-pointer"
            >
              10 s
            </button>
            <button
              type="button"
              onClick={onResetTimer}
              title="Reset elapsed time, charge, and energy to 0"
              className="flex items-center gap-1 px-2 py-1 rounded text-xs text-text-muted hover:text-text bg-white/5 hover:bg-white/10 border border-border/60 transition-colors cursor-pointer"
            >
              <RotateCcw size={12} /> 0 s
            </button>
          </div>
        )}
      </div>

      {/* Row 2: Metric Cards */}
      <div className={`grid gap-2.5 ${isPowerMode ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" : "grid-cols-3 max-w-2xl"}`}>
        {/* 1. Current / Flow */}
        <div className="rounded-xl bg-surface/80 border border-cyan-500/30 px-3 py-2 flex flex-col items-center">
          <span className="text-[10px] text-cyan-400 font-semibold uppercase tracking-wider">
            {isWaterOnly ? "Water Flow Rate" : "Water Flow (I)"}
          </span>
          <span className="text-xl font-mono font-bold text-cyan-300 tabular-nums">
            {current.toFixed(2)}
            <span className="text-xs text-cyan-400/80 ml-1">{isPowerMode ? "A" : "L/s"}</span>
          </span>
          <span className="text-[10px] text-text-muted font-mono">
            {isWaterOnly
              ? "litres per second"
              : isPowerMode
                ? `${current.toFixed(2)} L/s • ${current.toFixed(2)} C/s`
                : `= ${current.toFixed(2)} A`}
          </span>
        </div>

        {/* 2. Voltage / Pressure Diff */}
        <div className="rounded-xl bg-surface/80 border border-cyan-500/30 px-3 py-2 flex flex-col items-center">
          <span className="text-[10px] text-cyan-400 font-semibold uppercase tracking-wider">
            {isWaterOnly ? "Pressure Difference" : "Potential Diff (V)"}
          </span>
          <span className="text-xl font-mono font-bold text-cyan-300 tabular-nums">
            {voltage.toFixed(1)}
            <span className="text-xs text-cyan-400/80 ml-1">{isPowerMode ? "V" : "bar"}</span>
          </span>
          <span className="text-[10px] text-text-muted font-mono">
            {isWaterOnly
              ? "pump push"
              : isPowerMode
                ? `${voltage.toFixed(1)} bar pressure`
                : `= ${voltage.toFixed(1)} V`}
          </span>
        </div>

        {/* 3. Resistance / Restriction */}
        <div className="rounded-xl bg-surface/80 border border-cyan-500/30 px-3 py-2 flex flex-col items-center">
          <span className="text-[10px] text-cyan-400 font-semibold uppercase tracking-wider">
            {isWaterOnly ? "Pipe Narrowing" : "Restriction (R)"}
          </span>
          <span className="text-xl font-mono font-bold text-cyan-300 tabular-nums">
            {resistance.toFixed(1)}
            {!isWaterOnly && <span className="text-xs text-cyan-400/80 ml-1">Ω</span>}
          </span>
          <span className="text-[10px] text-text-muted font-mono">
            {isWaterOnly ? "restriction level" : "narrow pipe"}
          </span>
        </div>

        {/* 4–6: Power & Energy Cards */}
        {isPowerMode && (
          <>
            <div className="rounded-xl bg-surface/80 border border-indigo-400/30 px-3 py-2 flex flex-col items-center">
              <span className="text-[10px] text-indigo-300 font-semibold uppercase tracking-wider">Energy / Charge</span>
              <span className="text-xl font-mono font-bold text-indigo-200 tabular-nums">
                {voltage.toFixed(1)}
                <span className="text-xs text-indigo-300/80 ml-1">J/C</span>
              </span>
              <span className="text-[10px] text-text-muted font-mono">E = Q × V</span>
            </div>

            <div
              className="rounded-xl bg-surface/80 px-3 py-2 flex flex-col items-center border transition-colors"
              style={{
                borderColor: power > 0 ? `rgba(255, ${Math.round(185 - powerHeat * 115)}, 30, ${0.4 + powerHeat * 0.5})` : "rgba(255,255,255,0.12)",
                boxShadow: power > 0 ? `0 0 ${8 + powerHeat * 14}px rgba(255, ${Math.round(160 - powerHeat * 100)}, 0, ${0.12 + powerHeat * 0.22})` : "none",
              }}
            >
              <span className="text-[10px] text-amber-400 font-semibold uppercase tracking-wider">Power (P)</span>
              <span className={`text-xl font-mono font-bold tabular-nums ${power > 0 ? "text-amber-300" : "text-text-muted"}`}>
                {power.toFixed(1)}
                <span className="text-xs text-amber-400/80 ml-1">W</span>
              </span>
              <span className="text-[10px] text-text-muted font-mono">
                {isValveOpen ? `${power.toFixed(1)} J/s (P = IV)` : "Valve shut → 0 W"}
              </span>
            </div>

            <div className="rounded-xl bg-surface/80 border border-emerald-400/30 px-3 py-2 flex flex-col items-center">
              <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider">Total Energy (E)</span>
              <span className="text-xl font-mono font-bold text-emerald-300 tabular-nums">
                {totalEnergy >= 1000 ? `${(totalEnergy / 1000).toFixed(2)}` : totalEnergy.toFixed(1)}
                <span className="text-xs text-emerald-400/80 ml-1">{totalEnergy >= 1000 ? "kJ" : "J"}</span>
              </span>
              <span className="text-[10px] text-text-muted font-mono">
                Q = {totalCharge.toFixed(1)} C
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

interface WaterPowerSidebarProps {
  holdMode: WaterHoldMode;
  onHoldModeChange: (mode: WaterHoldMode) => void;
  voltage: number;
  resistance: number;
  current: number;
  power: number;
  isValveOpen: boolean;
  lockedCurrent: number;
  onLockedCurrentChange: (val: number) => void;
  elapsedTime: number;
  isAccumulating: boolean;
  isRunning: boolean;
  onSnapshotTimeChange: (t: number) => void;
  onApplyPreset: (preset: WaterExperimentPreset) => void;
}

export function WaterPowerSidebar({
  holdMode,
  onHoldModeChange,
  voltage,
  resistance,
  current,
  power,
  isValveOpen,
  lockedCurrent,
  onLockedCurrentChange,
  elapsedTime,
  isAccumulating,
  isRunning,
  onSnapshotTimeChange,
  onApplyPreset,
}: WaterPowerSidebarProps) {
  // Graph bounds
  const rMin = 2;
  const rMax = Math.max(12, Math.ceil(resistance / 2) * 2);
  const w = 232;
  const h = 118;
  const padL = 34;
  const padR = 10;
  const padT = 12;
  const padB = 22;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const isConstCurrent = holdMode === "current";

  // Determine clean Y-axis ceiling
  const sampleMaxP = isConstCurrent
    ? lockedCurrent * lockedCurrent * rMax
    : voltage > 0
      ? (voltage * voltage) / rMin
      : 60;
  const rawMaxY = Math.max(sampleMaxP, power, isConstCurrent ? 60 : 80);
  const stepY = rawMaxY <= 60 ? 15 : rawMaxY <= 80 ? 20 : rawMaxY <= 120 ? 30 : rawMaxY <= 200 ? 50 : 100;
  const yMax = Math.ceil(rawMaxY / stepY) * stepY;

  const xOf = (r: number) => padL + ((Math.max(rMin, Math.min(rMax, r)) - rMin) / (rMax - rMin)) * plotW;
  const yOf = (p: number) => padT + plotH - (Math.max(0, Math.min(yMax, p)) / yMax) * plotH;

  // Build smooth curve path
  const steps = 40;
  const curvePoints: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const r = rMin + (i / steps) * (rMax - rMin);
    const p = isConstCurrent ? lockedCurrent * lockedCurrent * r : (voltage * voltage) / r;
    const clampedP = Math.min(yMax, Math.max(0, p));
    curvePoints.push(`${i === 0 ? "M" : "L"} ${xOf(r).toFixed(1)} ${yOf(clampedP).toFixed(1)}`);
  }
  const curveD = curvePoints.join(" ");

  const dotX = xOf(resistance);
  const dotY = yOf(power);

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(frac => Math.round(yMax * frac));
  const xTicks = rMax <= 12 ? [2, 4, 6, 8, 10, 12] : [2, 6, 10, 14, rMax];

  return (
    <div className="flex flex-col gap-3">
      {/* Hold Constant V vs I Toggle */}
      <div className="glass-panel p-3.5 flex flex-col gap-2.5 border border-border/70">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
            <SlidersHorizontal size={12} className="text-amber-400" /> Hold Constant
          </span>
          <span className="text-[11px] font-mono text-amber-300 font-bold">
            {isConstCurrent ? "P = I²R" : "P = V² / R"}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onHoldModeChange("voltage")}
            className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              !isConstCurrent
                ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/50"
                : "bg-black/30 text-text-muted border-border/60 hover:text-text"
            }`}
          >
            Voltage (V)
          </button>
          <button
            type="button"
            onClick={() => onHoldModeChange("current")}
            className={`py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              isConstCurrent
                ? "bg-amber-500/20 text-amber-300 border-amber-400/50"
                : "bg-black/30 text-text-muted border-border/60 hover:text-text"
            }`}
          >
            Current (I)
          </button>
        </div>

        {isConstCurrent && (
          <div className="flex flex-col gap-1.5 pt-1 border-t border-border/50">
            <div className="flex justify-between items-center text-xs">
              <span className="text-amber-200 font-medium">Locked Flow (I)</span>
              <span className="font-mono bg-black/40 px-2 py-0.5 rounded text-amber-300">
                {lockedCurrent.toFixed(2)} A
              </span>
            </div>
            <input
              type="range"
              min={0.5}
              max={4}
              step={0.25}
              value={lockedCurrent}
              onChange={(e) => onLockedCurrentChange(parseFloat(e.target.value))}
            />
            <div className="text-[10px] text-text-muted leading-snug">
              Auto pump pressure: <span className="font-mono text-cyan-300">V = {voltage.toFixed(1)} V</span> to maintain {lockedCurrent.toFixed(2)} A.
            </div>
          </div>
        )}

        {/* Live P vs R Graph */}
        <div className="bg-black/45 rounded-lg p-2 border border-border/50">
          <div className="flex justify-between items-center text-[10px] text-text-muted mb-1 px-1">
            <span className="font-semibold text-text/90">Power (W) vs Resistance (Ω)</span>
            <span className="font-mono text-amber-300">{power.toFixed(1)} W</span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto overflow-visible">
            {/* Horizontal grid lines */}
            {yTicks.map((val) => {
              const yy = yOf(val);
              return (
                <g key={`y-${val}`}>
                  <line x1={padL} y1={yy} x2={w - padR} y2={yy} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  <text x={padL - 5} y={yy + 3} fontSize="8" fill="rgba(160,160,176,0.9)" textAnchor="end" fontFamily="monospace">
                    {val}W
                  </text>
                </g>
              );
            })}

            {/* Axes */}
            <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            <line x1={padL} y1={padT + plotH} x2={w - padR} y2={padT + plotH} stroke="rgba(255,255,255,0.25)" strokeWidth="1" />

            {/* X ticks */}
            {xTicks.map((val) => {
              const xx = xOf(val);
              return (
                <text key={`x-${val}`} x={xx} y={h - 6} fontSize="8" fill="rgba(160,160,176,0.9)" textAnchor="middle" fontFamily="monospace">
                  {val}Ω
                </text>
              );
            })}

            {/* Curve */}
            <path
              d={curveD}
              fill="none"
              stroke={isConstCurrent ? "#ff8c1a" : "#00f0ff"}
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Active operating crosshair + point */}
            {resistance >= rMin && (
              <>
                <line
                  x1={dotX}
                  y1={padT + plotH}
                  x2={dotX}
                  y2={dotY}
                  stroke={isValveOpen ? "rgba(255,190,60,0.45)" : "rgba(255,255,255,0.2)"}
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <circle
                  cx={dotX}
                  cy={dotY}
                  r="4.5"
                  fill={isValveOpen ? "#ffaa00" : "#111827"}
                  stroke={isValveOpen ? "#ffffff" : "#f59e0b"}
                  strokeWidth="1.5"
                />
              </>
            )}
          </svg>
          <p className="text-[10px] text-text-muted leading-snug mt-1 px-1">
            {!isValveOpen ? (
              <span className="text-amber-300">Valve shut: V = {voltage.toFixed(1)} V, I = 0 A → P = 0 W.</span>
            ) : isConstCurrent ? (
              <>Constant <span className="text-amber-300 font-mono">{lockedCurrent.toFixed(2)} A</span>: increasing R forces higher pressure, so power rises.</>
            ) : (
              <>Constant <span className="text-cyan-300 font-mono">{voltage.toFixed(1)} V</span>: increasing R reduces flow, so power drops.</>
            )}
          </p>
        </div>
      </div>

      {/* Snapshot Time Slider (when not live-accumulating) */}
      {!isRunning && !isAccumulating && (
        <div className="glass-panel p-3.5 flex flex-col gap-2 border border-border/70">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium flex items-center gap-1.5">
              <Gauge size={13} className="text-emerald-400" /> Time Elapsed (t)
            </span>
            <span className="text-xs font-mono bg-black/30 px-2 py-0.5 rounded text-emerald-300">
              {elapsedTime.toFixed(0)} s
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={60}
            step={1}
            value={Math.max(1, Math.min(60, Math.round(elapsedTime)))}
            onChange={(e) => onSnapshotTimeChange(parseFloat(e.target.value))}
          />
          <div className="text-[10px] text-text-muted font-mono">
            E = P × t = {power.toFixed(1)} W × {elapsedTime.toFixed(0)} s = {(power * elapsedTime).toFixed(1)} J
          </div>
        </div>
      )}

      {/* Quick Teaching Experiment Presets (Section 6 Table) */}
      <div className="glass-panel p-3.5 flex flex-col gap-2 border border-border/70">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
          <Zap size={12} className="text-cyan-400" /> Quick Experiments
        </span>
        <div className="flex flex-col gap-1.5">
          {WATER_EXPERIMENT_PRESETS.map((preset) => {
            const isActive =
              !isConstCurrent &&
              isValveOpen &&
              Math.abs(voltage - preset.voltage) < 0.05 &&
              Math.abs(resistance - preset.resistance) < 0.05;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onApplyPreset(preset)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg border text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  isActive
                    ? "bg-cyan-500/20 border-cyan-400/50 text-cyan-200"
                    : "bg-black/30 border-border/50 text-text/90 hover:bg-surface-hover hover:border-border"
                }`}
              >
                <div className="flex flex-col">
                  <span className="font-semibold leading-tight">{preset.label}</span>
                  <span className="text-[10px] text-text-muted font-mono">{preset.detail}</span>
                </div>
                <span className="text-[10px] font-mono text-amber-300/90 whitespace-nowrap">
                  {preset.highlight}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
