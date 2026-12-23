"use client";

import { actions, formatDate, initials, jobOf, type Stage, STAGE_COLOR, STAGES, useStore } from "@/lib/store";
import { toast } from "@/lib/toast";
import { Select } from "./Select";

const NEXT: Record<Stage, string> = {
  Applied: "Next: a recruiter reviews your application.",
  Screening: "Next: if your profile matches, you will be invited to an interview.",
  Interview: "Next: attend your interview. The decision will appear here.",
  Selected: "Next: review your offer letter and confirm.",
  Onboarding: "You are in onboarding. Welcome aboard.",
};

export function Portal() {
  const data = useStore();
  const c = data ? (data.people.find((p) => p.id === data.me) ?? data.people[0]) : null;
  const j = data && c ? jobOf(data, c.jobId) : null;
  const at = c ? STAGES.indexOf(c.stage) : 0;

  function downloadOffer() {
    if (!c || !j) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([`SAMPLE OFFER LETTER - demo only, not a real offer.\n\nCandidate: ${c.name}\nRole: ${j.title}\nApplication ID: ${c.id}\n`], { type: "text/plain" }));
    a.download = "sample-offer-letter.txt";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  return (
    <section className="app">
      <div className="wrap">
        <div className="app__head">
          <div>
            <p className="eyebrow">Candidate portal · demo</p>
            <h1 id="hello">Welcome back{c ? `, ${c.name.split(" ")[0]}` : ""}</h1>
            <p className="muted">Here is where your application stands.</p>
          </div>
          <label className="pick">Viewing as
            <Select label="Viewing as" value={c?.id ?? ""} onChange={actions.view} options={data?.people.map((p) => ({ value: p.id, label: p.name })) ?? []} />
          </label>
        </div>
        {c && j && (
          <div id="portal">
            <div className="grid-top">
              <div className="panel">
                <div className="who"><span className="av">{initials(c.name)}</span><div><b>{c.name}</b><small>{j.title}</small></div></div>
                <p className="muted" style={{ marginTop: 18 }}>Application ID</p>
                <p style={{ font: "800 1.3rem var(--head)", margin: "0 0 12px" }}>{c.id}</p>
                <span className="pill" style={{ "--s": STAGE_COLOR[c.stage] } as React.CSSProperties}>{c.stage}</span>
              </div>
              <div className="panel">
                <div className="phead"><h2>Recruitment progress</h2><span className="muted">Step {at + 1} of {STAGES.length}</span></div>
                <ol className="track">
                  {STAGES.map((s, i) => (
                    <li key={s} className={i < at ? "on" : i === at ? "on now" : ""} aria-current={i === at ? "step" : undefined}>
                      <span>{i < at ? "✓" : i + 1}</span>{s}<small>{i < at ? "Completed" : i === at ? "In progress" : "Upcoming"}</small>
                    </li>
                  ))}
                </ol>
                <p className="next">{NEXT[c.stage]}</p>
              </div>
            </div>
            <div className="grid2">
              <div className="panel">
                <h2>Interview schedule</h2>
                {c.interview && at >= 2 ? (
                  <>
                    <p><b style={{ font: "800 1.4rem var(--head)" }}>{formatDate(c.interview)}</b><br /><span className="muted">Video interview with the hiring panel</span></p>
                    <button className="btn btn--sm" type="button" onClick={() => toast("Demo: a real meeting link would open here.")}>Join meeting</button>
                  </>
                ) : (
                  <p className="muted">{at > 2 ? "No interview on record." : "Your interview details will appear here."}</p>
                )}
              </div>
              <div className="panel">
                <h2>Offer letter</h2>
                {at >= 3 ? (
                  <>
                    <p><b>Offer_Letter_{c.name.replace(/\s+/g, "_")}</b><br /><span className="muted">Ready to review</span></p>
                    <button className="btn btn--sm" type="button" onClick={downloadOffer}>Download sample</button>
                  </>
                ) : (
                  <p className="muted">Available once you are selected.</p>
                )}
              </div>
            </div>
            <div className="panel" style={{ marginTop: 20 }}>
              <h2>Messages</h2>
              <p className="muted">Simulated emails. Nothing is actually sent.</p>
              <ul className="msgs">
                {c.messages.map((m, i) => (
                  <li key={c.messages.length - i}><span className="mails__ic">✉</span><div><b>{m.title}</b><small>{m.text}</small></div></li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
