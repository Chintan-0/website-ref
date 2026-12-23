"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

export type Option = string | { value: string; label: string };
type Props = {
  /** Spoken name of the field. */
  label: string;
  options: Option[];
  /** Give `value` + `onChange` to control it, or `defaultValue` to let it keep its own choice. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Sends the choice with the surrounding form under this name. */
  name?: string;
};

/** The site's dropdown. The list opens in the browser's top layer, so no section or panel can clip it. */
export function Select({ label, options, value, defaultValue, onChange, name }: Props) {
  const items = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  const initial = defaultValue ?? items[0]?.value ?? "";
  const [own, setOwn] = useState(initial);
  const current = value ?? own;
  const chosen = Math.max(0, items.findIndex((o) => o.value === current));

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();

  const show = (at = chosen) => {
    setActive(at);
    setOpen(true);
  };
  const pick = (i: number) => {
    setOpen(false);
    const next = items[i];
    if (!next || next.value === current) return;
    setOwn(next.value);
    onChange?.(next.value);
  };

  /** Puts the list under the button, or above it when only that side has room for all of it. */
  const place = useCallback(() => {
    const b = button.current?.getBoundingClientRect();
    const l = list.current;
    if (!b || !l) return;
    l.style.minWidth = `${b.width}px`;
    const gap = 6;
    // the sticky header counts as taken space, except for fields in the side panel that covers it
    const header = button.current?.closest(".drawer") ? 0 : Math.max(0, document.querySelector(".hdr")?.getBoundingClientRect().bottom ?? 0);
    const below = window.innerHeight - b.bottom - gap - 8;
    const above = b.top - gap - 8 - header;
    const wanted = Math.min(l.scrollHeight + 2, 420);
    const up = below < wanted && above > below;
    const height = Math.min(wanted, up ? above : below);
    l.style.maxHeight = `${height}px`;
    l.style.top = `${up ? b.top - gap - height : b.bottom + gap}px`;
    l.style.left = `${Math.max(8, Math.min(b.left, window.innerWidth - l.offsetWidth - 8))}px`;
    l.dataset.up = String(up);
  }, []);

  useEffect(() => {
    const l = list.current;
    if (!open || !l) return;
    l.showPopover?.();
    place();
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    // follow the button when the page moves, but leave the list alone while it is the thing scrolling
    const moved = (e: Event) => {
      if (e.target !== l) place();
    };
    document.addEventListener("pointerdown", outside);
    window.addEventListener("scroll", moved, true);
    window.addEventListener("resize", place);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("scroll", moved, true);
      window.removeEventListener("resize", place);
      l.hidePopover?.();
    };
  }, [open, place]);

  // keep the highlighted option in view inside the list
  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  // form.reset() does not reach component state on its own
  useEffect(() => {
    const form = root.current?.closest("form");
    if (!form) return;
    const reset = () => setOwn(initial);
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [initial]);

  function keys(e: React.KeyboardEvent) {
    const last = items.length - 1;
    const letter = e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey;
    if (letter) {
      const from = open ? active : chosen;
      const hit = items.map((_, i) => (from + 1 + i) % items.length).find((i) => items[i].label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (hit !== undefined) show(hit);
    } else if (!open) {
      if (!["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) return;
      show();
    } else if (e.key === "ArrowDown") setActive(Math.min(active + 1, last));
    else if (e.key === "ArrowUp") setActive(Math.max(active - 1, 0));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(last);
    else if (e.key === "Enter" || e.key === " ") pick(active);
    else if (e.key === "Escape") setOpen(false);
    else if (e.key === "Tab") return pick(active);
    else return;
    // also tells an enclosing side panel that Escape was used up here
    e.preventDefault();
  }

  return (
    <div className="sel" ref={root}>
      <button
        ref={button}
        type="button"
        className="sel__btn"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => {
          button.current?.focus(); // Safari does not focus buttons on click
          if (open) setOpen(false);
          else show();
        }}
        onKeyDown={keys}
        onBlur={() => setOpen(false)}
      >
        {items[chosen]?.label}
      </button>
      {name && <input type="hidden" name={name} value={current} />}
      <ul
        ref={list}
        id={id}
        className="sel__list"
        role="listbox"
        aria-label={label}
        popover="manual"
        onPointerDown={(e) => e.preventDefault()}
        // these lists sit inside <label>s, which would otherwise pass the click back to the button
        onClick={(e) => e.preventDefault()}
      >
        {items.map((o, i) => (
          <li
            key={o.value}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === chosen}
            className={i === active ? "is-active" : undefined}
            onPointerMove={() => setActive(i)}
            onClick={() => pick(i)}
          >
            {o.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
