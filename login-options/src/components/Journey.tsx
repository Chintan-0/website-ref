"use client";

/* The account screens: the form on one side, and a panel that moves ahead as it is filled in.
   The panel only ever learns the email text and the length of a password, never the password. */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/site";
import { STAGES } from "@/lib/store";
import { ForgotForm, LoginForm, RegisterForm, ResetForm } from "./Auth";
import "@/styles/login-options.css";

const EMAIL = /^\S+@\S+\.\S+$/;

function firstName(email: string) {
  const word = email.split("@")[0].split(/[^a-zA-Z]+/).find(Boolean) ?? "";
  return word.slice(0, 1).toUpperCase() + word.slice(1, 14).toLowerCase();
}

const EMPTY = { email: "", length: 0, same: false, terms: false };

function useTyped() {
  const [typed, setTyped] = useState(EMPTY);
  function onInput(e: React.FormEvent) {
    const input = e.target as HTMLInputElement;
    const field = (name: string) => input.form?.elements.namedItem(name) as HTMLInputElement | null;
    const password = field("password")?.value ?? "";
    setTyped({
      email: field("email")?.value.trim() ?? "",
      length: password.length,
      same: !!password && password === field("again")?.value,
      terms: !!field("terms")?.checked,
    });
  }
  const clear = useCallback(() => setTyped(EMPTY), []);
  return [typed, onInput, clear] as const;
}

/** Moves on after the panel has finished its animation. */
function useLeave() {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => () => clearTimeout(timer.current), []);
  function leave(to: string) {
    if (timer.current) return;
    setLeaving(true);
    timer.current = setTimeout(() => router.push(to), 1800);
  }
  return [leaving, leave] as const;
}

type Step = { label: string; state?: "done" | "now" };

/** Steps that happen in order: `reached` of them are lit, the last one being the current one. */
const inOrder = (labels: readonly string[], reached: number, done: boolean): Step[] =>
  labels.map((label, i) => ({ label, state: done || i < reached - 1 ? "done" : i === reached - 1 ? "now" : undefined }));

/** Separate things to fill in: each is ticked on its own, the first gap is the current one. */
function checklist(items: [string, boolean][]): Step[] {
  const next = items.findIndex(([, ok]) => !ok);
  return items.map(([label, ok], i) => ({ label, state: ok ? "done" : i === next ? "now" : undefined }));
}

type Panel = {
  done?: boolean;
  initial: string;
  progress: number;
  title: string;
  hint: string;
  card: string;
  sub: string;
  badge: string;
  steps: Step[];
  length?: number;
};

type Screen = { page?: boolean; wide?: boolean; onInput: React.FormEventHandler; panel: Panel; children: React.ReactNode };

/** `page` is a real page; without it this is one of the designs on the preview page. */
function Frame({ page, wide, onInput, panel, children }: Screen) {
  const { done, initial, progress, title, hint, card, sub, badge, steps, length } = panel;
  const lit = steps.reduce((last, step, i) => (step.state ? i : last), 0);
  const body = (
    <>
      <main id="main" className="lo__side" onInput={onInput}>
        <div className="auth__card">{children}</div>
        <Link href="/" className="lo__back">← Back to website</Link>
        {page && (
          <p className="lo__legal">
            © 2026 Merit Group Inc. · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
          </p>
        )}
      </main>
      <aside className={done ? "lo2__show is-done" : "lo2__show"}>
        <Link href="/" className="lo__logo">
          <img src={asset("/assets/logo/logo-footer.png")} alt="Merit Group Inc., home" />
        </Link>
        <div className="lo2__you">
          <div className="lo2__ring" style={{ "--p": progress } as React.CSSProperties}>
            <span key={done ? "done" : initial}>{done ? "✓" : initial}</span>
          </div>
          <h2>{title}</h2>
          <p aria-live="polite">{hint}</p>
        </div>
        <div className="lo2__app">
          <header>
            <div>
              <b>{card}</b>
              <small>{sub}</small>
            </div>
            <em key={badge}>{badge}</em>
          </header>
          <ol style={{ "--done": lit / (steps.length - 1) } as React.CSSProperties}>
            {steps.map((step, i) => (
              <li key={step.label} className={step.state && `is-${step.state}`}>
                <i aria-hidden="true">{step.state === "done" ? "✓" : i + 1}</i>
                {step.label}
              </li>
            ))}
          </ol>
          {length !== undefined && (
            <div className="lo2__key" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => <i key={i} className={i < length ? "is-on" : undefined} />)}
            </div>
          )}
        </div>
      </aside>
    </>
  );
  if (!page) return body;
  return (
    <div className={wide ? "pg pg-auth auth auth--wide lo lo2 lo--page" : "pg pg-auth auth lo lo2 lo--page"}>
      <a className="skip" href="#main">Skip to content</a>
      {body}
    </div>
  );
}

const SIGN_IN = ["Type your email to begin.", "Keep going, finish your email address.", "Email looks good. Now your password.", "Almost there.", "All set. Press Sign in.", "Welcome. Opening your account…"];

export function LoginScreen({ page }: { page?: boolean }) {
  const [{ email, length }, onInput] = useTyped();
  const [done, leave] = useLeave();
  const name = firstName(email);
  const reached = done ? 5 : EMAIL.test(email) ? (length >= 8 ? 4 : length ? 3 : 2) : email ? 1 : 0;
  return (
    <Frame page={page} onInput={onInput} panel={{
      done,
      initial: name.slice(0, 1) || "?",
      progress: reached / 5,
      title: !name ? "Your next step is waiting." : done ? `Welcome back, ${name}.` : `Hello, ${name}.`,
      hint: SIGN_IN[reached],
      card: "Cloud Support Engineer",
      sub: "Sample application · Information Technology",
      badge: reached ? STAGES[reached - 1] : "Locked",
      steps: inOrder(STAGES, reached, done),
      length,
    }}>
      <LoginForm onDone={() => leave("/account/")} />
    </Frame>
  );
}

export const LoginJourney = () => <LoginScreen page />;

export function RegisterJourney() {
  const [{ email, length, terms }, onInput] = useTyped();
  const [role, setRole] = useState<"candidate" | "employer">("candidate");
  const [done, leave] = useLeave();
  const name = firstName(email);
  const steps = checklist([
    [role === "employer" ? "Hiring account chosen" : "Job seeker account chosen", true],
    [role === "employer" ? "Work email" : "Email address", EMAIL.test(email)],
    ["Password of 8 or more characters", length >= 8],
    ["Terms accepted", terms],
    [role === "employer" ? "Tell us about your company" : "Complete your profile", false],
  ]);
  const ready = EMAIL.test(email) && length >= 8 && terms;
  const count = steps.filter((s) => s.state === "done").length;
  return (
    <Frame page wide onInput={onInput} panel={{
      done,
      initial: name.slice(0, 1) || "?",
      progress: count / steps.length,
      title: name ? `Nice to meet you, ${name}.` : "Your next step starts here.",
      hint: done ? "Account ready. Opening your profile…" : ready ? "All set. Press Create account." : email ? "Keep going." : "Type your email to begin.",
      card: "Your new account",
      sub: role === "employer" ? "For hiring teams" : "For job seekers",
      badge: `${count} of ${steps.length}`,
      steps,
      length,
    }}>
      <RegisterForm onRole={setRole} onDone={leave} />
    </Frame>
  );
}

export function ForgotJourney() {
  const [{ email }, onInput, clear] = useTyped();
  const [sent, setSent] = useState(false);
  /* the form comes back empty after "Try another", so the panel starts over too */
  const onSent = useCallback((value: boolean) => {
    setSent(value);
    if (!value) clear();
  }, [clear]);
  const valid = EMAIL.test(email);
  const reached = sent ? 2 : 1;
  return (
    <Frame page onInput={onInput} panel={{
      initial: firstName(email).slice(0, 1) || "?",
      progress: sent ? 0.5 : valid ? 0.25 : 0,
      title: sent ? "Check your email." : "Let's get you back in.",
      hint: sent ? "No email is sent in this demo." : valid ? "Now send the reset link." : "Enter the email you signed up with.",
      card: "Getting back in",
      sub: "Four short steps",
      badge: `Step ${reached} of 4`,
      steps: inOrder(["Enter your email", "Open the reset link", "Set a new password", "Sign in again"], reached, false),
    }}>
      <ForgotForm onSent={onSent} />
    </Frame>
  );
}

export function ResetJourney() {
  const [{ length, same }, onInput] = useTyped();
  const [done, setDone] = useState(false);
  const long = length >= 8;
  const steps = checklist([
    ["8 or more characters", done || long],
    ["Both passwords match", done || (long && same)],
    ["New password saved", done],
    ["Sign in again", false],
  ]);
  const count = steps.filter((s) => s.state === "done").length;
  return (
    <Frame page onInput={onInput} panel={{
      done,
      initial: long && same ? "✓" : "?",
      progress: count / steps.length,
      title: done ? "All done." : "Choose something new.",
      hint: done ? "No password was changed in this demo." : long && same ? "They match. Press Update password." : long ? "Now repeat it." : "Start typing your new password.",
      card: "Your new password",
      sub: "Only its length is shown here",
      badge: `${count} of ${steps.length}`,
      steps,
      length,
    }}>
      <ResetForm onDone={() => setDone(true)} />
    </Frame>
  );
}
