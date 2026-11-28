import assert from "node:assert/strict";
import { existsSync } from "node:fs";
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
test("every photo exists locally and records author, license and source", () => {
  for (const { photo } of destinations) {
    if (!photo) continue;
    assert.ok(existsSync(new URL(`../public${photo.src}`, import.meta.url)), photo.src);
    assert.ok(photo.alt && photo.credit && photo.license);
    assert.ok(photo.sourceUrl.startsWith("https://commons.wikimedia.org/"));
    assert.ok(photo.license === "Dominio público" ? photo.licenseUrl === null : photo.licenseUrl.startsWith("https://creativecommons.org/"));
  }
});
