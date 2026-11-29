"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LinkbertoWorkloadVisual } from "./LinkbertoWorkloadVisual";

const transcripts = 10_000;
const investigatedCases = transcripts / 2;
const readingMinutes = 3;
const classificationMinutes = 1;
const investigationMinutes = 10;
const hoursPerWeek = 40;
const workloadHours = (
  transcripts * (readingMinutes + classificationMinutes) + investigatedCases * investigationMinutes
) / 60;
const soloWeeks = workloadHours / hoursPerWeek;
const peopleForOneWeek = Math.ceil(soloWeeks);
const number = new Intl.NumberFormat("es-MX");

export function LinkbertoWorkload({ showLinkbertoTeam: team = false }: { showLinkbertoTeam?: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative isolate h-full overflow-hidden bg-[#090f0d] [container-type:size]">
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${team ? "opacity-0" : "opacity-100"} bg-[radial-gradient(ellipse_at_75%_43%,#4c371f_0%,#191c14_37%,#090f0d_73%)]`} />
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${team ? "opacity-100" : "opacity-0"} bg-[radial-gradient(ellipse_at_75%_43%,#154435_0%,#10251e_36%,#090f0d_73%)]`} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(242,240,212,0.045)_1px,transparent_1px),linear-gradient(rgba(242,240,212,0.045)_1px,transparent_1px)] bg-[size:5.5cqw_5.5cqw] [mask-image:radial-gradient(ellipse_at_69%_48%,black,transparent_78%)]" />

      <div className="relative mx-auto grid h-full w-[91cqw] grid-rows-[auto_minmax(12cqh,1fr)_auto] gap-y-[1.7cqh] py-[4.25cqh] @min-[850px]:grid-cols-[minmax(0,0.46fr)_minmax(0,0.54fr)] @min-[850px]:grid-rows-[minmax(0,1fr)_auto]">
        <div className="relative z-10 flex min-h-0 flex-col items-start gap-[2cqh] @min-[850px]:justify-center @min-[850px]:gap-[4.3cqh] @min-[850px]:pr-[2cqw]">
          <h2 className="font-display text-[min(6.8cqw,6.8cqh)] font-semibold leading-[0.94] tracking-[-0.07em] text-[#f6f2e6] @min-[850px]:text-[min(4.65cqw,9cqh)]">¿Y si lo hiciera yo?</h2>

          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={team ? "team" : "solo"}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 16, filter: "blur(7px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -9, filter: "blur(5px)", transition: { duration: 0.17 } }}
              transition={{ duration: reduceMotion ? 0 : 0.59, ease: [0.16, 1, 0.3, 1] }}
              className={`grid origin-left gap-[1cqh] font-display ${team ? "text-[#a4ffd4]" : "text-[#ffe1a4]"}`}
            >
              <h3 className="flex flex-wrap items-baseline gap-x-[0.11em] text-[min(15.7cqw,14.5cqh)] leading-[0.82] font-semibold tracking-[-0.09em] tabular-nums @min-[850px]:text-[min(12.7cqw,24cqh)]">
                {team ? peopleForOneWeek : <><span className="text-[0.52em]">≈</span>{peopleForOneWeek}</>}{" "}
                <span className="text-[0.36em] leading-none tracking-[-0.065em]">{team ? "personas" : "semanas"}</span>
              </h3>
              <p className="mt-[1.25cqh] max-w-[30ch] text-[min(3.8cqw,4.2cqh)] leading-snug font-medium tracking-tight text-[#f0eee1] @min-[850px]:text-[min(2.4cqw,4.3cqh)]">
                {team ? "A tiempo completo para terminar en una semana." : "Trabajando solo, a tiempo completo."}
              </p>
            </motion.div>
          </AnimatePresence>

          <p className="max-w-[34ch] border-l-2 border-[#d2b77d]/70 pl-[0.65em] text-[min(3.25cqw,3.2cqh)] leading-snug text-[#caccbd] @min-[850px]:text-[min(1.95cqw,3.7cqh)]">
            <strong className="font-semibold text-[#f6f2e6]">{number.format(workloadHours)} horas</strong> para analizar una semana de casos.
          </p>
        </div>

        <div className="relative min-h-0 min-w-0 @min-[850px]:col-start-2 @min-[850px]:row-start-1">
          <LinkbertoWorkloadVisual team={team} units={peopleForOneWeek} finalWeekFraction={soloWeeks % 1 || 1} />
        </div>

        <div className="grid gap-[0.85cqh] border-t border-[#e5d6af]/25 pt-[1.45cqh] @min-[850px]:col-span-2 @min-[850px]:grid-cols-[auto_minmax(0,1fr)] @min-[850px]:items-center @min-[850px]:gap-x-[2.5cqw]">
          <p className="font-mono text-[min(2.35cqw,2.4cqh)] font-medium tracking-[0.095em] text-[#e8c98e] uppercase @min-[850px]:text-[min(1.15cqw,2.4cqh)]">Estimación ilustrativa</p>
          <dl className="grid grid-cols-[1.2fr_1fr_0.8fr] gap-[1.5cqw] text-[min(2.55cqw,2.7cqh)] leading-tight text-[#e4e5db] @min-[850px]:text-[min(1.38cqw,2.6cqh)]">
            <div>
              <dt className="font-semibold">Lectura y clasificación</dt>
              <dd className="mt-[0.45cqh] text-[#b7c0b6]">{number.format(transcripts)} × ({readingMinutes} + {classificationMinutes} min)</dd>
            </div>
            <div>
              <dt className="font-semibold">Investigación de la mitad</dt>
              <dd className="mt-[0.45cqh] text-[#b7c0b6]">{number.format(investigatedCases)} × {investigationMinutes} min</dd>
            </div>
            <div>
              <dt className="font-semibold">Jornada completa</dt>
              <dd className="mt-[0.45cqh] text-[#b7c0b6]">{hoursPerWeek} h por semana</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
