const configuredAppUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "");
const appBaseUrl =
  !configuredAppUrl ||
  configuredAppUrl.includes("app.aurastudioza.com") ||
  configuredAppUrl.includes(".vercel.app")
    ? "https://invoice.aurastudioza.com"
    : configuredAppUrl;

const marketingBaseUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://aurastudioza.com";

export const appLinks = {
  signup: `${appBaseUrl}/sign-up`,
  login: `${appBaseUrl}/sign-in`,
  signupPro: `${appBaseUrl}/sign-up?plan=pro`,
  privacy: `${appBaseUrl}/privacy`,
  terms: `${appBaseUrl}/terms`,
} as const;

export const siteLinks = {
  home: "/",
  invoicefast: "/invoicefast",
  logbook: "/logbook",
  expenses: "/expenses",
  emailSignature: "/email-signature",
  vatCalculator: "/vat-calculator",
  tabkeeper: "/tabkeeper",
  /** Draft only — not in nav/sitemap until go-ahead. Route: `draft/web-design/` */
  webDesign: "/web-design",
  blog: "/blog",
  about: "/about",
  /** Canonical studio legal pages (marketing site). */
  privacy: "/privacy",
  terms: "/terms",
  refund: "/refund",
  contact: "/contact",
} as const;

export const contactEmail = "support@aurastudioza.com";

export type UtmParams = {
  source?: string;
  medium: string;
  campaign: string;
};

/** Append UTM query params to an absolute or site-relative marketing/app URL. */
export function withUtm(url: string, { source = "aurastudioza", medium, campaign }: UtmParams): string {
  const isRelative = url.startsWith("/");
  const base = isRelative ? marketingBaseUrl : undefined;
  const parsed = new URL(url, base);
  parsed.searchParams.set("utm_source", source);
  parsed.searchParams.set("utm_medium", medium);
  parsed.searchParams.set("utm_campaign", campaign);
  return parsed.toString();
}

export const emailSignatureUtm = {
  medium: "tool",
  campaign: "email-signature",
} as const;

export function emailSignatureAppLink(path: "signup" | "login" | "signupPro" = "signup"): string {
  return withUtm(appLinks[path], emailSignatureUtm);
}

export function emailSignatureMarketingLink(path: string): string {
  return withUtm(`${marketingBaseUrl}${path.startsWith("/") ? path : `/${path}`}`, emailSignatureUtm);
}
