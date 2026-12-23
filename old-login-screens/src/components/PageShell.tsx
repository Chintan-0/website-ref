import { Reveal, Toaster } from "./Effects";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** `page` picks the page's colours in the stylesheet (the pg-* classes). */
export function PageShell({ page, app, children }: { page: string; app?: boolean; children: React.ReactNode }) {
  return (
    <div className={`pg pg-${page}${app ? " is-app" : ""}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <Toaster />
      <Reveal />
    </div>
  );
}
