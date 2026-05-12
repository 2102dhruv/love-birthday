import type { AppStage, ParticleConfig } from "@/types";
import { useCallback, useEffect, useRef, useState } from "react";

const STAGE_COLORS: Record<AppStage, string[]> = {
  admin: ["#d4a8e8", "#c096d8", "#f0d0f8", "#e8b4f0", "#ffb7c5"],
  opening: ["#ffb7c5", "#e8a0c0", "#f9d4e8", "#ffd6e0", "#c4a0d8"],
  question: ["#d4a8e8", "#c096d8", "#f0d0f8", "#e8b4f0", "#ffb7c5"],
  memories: ["#ffb7c5", "#ffd6a0", "#f9d4e8", "#a0c8e8", "#d4a8e8"],
  finale: ["#ffb7c5", "#ffd6e0", "#f0c0d8", "#ffd4a0", "#e8c8f8"],
};

function createParticle(
  width: number,
  height: number,
  colors: string[],
): ParticleConfig {
  const types: ParticleConfig["type"][] = [
    "petal",
    "petal",
    "petal",
    "sparkle",
    "bokeh",
    "heart",
    "star",
  ];
  return {
    x: Math.random() * width,
    y: Math.random() * height + height,
    size: Math.random() * 12 + 4,
    speed: Math.random() * 1.5 + 0.4,
    opacity: Math.random() * 0.7 + 0.2,
    color: colors[Math.floor(Math.random() * colors.length)],
    type: types[Math.floor(Math.random() * types.length)],
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 2,
    drift: (Math.random() - 0.5) * 1.5,
  };
}

const PARTICLE_COUNT = 55;

interface Props {
  stage: AppStage;
}

export function ParticleSystem({ stage }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<ParticleConfig[]>([]);
  const rafRef = useRef<number | null>(null);
  const [, forceUpdate] = useState(0);

  const colors = STAGE_COLORS[stage];

  const drawPetal = useCallback(
    (ctx: CanvasRenderingContext2D, p: ParticleConfig) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },
    [],
  );

  const drawSparkle = useCallback(
    (ctx: CanvasRenderingContext2D, p: ParticleConfig) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = p.opacity;
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
      gradient.addColorStop(0, "rgba(255,255,255,0.95)");
      gradient.addColorStop(0.4, `${p.color}aa`);
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },
    [],
  );

  const drawBokeh = useCallback(
    (ctx: CanvasRenderingContext2D, p: ParticleConfig) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = p.opacity * 0.5;
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.5);
      gradient.addColorStop(0, `${p.color}bb`);
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },
    [],
  );

  const drawHeart = useCallback(
    (ctx: CanvasRenderingContext2D, p: ParticleConfig) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      const s = p.size * 0.6;
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(0, 0, -s, 0, -s, s * 0.35);
      ctx.bezierCurveTo(-s, s * 0.7, 0, s * 1.1, 0, s * 1.4);
      ctx.bezierCurveTo(0, s * 1.1, s, s * 0.7, s, s * 0.35);
      ctx.bezierCurveTo(s, 0, 0, 0, 0, s * 0.35);
      ctx.fill();
      ctx.restore();
    },
    [],
  );

  const drawStar = useCallback(
    (ctx: CanvasRenderingContext2D, p: ParticleConfig) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI) / 2;
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * p.size, Math.sin(angle) * p.size);
      }
      ctx.stroke();
      ctx.restore();
    },
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (particlesRef.current.length === 0) {
        particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () =>
          createParticle(canvas.width, canvas.height, colors),
        );
        // Distribute initial positions
        for (const p of particlesRef.current) {
          p.y = Math.random() * canvas.height;
        }
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particlesRef.current) {
        p.y -= p.speed;
        p.x += p.drift * 0.3;
        p.rotation += p.rotationSpeed;
        if (p.y < -20) {
          const fresh = createParticle(canvas.width, canvas.height, colors);
          fresh.y = canvas.height + 20;
          Object.assign(p, fresh);
        }
        if (p.type === "petal") drawPetal(ctx, p);
        else if (p.type === "sparkle") drawSparkle(ctx, p);
        else if (p.type === "bokeh") drawBokeh(ctx, p);
        else if (p.type === "heart") drawHeart(ctx, p);
        else drawStar(ctx, p);
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [colors, drawPetal, drawSparkle, drawBokeh, drawHeart, drawStar]);

  // Update colors when stage changes
  useEffect(() => {
    forceUpdate((n) => n + 1);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
