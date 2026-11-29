export const INTAKE_SAMPLES = [
  {
    duration: 1.85,
    subject: "El reporte de ruta no aparece",
    sender: "Operaciones Norte",
    body: "Terminamos la ruta de ayer, pero el reporte sigue pendiente en el panel.",
  },
  {
    duration: 1.4,
    subject: "Veo dos veces el mismo viaje",
    sender: "Despacho Centro",
    body: "Desde la última sincronización, el historial muestra un viaje duplicado.",
  },
  {
    duration: 0.93,
    subject: "El mapa se quedó congelado",
    sender: "Monitoreo Occidente",
    body: "La unidad está en movimiento y el mapa sigue mostrando la última parada.",
  },
  {
    duration: 0.58,
    subject: "El reporte llega sin kilometraje",
    sender: "Operaciones Bajío",
    body: "La exportación trae las rutas, pero la columna de distancia está vacía.",
  },
  {
    duration: 0.35,
    subject: "La alerta llegó dos veces",
    sender: "Despacho Sur",
    body: "Recibimos dos avisos para la misma parada.",
  },
  {
    duration: 0.2,
    subject: "No aparece una entrega",
    sender: "Logística Pacífico",
    body: "El viaje terminó y la entrega sigue pendiente.",
  },
] as const;

export const INTAKE_BURST_AT = INTAKE_SAMPLES.reduce((sum, { duration }) => sum + duration, 0);
export const INTAKE_DISPERSE_AT = INTAKE_BURST_AT + 1.45;
export const INTAKE_END_AT = INTAKE_DISPERSE_AT + 1.3;

export type LinkbertoIntakePhase = "scan" | "burst" | "disperse";

export function completedScans(time: number) {
  let endsAt = 0;
  for (const [index, { duration }] of INTAKE_SAMPLES.entries()) {
    endsAt += duration;
    if (time < endsAt) return index;
  }
  return INTAKE_SAMPLES.length;
}
