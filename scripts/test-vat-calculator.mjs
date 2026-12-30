import assert from "node:assert/strict";
import {
  calculateVat,
  convertAmountForMode,
  parseAmountInput,
} from "../lib/vat-calculator.ts";
import { getJurisdiction } from "../lib/vat-jurisdictions.ts";

assert.equal(parseAmountInput("115"), 115);
assert.equal(parseAmountInput("115.00"), 115);
assert.equal(parseAmountInput("115,00"), 115);
assert.equal(parseAmountInput("1,234.56"), 1234.56);
assert.equal(parseAmountInput("1.234,56"), 1234.56);
assert.equal(parseAmountInput("1 234,56"), 1234.56);
assert.equal(parseAmountInput("1,234"), 1234);
assert.equal(parseAmountInput(""), null);
assert.equal(parseAmountInput("abc"), null);
assert.equal(parseAmountInput("-1"), null);

const inclusive = calculateVat(115, 15, "inclusive");
assert.equal(Math.round(inclusive.amountExclVat * 100) / 100, 100);
assert.equal(Math.round(inclusive.vatAmount * 100) / 100, 15);

assert.equal(convertAmountForMode(115, 15, "inclusive", "exclusive"), 100);
assert.equal(
  Math.round(convertAmountForMode(100, 15, "exclusive", "inclusive") * 100) / 100,
  115
);

assert.equal(getJurisdiction("RO").standardVatRate, 21);
assert.equal(getJurisdiction("IL").standardVatRate, 18);
assert.equal(getJurisdiction("GH").standardVatRate, 20);
assert.equal(getJurisdiction("BR").taxName, "ICMS");
assert.match(getJurisdiction("US").rateNote ?? "", /state or local sales tax/);
assert.match(getJurisdiction("CA").rateNote ?? "", /federal GST/);
assert.match(getJurisdiction("MY").rateNote ?? "", /service tax/);

console.log("test-vat-calculator: ok");
