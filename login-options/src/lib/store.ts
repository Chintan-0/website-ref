"use client";

/* Demo data. Everything lives in this browser's localStorage; nothing leaves the device.
   A real backend replaces this file: pages only use the functions exported here. */
import { useSyncExternalStore } from "react";

export const STAGES = ["Applied", "Screening", "Interview", "Selected", "Onboarding"] as const;
export type Stage = (typeof STAGES)[number];
export const STAGE_COLOR: Record<Stage, string> = { Applied: "#5B6B88", Screening: "#B7791F", Interview: "#2F6BFF", Selected: "#138A5A", Onboarding: "#0F8F89" };

export const JOB_INDUSTRIES = {
  technology: ["Information Technology", "#2F6BFF"],
  professional: ["Professional Services", "#F08A52"],
  agriculture: ["Agriculture & Agritech", "#1FB67A"],
  lifescience: ["Biomedical & Life Sciences", "#0FA6A0"],
} as const;
export type Industry = keyof typeof JOB_INDUSTRIES;
export const JOB_TYPES = ["Permanent", "Contract", "Contract-to-hire"] as const;
export const WORK_MODES = ["On-site", "Hybrid", "Remote"] as const;
export const LEVELS = ["Entry", "Mid", "Senior"] as const;

export type Job = {
  id: string; title: string; industry: Industry; location: string; exp: string;
  type: string; mode: string; level: string; days: number; skills: string[]; desc: string; open: boolean;
};
export type Message = { title: string; text: string; at: number };
export type Person = { id: string; name: string; email: string; jobId: string; stage: Stage; resume: string; interview: string | null; messages: Message[] };
export type Data = { me: string; saved: string[]; jobs: Job[]; people: Person[] };

const KEY = "merit-next";

const job = (id: string, title: string, industry: Industry, location: string, exp: string, type: string, mode: string, level: string, days: number, skills: string[], desc: string): Job =>
  ({ id, title, industry, location, exp, type, mode, level, days, skills, desc, open: true });
const FT = "Permanent", CT = "Contract", CH = "Contract-to-hire", ON = "On-site", HY = "Hybrid", RE = "Remote", EN = "Entry", MID = "Mid", SR = "Senior";
const T = "technology", P = "professional", A = "agriculture", L = "lifescience";

const JOBS: Job[] = [
  job("j1", "Java Developer", T, "Chicago, IL", "5+ years", FT, HY, SR, 2, ["Java", "Spring", "SQL"], "Design and maintain enterprise services in a collaborative engineering team."),
  job("j2", "Financial Analyst", P, "New York, NY", "3+ years", FT, HY, MID, 4, ["Excel", "Modeling", "Reporting"], "Support planning, reporting and analysis for a growing finance function."),
  job("j3", "Agronomist", A, "Des Moines, IA", "4+ years", FT, ON, MID, 6, ["Crop science", "Field trials", "Soil"], "Advise on crop performance and sustainable field practices."),
  job("j4", "Clinical Research Associate", L, "Boston, MA", "2+ years", CT, HY, MID, 3, ["GCP", "Monitoring", "Documentation"], "Coordinate and monitor clinical studies across multiple sites."),
  job("j5", "Data Engineer", T, "Austin, TX", "4+ years", CT, RE, MID, 1, ["Python", "Pipelines", "Cloud"], "Build reliable data pipelines for reporting and analytics."),
  job("j6", "Lab Technician", L, "New York, NY", "1+ years", FT, ON, EN, 8, ["Sample prep", "Testing", "Records"], "Prepare samples, run tests and keep accurate laboratory records."),
  job("j7", "Cloud Engineer", T, "Seattle, WA", "3+ years", FT, RE, MID, 5, ["AWS", "Terraform", "CI/CD"], "Run and improve cloud infrastructure for business applications."),
  job("j8", "Security Analyst", T, "Chicago, IL", "2+ years", CH, HY, MID, 9, ["Monitoring", "Incident response", "Risk"], "Watch for security events and help teams close gaps."),
  job("j9", "HR Business Partner", P, "Atlanta, GA", "6+ years", FT, ON, SR, 7, ["Employee relations", "Planning", "Coaching"], "Work with leaders on hiring plans, performance and people matters."),
  job("j10", "Operations Coordinator", P, "Des Moines, IA", "1+ years", CT, ON, EN, 2, ["Scheduling", "Vendors", "Excel"], "Keep day-to-day operations organized and on schedule."),
  job("j11", "Mechanical Engineer", P, "Chicago, IL", "4+ years", CH, ON, MID, 11, ["CAD", "Design review", "Testing"], "Design and improve mechanical parts from concept to production."),
  job("j12", "AgriTech Field Specialist", A, "Chicago, IL", "2+ years", CT, ON, MID, 3, ["Sensors", "Irrigation", "Support"], "Set up and support field technology on partner farms."),
  job("j13", "Food Quality Associate", A, "New York, NY", "0+ years", FT, ON, EN, 5, ["Sampling", "Standards", "Audits"], "Check product quality and record results against food safety standards."),
  job("j14", "Bioinformatics Scientist", L, "Chicago, IL", "5+ years", FT, RE, SR, 10, ["Python", "Genomics", "Statistics"], "Analyse biological data and explain findings to research teams."),
  job("j15", "Regulatory Affairs Specialist", L, "New York, NY", "3+ years", CT, HY, MID, 6, ["Submissions", "Compliance", "Writing"], "Prepare and track regulatory submissions for new products."),
  job("j16", "Graduate Software Tester", T, "Austin, TX", "0+ years", CH, HY, EN, 1, ["Test cases", "Bug reports", "Automation"], "Learn software testing while checking releases alongside developers."),
];

const TEXT: Record<Stage, [string, string][]> = {
  Applied: [["Application Received", "Your application is in."]],
  Screening: [["Screening Scheduled", "A recruiter will review your profile."]],
  Interview: [["Interview Invitation", "Your interview time and meeting link are in the portal."]],
  Selected: [["Congratulations! You're Selected", "Welcome to the next step."], ["Your Offer Letter Is Ready", "Review it in your portal."]],
  Onboarding: [["Onboarding Started", "We will help you settle in."]],
};

function inDays(days: number, hour: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 30, 0, 0);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** Returns the person moved into `stage`, with that stage's messages added. */
function enter(c: Person, stage: Stage): Person {
  return {
    ...c,
    stage,
    interview: stage === "Interview" && !c.interview ? inDays(3, 10) : c.interview,
    messages: [...TEXT[stage].map(([title, text]) => ({ title, text, at: Date.now() })).reverse(), ...c.messages],
  };
}

function person(n: number, name: string, jobId: string, stage: Stage): Person {
  let c: Person = { id: "MG-2026-" + String(410 + n).padStart(5, "0"), name, email: name.toLowerCase().replace(/\s+/g, ".") + "@example.com", jobId, stage: "Applied", resume: name.replace(/\s+/g, "_") + "_Resume.pdf", interview: null, messages: [] };
  for (let i = 0; i <= STAGES.indexOf(stage); i++) c = enter(c, STAGES[i]);
  return c;
}

const seed = (): Data => ({
  me: "MG-2026-00418",
  saved: [],
  jobs: JOBS.map((j) => ({ ...j })),
  people: [
    person(8, "Jordan Lee", "j2", "Screening"), person(1, "Priya Nair", "j1", "Applied"), person(2, "Marcus Tate", "j3", "Applied"),
    person(3, "Elena Rossi", "j4", "Applied"), person(4, "Daniel Okafor", "j1", "Interview"), person(5, "Sofia Marin", "j3", "Selected"),
  ],
});

let data: Data | null = null;
const listeners = new Set<() => void>();

function read(): Data {
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (stored?.people && stored?.jobs) return stored;
  } catch {
    /* private mode or damaged data: start fresh */
  }
  return seed();
}
const snapshot = () => (data ??= read());

function set(next: Data) {
  data = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode: keep in memory */
  }
  listeners.forEach((f) => f());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const other = (e: StorageEvent) => {
    if (e.key === KEY) {
      data = read();
      listener();
    }
  };
  window.addEventListener("storage", other);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", other);
  };
}

/** `null` while the page is being built or before the browser has loaded the data. */
export const useStore = () => useSyncExternalStore(subscribe, snapshot, () => null);

export const jobOf = (d: Data, id: string): Pick<Job, "title" | "location"> => d.jobs.find((j) => j.id === id) ?? { title: "Role removed", location: "" };

const updatePerson = (id: string, change: (p: Person) => Person) => {
  const d = snapshot();
  set({ ...d, people: d.people.map((p) => (p.id === id ? change(p) : p)) });
};

export const actions = {
  /** Returns true when the stage actually changed. */
  move(id: string, stage: Stage) {
    const c = snapshot().people.find((p) => p.id === id);
    if (!c || c.stage === stage) return false;
    updatePerson(id, (p) => enter(p, stage));
    return true;
  },
  schedule(id: string, when: string) {
    updatePerson(id, (p) => ({ ...p, interview: when }));
    if (!actions.move(id, "Interview"))
      updatePerson(id, (p) => ({ ...p, messages: [{ title: "Interview Invitation", text: `New time: ${formatDate(when)}.`, at: Date.now() }, ...p.messages] }));
  },
  apply(name: string, email: string, jobId: string, resume: string) {
    const d = snapshot();
    const last = d.people.reduce((m, p) => Math.max(m, Number(p.id.slice(-5))), 418);
    const c = enter({ id: "MG-2026-" + String(last + 1).padStart(5, "0"), name, email, jobId, stage: "Applied", resume, interview: null, messages: [] }, "Applied");
    set({ ...d, me: c.id, people: [c, ...d.people] });
    return c;
  },
  view(id: string) {
    set({ ...snapshot(), me: id });
  },
  toggleSaved(id: string) {
    const d = snapshot();
    const had = d.saved.includes(id);
    set({ ...d, saved: had ? d.saved.filter((x) => x !== id) : [...d.saved, id] });
    return !had;
  },
  toggleJob(id: string) {
    const d = snapshot();
    set({ ...d, jobs: d.jobs.map((j) => (j.id === id ? { ...j, open: !j.open } : j)) });
  },
  addJob(j: Omit<Job, "id" | "days" | "skills" | "open">) {
    const d = snapshot();
    set({ ...d, jobs: [{ ...j, id: "j" + Date.now(), days: 0, skills: [], open: true }, ...d.jobs] });
  },
  reset() {
    set(seed());
  },
};

export const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export function formatDate(value: string | null) {
  const d = new Date(value ?? "");
  return Number.isNaN(d.getTime()) ? "To be confirmed" : d.toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true });
}
