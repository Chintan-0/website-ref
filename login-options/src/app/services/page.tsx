import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Services | Merit Group Inc.", "Permanent, contract, executive search, RPO and career consulting.", "/services/");

export default function Page() {
  return (
    <PageShell page="services">
<section className={"pagehead"}>
<div className={"wrap"}>
<p className={"eyebrow eyebrow--teal"}>
{"Services"}
</p>
<h1>
{"The right talent. The right solution."}
</h1>
<p className={"lead"}>
{"Ten services for employers and candidates."}
</p>
</div>
</section>
<section className={"o1"} id={"services"} aria-label={"All services"}>
{" "}
<div className={"wrap"}>
{" "}
<p className={"sv__label"}>
{"For employers"}
</p>
{" "}
<ul className={"sv"}>
<li className={"rv sv--big"}>
<Link href="/services#permanent-staffing">
<span className={"sv__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"} width={24} height={24} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"} />
<circle cx={"9"} cy={"7"} r={"4"} />
<path d={"m16 11 2 2 4-4"} />
</svg>
</span>
<span className={"sv__t"}>
{"Permanent staffing"}
</span>
<span className={"sv__d"}>
{"Long-term recruitment and direct employer hiring. Matched to the role and the team, with offer and onboarding support."}
</span>
<span className={"sv__go"}>
{"Details "}
<svg className={"sv__ar"} aria-hidden={"true"} viewBox={"0 0 16 16"} width={16} height={16}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</Link>
</li>
<li className={"rv"}>
<Link href="/services#contract-staffing">
<span className={"sv__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"} width={24} height={24} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<rect x={"3"} y={"4"} width={18} height={17} rx={"2"} />
<path d={"M8 2v4M16 2v4M3 10h18"} />
</svg>
</span>
<span className={"sv__t"}>
{"Contract staffing"}
</span>
<span className={"sv__d"}>
{"Flexible project-based workforce support."}
</span>
<span className={"sv__go"}>
{"Details "}
<svg className={"sv__ar"} aria-hidden={"true"} viewBox={"0 0 16 16"} width={16} height={16}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</Link>
</li>
<li className={"rv"}>
<Link href="/services#contract-to-hire">
<span className={"sv__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"} width={24} height={24} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"M17 3l4 4-4 4"} />
<path d={"M3 11V9a2 2 0 0 1 2-2h16"} />
<path d={"M7 21l-4-4 4-4"} />
<path d={"M21 13v2a2 2 0 0 1-2 2H3"} />
</svg>
</span>
<span className={"sv__t"}>
{"Contract-to-hire"}
</span>
<span className={"sv__d"}>
{"Evaluation before permanent employment."}
</span>
<span className={"sv__go"}>
{"Details "}
<svg className={"sv__ar"} aria-hidden={"true"} viewBox={"0 0 16 16"} width={16} height={16}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</Link>
</li>
<li className={"rv"}>
<Link href="/services#executive-search">
<span className={"sv__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"} width={24} height={24} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<circle cx={"11"} cy={"11"} r={"7"} />
<path d={"m20 20-4-4"} />
<path d={"m11 8 1 2 2 .3-1.5 1.5.4 2.200-1.9-1-1.900 1 .4-2.200L8 10.3l2-.3z"} />
</svg>
</span>
<span className={"sv__t"}>
{"Executive search"}
</span>
<span className={"sv__d"}>
{"Leadership and senior-level recruitment."}
</span>
<span className={"sv__go"}>
{"Details "}
<svg className={"sv__ar"} aria-hidden={"true"} viewBox={"0 0 16 16"} width={16} height={16}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</Link>
</li>
<li className={"rv"}>
<Link href="/services#talent-acquisition-rpo">
<span className={"sv__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"} width={24} height={24} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<circle cx={"12"} cy={"12"} r={"9"} />
<circle cx={"12"} cy={"12"} r={"5"} />
<circle cx={"12"} cy={"12"} r={"1"} />
</svg>
</span>
<span className={"sv__t"}>
{"Talent acquisition and RPO"}
</span>
<span className={"sv__d"}>
{"Structured sourcing and recruitment support."}
</span>
<span className={"sv__go"}>
{"Details "}
<svg className={"sv__ar"} aria-hidden={"true"} viewBox={"0 0 16 16"} width={16} height={16}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</Link>
</li>
<li className={"rv"}>
<Link href="/contact">
<span className={"sv__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"} width={24} height={24} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"M3 3v18h18"} />
<path d={"m7 15 4-4 3 3 6-7"} />
</svg>
</span>
<span className={"sv__t"}>
{"Workforce consulting"}
</span>
<span className={"sv__d"}>
{"Workforce strategy support."}
</span>
<span className={"sv__go"}>
{"Ask about this "}
<svg className={"sv__ar"} aria-hidden={"true"} viewBox={"0 0 16 16"} width={16} height={16}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</Link>
</li>
<li className={"rv"}>
<Link href="/contact">
<span className={"sv__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"} width={24} height={24} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<circle cx={"6"} cy={"6"} r={"3"} />
<circle cx={"18"} cy={"18"} r={"3"} />
<path d={"M9 6h6a3 3 0 0 1 3 3v6M15 18H9a3 3 0 0 1-3-3V9"} />
</svg>
</span>
<span className={"sv__t"}>
{"Recruitment partnerships"}
</span>
<span className={"sv__d"}>
{"Collaboration with employers and vendors."}
</span>
<span className={"sv__go"}>
{"Ask about this "}
<svg className={"sv__ar"} aria-hidden={"true"} viewBox={"0 0 16 16"} width={16} height={16}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</Link>
</li>
</ul>
{" "}
<div className={"sv__seek"}>
{" "}
<p className={"sv__label"}>
{"For job seekers"}
</p>
{" "}
<ul className={"sv sv--3"}>
<li className={"rv"}>
<Link href="/services#career-consulting">
<span className={"sv__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"} width={24} height={24} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<circle cx={"12"} cy={"12"} r={"9"} />
<path d={"m15.500 8.500-2 5-5 2 2-5z"} />
</svg>
</span>
<span className={"sv__t"}>
{"Career consulting"}
</span>
<span className={"sv__d"}>
{"Career guidance and professional profile development."}
</span>
<span className={"sv__go"}>
{"Details "}
<svg className={"sv__ar"} aria-hidden={"true"} viewBox={"0 0 16 16"} width={16} height={16}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</Link>
</li>
<li className={"rv"}>
<Link href="/careers">
<span className={"sv__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"} width={24} height={24} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"} />
<path d={"M14 3v6h6M8 13h8M8 17h5"} />
</svg>
</span>
<span className={"sv__t"}>
{"Resume optimization"}
</span>
<span className={"sv__d"}>
{"Resumes aligned with industry requirements."}
</span>
<span className={"sv__go"}>
{"Find a role "}
<svg className={"sv__ar"} aria-hidden={"true"} viewBox={"0 0 16 16"} width={16} height={16}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</Link>
</li>
<li className={"rv"}>
<Link href="/careers">
<span className={"sv__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"} width={24} height={24} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"}>
<path d={"M21 14a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"} />
<path d={"M8 8h8M8 12h5"} />
</svg>
</span>
<span className={"sv__t"}>
{"Interview preparation"}
</span>
<span className={"sv__d"}>
{"Professional interview readiness."}
</span>
<span className={"sv__go"}>
{"Find a role "}
<svg className={"sv__ar"} aria-hidden={"true"} viewBox={"0 0 16 16"} width={16} height={16}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</Link>
</li>
</ul>
{" "}
</div>
{" "}
</div>
{" "}
</section>
<section className={"band"}>
<div className={"wrap"}>
<h2 className={"rv"}>
{"Hiring services in detail"}
</h2>
</div>
<div className={"wrap svcs"}>
<article className={"svc rv"} id={"permanent-staffing"}>
<span className={"num"}>
{"01"}
</span>
<div>
<h2>
{"Permanent Staffing"}
</h2>
<p>
{"Long-term hires matched to the role and the team."}
</p>
</div>
<div>
<h3>
{"Suited for"}
</h3>
<ul className={"ticks"}>
<li>
{"Core roles you plan to keep"}
</li>
<li>
{"Screening and interview scheduling"}
</li>
<li>
{"Offer and onboarding support"}
</li>
</ul>
</div>
<Link className={"btn btn--ghost btn--sm"} href="/contact?service=permanent-staffing">
{"Inquire"}
</Link>
</article>
<article className={"svc rv"} id={"contract-staffing"}>
<span className={"num"}>
{"02"}
</span>
<div>
<h2>
{"Contract Staffing"}
</h2>
<p>
{"Skilled people for projects and peak periods."}
</p>
</div>
<div>
<h3>
{"Suited for"}
</h3>
<ul className={"ticks"}>
<li>
{"Projects with a set end date"}
</li>
<li>
{"Cover for busy periods or leave"}
</li>
<li>
{"Specialist skills for a short time"}
</li>
</ul>
</div>
<Link className={"btn btn--ghost btn--sm"} href="/contact?service=contract-staffing">
{"Inquire"}
</Link>
</article>
<article className={"svc rv"} id={"contract-to-hire"}>
<span className={"num"}>
{"03"}
</span>
<div>
<h2>
{"Contract-to-Hire"}
</h2>
<p>
{"Work together first, then decide on a permanent offer."}
</p>
</div>
<div>
<h3>
{"Suited for"}
</h3>
<ul className={"ticks"}>
<li>
{"Roles where fit matters most"}
</li>
<li>
{"A working trial before committing"}
</li>
<li>
{"A clear path to a permanent offer"}
</li>
</ul>
</div>
<Link className={"btn btn--ghost btn--sm"} href="/contact?service=contract-to-hire">
{"Inquire"}
</Link>
</article>
<article className={"svc rv"} id={"executive-search"}>
<span className={"num"}>
{"04"}
</span>
<div>
<h2>
{"Executive Search"}
</h2>
<p>
{"Focused search for leadership positions."}
</p>
</div>
<div>
<h3>
{"Suited for"}
</h3>
<ul className={"ticks"}>
<li>
{"Leadership and senior positions"}
</li>
<li>
{"Confidential searches"}
</li>
<li>
{"A focused shortlist"}
</li>
</ul>
</div>
<Link className={"btn btn--ghost btn--sm"} href="/contact?service=executive-search">
{"Inquire"}
</Link>
</article>
<article className={"svc rv"} id={"talent-acquisition-rpo"}>
<span className={"num"}>
{"05"}
</span>
<div>
<h2>
{"Talent Acquisition / RPO"}
</h2>
<p>
{"Run part or all of your hiring process with us."}
</p>
</div>
<div>
<h3>
{"Suited for"}
</h3>
<ul className={"ticks"}>
<li>
{"Teams hiring at volume"}
</li>
<li>
{"Hiring without a large internal team"}
</li>
<li>
{"One process across many roles"}
</li>
</ul>
</div>
<Link className={"btn btn--ghost btn--sm"} href="/contact?service=talent-acquisition-rpo">
{"Inquire"}
</Link>
</article>
<article className={"svc rv"} id={"career-consulting"}>
<span className={"num"}>
{"06"}
</span>
<div>
<h2>
{"Career Consulting"}
</h2>
<p>
{"Guidance on resumes, interviews and next moves."}
</p>
</div>
<div>
<h3>
{"Suited for"}
</h3>
<ul className={"ticks"}>
<li>
{"Resume feedback"}
</li>
<li>
{"Interview preparation"}
</li>
<li>
{"Planning your next move"}
</li>
</ul>
</div>
<Link className={"btn btn--ghost btn--sm"} href="/careers">
{"Find a role"}
</Link>
</article>
</div>
</section>
<section className={"band cta"}>
<div className={"wrap"}>
<h2 className={"big rv"}>
{"Not sure which service fits?"}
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
