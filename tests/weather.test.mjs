import assert from "node:assert/strict";
import test from "node:test";
import { destinations } from "../lib/destinations.ts";
import { buildForecastUrl, describeWeather, fetchForecast, normalizeForecast } from "../lib/weather.ts";

const sample = () => ({
  current: { time: "2026-11-28T10:45", temperature_2m: 28.5, relative_humidity_2m: 76, precipitation: 0, weather_code: 3, wind_speed_10m: 1.1 },
  hourly: { time: ["2026-11-28T10:00", "2026-11-28T11:00"], temperature_2m: [28.3, 28.7], precipitation_probability: [16, null], precipitation: [0, 0.3], weather_code: [3, 51] },
  daily: { time: ["2026-11-28"], weather_code: [53], temperature_2m_max: [31.3], temperature_2m_min: [24], precipitation_sum: [1.7], precipitation_probability_max: [59] },
});
const coordinates = { latitude: -3.74814, longitude: -73.2529 };

test("every published coordinate is in Loreto's range and cites a source", () => {
  const located = destinations.filter((d) => d.coordinates);
  assert.deepEqual(located.map((d) => d.slug).sort(), ["fundo-pedrito", "iquitos", "nauta", "quistococha"]);
  for (const { coordinates: c } of located) {
    assert.ok(c.latitude < -3 && c.latitude > -6);
    assert.ok(c.longitude < -72 && c.longitude > -75);
    assert.ok(c.reference && c.source.url.startsWith("https://"));
  }
});
test("forecast URL fixes units, timezone and range", () => {
  const url = new URL(buildForecastUrl(coordinates));
  assert.equal(url.origin, "https://api.open-meteo.com");
  assert.equal(url.searchParams.get("latitude"), "-3.74814");
  assert.equal(url.searchParams.get("temperature_unit"), "celsius");
  assert.equal(url.searchParams.get("timezone"), "America/Lima");
  assert.equal(url.searchParams.get("forecast_days"), "7");
  assert.equal(url.searchParams.get("forecast_hours"), "24");
});
test("normalizes a valid response and keeps missing probability as null", () => {
  const result = normalizeForecast(sample(), "2026-11-28T15:50:00.000Z");
  assert.equal(result.current.temperature, 28.5);
  assert.equal(result.hourly.length, 2);
  assert.equal(result.hourly[1].precipitationProbability, null);
  assert.equal(result.daily[0].temperatureMax, 31.3);
  assert.equal(result.fetchedAt, "2026-11-28T15:50:00.000Z");
});
test("rejects incomplete or malformed responses instead of inventing values", () => {
  const broken = [
    (s) => delete s.current,
    (s) => { s.current.temperature_2m = null; },
    (s) => { s.hourly.temperature_2m.pop(); },
    (s) => { s.hourly.time = []; },
    (s) => { s.daily.precipitation_sum = ["1"]; },
  ];
  for (const damage of broken) {
    const payload = sample();
    damage(payload);
    assert.throws(() => normalizeForecast(payload, "now"), /inválida/);
  }
  assert.throws(() => normalizeForecast(null, "now"), /inválida/);
});
test("describes weather codes, including unknown ones", () => {
  assert.deepEqual(describeWeather(0), { label: "Despejado", kind: "clear" });
  assert.equal(describeWeather(81).kind, "rain");
  assert.equal(describeWeather(75).kind, "snow");
  assert.equal(describeWeather(95).kind, "storm");
  assert.equal(describeWeather(1234).kind, "unknown");
});
test("fetch succeeds, and fails on HTTP errors, bad JSON and timeouts", async () => {
  const ok = await fetchForecast(coordinates, { fetcher: async () => Response.json(sample()) });
  assert.equal(ok.current.humidity, 76);
  await assert.rejects(fetchForecast(coordinates, { fetcher: async () => new Response("", { status: 429 }) }), /429/);
  await assert.rejects(fetchForecast(coordinates, { fetcher: async () => new Response("<html>") }));
  const hang = (_url, { signal }) => new Promise((_, reject) => {
    const keepAlive = setTimeout(() => {}, 1000);
    signal.addEventListener("abort", () => { clearTimeout(keepAlive); reject(signal.reason); });
  });
  await assert.rejects(fetchForecast(coordinates, { fetcher: hang, timeoutMs: 20 }), { name: "TimeoutError" });
});
