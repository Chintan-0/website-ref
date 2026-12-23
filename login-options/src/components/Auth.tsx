"use client";

/* Screens only. Nothing here signs anyone in: no password is stored or sent anywhere.
   A real backend (email sign-in plus Google and Apple OAuth) plugs into the submit handlers. */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Arrow } from "./Arrow";

const EMAIL = /^\S+@\S+\.\S+$/;
type Errors = Partial<Record<"email" | "password" | "terms", string>>;

function values(form: HTMLFormElement) {
  const data = new FormData(form);
  return (name: string) => String(data.get(name) ?? "").trim();
}

/** Puts the cursor on the first field that needs fixing. */
function focusFirst(form: HTMLFormElement, errors: Errors) {
  const first = Object.keys(errors)[0];
  if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
}

function Field({ label, error, aside, children, ...input }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; aside?: React.ReactNode; children?: React.ReactNode }) {
  const id = useId();
  return (
    <div className="fld">
      <div className="fld__head">
        <label htmlFor={id}>{label}</label>
        {aside}
      </div>
      <div className="fld__box">
        <input id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} {...input} />
        {children}
      </div>
      {error && (
        <p className="fld__err" id={`${id}-e`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Password({ label = "Password", ...props }: { label?: string; error?: string; aside?: React.ReactNode; autoComplete: string; onChange?: React.ChangeEventHandler<HTMLInputElement> }) {
  const [shown, setShown] = useState(false);
  return (
    <Field label={label} name="password" type={shown ? "text" : "password"} {...props}>
      <button type="button" className="fld__eye" aria-pressed={shown} aria-label="Show password" onClick={() => setShown(!shown)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
          <circle cx="12" cy="12" r="3" />
          {shown && <path d="M4 20L20 4" />}
        </svg>
      </button>
    </Field>
  );
}

function Social({ verb }: { verb: string }) {
  const [note, setNote] = useState("");
  const tell = (who: string) => setNote(`${who} sign-in is not connected yet. It will work once the site has its account system.`);
  return (
    <>
      <div className="social">
        <button type="button" onClick={() => tell("Google")}>
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
            <path fill="#FBBC05" d="M10.53 28.59A14.5 14.5 0 019.5 24c0-1.59.28-3.14.76-4.59l-7.98-6.19A23.94 23.94 0 000 24c0 3.88.93 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
          </svg>
          {verb} with Google
        </button>
        <button type="button" className="social__apple" onClick={() => tell("Apple")}>
          <svg viewBox="0 0 384 512" aria-hidden="true">
            <path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zM262.1 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
          </svg>
          {verb} with Apple
        </button>
      </div>
      <p className="auth__note" role="status">{note}</p>
      <p className="auth__or">or with email</p>
    </>
  );
}

const Demo = () => <p className="auth__demo">Demo screen: nothing you type is saved or sent. Please do not use a real password.</p>;

/** `onDone` replaces the move to the account page, for a design that animates first. */
export function LoginForm({ onDone }: { onDone?: () => void } = {}) {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = values(e.currentTarget);
    const next: Errors = {};
    if (!EMAIL.test(v("email"))) next.email = "Enter a valid email address.";
    if (!v("password")) next.password = "Enter your password.";
    setErrors(next);
    focusFirst(e.currentTarget, next);
    if (Object.keys(next).length) return;
    if (onDone) onDone();
    else router.push("/account/");
  }

  return (
    <>
      <h1>Welcome back</h1>
      <p className="auth__sub">Sign in to follow your applications.</p>
      <Social verb="Continue" />
      <form method="post" noValidate onSubmit={submit}>
        <div className="auth__row">
        <Field label="Email address" name="email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email} />
        <Password autoComplete="current-password" error={errors.password} aside={<Link href="/forgot-password">Forgot password?</Link>} />
        </div>
        <label className="check"><input type="checkbox" name="remember" /> Keep me signed in</label>
        <button className="btn auth__go" type="submit">Sign in <Arrow /></button>
      </form>
      <p className="auth__swap">New to Merit? <Link href="/register">Create an account</Link></p>
      <Demo />
    </>
  );
}

const STRENGTH = ["Too short", "Weak", "Fair", "Good", "Strong"];
function strength(p: string) {
  if (p.length < 8) return 0;
  return 1 + [/[a-z]/.test(p) && /[A-Z]/.test(p), /\d/.test(p), /[^A-Za-z0-9]/.test(p) || p.length >= 14].filter(Boolean).length;
}

export function RegisterForm({ onRole, onDone }: { onRole?: (role: "candidate" | "employer") => void; onDone?: (next: string) => void } = {}) {
  const [errors, setErrors] = useState<Errors>({});
  const [role, setRole] = useState<"candidate" | "employer">("candidate");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const score = strength(password);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = values(e.currentTarget);
    const next: Errors = {};
    if (!EMAIL.test(v("email"))) next.email = "Enter a valid email address.";
    if (v("password").length < 8) next.password = "Use at least 8 characters.";
    if (!v("terms")) next.terms = "Accept the terms to continue.";
    setErrors(next);
    focusFirst(e.currentTarget, next);
    if (Object.keys(next).length) return;
    if (onDone) onDone(`/profile/?role=${role}`);
    else router.push(`/profile/?role=${role}`);
  }

  return (
    <>
      <h1>Create your account</h1>
      <p className="auth__sub">It takes less than a minute.</p>
      <div className="seg" role="group" aria-label="I am">
        {([["candidate", "I am looking for work"], ["employer", "I am hiring"]] as const).map(([key, text]) => (
          <button key={key} type="button" aria-pressed={role === key} onClick={() => { setRole(key); onRole?.(key); }}>{text}</button>
        ))}
      </div>
      <Social verb="Sign up" />
      <form method="post" noValidate onSubmit={submit}>
        <div className="auth__row">
          <Field label={role === "employer" ? "Work email" : "Email address"} name="email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email} />
          <div>
            <Password autoComplete="new-password" error={errors.password} onChange={(e) => setPassword(e.target.value)} />
            <div className="meter" data-score={password ? score : undefined}>
              <i /><i /><i /><i />
              <small aria-live="polite">{password ? STRENGTH[score] : "At least 8 characters"}</small>
            </div>
          </div>
        </div>
        <label className="check">
          <input type="checkbox" name="terms" aria-invalid={!!errors.terms} />
          <span>I agree to the <Link href="/terms">Terms</Link> and <Link href="/privacy">Privacy Policy</Link></span>
        </label>
        {errors.terms && <p className="fld__err" role="alert">{errors.terms}</p>}
        <button className="btn auth__go" type="submit">Create account <Arrow /></button>
      </form>
      <p className="auth__swap">Already have an account? <Link href="/login">Sign in</Link></p>
      <Demo />
    </>
  );
}

export function ForgotForm({ onSent }: { onSent?: (sent: boolean) => void } = {}) {
  const [errors, setErrors] = useState<Errors>({});
  const [email, setEmail] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (email) heading.current?.focus();
    onSent?.(!!email);
  }, [email, onSent]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const address = values(e.currentTarget)("email");
    const next: Errors = EMAIL.test(address) ? {} : { email: "Enter a valid email address." };
    setErrors(next);
    focusFirst(e.currentTarget, next);
    if (!next.email) setEmail(address);
  }

  if (email)
    return (
      <div className="auth__done">
        <span aria-hidden="true">✉</span>
        <h1 ref={heading} tabIndex={-1}>Check your email</h1>
        <p className="auth__sub">
          If an account exists for <b>{email}</b>, a reset link would arrive in a few minutes. No email is sent in this demo.
        </p>
        <p><Link href="/reset-password">Preview the screen the emailed link would open</Link></p>
        <Link className="btn auth__go" href="/login">Back to sign in <Arrow /></Link>
        <p className="auth__swap">Wrong address? <button type="button" className="link" onClick={() => setEmail("")}>Try another</button></p>
      </div>
    );

  return (
    <>
      <h1>Forgot your password?</h1>
      <p className="auth__sub">Enter your email and we will send you a link to set a new one.</p>
      <form method="post" noValidate onSubmit={submit}>
        <Field label="Email address" name="email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email} />
        <button className="btn auth__go" type="submit">Send reset link <Arrow /></button>
      </form>
      <p className="auth__swap">Remembered it? <Link href="/login">Sign in</Link></p>
      <Demo />
    </>
  );
}

export function ResetForm({ onDone }: { onDone?: () => void } = {}) {
  const [errors, setErrors] = useState<Errors & { again?: string }>({});
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = values(e.currentTarget);
    const next: typeof errors = {};
    if (v("password").length < 8) next.password = "Use at least 8 characters.";
    else if (v("password") !== v("again")) next.again = "The two passwords do not match.";
    setErrors(next);
    focusFirst(e.currentTarget, next);
    if (Object.keys(next).length) return;
    setDone(true);
    onDone?.();
  }

  if (done)
    return (
      <div className="auth__done">
        <span aria-hidden="true">✓</span>
        <h1>Password updated</h1>
        <p className="auth__sub">No password was changed in this demo.</p>
        <Link className="btn auth__go" href="/login">Sign in <Arrow /></Link>
      </div>
    );

  return (
    <>
      <h1>Set a new password</h1>
      <p className="auth__sub">Use at least 8 characters.</p>
      <form method="post" noValidate onSubmit={submit}>
        <Password label="New password" autoComplete="new-password" error={errors.password} />
        <Field label="Repeat new password" name="again" type="password" autoComplete="new-password" error={errors.again} />
        <button className="btn auth__go" type="submit">Update password <Arrow /></button>
      </form>
      <Demo />
    </>
  );
}
