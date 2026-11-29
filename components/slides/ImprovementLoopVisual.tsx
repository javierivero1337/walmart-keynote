"use client";

import { useEffect, useRef } from "react";

const TAU = Math.PI * 2;
const LAP_SEQUENCE_SECONDS = 18;
const STAGE_COLORS = ["#63ffc4", "#8ef6de", "#d3ff9d"];

function orbitPoint(turn: number, lane = 0, time = 0) {
  const angle = turn * TAU;
  const fold = angle * 3;
  const radius = 0.65 + 0.21 * Math.cos(fold) + lane * (0.65 + 0.3 * Math.cos(fold + time));
  const bearing = angle - Math.PI / 2 + lane * 0.6 * Math.sin(fold - time);

  return [radius * Math.cos(bearing), radius * Math.sin(bearing)] as const;
}

function drawOrbit(
  ctx: CanvasRenderingContext2D,
  size: number,
  time: number,
  turns: number,
  charge: number,
  stage: number,
) {
  const pixel = 1 / size;
  const stageColor = STAGE_COLORS[stage];

  const core = ctx.createRadialGradient(0, 0, 0, 0, 0, 0.97);
  core.addColorStop(0, `rgba(38, 175, 132, ${0.15 + charge * 0.12})`);
  core.addColorStop(0.52, "rgba(19, 117, 99, 0.12)");
  core.addColorStop(1, "rgba(5, 36, 33, 0)");
  ctx.fillStyle = core;
  ctx.fillRect(-1.1, -1.1, 2.2, 2.2);

  // Closely spaced orbits form a ribbon that twists between the three stages.
  for (let strand = 0; strand < 31; strand++) {
    const lane = (strand - 15) * (0.012 + charge * 0.003);
    ctx.beginPath();
    for (let sample = 0; sample <= 132; sample++) {
      const [x, y] = orbitPoint(sample / 132, lane, time * 0.62);
      if (sample === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `hsla(${151 + strand * 1.6}, 90%, ${59 + strand * 0.65}%, ${0.16 + charge * 0.22})`;
    ctx.lineWidth = pixel * (strand % 5 === 0 ? 1.15 : 0.63);
    ctx.stroke();
  }

  ctx.globalCompositeOperation = "lighter";
  const [headX, headY] = orbitPoint(turns);
  const wakeLength = 0.11 + charge * 0.049;
  const [tailX, tailY] = orbitPoint(turns - wakeLength);
  const wake = ctx.createLinearGradient(tailX, tailY, headX, headY);
  wake.addColorStop(0, "rgba(20, 235, 184, 0)");
  wake.addColorStop(0.58, "rgba(20, 235, 184, 0.17)");
  wake.addColorStop(1, stageColor);
  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  for (let segment = 1; segment <= 32; segment++) {
    const [x, y] = orbitPoint(turns - wakeLength * (1 - segment / 32));
    ctx.lineTo(x, y);
  }
  ctx.strokeStyle = wake;
  ctx.lineCap = "round";
  ctx.globalAlpha = 0.09 + 0.1 * charge;
  ctx.lineWidth = (18 + 12 * charge) * pixel;
  ctx.stroke();
  ctx.globalAlpha = 0.25 + 0.14 * charge;
  ctx.lineWidth = (6 + 4 * charge) * pixel;
  ctx.stroke();
  ctx.globalAlpha = 1;

  for (let particle = 0; particle < 96; particle++) {
    const offset = particle / 96;
    const lane = Math.sin(particle * 2.4) * (0.06 + charge * 0.15);
    const [x, y] = orbitPoint(turns - offset * (0.38 + charge * 0.48), lane, time * 0.62);
    const alpha = (1 - offset) ** 1.75;
    ctx.beginPath();
    ctx.arc(x, y, pixel * (0.95 + (particle % 6) * 0.31), 0, TAU);
    ctx.fillStyle = `hsla(${148 + (particle % 17) * 2.9}, 96%, 69%, ${alpha * (0.55 + charge * 0.37)})`;
    ctx.fill();
  }

  ctx.strokeStyle = stageColor;
  ctx.lineCap = "round";
  for (let segment = 0; segment < 34; segment++) {
    const [x1, y1] = orbitPoint(turns - segment * 0.0033);
    const [x2, y2] = orbitPoint(turns - (segment + 1) * 0.0033);
    const intensity = (1 - segment / 34) ** 1.7;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.globalAlpha = intensity * 0.77;
    ctx.lineWidth = (1.2 + intensity * 2.8) * pixel;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";

  const glowRadius = (21 + charge * 18) * pixel;
  const glow = ctx.createRadialGradient(headX, headY, 0, headX, headY, glowRadius);
  glow.addColorStop(0, "rgba(171, 255, 217, 0.92)");
  glow.addColorStop(0.26, "rgba(91, 255, 174, 0.4)");
  glow.addColorStop(1, "rgba(61, 255, 184, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(headX - glowRadius, headY - glowRadius, glowRadius * 2, glowRadius * 2);

  for (let waypoint = 0; waypoint < 3; waypoint++) {
    const [x, y] = orbitPoint(waypoint / 3);
    const elapsed = (turns - waypoint / 3 + 1) % 1;
    const isActive = waypoint === stage;
    if (elapsed < 0.12) {
      ctx.beginPath();
      ctx.arc(x, y, (8 + elapsed * 210) * pixel, 0, TAU);
      ctx.lineWidth = pixel;
      ctx.strokeStyle = `rgba(163, 255, 210, ${(1 - elapsed / 0.12) * 0.52})`;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(x, y, (isActive ? 5.4 : 3.6) * pixel, 0, TAU);
    ctx.fillStyle = isActive ? "#ecfff5" : "#0c2a24";
    ctx.fill();
    ctx.lineWidth = pixel;
    ctx.strokeStyle = STAGE_COLORS[waypoint];
    ctx.stroke();
  }
}

export function ImprovementLoopVisual({ onStageChange }: { onStageChange: (stage: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let activeStage = -1;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let startedAt = performance.now();

    function draw(now: number) {
      if (!ctx || width <= 0 || height <= 0) return;

      const time = reducedMotion.matches ? 9 : Math.max(0, now - startedAt) / 1000;
      const progress = (time % LAP_SEQUENCE_SECONDS) / LAP_SEQUENCE_SECONDS;
      const turns = 3 * (0.48 * progress + 0.52 * progress * progress);
      const charge = Math.sin(Math.PI * progress) ** 0.7;
      const stage = Math.floor(turns * 3) % 3;
      if (stage !== activeStage) {
        activeStage = stage;
        onStageChange(stage);
      }

      const size = Math.min(width, height) * 0.46;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.translate(width * 0.5, height * 0.51);
      ctx.scale(size, size);
      drawOrbit(ctx, size, time, turns, charge, stage);
    }

    function animate(now: number) {
      draw(now);
      frame = window.requestAnimationFrame(animate);
    }

    function refresh() {
      window.cancelAnimationFrame(frame);
      draw(performance.now());
      if (!reducedMotion.matches) frame = window.requestAnimationFrame(animate);
    }

    function resize() {
      if (!canvas) return;

      width = canvas.clientWidth;
      height = canvas.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      refresh();
    }

    function handleMotionChange() {
      startedAt = performance.now();
      refresh();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    reducedMotion.addEventListener("change", handleMotionChange);
    resize();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, [onStageChange]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none block h-full w-full" />;
}
