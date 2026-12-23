"use client";

import { useState } from "react";
import { actions, type Data, formatDate, initials, type Industry, jobOf, JOB_INDUSTRIES, JOB_TYPES, LEVELS, type Person, type Stage, STAGE_COLOR, STAGES, useStore, WORK_MODES } from "@/lib/store";
import { toast } from "@/lib/toast";
import { Drawer } from "./Drawer";
import { Select } from "./Select";

const TABS = [["pipeline", "Pipeline"], ["database", "Candidates"], ["jobsman", "Jobs"], ["interviews", "Interviews"]] as const;
type Tab = (typeof TABS)[number][0];

function Who({ data, p }: { data: Data; p: Person }) {
  return (
    <span className="who">
      <span className="av">{initials(p.name)}</span>
      <span><b>{p.name}</b><small>{jobOf(data, p.jobId).title}</small></span>
    </span>
  );
}

function move(id: string, stage: Stage) {
  if (actions.move(id, stage)) toast(`Status updated to ${stage}. Message added to the candidate portal.`);
}

export function Admin() {
  const data = useStore();
  const [tab, setTab] = useState<Tab>("pipeline");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [drag, setDrag] = useState<string | null>(null);
  const [over, setOver] = useState<Stage | null>(null);

  const q = query.trim().toLowerCase();
  const found = data?.people.filter((p) => !q || `${p.name} ${jobOf(data, p.jobId).title} ${p.id}`.toLowerCase().includes(q)) ?? [];
  const opened = data?.people.find((p) => p.id === openId);
  const interviews = found.filter((p) => p.stage === "Interview").sort((a, b) => ((a.interview ?? "") < (b.interview ?? "") ? -1 : 1));

  function postJob(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = new FormData(e.currentTarget);
    const v = (name: string) => String(values.get(name) ?? "").trim();
    if (!v("title") || !v("location") || !v("exp") || !v("desc")) return toast("Fill in every field.");
    actions.addJob({ title: v("title"), location: v("location"), exp: v("exp"), desc: v("desc"), industry: v("industry") as Industry, type: v("type"), mode: v("mode"), level: v("level") });
    e.currentTarget.reset();
    toast("Role published to the careers page.");
  }

  return (
    <>
      <section className="app">
        <div className="wrap">
          <div className="app__head">
            <div>
              <p className="eyebrow">Recruiter workspace · demo</p>
              <h1>Complete recruitment management</h1>
              <p className="muted">Sample data. Drag a card, or open it to change the status.</p>
            </div>
            <button className="btn btn--ghost btn--sm" type="button" onClick={() => { actions.reset(); toast("Demo data reset."); }}>Reset demo data</button>
          </div>
          <div className="tabs" role="tablist">
            {TABS.map(([key, text]) => (
              <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)}>{text}</button>
            ))}
            <input type="search" placeholder="Search candidates" aria-label="Search candidates" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          {data && (
            <div id="view">
              {tab === "pipeline" && (
                <div className="board">
                  {STAGES.map((s) => {
                    const column = found.filter((p) => p.stage === s);
                    return (
                      <div
                        key={s}
                        className={over === s ? "col over" : "col"}
                        onDragOver={(e) => { if (drag) { e.preventDefault(); setOver(s); } }}
                        onDrop={(e) => { e.preventDefault(); if (drag) move(drag, s); setDrag(null); setOver(null); }}
                      >
                        <h2 style={{ color: STAGE_COLOR[s] }}>{s}<small>{column.length}</small></h2>
                        {column.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            className="kc"
                            draggable
                            onDragStart={(e) => { setDrag(p.id); e.dataTransfer.setData("text/plain", p.id); }}
                            onDragEnd={() => { setDrag(null); setOver(null); }}
                            onClick={() => setOpenId(p.id)}
                          >
                            <Who data={data} p={p} />
                            <span className="loc">{jobOf(data, p.jobId).location}</span>
                          </button>
                        ))}
                      </div>
                    );
                  })}
                </div>
              )}
              {tab === "database" && (
                <div className="scroll">
                  <table className="tbl">
                    <thead><tr><th>Candidate</th><th>Application ID</th><th>Location</th><th>Stage</th><th>Resume</th></tr></thead>
                    <tbody>
                      {found.map((p) => (
                        <tr key={p.id}>
                          <td><Who data={data} p={p} /></td>
                          <td>{p.id}</td>
                          <td>{jobOf(data, p.jobId).location}</td>
                          <td><span className="pill" style={{ "--s": STAGE_COLOR[p.stage] } as React.CSSProperties}>{p.stage}</span></td>
                          <td><button type="button" className="link" onClick={() => setOpenId(p.id)}>View</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {tab === "jobsman" && (
                <>
                  <div className="scroll">
                    <table className="tbl">
                      <thead><tr><th>Role</th><th>Location</th><th>Applicants</th><th>Status</th><th /></tr></thead>
                      <tbody>
                        {data.jobs.map((j) => (
                          <tr key={j.id}>
                            <td><b>{j.title}</b></td>
                            <td>{j.location}</td>
                            <td>{data.people.filter((p) => p.jobId === j.id).length}</td>
                            <td><span className="pill" style={{ "--s": j.open ? "#138A5A" : "#5B6B88" } as React.CSSProperties}>{j.open ? "Open" : "Closed"}</span></td>
                            <td><button type="button" className="link" onClick={() => actions.toggleJob(j.id)}>{j.open ? "Close" : "Reopen"}</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <form className="panel" id="newjob" style={{ marginTop: 20 }} onSubmit={postJob}>
                    <h2>Post a role</h2>
                    <div className="grid2" style={{ margin: 0 }}>
                      <label>Job title<input name="title" required maxLength={70} /></label>
                      <label>Location<input name="location" required maxLength={60} /></label>
                      <label>Experience<input name="exp" required maxLength={30} placeholder="3+ years" /></label>
                      <label>Industry
                        <Select name="industry" label="Industry" options={Object.entries(JOB_INDUSTRIES).map(([value, [label]]) => ({ value, label }))} />
                      </label>
                      <label>Job type<Select name="type" label="Job type" options={[...JOB_TYPES]} /></label>
                      <label>Work mode<Select name="mode" label="Work mode" options={[...WORK_MODES]} /></label>
                      <label>Level<Select name="level" label="Level" options={[...LEVELS]} /></label>
                    </div>
                    <label>Job description<textarea name="desc" rows={3} required maxLength={240} /></label>
                    <button className="btn btn--sm" type="submit">Publish to careers page</button>
                  </form>
                </>
              )}
              {tab === "interviews" &&
                (interviews.length ? (
                  <div className="scroll">
                    <table className="tbl">
                      <thead><tr><th>Candidate</th><th>When</th><th /></tr></thead>
                      <tbody>
                        {interviews.map((p) => (
                          <tr key={p.id}>
                            <td><Who data={data} p={p} /></td>
                            <td>{formatDate(p.interview)}</td>
                            <td><button type="button" className="link" onClick={() => setOpenId(p.id)}>Reschedule</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="panel">No interviews scheduled. Move a candidate to Interview to schedule one.</div>
                ))}
            </div>
          )}
        </div>
      </section>
      {data && opened && (
        <Drawer label="Candidate details" onClose={() => setOpenId(null)}>
          <Candidate data={data} p={opened} />
        </Drawer>
      )}
    </>
  );
}

function Candidate({ data, p }: { data: Data; p: Person }) {
  const [when, setWhen] = useState(p.interview ?? "");
  return (
    <div>
      <Who data={data} p={p} />
      <p className="muted" style={{ marginTop: 14 }}>Application ID <b>{p.id}</b><br />{p.email} · {jobOf(data, p.jobId).location}</p>
      <label>Application status
        <Select label="Application status" value={p.stage} onChange={(v) => move(p.id, v as Stage)} options={[...STAGES]} />
      </label>
      <label>Interview date and time<input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} /></label>
      <button
        className="btn btn--sm"
        type="button"
        onClick={() => {
          if (!when) return toast("Choose a date and time first.");
          actions.schedule(p.id, when);
          toast("Interview time updated.");
        }}
      >
        Schedule interview
      </button>
      <div className="resume">
        <b>{p.resume}</b>
        <h4>EXPERIENCE</h4><i /><i style={{ "--w": "75%" } as React.CSSProperties} />
        <h4>EDUCATION</h4><i style={{ "--w": "82%" } as React.CSSProperties} />
        <h4>SKILLS</h4><i style={{ "--w": "55%" } as React.CSSProperties} />
        <p className="note">Layout preview only: the demo does not read the file.</p>
      </div>
    </div>
  );
}
