import { pageMetadata } from "../../lib/site-metadata";
import { JsonLd, faqPageJsonLd, softwareApplicationJsonLd } from "../../components/json-ld";
import { signatureFaqs } from "../../components/marketing/email-signature-content";

export const metadata = pageMetadata({
  title: "Free Email Signature Generator for Gmail and Outlook",
  description:
    "Free email signature generator from AuraStudioZa. Build an HTML signature, copy it into Gmail, Outlook, or Spacemail — no sign-up required.",
  path: "/email-signature",
  keywords: [
    "free email signature generator",
    "free email signature",
    "email signature free",
    "HTML email signature South Africa",
    "Gmail signature template freelancer",
    "Outlook signature copy paste",
    "Spacemail signature HTML",
    "professional email footer SA",
    "table based email signature",
  ],
  openGraphTitle: "Free Email Signature Generator | AuraStudioZa",
  openGraphDescription:
    "Create professional HTML email signatures with live preview. Upload a photo or logo, copy into Gmail, Outlook, or Spacemail — no sign-up.",
});

export default function EmailSignatureLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <JsonLd data={faqPageJsonLd(signatureFaqs)} />
      <JsonLd
        data={softwareApplicationJsonLd({
          name: "Free Email Signature Generator",
          description:
            "Free small business email signature generator for SA freelancers. Build HTML signatures with live preview and copy into Gmail, Outlook, or Spacemail — no sign-up required.",
          url: "https://aurastudioza.com/email-signature",
          price: 0,
        })}
      />
      {children}
    </>
  );
}
