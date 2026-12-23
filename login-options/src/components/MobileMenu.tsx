"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { INDUSTRIES } from "@/lib/site";

const ICONS = {
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  about: "M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17zM12 11v5M12 8v.1",
  services: "M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4",
  industries: "M4 20V9l5 3V9l5 3V5h6v15z",
  careers: "M5 8h14a1 1 0 011 1v9a1 1 0 01-1 1H5a1 1 0 01-1-1V9a1 1 0 011-1zM9 8V5h6v3M4 13h16",
  contact: "M4 6h16v12H4zM5 8l7 5 7-5",
  how: "M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z",
  portal: "M12 5.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM5 20c1-4 4-5.5 7-5.5s6 1.5 7 5.5",
  recruiter: "M10 5.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM3 20c1-4 4-5.5 7-5.5 2 0 3 .5 4 1.2M18 7v6M15 10h6",
  close: "M6 6l12 12M18 6L6 18",
};

const TILES: [string, string, keyof typeof ICONS][] = [
  ["/", "Home", "home"],
  ["/about", "About", "about"],
  ["/services", "Services", "services"],
  ["/industries", "Industries", "industries"],
  ["/careers", "Careers", "careers"],
  ["/contact", "Contact", "contact"],
  ["/how-it-works", "How it works", "how"],
  ["/portal", "Portal", "portal"],
  ["/admin", "Recruiter", "recruiter"],
];

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

/** Phone and tablet menu: a sheet that slides up from the bottom. */
export function MobileMenu({ path }: { path: string }) {
  const sheet = useRef<HTMLDialogElement>(null);
  const timer = useRef<number>(undefined);
  const dragFrom = useRef<number | null>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    const d = sheet.current;
    if (!d) return;
    window.clearTimeout(timer.current);
    d.classList.remove("sheet--out");
    d.showModal();
    document.documentElement.classList.add("sheet-on");
    setOpen(true);
  };
  const hide = () => {
    const d = sheet.current;
    if (!d?.open) return;
    d.classList.add("sheet--out");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => d.close(), 250);
  };
  const closed = () => {
    sheet.current?.classList.remove("sheet--out");
    document.documentElement.classList.remove("sheet-on");
    setOpen(false);
  };

  useEffect(() => {
    const wide = window.matchMedia("(min-width:1180px)");
    const change = () => wide.matches && sheet.current?.close();
    wide.addEventListener("change", change);
    return () => {
      wide.removeEventListener("change", change);
      window.clearTimeout(timer.current);
      document.documentElement.classList.remove("sheet-on");
    };
  }, []);

  const current = (href: string) => (path === href ? ("page" as const) : undefined);

  return (
    <>
      <button type="button" className="mbtn" aria-haspopup="dialog" aria-expanded={open} onClick={show}>
        <Icon name="how" />
        Menu
      </button>
      <dialog
        ref={sheet}
        className="sheet"
        aria-labelledby="sheet-h"
        onClose={closed}
        onCancel={(e) => {
          e.preventDefault();
          hide();
        }}
        onClick={(e) => {
          const t = e.target as HTMLElement;
          if (t === sheet.current || t.closest("a, .sheet__x")) hide();
        }}
      >
        <div className="sheet__in">
          <div
            className="sheet__top"
            onTouchStart={(e) => (dragFrom.current = e.touches[0].clientY)}
            onTouchEnd={(e) => {
              if (dragFrom.current !== null && e.changedTouches[0].clientY - dragFrom.current > 60) hide();
              dragFrom.current = null;
            }}
          >
            <span className="sheet__grab" />
            <div className="sheet__head">
              <h2 id="sheet-h">Where to?</h2>
              <button type="button" className="sheet__x" aria-label="Close menu">
                <Icon name="close" />
              </button>
            </div>
          </div>
          <nav className="sheet__tiles" aria-label="Menu">
            {TILES.map(([href, text, icon]) => (
              <Link key={href} href={href} aria-current={current(href)}>
                <Icon name={icon} />
                {text}
              </Link>
            ))}
          </nav>
          <p className="sheet__label">Industries</p>
          <nav className="sheet__chips" aria-label="Industries">
            {INDUSTRIES.map((i) => (
              <Link key={i.slug} href={`/${i.slug}`} aria-current={current(`/${i.slug}`)}>
                {i.name}
              </Link>
            ))}
          </nav>
          <div className="sheet__cta">
            <Link className="btn" href="/contact">
              Hire talent
            </Link>
            <Link className="sheet__line" href="/careers">
              Find a role
            </Link>
          </div>
          <p className="sheet__account">
            <Link href="/login">Sign in</Link> or <Link href="/register">create an account</Link>
          </p>
        </div>
      </dialog>
    </>
  );
}
