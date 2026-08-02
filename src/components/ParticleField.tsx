import { useEffect, useRef } from "react";

interface Drop {
  x: number;
  y: number;
  len: number;
  speed: number;
  opacity: number;
  hue: number;
}

interface ParticleFieldProps {
  className?: string;
  density?: number;
}

/**
 * Canvas-based "digital rain" particle field.
 * Renders slow cyan/purple streaks falling over a deep-space backdrop.
 */
export default function ParticleField({ className, density = 70 }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let drops: Drop[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor((width * height) / 16000) + density;
      drops = Array.from({ length: count }, () => spawn());
    };

    const spawn = (): Drop => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 8 + Math.random() * 26,
      speed: 0.4 + Math.random() * 1.8,
      opacity: 0.1 + Math.random() * 0.5,
      hue: Math.random() < 0.7 ? 188 : 280,
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      for (const d of drops) {
        const grad = ctx.createLinearGradient(d.x, d.y, d.x, d.y + d.len);
        grad.addColorStop(0, `hsla(${d.hue}, 100%, 60%, 0)`);
        grad.addColorStop(1, `hsla(${d.hue}, 100%, 65%, ${d.opacity})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x, d.y + d.len);
        ctx.stroke();

        d.y += d.speed;
        if (d.y > height) {
          d.y = -d.len;
          d.x = Math.random() * width;
        }
      }
      rafRef.current = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ""}`}
      aria-hidden
    />
  );
}
