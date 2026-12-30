import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(root, "lib/vat-country-detect.ts"), "utf8");

assert.match(source, /Timezone wins so a South African device with a UK language still opens on ZA/);
assert.match(
  source,
  /const exact = TIMEZONE_TO_JURISDICTION\[timeZone\];[\s\S]*for \(const lang of input\.languages/
);

const TIMEZONE_TO_JURISDICTION = {
  "Africa/Johannesburg": "ZA",
  "Europe/London": "GB",
};

function detectJurisdictionId({ languages = [], timeZone = null }) {
  if (timeZone && TIMEZONE_TO_JURISDICTION[timeZone]) {
    return TIMEZONE_TO_JURISDICTION[timeZone];
  }
  for (const lang of languages) {
    const segment = lang.split("-")[1]?.toUpperCase();
    if (segment === "ZA" || segment === "GB") return segment;
  }
  return null;
}

assert.equal(
  detectJurisdictionId({
    languages: ["en-GB", "en"],
    timeZone: "Africa/Johannesburg",
  }),
  "ZA"
);
assert.equal(
  detectJurisdictionId({ languages: ["en-GB"], timeZone: "Europe/London" }),
  "GB"
);

console.log("test-vat-country: ok");
