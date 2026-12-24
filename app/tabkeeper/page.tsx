import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { siteLinks } from "../../lib/site-links";

const chromeStoreUrl =
  "https://chromewebstore.google.com/detail/gkihbleajlbnlpbojhbbklhgllpghdhf";
const edgeStoreUrl =
  "https://microsoftedge.microsoft.com/addons/detail/pialbcfoaijbbbpfacogjbmcedbdcpbb";
const privacyUrl = "https://aurastudioza.github.io/tabkeeper-privacy/";

export default function TabKeeperPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" className="section">
        <div className="container legal-content glass-panel">
          <p className="eyebrow">Free extension by AuraStudioZa</p>
          <h1 className="display-heading">TabKeeper for Chrome and Edge</h1>
          <p>
            TabKeeper protects tabs you are still working on, archives idle tabs on your device,
            and merges duplicate URLs. It does not need an account, and this version keeps tab
            data in the browser.
          </p>
          <ul>
            <li>Pin a tab as active work so it is not auto-archived.</li>
            <li>Idle tabs go to a local archive you can restore.</li>
            <li>Duplicate URLs can be closed in one click.</li>
          </ul>
          <p>
            <a className="btn btn-primary" href={chromeStoreUrl}>
              Get TabKeeper for Chrome
            </a>{" "}
            <a className="btn btn-primary" href={edgeStoreUrl}>
              Get TabKeeper for Edge
            </a>
          </p>
          <p>
            Privacy policy: <a href={privacyUrl}>{privacyUrl}</a>
          </p>
          <p>
            Need invoicing, a km log, or expense reports? See{" "}
            <a href={siteLinks.invoicefast}>InvoiceFast</a>,{" "}
            <a href={siteLinks.logbook}>Vehicle Logbook</a>, and{" "}
            <a href={siteLinks.expenses}>Expense Report</a>.
          </p>
        </div>
      </main>
      <SiteFooter showSupport />
    </>
  );
}
