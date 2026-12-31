import { pageMetadata } from "../../lib/site-metadata";
import { JsonLd, faqPageJsonLd, softwareApplicationJsonLd } from "../../components/json-ld";
import { faqs } from "../../components/marketing/content";

export const metadata = pageMetadata({
  title: "InvoiceFast — Invoice Generator for SA Freelancers",
  description:
    "InvoiceFast by AuraStudioZa: ZAR invoices with VAT, bank details on PDF, and WhatsApp share. Start a 14-day Pro trial, no card. Then R79/mo incl. VAT.",
  path: "/invoicefast",
  keywords: [
    "InvoiceFast",
    "invoice generator South Africa",
    "freelance invoice template ZAR",
    "VAT invoice PDF South Africa",
    "WhatsApp invoice share",
    "14 day free trial invoicing",
    "R79 invoice software",
    "bank details on invoice PDF",
  ],
  openGraphTitle: "InvoiceFast — Invoice Generator for South African Freelancers",
  openGraphDescription:
    "Professional ZAR invoices with VAT-inclusive lines, bank details on PDF, WhatsApp share, and a 14-day Pro trial. Free tier: 10 PDFs/mo — or R79/month incl. VAT for Pro.",
});

export default function InvoiceFastLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd
        data={softwareApplicationJsonLd({
          name: "InvoiceFast",
          description:
            "Professional invoice generator for South African freelancers with VAT-inclusive ZAR, PDF export, WhatsApp share, and subscription plans.",
          url: "https://invoice.aurastudioza.com",
          price: 79,
        })}
      />
      {children}
    </>
  );
}
