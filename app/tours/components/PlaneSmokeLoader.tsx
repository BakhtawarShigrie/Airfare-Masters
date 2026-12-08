"use client";

import React, { useEffect, useRef } from "react";

interface PlaneSmokeLoaderProps {
  loadedCount: number;
  totalCount: number;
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
}: PlaneSmokeLoaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const percentage = Math.min(
    100,
    Math.round((loadedCount / Math.max(1, totalCount)) * 100)
  );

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

      // Subtle dashed flight path ring
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, orbitRadius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(147, 197, 253, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 6]);
      ctx.stroke();
      ctx.restore();

      // Calculate current plane position & tangent heading
      const planeX = centerX + Math.cos(angle) * orbitRadius;
      const planeY = centerY + Math.sin(angle) * orbitRadius;
      const heading = angle + Math.PI / 2;

      // Tail coordinates behind the airplane
      const tailX = planeX - Math.cos(heading) * 16;
      const tailY = planeY - Math.sin(heading) * 16;

      // Spawn dissolving smoke puffs from the tail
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

      // Update & draw smoke particles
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

      // Draw sleek airplane silhouette pointing along tangent
      ctx.save();
      ctx.translate(planeX, planeY);
      ctx.rotate(heading);

      // Soft glow around plane
      ctx.shadowColor = "rgba(56, 189, 248, 0.85)";
      ctx.shadowBlur = 12;

      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      // Nose
      ctx.moveTo(16, 0);
      // Right fuselage to wing
      ctx.lineTo(4, 2.6);
      ctx.lineTo(-3, 14);
      ctx.lineTo(-6.5, 14);
      ctx.lineTo(-2.5, 2.8);
      // Right tail stabilizer
      ctx.lineTo(-11, 2.2);
      ctx.lineTo(-14.5, 7);
      ctx.lineTo(-16.5, 7);
      ctx.lineTo(-14.5, 0);
      // Left tail stabilizer
      ctx.lineTo(-16.5, -7);
      ctx.lineTo(-14.5, -7);
      ctx.lineTo(-11, -2.2);
      // Left wing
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

  return (
    <div className="fixed inset-0 z-120 bg-linear-to-b from-[#041434] via-[#072357] to-[#0B3C8A] flex flex-col items-center justify-center px-6 text-white select-none">
      {/* Rotating Airplane + Smoke Trail Canvas */}
      <div className="relative flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="w-60 h-60"
          aria-label="Loading tour experience"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-black tracking-tight text-white">
            {percentage}%
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-sky-300">
            Caching
          </span>
        </div>
      </div>

      {/* Status Copy & Progress Bar */}
      <div className="mt-3 max-w-sm w-full text-center space-y-2.5">
        <h2 className="text-lg font-extrabold tracking-tight">
          Preparing Your 3D World Tour
        </h2>
        <p className="text-xs text-blue-200/90">
          Saving {loadedCount} / {totalCount} HD frames locally for ultra-smooth
          scrolling...
        </p>

        {/* Smooth Progress Bar */}
        <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-linear-to-r from-sky-400 via-[#38bdf8] to-white transition-all duration-150"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}