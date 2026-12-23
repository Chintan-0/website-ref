"use client";

/* Full profile form. Screens only: answers live in this page's memory and are gone on reload.
   The questions are listed in lib/profile-fields.ts. */
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { CANDIDATE, EMPLOYER, type Field } from "@/lib/profile-fields";
import { toast } from "@/lib/toast";
import { Arrow } from "./Arrow";
import { Select } from "./Select";

type Entry = Record<string, string>;
type Value = string | string[] | boolean | File | Entry[] | undefined;
type Values = Record<string, Value>;

const filled = (v: Value) => (Array.isArray(v) ? v.some((x) => (typeof x === "string" ? x : Object.values(x).some(Boolean))) : !!v);

function problem(f: Field, v: Value) {
  if (f.required && !filled(v)) return f.type === "consent" ? "Tick the box to continue." : f.type === "file" ? "Choose a file." : "This is required.";
  if (!filled(v)) return "";
  if (f.type === "email" && !/^\S+@\S+\.\S+$/.test(String(v))) return "Enter a valid email address.";
  if (f.type === "url" && !/^https?:\/\/\S+\.\S+/.test(String(v))) return "Start with https://";
  if (f.type === "file" && v instanceof File) {
    if (!/\.(pdf|docx?)$/i.test(v.name)) return "The file must be a PDF, DOC or DOCX.";
    if (v.size > 5 * 1024 * 1024) return "The file must be 5 MB or smaller.";
  }
  return "";
}

const show = (v: Value) =>
  v instanceof File ? v.name : v === true ? "Yes" : Array.isArray(v) ? v.map((x) => (typeof x === "string" ? x : Object.values(x).filter(Boolean).join(", "))).filter(Boolean).join(typeof v[0] === "string" ? ", " : " · ") : String(v ?? "");

function Tags({ id, value, onChange }: { id: string; value: string[]; onChange: (v: string[]) => void }) {
  const [text, setText] = useState("");
  const add = () => {
    const t = text.trim().replace(/,$/, "");
    if (t && !value.some((x) => x.toLowerCase() === t.toLowerCase())) onChange([...value, t]);
    setText("");
  };
  return (
    <div className="tags">
      {value.map((t) => (
        <button key={t} type="button" aria-label={`Remove ${t}`} onClick={() => onChange(value.filter((x) => x !== t))}>{t} ×</button>
      ))}
      <input
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={add}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            add();
          } else if (e.key === "Backspace" && !text) onChange(value.slice(0, -1));
        }}
      />
    </div>
  );
}

function Control({ f, value, error, onChange }: { f: Field; value: Value; error?: string; onChange: (v: Value) => void }) {
  const id = useId();
  const cls = f.wide ? "pf wide" : "pf";
  const note = (
    <>
      {f.hint && <small className="pf__hint">{f.hint}</small>}
      {error && <p className="pf__err" role="alert">{error}</p>}
    </>
  );
  const common = { id, name: f.name, "aria-invalid": !!error, placeholder: f.placeholder, autoComplete: f.autoComplete };
  const label = <>{f.label}{f.required && <span aria-hidden="true"> *</span>}</>;

  if (f.type === "consent")
    return (
      <div className={cls}>
        <label className="pf__check"><input type="checkbox" checked={!!value} aria-invalid={!!error} onChange={(e) => onChange(e.target.checked)} />{label}</label>
        {note}
      </div>
    );
  if (f.type === "checks" || f.type === "radio") {
    const picked = (value as string[] | string | undefined) ?? (f.type === "checks" ? [] : "");
    return (
      <fieldset className={cls}>
        <legend>{label}</legend>
        <div className="pf__pills">
          {f.options!.map((o) => (
            <label key={o}>
              <input
                type={f.type === "checks" ? "checkbox" : "radio"}
                name={f.name}
                checked={f.type === "checks" ? (picked as string[]).includes(o) : picked === o}
                onChange={(e) => onChange(f.type === "radio" ? o : e.target.checked ? [...(picked as string[]), o] : (picked as string[]).filter((x) => x !== o))}
              />
              <b>{o}</b>
            </label>
          ))}
        </div>
        {note}
      </fieldset>
    );
  }
  if (f.type === "group") return <Group f={f} value={(value as Entry[]) ?? [{}]} onChange={onChange} />;

  return (
    <div className={cls}>
      {f.type === "select" ? <p className="pf__label">{label}</p> : <label className="pf__label" htmlFor={id}>{label}</label>}
      {f.type === "select" ? (
        <Select label={f.label} value={(value as string) ?? ""} onChange={onChange} options={[{ value: "", label: "Choose one" }, ...f.options!]} />
      ) : f.type === "textarea" ? (
        <textarea {...common} rows={3} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} />
      ) : f.type === "tags" ? (
        <Tags id={id} value={(value as string[]) ?? []} onChange={onChange} />
      ) : f.type === "file" ? (
        <div className="pf__file">
          <input {...common} type="file" accept=".pdf,.doc,.docx" onChange={(e) => onChange(e.target.files?.[0])} />
          <b>{value instanceof File ? value.name : "Choose a file or drop it here"}</b>
        </div>
      ) : (
        <input {...common} type={f.type ?? "text"} min={f.type === "number" ? 0 : undefined} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} />
      )}
      {note}
    </div>
  );
}

/** A block that can repeat, such as past positions. */
function Group({ f, value, onChange }: { f: Field; value: Entry[]; onChange: (v: Entry[]) => void }) {
  return (
    <fieldset className="pf wide">
      <legend>{f.label}</legend>
      {value.map((entry, i) => (
        <div className="pf__entry" key={i}>
          <div className="pf__entryhead">
            <b>{f.item} {i + 1}</b>
            {value.length > 1 && <button type="button" className="link" onClick={() => onChange(value.filter((_, n) => n !== i))}>Remove</button>}
          </div>
          <div className="pf__grid">
            {f.fields!.map((sub) => (
              <Control key={sub.name} f={sub} value={entry[sub.name]} onChange={(v) => onChange(value.map((x, n) => (n === i ? { ...x, [sub.name]: String(v ?? "") } : x)))} />
            ))}
          </div>
        </div>
      ))}
      <button type="button" className="btn btn--ghost btn--sm" onClick={() => onChange([...value, {}])}>+ Add another {f.item}</button>
    </fieldset>
  );
}

export function ProfileForm() {
  const [employer, setEmployer] = useState(false);
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    // the address is only known in the browser, after the page has loaded
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEmployer(new URLSearchParams(window.location.search).get("role") === "employer");
  }, []);
  // after changing step, start reading from its heading
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step, done]);

  const steps = employer ? EMPLOYER : CANDIDATE;
  const review = step === steps.length;
  const all = steps.flatMap((s) => s.fields);
  const percent = Math.round((all.filter((f) => filled(values[f.name])).length / all.length) * 100);
  const go = (n: number) => {
    moved.current = true;
    setErrors({});
    setStep(n);
  };

  const check = (fields: Field[]) => Object.fromEntries(fields.map((f) => [f.name, problem(f, values[f.name])]).filter(([, m]) => m));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (review) {
      const bad = steps.findIndex((s) => Object.keys(check(s.fields)).length);
      if (bad >= 0) {
        go(bad);
        setErrors(check(steps[bad].fields));
        return;
      }
      moved.current = true;
      setDone(true);
      return;
    }
    const found = check(steps[step].fields);
    if (Object.keys(found).length) {
      setErrors(found);
      requestAnimationFrame(() => document.querySelector<HTMLElement>("#profile [aria-invalid=true], #profile .pf__err")?.scrollIntoView({ block: "center", behavior: "smooth" }));
      return;
    }
    go(step + 1);
  }

  if (done)
    return (
      <section className="app">
        <div className="wrap">
          <div className="panel pf__done">
            <span aria-hidden="true">✓</span>
            <h1 ref={heading} tabIndex={-1}>{employer ? "Requirements received" : "Profile complete"}</h1>
            <p className="muted">This is where your details would be saved. Nothing was saved or sent in this demo.</p>
            <Link className="btn" href={employer ? "/contact/" : "/account/"}>{employer ? "Contact our team" : "Go to my account"} <Arrow /></Link>
          </div>
        </div>
      </section>
    );

  return (
    <section className="app">
      <div className="wrap">
        <div className="app__head">
          <div>
            <p className="eyebrow">{employer ? "Employer profile" : "Candidate profile"} · demo</p>
            <h1>{employer ? "Tell us who you are hiring" : "Build your profile"}</h1>
            <p className="muted">Fields marked * are required. Nothing is saved or sent.</p>
          </div>
          <Link className="btn btn--ghost btn--sm" href={employer ? "/contact/" : "/account/"}>Skip for now</Link>
        </div>
        <div className="pf__layout">
          <nav className="panel pf__steps" aria-label="Profile steps">
            <div className="pf__progress">
              <b>{percent}% complete</b>
              <progress max={100} value={percent} aria-label="Profile completion" />
            </div>
            <ol>
              {[...steps.map((s) => s.title), "Review"].map((title, i) => (
                <li key={title}>
                  <button type="button" aria-current={i === step ? "step" : undefined} className={i < step ? "past" : undefined} onClick={() => go(i)}>
                    <span>{i < step ? "✓" : i + 1}</span>{title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
          <form id="profile" className="panel" method="post" noValidate onSubmit={submit}>
            <h2 ref={heading} tabIndex={-1}>{review ? "Review your details" : steps[step].title}</h2>
            <p className="muted">{review ? "Check everything, then submit." : steps[step].intro}</p>
            {review ? (
              steps.map((s, i) => (
                <div className="pf__review" key={s.id}>
                  <div className="pf__entryhead"><b>{s.title}</b><button type="button" className="link" onClick={() => go(i)}>Edit</button></div>
                  <dl>
                    {s.fields.map((f) => (
                      <div key={f.name}>
                        <dt>{f.type === "consent" ? "Consent" : f.label}</dt>
                        <dd className={filled(values[f.name]) ? "" : f.required ? "missing" : "none"}>{filled(values[f.name]) ? show(values[f.name]) : f.required ? "Missing" : "Not given"}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))
            ) : (
              <div className="pf__grid" key={steps[step].id}>
                {steps[step].fields.map((f) => (
                  <Control
                    key={f.name}
                    f={f}
                    value={values[f.name]}
                    error={errors[f.name]}
                    onChange={(v) => {
                      setValues((s) => ({ ...s, [f.name]: v }));
                      setErrors((s) => ({ ...s, [f.name]: "" }));
                    }}
                  />
                ))}
              </div>
            )}
            <div className="pf__actions">
              {step > 0 && <button type="button" className="btn btn--ghost" onClick={() => go(step - 1)}>Back</button>}
              <button type="button" className="link" onClick={() => toast("Demo: a saved draft needs the backend.")}>Save draft</button>
              <button className="btn" type="submit">{review ? "Submit" : "Continue"} <Arrow /></button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
