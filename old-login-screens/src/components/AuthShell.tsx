import Link from "next/link";
import { asset } from "@/lib/site";

/** Two-panel frame for the account screens: brand on one side, the form on the other. */
export function AuthShell({ wide, children }: { wide?: boolean; children: React.ReactNode }) {
  return (
    <div className={wide ? "pg pg-auth auth auth--wide" : "pg pg-auth auth"}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <aside className="auth__brand">
        <Link href="/" className="auth__logo">
          <img src={asset("/assets/logo/logo-footer.png")} alt="Merit Group Inc., home" />
        </Link>
        <div className="auth__pitch">
          <p className="auth__tag">Excellence across industries</p>
          <h2>Your next step starts here.</h2>
          <ul>
            <li>Apply for roles with one profile</li>
            <li>Follow every stage of your application</li>
            <li>See interview times and offer letters in one place</li>
          </ul>
        </div>
        <p className="auth__legal">
          © 2026 Merit Group Inc. · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
        </p>
      </aside>
      <main id="main" className="auth__main">
        <div className="auth__top">
          <Link href="/" className="auth__mobilelogo">
            <img src={asset("/assets/logo/logo-header.png")} alt="Merit Group Inc., home" width={483} height={96} />
          </Link>
          <Link href="/" className="auth__back">
            ← Back to website
          </Link>
        </div>
        <div className="auth__card">{children}</div>
      </main>
    </div>
  );
}
