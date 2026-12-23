"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { asset, INDUSTRIES } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";

export function SiteHeader() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const current = (href: string) => (path === href ? ("page" as const) : undefined);
  const link = (href: string, text: string, className?: string) => (
    <Link href={href} aria-current={current(href)} className={className}>
      {text}
    </Link>
  );
  const inIndustry = path === "/industries" || INDUSTRIES.some((i) => path === `/${i.slug}`);
  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <nav className="nav" id="nav" aria-label="Main">
          {link("/about", "About")}
          {link("/services", "Services")}
          <div className={inIndustry ? "dd dd--on" : "dd"}>
            <Link href="/industries" aria-current={current("/industries")}>
              Industries <span aria-hidden="true">▾</span>
            </Link>
            <div className="dd__menu">
              {INDUSTRIES.map((i) => (
                <Link key={i.slug} href={`/${i.slug}`} aria-current={current(`/${i.slug}`)}>
                  {i.name}
                </Link>
              ))}
            </div>
          </div>
          {link("/careers", "Careers")}
          {link("/contact", "Contact")}
          {link("/how-it-works", "How it works", "m")}
          {link("/portal", "Candidate portal", "m")}
          {link("/admin", "Recruiter", "m")}
        </nav>
        <Link className="logo" href="/">
          <img src={asset("/assets/logo/logo-header.png")} alt="Merit Group Inc." width={483} height={96} />
        </Link>
        <div className="nav__actions">
          <Link className="side" href="/login">
            Sign in
          </Link>
          <Link className="side" href="/admin">
            Recruiter
          </Link>
          <Link className="btn btn--sm" href="/contact">
            Hire talent &rsaquo;
          </Link>
        </div>
        <MobileMenu path={path} />
      </div>
    </header>
  );
}
