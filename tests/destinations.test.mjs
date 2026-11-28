import assert from "node:assert/strict";
import test from "node:test";
import { categories, destinations, filterDestinations, getDestination } from "../lib/destinations.ts";

test("six unique, sourced destinations", () => {
  assert.equal(destinations.length, 6);
  assert.equal(new Set(destinations.map(d => d.slug)).size, 6);
  for (const d of destinations) {
    assert.ok(d.source.url.startsWith("https://"));
    assert.ok(d.activities.length);
    assert.equal(getDestination(d.slug), d);
    assert.ok(d.categories.every(c => categories.includes(c)));
  }
});
test("empty or whitespace query returns all", () => {
  assert.equal(filterDestinations("", "Todos").length, 6);
  assert.equal(filterDestinations("   ", "Todos").length, 6);
});
test("search ignores case and accents and supports multiple terms", () => {
  assert.ok(filterDestinations("GASTRONOMIA IQUITOS", "Todos").some(d => d.slug === "iquitos"));
  assert.deepEqual(filterDestinations("PACAYA SAMÍRIA", "Todos").map(d => d.slug), ["pacaya-samiria"]);
});
test("category and search combine", () => {
  assert.deepEqual(filterDestinations("", "Gastronomía").map(d => d.slug), ["iquitos"]);
  assert.equal(filterDestinations("quistococha", "Cultura").length, 0);
  assert.deepEqual(filterDestinations("quistococha", "Naturaleza").map(d => d.slug), ["quistococha"]);
});
test("unknown destination and empty result", () => {
  assert.equal(getDestination("no-existe"), undefined);
  assert.equal(filterDestinations("zzzzzz", "Todos").length, 0);
});
