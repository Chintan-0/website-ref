"use client";

import { useEffect, useRef } from "react";

/** Side panel shared by the careers and recruiter pages. */
export function Drawer({ label, onClose, children }: { label: string; onClose: () => void; children: React.ReactNode }) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) close.current();
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
      if (back?.isConnected) back.focus();
    };
  }, []);
  return (
    <div className="drawer">
      <div className="drawer__bg" onClick={onClose} />
      <div className="drawer__panel" role="dialog" aria-modal="true" aria-label={label}>
        <button ref={closeButton} className="x" type="button" onClick={onClose} aria-label="Close">
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
