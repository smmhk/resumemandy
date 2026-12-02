import { test } from "node:test";
import { strict as assert } from "node:assert";
import { experience } from "../src/data/portfolio-data.ts";

test("Nene Chicken manager role runs from January 2024 through June 2026", () => {
  const role = experience.find((job) => job.company === "Nene Chicken");
  assert.equal(role?.startDate, "2024-01");
  assert.equal(role?.endDate, "2026-06");
  assert.equal(role?.current, false);
});
