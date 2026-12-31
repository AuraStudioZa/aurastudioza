import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const home = readFileSync(new URL("../components/studio/studio-home-page.tsx", import.meta.url), "utf8");
const metadata = readFileSync(new URL("../lib/site-metadata.ts", import.meta.url), "utf8");
const invoiceLayout = readFileSync(new URL("../app/invoicefast/layout.tsx", import.meta.url), "utf8");
const logbookLayout = readFileSync(new URL("../app/logbook/layout.tsx", import.meta.url), "utf8");
const expenseLayout = readFileSync(new URL("../app/expenses/layout.tsx", import.meta.url), "utf8");
const signatureLayout = readFileSync(new URL("../app/email-signature/layout.tsx", import.meta.url), "utf8");
const vatLayout = readFileSync(new URL("../app/vat-calculator/layout.tsx", import.meta.url), "utf8");
const signaturePage = readFileSync(
  new URL("../components/marketing/email-signature-page.tsx", import.meta.url),
  "utf8"
);
const vatPage = readFileSync(
  new URL("../components/marketing/vat-calculator-page.tsx", import.meta.url),
  "utf8"
);

assert.match(home, /Start InvoiceFast trial/);
assert.match(home, /campaign: "studio-home"/);
assert.match(home, /start an InvoiceFast trial/);
assert.match(metadata, /AuraStudioZa — InvoiceFast and SA Freelancer Tools/);
assert.match(invoiceLayout, /InvoiceFast — Invoice Generator for SA Freelancers/);
assert.match(logbookLayout, /Vehicle Logbook App for South Africa/);
assert.match(logbookLayout, /logbook app south africa/);
assert.match(expenseLayout, /Expense Report App for SA Contractors/);
assert.match(signatureLayout, /Free Email Signature Generator for Gmail and Outlook/);
assert.match(vatLayout, /Free VAT Calculator South Africa/);
assert.match(signaturePage, /Start InvoiceFast trial/);
assert.match(vatPage, /Start InvoiceFast trial/);

console.log("studio signup funnel ok");
