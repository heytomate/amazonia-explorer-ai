import type { ConditionKind } from "../../lib/weather";

const cloud = "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18Z";
const paths: Record<ConditionKind, string> = {
  clear: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2",
  partly: `${cloud}M5 2v2M1 6h2m6-3L8 5`,
  cloudy: cloud,
  fog: "M4 8h16M2 12h16M6 16h16M4 20h12",
  rain: "M7 15h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 6.5 4.3 4.3 0 0 0 7 15ZM8 18l-1 3m6-3-1 3m6-3-1 3",
  snow: "M12 3v18M4 7.5l16 9M20 7.5l-16 9",
  storm: "M7 14h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 5.5 4.3 4.3 0 0 0 7 14Zm6 1-3 4h4l-3 4",
  unknown: "M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M12 18v1",
};

/** Decorativo: la condición siempre se escribe al lado. */
export function WeatherIcon({ kind, size = 24 }: { kind: ConditionKind; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="shrink-0"><path d={paths[kind]}/></svg>;
}
