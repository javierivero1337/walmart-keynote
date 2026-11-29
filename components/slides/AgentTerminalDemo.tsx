"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Pause, Play, RotateCcw, Terminal } from "lucide-react";
import styles from "./AgentTerminalDemo.module.css";

const stages = ["Inspecciona", "Corrige", "Se revisa", "Verifica"] as const;
const stageStatuses = ["Inspeccionando el código", "Preparando el parche", "Revisando cambios", "Verificando las pruebas"] as const;
const minimumLinePause = 160;

const lineColors = {
  command: "text-[#e9fff3]",
  output: "text-[#aebeb6]",
  issue: "text-[#ffac9c]",
  review: "text-[#f5d791]",
  removed: "bg-[#ffac9c]/7 text-[#ffac9c]",
  added: "bg-[#9af6c7]/7 text-[#a3f9ce]",
  success: "text-[#9af6c7]",
} as const;

const typingSpeeds = {
  command: 25,
  output: 13,
  issue: 17,
  review: 20,
  removed: 15,
  added: 16,
  success: 14,
} satisfies Record<keyof typeof lineColors, number>;

const transcript = [
  { delay: 0, stage: 0, tone: "command", text: '$ agente "Corrige las pruebas del reporte de distancia"' },
  { delay: 1050, stage: 0, tone: "output", text: "→ Lee src/distance.ts y sus pruebas." },
  { delay: 620, stage: 0, tone: "command", text: "$ pnpm exec vitest run src/distance.test.ts" },
  { delay: 1250, stage: 0, tone: "issue", text: "✕ 1 falló · El reporte no admite una distancia nula." },
  { delay: 1500, stage: 1, tone: "review", text: "↻ Vuelta 1 · Propone un valor para datos faltantes." },
  { delay: 650, stage: 1, tone: "command", text: "$ git diff -- src/distance.ts" },
  { delay: 550, stage: 1, tone: "added", text: '+ if (!km) return "—";' },
  { delay: 850, stage: 2, tone: "command", text: "$ pnpm exec vitest run src/distance.test.ts" },
  { delay: 1350, stage: 2, tone: "issue", text: "✕ Regresión · 0 km ahora se muestra como «—»." },
  { delay: 1600, stage: 2, tone: "review", text: "↻ Se revisa · Cero es una distancia válida." },
  { delay: 1500, stage: 1, tone: "review", text: "↻ Vuelta 2 · Ajusta el parche." },
  { delay: 600, stage: 1, tone: "removed", text: '- if (!km) return "—";' },
  { delay: 670, stage: 1, tone: "added", text: '+ if (km === null || km === undefined) return "—";' },
  { delay: 820, stage: 2, tone: "output", text: "→ Revisa el diff y vuelve a probar cero y datos faltantes." },
  { delay: 760, stage: 3, tone: "command", text: "$ pnpm exec vitest run src/distance.test.ts" },
  { delay: 1250, stage: 3, tone: "success", text: "✓ 3 de 3 pruebas de distancia pasan." },
  { delay: 950, stage: 3, tone: "command", text: "$ pnpm exec vitest run" },
  { delay: 1700, stage: 3, tone: "success", text: "✓ 142 pruebas pasan · 0 fallos." },
  { delay: 1100, stage: 3, tone: "success", text: "✓ Cambio listo para revisión humana." },
] as const satisfies ReadonlyArray<{ delay: number; stage: number; tone: keyof typeof lineColors; text: string }>;

export function AgentTerminalDemo() {
  const [{ lineIndex, characters }, setProgress] = useState({ lineIndex: 0, characters: 0 });
  const [paused, setPaused] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const currentLine = transcript[lineIndex];
  const typing = characters < currentLine.text.length;
  const finished = !typing && lineIndex === transcript.length - 1;
  const running = !paused && !finished;
  const activeStage = currentLine.stage;
  const characterDelay = typingSpeeds[currentLine.tone];
  const progress = (lineIndex + characters / currentLine.text.length) / transcript.length;
  const status = finished ? "142 pruebas pasan · Listo para revisión humana" : paused ? "Simulación en pausa" : stageStatuses[activeStage];

  useEffect(() => {
    if (!running) return;

    const delay = typing
      ? characterDelay
      : Math.max(minimumLinePause, transcript[lineIndex + 1].delay - characters * characterDelay);
    const timer = window.setTimeout(() => {
      setProgress(typing ? { lineIndex, characters: characters + 1 } : { lineIndex: lineIndex + 1, characters: 0 });
    }, delay);
    return () => window.clearTimeout(timer);
  }, [characterDelay, characters, lineIndex, running, typing]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [characters, lineIndex]);

  function replay() {
    setProgress({ lineIndex: 0, characters: 0 });
    setPaused(false);
  }

  return (
    <div className="h-full [container-type:size]">
      <div className="mx-auto grid h-full w-[90cqw] grid-rows-[auto_auto_minmax(0,1fr)] gap-[2.8cqh] py-[5cqh] @min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,0.27fr)] @min-[900px]:grid-rows-[auto_minmax(0,1fr)] @min-[900px]:gap-x-[2cqw]">
        <h2 className="font-display text-[min(8cqw,10cqh)] leading-[0.94] font-semibold tracking-[-0.075em] text-[#f2fff7] @min-[900px]:col-span-2 @min-[900px]:text-[min(6.5cqw,12cqh)]">
          Cómo funcionan <span className="text-[#a3f9ce]">los agentes</span>
        </h2>

        <ol className="grid min-w-0 grid-cols-4 gap-[0.8cqw] @min-[900px]:col-start-2 @min-[900px]:row-start-2 @min-[900px]:grid-cols-1 @min-[900px]:content-center @min-[900px]:gap-[1.2cqh]">
          {stages.map((stage, index) => (
            <li
              key={stage}
              aria-current={activeStage === index ? "step" : undefined}
              className="rounded-[1.2cqh] border border-white/12 bg-[#0e1813]/80 px-[0.9cqw] py-[1.25cqh] text-center font-display text-[min(2.7cqw,3.3cqh)] leading-tight font-semibold text-[#b8c9bf] transition-colors duration-300 aria-[current=step]:border-[#9af6c7]/65 aria-[current=step]:bg-[#173429] aria-[current=step]:text-[#c0ffde] motion-reduce:transition-none @min-[900px]:px-[1.4cqw] @min-[900px]:py-[2.1cqh] @min-[900px]:text-left @min-[900px]:text-[min(2.3cqw,4cqh)]"
            >
              {stage}
            </li>
          ))}
        </ol>

        <div className="grid min-h-0 min-w-0 grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden rounded-[2.7cqh] border border-[#a3f9ce]/25 bg-[#08100d] shadow-[0_24px_100px_rgba(0,0,0,0.42)] @min-[900px]:col-start-1 @min-[900px]:row-start-2">
          <div className="flex flex-wrap items-center justify-between gap-[1cqh] border-b border-white/12 bg-[#14221a] px-[2cqw] py-[1.4cqh] font-mono text-[min(2.05cqw,2.8cqh)] @min-[900px]:text-[min(1.35cqw,2.7cqh)]">
            <div className="flex items-center gap-[1cqw] text-[#c2d6ca]">
              <Terminal aria-hidden="true" className="size-[1.1em] text-[#a3f9ce]" />
              <span>~/demo · Simulación</span>
            </div>
            <div
              className="flex items-center gap-[0.5cqw]"
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") event.stopPropagation();
              }}
            >
              <button
                type="button"
                disabled={finished}
                onClick={() => setPaused(!paused)}
                className="flex items-center gap-[0.55em] rounded-md px-[0.6em] py-[0.35em] text-[#d9f5e5] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#a3f9ce] disabled:opacity-45"
              >
                {paused ? <Play aria-hidden="true" className="size-[0.9em]" /> : <Pause aria-hidden="true" className="size-[0.9em]" />}
                {paused ? "Continuar" : "Pausar"}
              </button>
              <button type="button" onClick={replay} className="flex items-center gap-[0.55em] rounded-md px-[0.6em] py-[0.35em] text-[#d9f5e5] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#a3f9ce]">
                <RotateCcw aria-hidden="true" className="size-[0.9em]" />
                Reiniciar
              </button>
            </div>
          </div>

          <div ref={logRef} role="region" aria-label="Salida de la terminal simulada" className="min-h-0 overflow-y-auto px-[2cqw] py-[2.5cqh] font-mono text-[min(2.65cqw,3.25cqh)] leading-[1.6] @min-[900px]:text-[min(1.65cqw,3.2cqh)]">
            {transcript.slice(0, lineIndex + 1).map(({ tone, text }, index) => {
              const isCurrent = index === lineIndex;

              return (
                <p key={index} className={`${styles.line} rounded-sm px-[0.35em] whitespace-pre-wrap [overflow-wrap:anywhere] ${lineColors[tone]}`}>
                  {isCurrent ? text.slice(0, characters) : text}
                  {isCurrent && !finished && (
                    <span aria-hidden="true" className={`ml-[0.12em] inline-block h-[0.8em] w-[0.45em] translate-y-[0.08em] ${paused ? "bg-[#f5d791]" : "bg-[#9af6c7]"} ${running && !typing ? "motion-safe:animate-pulse" : ""}`} />
                  )}
                </p>
              );
            })}
          </div>

          <div className={`flex items-center justify-between gap-[1em] border-t border-white/12 px-[2cqw] py-[1.55cqh] font-mono text-[min(2.1cqw,2.9cqh)] font-semibold transition-colors duration-500 motion-reduce:transition-none @min-[900px]:text-[min(1.45cqw,2.8cqh)] ${finished ? "bg-[#133428] text-[#bfffdc]" : "text-[#b8d8c7]"}`}>
            <div className="flex min-w-0 items-center gap-[0.7em]">
              {finished ? <Check aria-hidden="true" className="size-[1em] shrink-0 text-[#a8ffd0]" /> : (
                <span aria-hidden="true" className={`${styles.pixelLoader} shrink-0`} data-running={running}>
                  <span />
                  <span />
                  <span />
                </span>
              )}
              <span role="status">{status}</span>
            </div>
            <progress aria-label="Progreso de la simulación" value={progress} max={1} className={`${styles.progress} h-[0.32em] w-[min(16cqw,22%)] shrink-0`} />
          </div>
        </div>
      </div>
    </div>
  );
}
