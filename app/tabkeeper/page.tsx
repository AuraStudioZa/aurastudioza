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
      <SiteHeader
        actions={
          <a className="btn btn-primary" href={chromeStoreUrl}>
            Get TabKeeper
          </a>
        }
      />
      <main id="main-content">
        <section className="section tool-page-hero">
          <div className="container">
            <div className="hero-copy reveal">
              <p className="eyebrow">Free extension by AuraStudioZa</p>
              <h1>TabKeeper for Chrome and Edge</h1>
              <p className="hero-subheadline">
                Pin the tabs you are still working on, archive idle tabs on your device, and merge
                duplicate URLs. No account, and this version keeps tab data in the browser.
              </p>
            </div>
          </div>
        </section>

        <section className="section tool-page-main">
          <div className="container">
            <div className="sig-builder-grid">
              <div className="sig-form card">
                <h2 className="sig-panel-title">What it does</h2>
                <ul>
                  <li>Pin a tab as active work so it is not auto-archived.</li>
                  <li>Idle tabs go to a local archive you can restore, including tab-group details when the browser still has them.</li>
                  <li>Duplicate URLs can be closed in one click. Extras go to the archive.</li>
                </ul>
                <p>
                  <a className="btn btn-primary" href={chromeStoreUrl}>
                    Get TabKeeper for Chrome
                  </a>{" "}
                  <a className="btn btn-primary" href={edgeStoreUrl}>
                    Get TabKeeper for Edge
                  </a>
                </p>
              </div>

              <div className="sig-preview-wrap">
                <h2 className="sig-panel-title">How to use it</h2>
                <ol>
                  <li>Install TabKeeper from the Chrome Web Store or Edge Add-ons.</li>
                  <li>Open the toolbar popup. Pin active work, or press Alt+P on the current tab.</li>
                  <li>Idle tabs archive after 45 minutes by default. Change that in Options.</li>
                  <li>Restore one page, or restore the current archive filter. Already-open pages switch into view.</li>
                </ol>
                <p className="sig-hint">
                  Privacy policy:{" "}
                  <a href={privacyUrl}>TabKeeper privacy policy</a>
                </p>
              </div>
            </div>

            <aside className="tool-product-promo reveal" aria-label="AuraStudioZa products">
              <div className="tool-product-promo-copy">
                <p className="eyebrow">Need more studio tools?</p>
                <h2 className="tool-product-promo-title">
                  Invoicing, a km log, or expense reports
                </h2>
                <p className="tool-product-promo-text">
                  InvoiceFast, Vehicle Logbook, and Expense Report sit alongside TabKeeper on
                  AuraStudioZa.
                </p>
              </div>
              <div className="tool-product-promo-actions">
                <a className="btn btn-primary" href={siteLinks.invoicefast}>
                  InvoiceFast
                </a>
                <a className="btn btn-secondary" href={siteLinks.logbook}>
                  Vehicle Logbook
                </a>
                <a className="btn btn-secondary" href={siteLinks.expenses}>
                  Expense Report
                </a>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter
        tagline="Free tools and practical software for freelancers and creatives."
        showSupport
      />
    </>
  );
}
