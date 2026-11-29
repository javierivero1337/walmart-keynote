"use client";

import type { CSSProperties } from "react";
import { Mail, ScanLine } from "lucide-react";
import styles from "./LinkbertoEmailScanner.module.css";
import { INTAKE_SAMPLES, type LinkbertoIntakePhase } from "./linkbertoIntake";

const burstCards = [
  { subject: "Faltan paradas en el historial", delay: 0, duration: 980 },
  { subject: "La ruta no se actualiza", delay: 230, duration: 880 },
  { subject: "No veo el reporte del turno", delay: 410, duration: 780 },
  { subject: "La alerta llegó tarde", delay: 550, duration: 715 },
  { subject: "Hay un viaje sin cerrar", delay: 660, duration: 645 },
  { subject: "El archivo se descargó vacío", delay: 750, duration: 580 },
  { subject: "La ubicación sigue pendiente", delay: 820, duration: 510 },
] as const;

export function LinkbertoEmailScanner({ phase, messageIndex }: { phase: LinkbertoIntakePhase; messageIndex: number }) {
  const message = INTAKE_SAMPLES[messageIndex];
  const scanStyle = { "--scan-duration": `${message.duration}s` } as CSSProperties;

  return (
    <div
      className={styles.scanner}
      data-phase={phase}
      role="img"
      aria-label={phase === "scan" ? "Linkberto escanea correos de soporte de ejemplo" : "Los correos aceleran y se convierten en partículas"}
    >
      <div className={styles.field} />
      {phase !== "scan" && (
        <>
          <div className={styles.speedLines} />
          <div className={styles.stack}>
            {burstCards.map(({ subject, delay, duration }) => (
              <div className={styles.burstCard} key={subject} style={{ animationDelay: `${delay}ms`, animationDuration: `${duration}ms` }}>
                <div className={styles.burstHeader}><Mail /><span>Correo de soporte</span></div>
                <div className={styles.burstSubject}>{subject}</div>
                <div className={styles.skeleton} />
                <div className={styles.skeleton} />
              </div>
            ))}
          </div>
        </>
      )}

      <div className={styles.frame}>
        <span className={styles.corner} />
        <span className={styles.corner} />
        <span className={styles.corner} />
        <span className={styles.corner} />
      </div>

      <div className={styles.message}>
        <div className={styles.toolbar}>
          <span><Mail /> Correo de soporte</span>
          <span className={styles.caseNumber}>Caso 0{messageIndex + 1}</span>
        </div>
        <div className={styles.messageBody} key={messageIndex} style={scanStyle}>
          <div className={styles.sender}>{message.sender}</div>
          <div className={styles.subject}>{message.subject}</div>
          <div className={styles.preview}>{message.body}</div>
          <div className={styles.scanBeam} />
        </div>
        <div className={styles.status}><ScanLine /> Leyendo transcripción</div>
      </div>

    </div>
  );
}
