import assert from "node:assert/strict";
import { isFestiveThemeActive, FESTIVE_THEME_EXPIRES_AT } from "../lib/festive-theme.ts";

assert.equal(FESTIVE_THEME_EXPIRES_AT, "2027-01-01T00:00:00+02:00");
assert.equal(isFestiveThemeActive(new Date("2026-12-22T18:00:00+02:00")), true);
assert.equal(isFestiveThemeActive(new Date("2026-12-31T23:59:59+02:00")), true);
assert.equal(isFestiveThemeActive(new Date("2027-01-01T00:00:00+02:00")), false);
assert.equal(isFestiveThemeActive(new Date("2027-01-01T00:00:01+02:00")), false);

console.log("festive theme expiry checks passed");
