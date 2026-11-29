"use client";

import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";

const width = 720;
const timelineRows = 4;
const rosterColumns = 8;
const timelineStart = 292;
const timelineGap = 76;
const xInset = 68;
const timelineTurn = 29;
const ease = [0.22, 1, 0.36, 1] as const;

function WorkerGlyph({ color }: { color: string }) {
  return (
    <g fill={color}>
      <circle cy="-12" r="8.7" />
      <path d="M-16 16C-16 7-10 2 0 2s16 5 16 14v3h-32Z" />
    </g>
  );
}

export function LinkbertoWorkloadVisual({
  team,
  units,
  finalWeekFraction = 1,
}: {
  team: boolean;
  units: number;
  finalWeekFraction?: number;
}) {
  const reduceMotion = useReducedMotion();
  const id = useId();
  const timelineColumns = Math.max(1, Math.ceil(units / timelineRows));
  const calendarGap = (width - xInset * 2) / Math.max(1, timelineColumns - 1);
  const usedRows = Math.ceil(units / timelineColumns);
  const timelineEnd = width - xInset;
  const rosterRows = Math.ceil(units / rosterColumns);
  const rosterRowGap = Math.min(94, 408 / Math.max(1, rosterRows - 1));
  const rosterTop = 300 - rosterRowGap * (rosterRows - 1) / 2;
  const rosterColumnGap = 73;

  const timelinePath = Array.from({ length: usedRows }, (_, row) => {
    const y = timelineStart + row * timelineGap;
    const start = row % 2 === 0 ? xInset : timelineEnd;
    const direction = row % 2 === 0 ? 1 : -1;
    const count = Math.min(timelineColumns, units - row * timelineColumns);
    const end = start + direction * (count - 1) * calendarGap;
    const turn = row === 0 ? "" : `C ${start - direction * timelineTurn} ${y - timelineGap} ${start - direction * timelineTurn} ${y} ${start} ${y}`;
    return `${row === 0 ? `M ${start} ${y}` : turn} H ${end}`;
  }).join(" ");

  const marks = Array.from({ length: units }, (_, index) => {
    const weekRow = Math.floor(index / timelineColumns);
    const weekCol = index % timelineColumns;
    const teamRow = Math.floor(index / rosterColumns);
    const teamCol = index % rosterColumns;
    const teamRowSize = Math.min(rosterColumns, units - teamRow * rosterColumns);

    return {
      calendarX: weekRow % 2 === 0 ? xInset + weekCol * calendarGap : timelineEnd - weekCol * calendarGap,
      calendarY: timelineStart + weekRow * timelineGap,
      teamX: width / 2 + (teamCol - (teamRowSize - 1) / 2) * rosterColumnGap,
      teamY: rosterTop + teamRow * rosterRowGap,
      strength: index === units - 1 ? finalWeekFraction : 1,
    };
  });

  return (
    <svg aria-hidden="true" viewBox="0 0 720 600" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none">
      <defs>
        <radialGradient id={`${id}-gold-field`}>
          <stop stopColor="#f4ba65" stopOpacity=".36" />
          <stop offset=".46" stopColor="#d8a350" stopOpacity=".13" />
          <stop offset="1" stopColor="#d8a350" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-mint-field`}>
          <stop stopColor="#6ef6b1" stopOpacity=".25" />
          <stop offset=".48" stopColor="#64d7a0" stopOpacity=".10" />
          <stop offset="1" stopColor="#64d7a0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-calendar`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f5c776" stopOpacity=".76" />
          <stop offset="1" stopColor="#f5c776" stopOpacity=".13" />
        </linearGradient>
        <linearGradient id={`${id}-desk`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#a3e9c4" stopOpacity=".22" />
          <stop offset="1" stopColor="#a3e9c4" stopOpacity=".055" />
        </linearGradient>
      </defs>

      <path d="M44 193V58h81m469 0h81v135m0 213v136h-81m-469 0H44V406" stroke="#e9d3a3" strokeOpacity=".28" />
      <path d="M44 59h25m581 0h25m0 482h-25m-581 0H44" stroke="#f3cd80" strokeOpacity=".56" strokeWidth="2" />

      <motion.g initial={false} animate={{ opacity: team ? 0 : 1 }} transition={{ duration: reduceMotion ? 0 : 0.48 }}>
        <circle cx="360" cy="143" r="155" fill={`url(#${id}-gold-field)`} />
        <circle cx="360" cy="143" r="91" stroke="#f9ce80" strokeOpacity=".23" strokeDasharray="2 7" />
        <circle cx="360" cy="143" r="69" stroke="#f9ce80" strokeOpacity=".55" />
        <circle cx="360" cy="143" r="59" stroke="#f9ce80" strokeOpacity=".18" />
        <path d="M360 52v23m0 136v23m-91-91h23m136 0h23" stroke="#f9ce80" strokeOpacity=".56" />
        <g transform="translate(360 143) scale(2.14)"><WorkerGlyph color="#ffe3a5" /></g>
        <path d="M360 234v29H69v25" stroke="#f9ce80" strokeOpacity=".62" strokeWidth="1.5" />
        <circle cx="360" cy="263" r="3.5" fill="#f9ce80" />
        <path d={timelinePath} stroke="#efd292" strokeOpacity=".36" strokeWidth="1.5" />
      </motion.g>

      <motion.g initial={false} animate={{ opacity: team ? 1 : 0 }} transition={{ delay: reduceMotion || !team ? 0 : 0.12, duration: reduceMotion ? 0 : 0.65 }}>
        <ellipse cx="360" cy="307" rx="355" ry="275" fill={`url(#${id}-mint-field)`} />
        {Array.from({ length: rosterRows }, (_, row) => (
          <path key={row} d={`M75 ${rosterTop + row * rosterRowGap + 34}h570`} stroke="#b6ffd5" strokeOpacity=".19" />
        ))}
      </motion.g>

      {marks.map(({ calendarX, calendarY, teamX, teamY, strength }, index) => (
        <motion.g
          key={index}
          initial={false}
          animate={{ x: team ? teamX : calendarX, y: team ? teamY : calendarY }}
          transition={{ ease, duration: reduceMotion ? 0 : 0.83, delay: reduceMotion ? 0 : index * 0.012 }}
        >
          <motion.g initial={false} animate={{ opacity: team ? 0 : 1, scale: team ? 0.58 : 1 }} transition={{ duration: reduceMotion ? 0 : 0.38, delay: reduceMotion ? 0 : index * 0.012 }}>
            <rect x="-14" y="-15" width="28" height="30" rx="5" fill="#2b251a" stroke="#f3c879" strokeOpacity=".76" />
            <rect x="-13.3" y="-9" width={26.6 * strength} height="23" rx="3.5" fill={`url(#${id}-calendar)`} />
            <path d="M-14-6h28m-7-12v6m-14-6v6" stroke="#ffe2a3" strokeOpacity=".8" />
            <path d="M-7 0h14m-14 5h14" stroke="#ffe3a9" strokeOpacity=".48" />
          </motion.g>
          <motion.g initial={false} animate={{ opacity: team ? 1 : 0, scale: team ? 1 : 0.62 }} transition={{ duration: reduceMotion ? 0 : 0.49, ease, delay: reduceMotion ? 0 : index * 0.012 + (team ? 0.2 : 0) }}>
            <rect x="-29" y="-30" width="58" height="61" rx="12" fill={`url(#${id}-desk)`} stroke="#a3e9c4" strokeOpacity=".42" />
            <path d="M-7 31H7" stroke="#b3ffd3" strokeWidth="2" strokeLinecap="round" />
            <WorkerGlyph color="#c9ffdb" />
          </motion.g>
        </motion.g>
      ))}
    </svg>
  );
}
