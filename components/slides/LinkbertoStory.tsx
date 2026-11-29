"use client";

import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { ArrowRight, Check, Layers3, ListChecks, ScanLine, TrendingUp, UserRound } from "lucide-react";
import { LinkbertoVisual } from "./LinkbertoVisual";
import { LinkbertoEmailScanner } from "./LinkbertoEmailScanner";
import { completedScans, INTAKE_BURST_AT, INTAKE_DISPERSE_AT, INTAKE_END_AT, INTAKE_SAMPLES, type LinkbertoIntakePhase } from "./linkbertoIntake";

const chapters = ["Lectura", "Investigación", "Informe", "Resolución"] as const;
export const LINKBERTO_STEP_COUNT = chapters.length;

const reportSections = [
  { label: "Tipos de problema", Icon: Layers3 },
  { label: "Tendencias", Icon: TrendingUp },
  { label: "Propuestas listas para ejecutar", Icon: ListChecks },
] as const;

const metricClass = "font-display text-[min(15cqw,14cqh)] font-semibold leading-[0.83] tracking-[-0.09em] text-[#f7f2df] tabular-nums @min-[850px]:text-[min(11.4cqw,23cqh)]";
const detailClass = "max-w-[33ch] text-[min(3.5cqw,3.4cqh)] leading-snug text-[#c7c9bb] @min-[850px]:text-[min(2.2cqw,4cqh)]";

function TranscriptCount({ intakeTime, boosted, reduceMotion }: { intakeTime: MotionValue<number>; boosted: boolean; reduceMotion: boolean }) {
  const formattedTotal = useTransform(intakeTime, (time) => {
    if (time < INTAKE_BURST_AT) return String(completedScans(time));

    const progress = Math.min(1, (time - INTAKE_BURST_AT) / (INTAKE_END_AT - INTAKE_BURST_AT));
    const examplesRead = INTAKE_SAMPLES.length;
    const readCount = examplesRead + Math.round((10_000 - examplesRead) * (1 - (1 - progress) ** 2));
    return readCount.toLocaleString("en-US");
  });

  return (
    <h3 className={metricClass}>
      <span className="sr-only">10,000 </span>
      <span aria-hidden="true" className={`transition-[color,text-shadow] duration-300 motion-reduce:transition-none ${boosted ? "text-[#ffe6a9] [text-shadow:0_0_28px_#eab96a55]" : ""}`}>
        {reduceMotion ? "10,000" : <motion.span>{formattedTotal}</motion.span>}
      </span>
      <span className="block pt-[0.35em] text-[0.26em] leading-tight tracking-[-0.045em] text-[#f1cc7e]">transcripciones de soporte</span>
    </h3>
  );
}

function LinkbertoReport({ onApprove }: { onApprove?: () => void }) {
  const [declined, setDeclined] = useState(false);

  return (
    <>
      <h3 className="font-display text-[min(7.4cqw,8.8cqh)] font-semibold leading-[0.9] tracking-[-0.075em] text-[#f7f2df] @min-[850px]:text-[min(5.3cqw,11cqh)]">
        Lunes <span className="whitespace-nowrap text-[#f1cc7e]">6:00 a. m.</span>
      </h3>
      <ul className="grid gap-[0.8cqh]">
        {reportSections.map(({ label, Icon }) => (
          <li key={label} className="flex items-center gap-[0.55em] text-[min(3.35cqw,3.4cqh)] leading-snug text-[#e9e7da] @min-[850px]:text-[min(1.9cqw,3.8cqh)]">
            <Icon aria-hidden="true" className="size-[0.95em] shrink-0 text-[#f1cc7e]" />
            {label}
          </li>
        ))}
      </ul>
      <div className="space-y-[0.9cqh]">
        <p role="status" className="text-[min(2.8cqw,2.7cqh)] text-[#c7c9bb] @min-[850px]:text-[min(1.45cqw,2.8cqh)]">
          {declined ? "Sin aprobación. Los tickets quedan sin cambios." : "Pendiente de mi aprobación"}
        </p>
        <div
          className="flex flex-wrap gap-[0.55em] text-[min(2.8cqw,2.7cqh)] font-semibold @min-[850px]:text-[min(1.45cqw,2.8cqh)]"
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") event.stopPropagation();
          }}
        >
          <button type="button" disabled={!onApprove} onClick={onApprove} className="flex items-center gap-[0.4em] rounded-lg bg-[#f1cc7e] px-[0.85em] py-[0.4em] text-[#1b180f] hover:bg-[#ffe6a9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f1cc7e] disabled:opacity-50">
            Aprobar <ArrowRight aria-hidden="true" className="size-[0.9em]" />
          </button>
          <button type="button" disabled={declined} onClick={() => setDeclined(true)} className="rounded-lg border border-[#f1cc7e]/35 px-[0.85em] py-[0.4em] text-[#eee5cd] hover:bg-[#f1cc7e]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f1cc7e] disabled:opacity-50">
            No aprobar
          </button>
        </div>
      </div>
    </>
  );
}

export function LinkbertoStory({ linkbertoStep: step = 0, onApproveLinkberto }: { linkbertoStep?: number; onApproveLinkberto?: () => void }) {
  const reduceMotion = useReducedMotion();
  const intakeTime = useMotionValue(0);
  const [intakeScene, setIntakeScene] = useState<{ phase: LinkbertoIntakePhase | null; messageIndex: number }>({ phase: "scan", messageIndex: 0 });
  const sceneRef = useRef(intakeScene);

  useMotionValueEvent(intakeTime, "change", (time) => {
    const phase = time >= INTAKE_END_AT ? null : time >= INTAKE_DISPERSE_AT ? "disperse" : time >= INTAKE_BURST_AT ? "burst" : "scan";
    const messageIndex = Math.min(completedScans(time), INTAKE_SAMPLES.length - 1);
    if (sceneRef.current.phase === phase && sceneRef.current.messageIndex === messageIndex) return;

    const scene: typeof intakeScene = { phase, messageIndex };
    sceneRef.current = scene;
    setIntakeScene(scene);
  });

  useEffect(() => {
    if (step !== 0) return;

    if (reduceMotion) {
      intakeTime.set(INTAKE_END_AT);
      return;
    }

    intakeTime.set(0);
    const animation = animate(intakeTime, INTAKE_END_AT, { duration: INTAKE_END_AT, ease: "linear" });
    return () => animation.stop();
  }, [intakeTime, reduceMotion, step]);

  return (
    <div className="relative isolate h-full overflow-hidden bg-[#090d0c] [container-type:size]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_74%_46%,#2c271b_0%,#141b15_36%,#090d0c_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(242,215,153,0.055)_1px,transparent_1px),linear-gradient(rgba(242,215,153,0.055)_1px,transparent_1px)] bg-[size:5.5cqw_5.5cqw] [mask-image:radial-gradient(ellipse_at_72%_48%,black,transparent_72%)]" />

      <div className="relative mx-auto grid h-full w-[91cqw] grid-rows-[auto_minmax(14cqh,1fr)_auto] gap-y-[1.6cqh] py-[3.8cqh] @min-[850px]:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] @min-[850px]:grid-rows-[minmax(0,1fr)_auto] @min-[850px]:gap-y-[1.1cqh]">
        <div className="relative z-10 flex min-h-0 min-w-0 flex-col items-start gap-[2cqh] @min-[850px]:gap-[4.3cqh] @min-[850px]:pt-[12cqh] @min-[850px]:pr-[1cqw]">
          <h2 className="flex items-center gap-[0.5em] font-display text-[min(6cqw,6cqh)] font-semibold leading-none tracking-[-0.055em] text-[#ece7d7] @min-[850px]:text-[min(4.1cqw,8cqh)]">
            <ScanLine aria-hidden="true" className="size-[0.69em] shrink-0 text-[#f1cc7e]" />
            Linkberto
          </h2>

          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={step}
              initial={reduceMotion ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -9, filter: "blur(4px)", transition: { duration: 0.14 } }}
              transition={{ duration: reduceMotion ? 0 : 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="grid w-full gap-[1.4cqh] @min-[850px]:flex-1 @min-[850px]:content-center @min-[850px]:gap-[2cqh] @min-[850px]:pb-[8cqh]"
            >
              {step === 0 && (
                <>
                  <p className="font-mono text-[min(2.6cqw,2.7cqh)] font-semibold tracking-[0.14em] text-[#f1cc7e] uppercase @min-[850px]:text-[min(1.45cqw,2.8cqh)]">Ejecución semanal</p>
                  <TranscriptCount intakeTime={intakeTime} boosted={intakeScene.phase === "burst"} reduceMotion={Boolean(reduceMotion)} />
                  <p className={detailClass}>Una habilidad de Linkberto lee los casos de la semana anterior.</p>
                </>
              )}
              {step === 1 && (
                <>
                  <h3 className={metricClass}>50<span className="text-[#f1cc7e]">%</span></h3>
                  <p className={detailClass}>Agrupa los casos por tipo de problema e investiga la mitad.</p>
                </>
              )}
              {step === 2 && <LinkbertoReport onApprove={onApproveLinkberto} />}
              {step === 3 && (
                <>
                  <h3 className="flex items-center gap-[0.42em] font-display text-[min(6.5cqw,8cqh)] leading-none font-semibold tracking-[-0.06em] text-[#caffdf] @min-[850px]:text-[min(4.6cqw,9cqh)]">
                    <Check aria-hidden="true" className="size-[0.7em] shrink-0" /> Aprobado
                  </h3>
                  <ul className="grid gap-[1.25cqh] text-[min(3.5cqw,3.4cqh)] leading-snug @min-[850px]:text-[min(2.06cqw,4cqh)]">
                    <li className="flex items-center gap-[0.62em] border-l-2 border-[#91edbc] pl-[0.55em] text-[#caffdf]">
                      <ListChecks aria-hidden="true" className="size-[0.95em] shrink-0" /> Resuelve en bloque los tickets aptos.
                    </li>
                    <li className="flex items-center gap-[0.62em] border-l-2 border-[#f1cc7e] pl-[0.55em] text-[#f8deaa]">
                      <UserRound aria-hidden="true" className="size-[0.95em] shrink-0" /> Asigna el resto a una persona.
                    </li>
                  </ul>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative min-h-0 min-w-0 @min-[850px]:col-start-2 @min-[850px]:row-start-1">
          <LinkbertoVisual step={step} intakeTime={intakeTime} />
          {step === 0 && !reduceMotion && intakeScene.phase && <LinkbertoEmailScanner phase={intakeScene.phase} messageIndex={intakeScene.messageIndex} />}
        </div>

        <ol aria-label="Flujo semanal de Linkberto" className="grid grid-cols-4 gap-[1cqw] @min-[850px]:col-span-2">
          {chapters.map((chapter, index) => (
            <li key={chapter} aria-current={index === step ? "step" : undefined} className={`relative border-t pt-[0.95cqh] font-mono text-[min(2.25cqw,2.6cqh)] tracking-[0.045em] transition-colors duration-300 motion-reduce:transition-none @min-[850px]:text-[min(1.2cqw,2.5cqh)] ${index === step ? "border-[#ffe2a2] text-[#ffe2a2]" : index < step ? "border-[#9e8457] text-[#d2bd94]" : "border-white/16 text-[#a8aa9e]"}`}>
              {index === step && <span aria-hidden="true" className="absolute -top-[1px] left-0 h-px w-1/3 bg-[#ffe2a2] shadow-[0_0_12px_2px_#eab96a55]" />}
              {chapter}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
