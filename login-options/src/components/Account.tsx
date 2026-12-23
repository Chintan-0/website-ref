"use client";

/* Signed-in area, shown with the sample person from the demo data. Nothing here is saved to a server. */
import Link from "next/link";
import { useRef, useState } from "react";
import { actions, formatDate, initials, jobOf, STAGES, useStore } from "@/lib/store";
import { toast } from "@/lib/toast";

const MENU = [
  ["/account", "Overview"],
  ["/profile", "My profile"],
  ["/portal", "Applications"],
  ["/account/saved", "Saved jobs"],
  ["/account/notifications", "Notifications"],
  ["/account/settings", "Settings"],
] as const;

function useMe() {
  const data = useStore();
  return { data, me: data ? (data.people.find((p) => p.id === data.me) ?? data.people[0]) : null };
}

function Frame({ at, title, children }: { at: string; title: string; children: React.ReactNode }) {
  const { me } = useMe();
  return (
    <section className="app">
      <div className="wrap">
        <div className="app__head">
          <div>
            <p className="eyebrow">My account · demo</p>
            <h1>{title}</h1>
          </div>
          <Link className="btn btn--ghost btn--sm" href="/login">Sign out</Link>
        </div>
        <div className="pf__layout">
          <nav className="panel acc__menu" aria-label="Account">
            {me && (
              <div className="who"><span className="av">{initials(me.name)}</span><div><b>{me.name}</b><small>{me.email}</small></div></div>
            )}
            {MENU.map(([href, text]) => (
              <Link key={href} href={href} aria-current={href === at ? "page" : undefined}>{text}</Link>
            ))}
          </nav>
          <div className="acc__main">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function Overview() {
  const { data, me } = useMe();
  const job = data && me ? jobOf(data, me.jobId) : null;
  return (
    <Frame at="/account" title={me ? `Hello, ${me.name.split(" ")[0]}` : "Hello"}>
      <div className="panel">
        <h2>Finish your profile</h2>
        <p className="muted">A complete profile helps recruiters match you. This sample profile is 40% complete.</p>
        <progress max={100} value={40} aria-label="Profile completion" />
        <p><Link className="btn btn--sm" href="/profile">Complete profile</Link></p>
      </div>
      <div className="grid2">
        <div className="panel">
          <h2>Latest application</h2>
          {me && job && (
            <>
              <p><b>{job.title}</b><br /><span className="muted">{job.location}</span></p>
              <p>Stage {STAGES.indexOf(me.stage) + 1} of {STAGES.length}: <b>{me.stage}</b></p>
              {me.stage === "Interview" && <p>Interview: {formatDate(me.interview)}</p>}
              <Link href="/portal">Track it →</Link>
            </>
          )}
        </div>
        <div className="panel">
          <h2>Saved jobs</h2>
          <p className="acc__count">{data?.saved.length ?? 0}</p>
          <Link href={data?.saved.length ? "/account/saved" : "/careers"}>{data?.saved.length ? "View saved jobs →" : "Browse roles →"}</Link>
        </div>
      </div>
    </Frame>
  );
}

export function Saved() {
  const { data } = useMe();
  const list = data?.jobs.filter((j) => data.saved.includes(j.id)) ?? [];
  return (
    <Frame at="/account/saved" title="Saved jobs">
      {list.map((j) => (
        <article className="panel acc__row" key={j.id}>
          <div><b>{j.title}</b><small>{j.location} · {j.type} · {j.mode}</small></div>
          <button type="button" className="link" onClick={() => { actions.toggleSaved(j.id); toast("Removed from saved jobs."); }}>Remove</button>
          <Link className="btn btn--sm" href="/careers">Apply</Link>
        </article>
      ))}
      {data && !list.length && (
        <div className="panel"><h2>Nothing saved yet</h2><p className="muted">Tap the star on a role to keep it here.</p><Link className="btn btn--sm" href="/careers">Browse roles</Link></div>
      )}
    </Frame>
  );
}

export function Notifications() {
  const { me } = useMe();
  const [read, setRead] = useState(false);
  return (
    <Frame at="/account/notifications" title="Notifications">
      <div className="panel">
        <div className="phead"><h2>Recent</h2><button type="button" className="link" onClick={() => setRead(true)}>Mark all as read</button></div>
        <ul className="msgs">
          {me?.messages.map((m, i) => (
            <li key={i} className={read ? undefined : "acc__new"}><span className="mails__ic">✉</span><div><b>{m.title}</b><small>{m.text} · {formatDate(new Date(m.at).toISOString())}</small></div></li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

const ALERTS = [["status", "Application status changes"], ["interview", "Interview reminders"], ["matches", "New roles that match my profile"], ["news", "News from Merit Group"]];

export function Settings() {
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const saved = () => toast("Demo: settings are not saved yet.");

  function password(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = new FormData(e.currentTarget);
    const next = String(v.get("next"));
    const message = !v.get("current") ? "Enter your current password." : next.length < 8 ? "The new password needs at least 8 characters." : next !== v.get("again") ? "The two new passwords do not match." : "";
    setError(message);
    if (!message) {
      e.currentTarget.reset();
      saved();
    }
  }

  return (
    <Frame at="/account/settings" title="Settings">
      <form className="panel" method="post" noValidate onSubmit={password}>
        <h2>Change password</h2>
        <label>Current password<input name="current" type="password" autoComplete="current-password" /></label>
        <div className="f2">
          <label>New password<input name="next" type="password" autoComplete="new-password" /></label>
          <label>Repeat new password<input name="again" type="password" autoComplete="new-password" /></label>
        </div>
        <p className="err" role="alert">{error}</p>
        <button className="btn btn--sm" type="submit">Update password</button>
      </form>
      <div className="panel">
        <h2>Email alerts</h2>
        {ALERTS.map(([key, text], i) => (
          <label className="acc__switch" key={key}>{text}<input type="checkbox" role="switch" defaultChecked={i < 2} onChange={saved} /></label>
        ))}
      </div>
      <div className="panel">
        <h2>Delete account</h2>
        <p className="muted">This removes your profile and applications for good.</p>
        <button type="button" className="btn btn--ghost btn--sm acc__danger" onClick={() => dialog.current?.showModal()}>Delete my account</button>
        <dialog ref={dialog} className="acc__dialog" aria-labelledby="del-h">
          <h2 id="del-h">Delete your account?</h2>
          <p>This cannot be undone. In this demo nothing is deleted.</p>
          <form method="dialog">
            <button className="btn btn--ghost btn--sm">Keep my account</button>
            <button className="btn btn--sm acc__delete" onClick={() => toast("Demo: no account was deleted.")}>Delete</button>
          </form>
        </dialog>
      </div>
    </Frame>
  );
}
