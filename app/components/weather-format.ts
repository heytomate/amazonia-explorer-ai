const number = new Intl.NumberFormat("es-PE", { maximumFractionDigits: 1 });
export const formatNumber = (value: number) => number.format(value);
export const formatProbability = (value: number | null) => (value === null ? "Sin dato" : `${number.format(value)} %`);
/** "2026-11-28T10:00" ya está en hora de Perú; se recorta para no convertirla otra vez. */
export const formatHour = (time: string) => time.slice(11, 16);
export const formatDay = (date: string) =>
  new Intl.DateTimeFormat("es-PE", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
export const formatLocalDateTime = (time: string) => `${formatDay(time.slice(0, 10))}, ${formatHour(time)}`;
export const formatFetchedAt = (iso: string) =>
  new Intl.DateTimeFormat("es-PE", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Lima" }).format(new Date(iso));
