"use client";

import { useEffect, useState } from "react";
import { TOAST_EVENT } from "@/lib/toast";

/** Fades sections in as they scroll into view. */
export function Reveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

export function Toaster() {
  const [message, setMessage] = useState("");
  const [on, setOn] = useState(false);
  useEffect(() => {
    let timer: number | undefined;
    const show = (e: Event) => {
      setMessage((e as CustomEvent<string>).detail);
      setOn(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setOn(false), 3200);
    };
    window.addEventListener(TOAST_EVENT, show);
    return () => {
      window.removeEventListener(TOAST_EVENT, show);
      window.clearTimeout(timer);
    };
  }, []);
  return (
    <div className={on ? "toast on" : "toast"} role="status" aria-live="polite">
      {message}
    </div>
  );
}
