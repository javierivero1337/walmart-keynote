"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import { INTAKE_DISPERSE_AT, INTAKE_END_AT } from "./linkbertoIntake";

const WIDTH = 760;
const HEIGHT = 650;
const TAU = Math.PI * 2;
const GOLD = "#ffd684";
const MINT = "#8fffc8";
const CENTERS = [[209, 187], [550, 187], [209, 465], [550, 465]] as const;

function fraction(value: number) {
  return value - Math.floor(value);
}

const packets = Array.from({ length: 920 }, (_, index) => ({
  phase: fraction(index * 0.61803398875),
  lane: fraction(index * 0.75487766625),
  energy: fraction(index * 0.41421356237),
  cell: index % 4,
}));

type Packet = (typeof packets)[number];

type Point = readonly [number, number];

function mix(from: number, to: number, amount: number) {
  return from + (to - from) * amount;
}

function range(value: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (value - start) / (end - start)));
}

function intakePoint(packet: Packet, progress: number, time: number): Point {
  const radius = 23 + (1 - progress) ** 1.35 * (330 + packet.lane * 87);
  const turn = packet.lane * TAU + 3.8 * progress + 0.2 * Math.sin(time + packet.phase * TAU);
  return [380 + Math.cos(turn) * radius, 325 + Math.sin(turn) * radius * 0.79];
}

function routePoint(progress: number, upper: boolean): Point {
  const branch = Math.max(0, Math.min(1, (progress - 0.44) * 2.75));
  const bend = branch * branch * (3 - 2 * branch);
  return [57 + progress * 631, 325 + (upper ? -1 : 1) * 149 * bend];
}

function track(packet: Packet, step: number, time: number, release: number): Point {
  const { phase, lane, energy, cell } = packet;
  const angle = phase * TAU;

  switch (step) {
    case 0: {
      const progress = fraction(phase + time * (0.09 + 0.08 * energy));
      const target = intakePoint(packet, progress, time);
      if (release === 1) return target;

      // Start on the email's text lines, then bend the fragments onto the existing orbit.
      const row = Math.floor(lane * 16);
      const sourceX = 118 + phase * (458 + Math.cos(row * 2.2) * 76);
      const sourceY = 184 + row * 18 + energy * 4;
      const age = range(release, energy * 0.28, 0.75 + energy * 0.25);
      const eased = age * age * (3 - 2 * age);
      const arc = Math.sin(eased * Math.PI) * 0.29;
      return [
        mix(sourceX, target[0], eased) - (target[1] - sourceY) * arc,
        mix(sourceY, target[1], eased) + (target[0] - sourceX) * arc,
      ];
    }
    case 1: {
      const [x, y] = CENTERS[cell];
      const turn = angle + time * (cell < 2 ? 0.45 : 0.11);
      const radius = 14 + Math.sqrt(lane) * (cell < 2 ? 86 : 68);
      return [x + Math.cos(turn) * radius, y + Math.sin(turn) * radius * 0.81];
    }
    case 2: {
      const row = Math.floor(lane * 19);
      const usable = row < 3 ? 180 : 132 + Math.sin(row * 3.64) * 48;
      const x = row > 10 && cell % 2 ? 389 : 257;
      return [x + phase * (row > 10 ? 94 : usable), 147 + row * 19 + 1.4 * Math.sin(time * 1.2 + lane * 51)];
    }
    default: {
      const progress = fraction(phase + time * (0.13 + 0.05 * energy));
      const [x, y] = routePoint(progress, cell < 2);
      const spread = (lane - 0.5) * (13 + 31 * Math.max(0, (progress - 0.44) / 0.56));
      return [x, y + spread];
    }
  }
}

function outline(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.strokeStyle = color;
  ctx.stroke();
}

function ring(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string, oval = 1) {
  ctx.beginPath();
  ctx.ellipse(x, y, radius, radius * oval, 0, 0, TAU);
  ctx.strokeStyle = color;
  ctx.stroke();
}

function bar(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}

function bloom(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, core: string, edge: string) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
  light.addColorStop(0, core);
  light.addColorStop(0.28, edge);
  light.addColorStop(1, "transparent");
  ctx.fillStyle = light;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function check(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) {
  ctx.beginPath();
  ctx.moveTo(x - size * 0.58, y);
  ctx.lineTo(x - size * 0.15, y + size * 0.43);
  ctx.lineTo(x + size * 0.67, y - size * 0.53);
  ctx.strokeStyle = color;
  ctx.stroke();
}

function beam(ctx: CanvasRenderingContext2D, upper: boolean) {
  ctx.beginPath();
  ctx.moveTo(57, 325);
  for (let tick = 1; tick <= 40; tick++) {
    const [x, y] = routePoint(tick / 40, upper);
    ctx.lineTo(x, y);
  }
  const color = ctx.createLinearGradient(57, 325, 698, 325);
  color.addColorStop(0, "#fff4ba30");
  color.addColorStop(0.42, "#fff4bac4");
  color.addColorStop(1, upper ? "#8fffc8cd" : "#ffd684d9");
  ctx.lineWidth = 26;
  ctx.strokeStyle = upper ? "#62efaa13" : "#ffb15314";
  ctx.stroke();
  ctx.lineWidth = 8;
  ctx.strokeStyle = upper ? "#92ffca35" : "#ffc0753d";
  ctx.stroke();
  ctx.lineWidth = 1.75;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function intakeFilaments(ctx: CanvasRenderingContext2D, opacity: number, time: number) {
  if (opacity <= 0) return;

  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  for (let index = 0; index < packets.length; index += 29) {
    const packet = packets[index];
    const progress = fraction(packet.phase + time * (0.09 + 0.08 * packet.energy));
    const tail = Math.max(0, progress - 0.26 - packet.energy * 0.17);
    const [fromX, fromY] = intakePoint(packet, tail, time);
    const [headX, headY] = intakePoint(packet, progress, time);
    const color = ctx.createLinearGradient(fromX, fromY, headX, headY);
    color.addColorStop(0, "#dfa94d00");
    color.addColorStop(0.62, index % 2 ? "#ebc27345" : "#5fdbac58");
    color.addColorStop(1, index % 2 ? "#ffe4adca" : "#a3ffd7bc");
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    for (let segment = 1; segment <= 12; segment++) {
      const [x, y] = intakePoint(packet, mix(tail, progress, segment / 12), time);
      ctx.lineTo(x, y);
    }
    ctx.lineWidth = 1 + packet.energy * 2.2;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  ctx.restore();
}

function guides(ctx: CanvasRenderingContext2D, step: number, opacity: number, time: number) {
  if (opacity <= 0) return;

  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.lineWidth = 1;

  if (step === 0) {
    bloom(ctx, 380, 325, 175, "#fff3bcfa", "#e79d465c");
    bloom(ctx, 380, 325, 51, "#fffdf3", "#ffc768b3");
    for (let ringIndex = 0; ringIndex < 5; ringIndex++) {
      const radius = 35 + ringIndex * 59;
      ring(ctx, 380, 325, radius, ringIndex === 0 ? "#ffe4a2be" : "#ffd6843d", 0.79);
    }
    for (let ray = 0; ray < 8; ray++) {
      const angle = ray * TAU / 8 + time * 0.03;
      ctx.beginPath();
      ctx.moveTo(380 + 48 * Math.cos(angle), 325 + 38 * Math.sin(angle));
      ctx.lineTo(380 + 293 * Math.cos(angle), 325 + 231 * Math.sin(angle));
      ctx.strokeStyle = "#ffe3a223";
      ctx.stroke();
    }
    const pulse = fraction(time / 2);
    ring(ctx, 380, 325, 33 + pulse * 110, `rgba(255, 220, 154, ${(1 - pulse) * 0.59})`, 0.79);
    bar(ctx, 353, 324.5, 54, 1, "#fff0c0c0");
    bar(ctx, 379.5, 300, 1, 51, "#fff0c0b0");
  } else if (step === 1) {
    bar(ctx, 380, 99, 1, 455, "#a6f6cf29");
    bar(ctx, 95, 326, 569, 1, "#a6f6cf29");
    CENTERS.forEach(([x, y], index) => {
      const focused = index < 2;
      bloom(ctx, x, y, focused ? 123 : 91, focused ? "#72ffd090" : "#ffc6654c", focused ? "#62efae2e" : "#ffc66518");
      outline(ctx, x - 123, y - 94, 246, 188, focused ? "#8fffc8a0" : "#ffd6844c");
      ring(ctx, x, y, 69, focused ? "#8fffc884" : "#ffd68446", 0.81);
      ring(ctx, x, y, 38, focused ? "#8fffc864" : "#ffd6843b", 0.81);
      if (!focused) return;

      const angle = time * 0.96 + index * Math.PI;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.ellipse(x, y, 87, 68, 0, angle - 0.13, angle + 0.04);
      ctx.closePath();
      ctx.fillStyle = "#8fffc850";
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(angle + 0.04) * 87, y + Math.sin(angle + 0.04) * 68);
      ctx.strokeStyle = "#a4ffdbda";
      ctx.stroke();
      bar(ctx, x - 11, y, 22, 1, MINT);
      bar(ctx, x, y - 11, 1, 22, MINT);
    });
  } else if (step === 2) {
    bloom(ctx, 378, 322, 281, "#8affd66b", "#5cf9aa18");
    outline(ctx, 248, 103, 297, 431, "#9dfacf3b");
    outline(ctx, 232, 116, 297, 431, "#9dfacf69");
    ctx.fillStyle = "#0d2a218a";
    ctx.beginPath();
    ctx.roundRect(216, 130, 297, 431, 12);
    ctx.fill();
    outline(ctx, 216, 130, 297, 431, "#d4ffe2e8");
    bar(ctx, 245, 158, 153, 5, "#d1ffe6d0");
    bar(ctx, 245, 179, 100, 2, "#8fffc866");
    bar(ctx, 245, 220, 236, 1, "#8fffc84a");
    bar(ctx, 245, 359, 236, 1, "#8fffc84a");
    [52, 31, 69, 49, 83, 63, 101].forEach((height, index) => {
      const x = 248 + index * 33;
      bar(ctx, x, 330 - height, 17, height, index === 6 ? "#ffd68490" : "#8fffc854");
      bar(ctx, x, 330 - height, 17, 1, index === 6 ? GOLD : MINT);
    });
    const scan = fraction(time / 2.7);
    bar(ctx, 223, 142 + scan * 406, 282, 2, `rgba(150, 255, 204, ${Math.sin(scan * Math.PI) * 0.67})`);
  } else {
    beam(ctx, true);
    beam(ctx, false);
    bloom(ctx, 337, 324, 95, "#f6c66c93", "#ffb75b38");
    bloom(ctx, 639, 176, 111, "#7bffc086", "#5af9a82b");
    bloom(ctx, 639, 474, 111, "#ffd68475", "#eea65224");
    ctx.lineWidth = 1.5;
    outline(ctx, 283, 270, 108, 108, "#ffe1a0df");
    outline(ctx, 300, 287, 74, 74, "#ffd68450");
    outline(ctx, 584, 122, 111, 108, "#8fffc8cb");
    outline(ctx, 584, 420, 111, 108, "#ffd684b3");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.6;
    check(ctx, 337, 324, 25, "#fff3c0");
    check(ctx, 627, 173, 18, "#d6ffe9");
    check(ctx, 649, 181, 18, MINT);
    ring(ctx, 639, 460, 9.5, "#fff3c0");
    ctx.beginPath();
    ctx.arc(639, 487, 17, Math.PI, TAU);
    ctx.strokeStyle = "#fff3c0";
    ctx.stroke();
  }

  ctx.restore();
}

function draw(ctx: CanvasRenderingContext2D, previous: number, step: number, blend: number, time: number, intakeTime: number) {
  const release = range(intakeTime, INTAKE_DISPERSE_AT - 0.09, INTAKE_END_AT);
  const scannerFragments = range(intakeTime, INTAKE_DISPERSE_AT - 0.23, INTAKE_DISPERSE_AT + 0.14);
  const vortex = range(release, 0.16, 0.88);
  const intakeWeight = (previous === 0 ? 1 - blend : 0) + (step === 0 ? blend : 0);
  const glow = ctx.createRadialGradient(380, 322, 8, 380, 322, 359);
  glow.addColorStop(0, `hsla(${mix(150, 41, intakeWeight)}, 78%, 56%, ${0.16 * mix(1, 0.36 + 0.64 * vortex, intakeWeight)})`);
  glow.addColorStop(0.55, "#41e49712");
  glow.addColorStop(1, "#41e49700");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  guides(ctx, previous, (1 - blend) * (previous === 0 ? vortex : 1), time);
  guides(ctx, step, blend * (step === 0 ? vortex : 1), time);
  intakeFilaments(ctx, intakeWeight * vortex, time);
  const packetVisibility = mix(1, scannerFragments, intakeWeight);
  if (packetVisibility <= 0) return;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  packets.forEach((packet, index) => {
    const [nextX, nextY] = track(packet, step, time, release);
    const [fromX, fromY] = blend < 1 ? track(packet, previous, time, release) : [nextX, nextY];
    const x = mix(fromX, nextX, blend);
    const y = mix(fromY, nextY, blend);
    const strobe = 0.73 + 0.27 * Math.sin(packet.phase * 38 + time * 2.1);
    const bright = index % 23 === 0;
    const width = bright ? 6 + packet.energy * 5 : 0.9 + packet.energy * 2.3;
    ctx.globalAlpha = (bright ? 0.92 : 0.27 + packet.energy ** 2 * 0.6) * strobe * packetVisibility;
    const isWarm = (stage: number) => stage === 0 || ((stage === 1 || stage === 3) && packet.cell >= 2);
    const warmth = mix(Number(isWarm(previous)), Number(isWarm(step)), blend);
    ctx.fillStyle = warmth === 0
      ? (bright ? "#c6ffe1" : "#66edb1")
      : warmth === 1 ? (bright ? "#ffe2a0" : "#f1af5b") : `hsl(${mix(152, 35, warmth)}, 88%, ${bright ? 84 : 66}%)`;
    ctx.fillRect(x, y, width, bright ? 2.1 : width * 0.72);
  });
  ctx.restore();
}

export function LinkbertoVisual({ step, intakeTime }: { step: number; intakeTime: MotionValue<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scene = useRef({ step, previous: step, started: 0 });
  const refreshStaticFrame = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const born = performance.now();

    function render(now: number) {
      if (!ctx || width === 0 || height === 0) return;

      const { step, previous, started } = scene.current;
      const position = motion.matches ? 1 : Math.max(0, Math.min(1, (now - started) / 1100));
      const blend = position * position * (3 - 2 * position);
      const time = motion.matches ? 12 : Math.max(0, now - born) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const scaleX = width / WIDTH;
      const scaleY = height / HEIGHT;
      const horizontal = Math.min(scaleX, scaleY * 1.62);
      const vertical = Math.min(scaleY, scaleX * 1.12);
      ctx.translate((width - WIDTH * horizontal) / 2, (height - HEIGHT * vertical) / 2);
      ctx.scale(horizontal, vertical);
      draw(ctx, previous, step, blend, time, motion.matches ? INTAKE_END_AT : intakeTime.get());
    }

    function animate(now: number) {
      render(now);
      frame = requestAnimationFrame(animate);
    }

    function refresh() {
      cancelAnimationFrame(frame);
      render(performance.now());
      if (!motion.matches) frame = requestAnimationFrame(animate);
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

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    motion.addEventListener("change", refresh);
    refreshStaticFrame.current = () => {
      if (motion.matches) render(performance.now());
    };
    resize();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", refresh);
      refreshStaticFrame.current = null;
    };
  }, [intakeTime]);

  useEffect(() => {
    if (scene.current.step === step) return;

    scene.current = { step, previous: scene.current.step, started: performance.now() };
    refreshStaticFrame.current?.();
  }, [step]);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 block h-full w-full" aria-hidden="true" />;
}
