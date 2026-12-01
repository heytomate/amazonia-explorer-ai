import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { destinations } from "../lib/destinations.ts";

const seed = readFileSync(new URL("../supabase/migrations/20261128000100_catalog.sql", import.meta.url), "utf8");

test("database catalog seed matches the code catalog", () => {
  const slugs = [...seed.matchAll(/^ {2}\('([a-z0-9-]+)',/gm)].map((match) => match[1]);
  assert.deepEqual(slugs.sort(), destinations.map((d) => d.slug).sort());
});
