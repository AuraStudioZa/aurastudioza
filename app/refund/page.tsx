import { LegalPageShell } from "../../components/legal-page-shell";
import { StudioLegalContact } from "../../components/studio-legal-contact";
import {
  EXPENSE_LIMITS,
  INVOICEFAST_LIMITS,
  LOGBOOK_PRICING,
  STUDIO_LEGAL_NAME,
  legalMailto,
} from "../../lib/legal-studio-content";
import { contactEmail } from "../../lib/site-links";
import { pageMetadata } from "../../lib/site-metadata";

export const metadata = pageMetadata({
  title: "Refund Policy",
  description:
    "AuraStudioZa Refund Policy — 14-day refunds on first paid InvoiceFast and Expense Report purchases, Vehicle Logbook refunds, and how to cancel.",
  path: "/refund",
  keywords: [
    "AuraStudioZa refund policy",
    "InvoiceFast refund",
    "Vehicle Logbook refund",
    "Expense Report refund",
    "SaaS refund South Africa",
    "cancel subscription",
  ],
});

export default function RefundPage() {
  return (
    <LegalPageShell title="Refund Policy">
      <p className="legal-updated">Last updated: 29 December 2026</p>
      <p>
        This Refund Policy explains how refunds and cancellations work for paid plans from{" "}
        {STUDIO_LEGAL_NAME} (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). It sits alongside our{" "}
        <a href="/terms">Terms of Service</a>. If this page and the Terms differ for a product, the
        product-specific Terms section prevails.
      </p>

      <h2>How to request a refund</h2>
      <p>
        Email <a href={legalMailto("Refund request")}>{contactEmail}</a> with your account email, the
        product name, and the purchase date. We aim to reply within 1–2 business days. Approved refunds
        are returned through the original payment method.
      </p>

      <h2>Free trials</h2>
      <p>
        Free trials do not require a card and are not refundable, because no payment is taken for the
        trial itself. A refund request applies only after a paid subscription starts.
      </p>

      <h2 id="invoicefast">InvoiceFast</h2>
      <p>
        InvoiceFast Pro is {INVOICEFAST_LIMITS.proPriceInclVat} per month including VAT where shown on
        checkout. Paid plans are billed through Lemon Squeezy.
      </p>
      <p>
        You may request a full refund within <strong>14 days</strong> of your initial Pro purchase.
        Refunds are not available for the free trial itself. After 14 days, fees are non-refundable
        except where required by law.
      </p>

      <h2 id="expense-report">Expense Report</h2>
      <p>
        Expense Report Pro is {EXPENSE_LIMITS.proPriceInclVat} per month including VAT. Paid plans are
        billed through Lemon Squeezy. Refunds follow the same 14-day window as InvoiceFast: a full
        refund on the initial paid purchase if you ask within 14 days, and no refund of the free trial.
      </p>

      <h2 id="vehicle-logbook">Vehicle Logbook</h2>
      <p>
        Vehicle Logbook is {LOGBOOK_PRICING.monthlyInclVat} per month including VAT after{" "}
        {LOGBOOK_PRICING.trial}. Monthly billing is through Lemon Squeezy; checkout may show USD.
        Refunds follow the payment provider&apos;s policy. Contact support if you need help with a
        Logbook refund or billing question.
      </p>

      <h2>Cancellation</h2>
      <p>
        Cancel through your payment provider, the in-app billing link where available, or by emailing
        support. Cancellation stops future charges. Access continues until the end of the current
        billing period unless stated otherwise. Cancelling does not by itself create a refund for the
        current period, except where this policy or the law requires one.
      </p>

      <h2>Free tools</h2>
      <p>
        Free tools on aurastudioza.com, such as the email signature generator and VAT calculator, do
        not take payment. There is nothing to refund for those tools.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this policy from time to time. Material changes will be posted on this page with
        an updated date.
      </p>

      <StudioLegalContact subject="Refund request" />
    </LegalPageShell>
  );
}
