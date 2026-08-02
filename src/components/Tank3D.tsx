import { motion } from "framer-motion";

interface Tank3DProps {
  /** 0 - 100 fill level */
  level: number;
  /** tank capacity in litres, shown as label */
  capacityL?: number;
  className?: string;
}

/**
 * Stylised 3D cylindrical tank that fills with neon liquid.
 * Pure CSS/SVG perspective — no heavy 3D lib.
 */
export default function Tank3D({ level, capacityL, className = "" }: Tank3DProps) {
  const clamped = Math.max(0, Math.min(100, level));

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div
        className="relative"
        style={{ perspective: "900px" }}
      >
        {/* Tank body — an ellipse top + rect body */}
        <div
          className="relative"
          style={{
            width: 180,
            height: 260,
            transform: "rotateX(8deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Body frame */}
          <div className="absolute inset-0 overflow-hidden rounded-[40%_/_12%] border border-neon-cyan/30 bg-gradient-to-b from-white/[0.04] to-white/[0.01] shadow-neon" />

          {/* Liquid */}
          <div className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ height: `${clamped}%` }}>
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-neon-cyan/70 via-neon-cyan/40 to-neon-purple/30"
              animate={{ opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
            {/* Wavy surface */}
            <motion.div
              className="absolute -top-3 left-0 h-6 w-[200%]"
              style={{
                background:
                  "radial-gradient(circle at 20% 50%, rgba(0,243,255,0.8) 0%, transparent 40%), radial-gradient(circle at 70% 50%, rgba(188,19,254,0.6) 0%, transparent 40%)",
                borderRadius: "50%",
              }}
              animate={{ x: ["-25%", "0%", "-25%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {/* Tick marks */}
          <div className="absolute inset-y-0 left-1 flex flex-col justify-between py-3">
            {[100, 75, 50, 25, 0].map((t) => (
              <div key={t} className="flex items-center gap-1">
                <span className="h-px w-3 bg-neon-cyan/40" />
                <span className="font-mono text-[0.5rem] text-neon-cyan/40">{t}</span>
              </div>
            ))}
          </div>

          {/* Glass reflection */}
          <div className="pointer-events-none absolute inset-0 rounded-[40%_/_12%] bg-gradient-to-br from-white/10 via-transparent to-transparent" />
        </div>

        {/* Base */}
        <div className="mx-auto h-2 w-40 -translate-y-1 rounded-[50%] bg-neon-cyan/20 blur-md" />
      </div>

      {capacityL !== undefined && (
        <p className="mt-3 font-mono text-xs text-white/50">
          CAPACITY · <span className="neon-cyan">{capacityL.toLocaleString()} L</span>
        </p>
      )}
    </div>
  );
}
