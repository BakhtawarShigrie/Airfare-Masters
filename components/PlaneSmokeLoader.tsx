"use client";

import React, { useEffect, useRef } from "react";

export interface PlaneSmokeLoaderProps {
  /** Optional loaded count (if omitted, percentage hides automatically) */
  loadedCount?: number;
  /** Optional total count (used with loadedCount to calculate %) */
  totalCount?: number;
  /** Optional direct percentage (0–100) override */
  progress?: number;
  /** Main heading text */
  title?: string;
  /** Subtitle text */
  subtitle?: string;
  /** Small badge text inside the flight circle */
  centerLabel?: string;
  /** Toggle full-screen fixed overlay vs inline container */
  fullScreen?: boolean;
}

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  growth: number;
  fade: number;
}

export default function PlaneSmokeLoader({
  loadedCount,
  totalCount,
  progress,
  title = "Preparing Your Experience",
  subtitle = "Please wait while we get everything ready...",
  centerLabel = "Loading",
  fullScreen = true,
}: PlaneSmokeLoaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const hasProgress =
    typeof progress === "number" ||
    (typeof loadedCount === "number" &&
      typeof totalCount === "number" &&
      totalCount > 0);

  const percentage =
    typeof progress === "number"
      ? Math.min(100, Math.max(0, Math.round(progress)))
      : hasProgress
      ? Math.min(
          100,
          Math.max(0, Math.round((loadedCount! / totalCount!) * 100))
        )
      : null;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 240;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const centerX = size / 2;
    const centerY = size / 2;
    const orbitRadius = 68;

    let angle = -Math.PI / 2;
    let frameTick = 0;
    let rafId = 0;
    const smokeParticles: SmokeParticle[] = [];

    const render = () => {
      ctx.clearRect(0, 0, size, size);

      // Subtle dashed circular flight path
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, orbitRadius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(147, 197, 253, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 6]);
      ctx.stroke();
      ctx.restore();

      // Airplane coordinates & tangent heading
      const planeX = centerX + Math.cos(angle) * orbitRadius;
      const planeY = centerY + Math.sin(angle) * orbitRadius;
      const heading = angle + Math.PI / 2;

      // Tail coordinates behind the airplane
      const tailX = planeX - Math.cos(heading) * 16;
      const tailY = planeY - Math.sin(heading) * 16;

      // Emit dissolving smoke puffs from the tail
      frameTick += 1;
      if (frameTick % 2 === 0) {
        smokeParticles.push({
          x: tailX + (Math.random() - 0.5) * 2.5,
          y: tailY + (Math.random() - 0.5) * 2.5,
          vx: -Math.cos(heading) * 0.35 + (Math.random() - 0.5) * 0.25,
          vy: -Math.sin(heading) * 0.35 + (Math.random() - 0.5) * 0.25,
          radius: 3.2,
          alpha: 0.78,
          growth: 0.16,
          fade: 0.015,
        });
      }

      // Update & render dissolving smoke trail
      for (let i = smokeParticles.length - 1; i >= 0; i--) {
        const p = smokeParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.radius += p.growth;
        p.alpha -= p.fade;

        if (p.alpha <= 0.01) {
          smokeParticles.splice(i, 1);
          continue;
        }

        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.radius
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${p.alpha})`);
        grad.addColorStop(0.55, `rgba(219, 234, 254, ${p.alpha * 0.55})`);
        grad.addColorStop(1, "rgba(219, 234, 254, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render sleek airplane silhouette
      ctx.save();
      ctx.translate(planeX, planeY);
      ctx.rotate(heading);

      ctx.shadowColor = "rgba(56, 189, 248, 0.85)";
      ctx.shadowBlur = 12;

      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.moveTo(16, 0);
      ctx.lineTo(4, 2.6);
      ctx.lineTo(-3, 14);
      ctx.lineTo(-6.5, 14);
      ctx.lineTo(-2.5, 2.8);
      ctx.lineTo(-11, 2.2);
      ctx.lineTo(-14.5, 7);
      ctx.lineTo(-16.5, 7);
      ctx.lineTo(-14.5, 0);
      ctx.lineTo(-16.5, -7);
      ctx.lineTo(-14.5, -7);
      ctx.lineTo(-11, -2.2);
      ctx.lineTo(-2.5, -2.8);
      ctx.lineTo(-6.5, -14);
      ctx.lineTo(-3, -14);
      ctx.lineTo(4, -2.6);
      ctx.closePath();
      ctx.fill();

      ctx.restore();

      angle += 0.042;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const wrapperClass = fullScreen
    ? "fixed inset-0 z-120 bg-linear-to-b from-[#041434] via-[#072357] to-[#0B3C8A] flex flex-col items-center justify-center px-6 text-white select-none"
    : "w-full py-16 rounded-3xl bg-linear-to-b from-[#041434] via-[#072357] to-[#0B3C8A] flex flex-col items-center justify-center px-6 text-white select-none";

  return (
    <div className={wrapperClass}>
      {/* Orbiting Airplane + Smoke Canvas */}
      <div className="relative flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="w-60 h-60"
          aria-label={title}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          {percentage !== null ? (
            <>
              <span className="text-2xl font-black tracking-tight text-white">
                {percentage}%
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-sky-300">
                {centerLabel}
              </span>
            </>
          ) : (
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-sky-200">
              {centerLabel}
            </span>
          )}
        </div>
      </div>

      {/* Text & Optional Progress Bar */}
      <div className="mt-3 max-w-sm w-full text-center space-y-2.5">
        <h2 className="text-lg font-extrabold tracking-tight">{title}</h2>
        <p className="text-xs text-blue-200/90">{subtitle}</p>

        {percentage !== null && (
          <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-linear-to-r from-sky-400 via-[#38bdf8] to-white transition-all duration-150"
              style={{ width: `${percentage}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}