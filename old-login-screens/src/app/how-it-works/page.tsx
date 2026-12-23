import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("How it works | Merit Group Inc.", "From application to onboarding.", "/how-it-works/");

export default function Page() {
  return (
    <PageShell page="how-it-works">
<section className={"pagehead"}>
<div className={"wrap"}>
<p className={"eyebrow eyebrow--teal"}>
{"How it works"}
</p>
<h1>
{"Your recruitment journey. One portal."}
</h1>
<p className={"lead"}>
{"What happens between sending your application and your first week."}
</p>
</div>
</section>
<section className={"band"}>
<div className={"wrap"}>
{" "}
<ol className={"steps rv"}>
<li style={{ "--d": "0" } as React.CSSProperties}>
<span>
{"1"}
</span>
<b>
{"Applied"}
</b>
<p>
{"Send your application and resume."}
</p>
</li>
<li style={{ "--d": "1" } as React.CSSProperties}>
<span>
{"2"}
</span>
<b>
{"Screening"}
</b>
<p>
{"A recruiter reviews your profile."}
</p>
</li>
<li style={{ "--d": "2" } as React.CSSProperties}>
<span>
{"3"}
</span>
<b>
{"Interview"}
</b>
<p>
{"Time and meeting link arrive in your portal."}
</p>
</li>
<li style={{ "--d": "3" } as React.CSSProperties}>
<span>
{"4"}
</span>
<b>
{"Selected"}
</b>
<p>
{"Your offer letter is prepared."}
</p>
</li>
<li style={{ "--d": "4" } as React.CSSProperties}>
<span>
{"5"}
</span>
<b>
{"Onboarding"}
</b>
<p>
{"We help you settle in."}
</p>
</li>
</ol>
{" "}
<div className={"row rv"}>
<Link className={"btn"} href="/portal">
{"Open the demo portal "}
<svg width={16} height={16} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 4l4 4-4 4"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</Link>
<Link className={"btn btn--ghost"} href="/admin">
{"See the recruiter workspace"}
</Link>
</div>
{" "}
</div>
</section>
<section className={"band band--navy"}>
<div className={"wrap split"}>
{" "}
<div className={"rv"}>
<p className={"eyebrow eyebrow--teal"}>
{"Automated communication"}
</p>
<h2>
{"Every update. Automatically delivered."}
</h2>
<p className={"lead"}>
{"Each change of status creates a message for the candidate. In this review build the messages appear in the portal; no email is sent."}
</p>
</div>
{" "}
<ul className={"mails"}>
<li className={"rv"} style={{ "--d": "0" } as React.CSSProperties}>
<span className={"mails__ic"}>
{"✉"}
</span>
<div>
<b>
{"Application Received"}
</b>
<small>
{"Your application is in."}
</small>
</div>
<time>
{"now"}
</time>
</li>
<li className={"rv"} style={{ "--d": "1" } as React.CSSProperties}>
<span className={"mails__ic"}>
{"✉"}
</span>
<div>
<b>
{"Screening Scheduled"}
</b>
<small>
{"A recruiter will review your profile."}
</small>
</div>
<time>
{"now"}
</time>
</li>
<li className={"rv"} style={{ "--d": "2" } as React.CSSProperties}>
<span className={"mails__ic"}>
{"✉"}
</span>
<div>
<b>
{"Interview Invitation"}
</b>
<small>
{"Your time and meeting link."}
</small>
</div>
<time>
{"now"}
</time>
</li>
<li className={"rv"} style={{ "--d": "3" } as React.CSSProperties}>
<span className={"mails__ic"}>
{"✉"}
</span>
<div>
<b>
{"Congratulations! You're Selected"}
</b>
<small>
{"Welcome to the next step."}
</small>
</div>
<time>
{"now"}
</time>
</li>
<li className={"rv"} style={{ "--d": "4" } as React.CSSProperties}>
<span className={"mails__ic"}>
{"✉"}
</span>
<div>
<b>
{"Your Offer Letter Is Ready"}
</b>
<small>
{"Review it in your portal."}
</small>
</div>
<time>
{"now"}
</time>
</li>
</ul>
{" "}
</div>
</section>
<section className={"band cta"}>
<div className={"wrap"}>
<h2 className={"big rv"}>
{"Ready to start?"}
</h2>
<div className={"row rv"}>
<Link className={"btn"} href="/contact">
{"Hire talent "}
<svg width={16} height={16} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 4l4 4-4 4"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</Link>
<Link className={"btn btn--light"} href="/careers">
{"Find a role"}
</Link>
</div>
</div>
</section>
    </PageShell>
  );
}
