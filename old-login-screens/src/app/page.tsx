import Link from "next/link";
import { asset, INDUSTRIES } from "@/lib/site";
import { Select } from "@/components/Select";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Merit Group Inc. | Connecting talent, building opportunities", "Multi-industry staffing with a candidate portal and recruiter workspace.", "/");

export default function Page() {
  return (
    <PageShell page="index">
<section className={"corp"} aria-labelledby={"corp-h"}>
{" "}
<img className={"corp__bg"} src={asset("/assets/img/photo-f146465733.webp")} alt={""} fetchPriority={"high"} />
{" "}
<div className={"wrap corp__in"}>
{" "}
<p className={"corp__kicker"}>
{"Staffing & Workforce Solutions"}
</p>
{" "}
<h1 id={"corp-h"}>
{"Excellence across industries."}
</h1>
{" "}
<p className={"corp__lead"}>
{"Merit Group Inc. helps employers build strong teams and helps professionals take the next step in their careers."}
</p>
{" "}
<div className={"row"}>
<Link className={"btn"} href="/contact">
{"Hire talent "}
<svg width={16} height={16} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 4l4 4-4 4"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</Link>
<Link className={"btn btn--light corp__alt"} href="/careers">
{"Find jobs"}
</Link>
</div>
{" "}
<form className={"corp__search"} action={asset("/careers/")} method={"get"} role={"search"} aria-label={"Search jobs"}>
{" "}
<label>
<span>
{"Job title or skill"}
</span>
<input type={"search"} name={"q"} placeholder={"e.g. Data Engineer"} />
</label>
{" "}
<label>
<span>
{"Industry"}
</span>
<Select
  name="industry"
  label="Industry"
  options={[
    { value: "", label: "All industries" },
    ...INDUSTRIES.map((i) => ({ value: i.slug === "life-sciences" ? "lifescience" : i.slug, label: i.name })),
  ]}
/>
</label>
{" "}
<button className={"btn"} type={"submit"}>
{"Search jobs"}
</button>
{" "}
</form>
{" "}
</div>
{" "}
</section>
<nav className={"strip"} aria-label={"Industries"}>
<div className={"wrap"}>
<Link href="/technology" style={{ "--c": "#2F6BFF" } as React.CSSProperties}>
<b>
{"Information Technology"}
</b>
<small>
{"Software, data, cloud and security roles."}
</small>
</Link>
<Link href="/professional" style={{ "--c": "#F08A52" } as React.CSSProperties}>
<b>
{"Professional Services"}
</b>
<small>
{"Finance, operations, engineering and business roles."}
</small>
</Link>
<Link href="/agriculture" style={{ "--c": "#1FB67A" } as React.CSSProperties}>
<b>
{"Agriculture & Agritech"}
</b>
<small>
{"Agronomy, research and field technology roles."}
</small>
</Link>
<Link href="/life-sciences" style={{ "--c": "#0FA6A0" } as React.CSSProperties}>
<b>
{"Biomedical & Life Sciences"}
</b>
<small>
{"Laboratory, clinical and regulatory roles."}
</small>
</Link>
</div>
</nav>
<section className={"o2"} id={"about"} aria-labelledby={"about-h"}>
<div className={"wrap ab"}>
{" "}
<div className={"ab__copy rv"}>
{" "}
<p className={"eyebrow"}>
{"About Merit Group Inc."}
</p>
{" "}
<h2 id={"about-h"}>
{"Where talent meets opportunity."}
</h2>
{" "}
<p className={"lead"}>
{"Merit Group Inc. is a multi-industry staffing and workforce solutions company committed to bridging the gap between exceptional talent and evolving business needs."}
</p>
{" "}
<ul className={"ab__list"}>
<li>
<span className={"ab__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 16 16"} width={14} height={14}>
<path d={"m3 8.5 3.2 3L13 4.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
{"Industry-focused recruitment"}
</li>
<li>
<span className={"ab__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 16 16"} width={14} height={14}>
<path d={"m3 8.5 3.2 3L13 4.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
{"Strategic talent acquisition"}
</li>
<li>
<span className={"ab__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 16 16"} width={14} height={14}>
<path d={"m3 8.5 3.2 3L13 4.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
{"Personalized workforce solutions"}
</li>
<li>
<span className={"ab__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 16 16"} width={14} height={14}>
<path d={"m3 8.5 3.2 3L13 4.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
{"Professional collaboration"}
</li>
<li>
<span className={"ab__ic"} aria-hidden={"true"}>
<svg viewBox={"0 0 16 16"} width={14} height={14}>
<path d={"m3 8.5 3.2 3L13 4.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
{"Long-term relationships"}
</li>
</ul>
{" "}
<div className={"row"}>
<Link className={"btn"} href="/about">
{"About Merit Group"}
</Link>
<Link className={"btn btn--ghost"} href="/contact">
{"Talk to our team"}
</Link>
</div>
{" "}
</div>
{" "}
<div className={"ab__media rv"}>
{" "}
<div className={"ab__photo"}>
<img src={asset("/assets/img/about-team.webp")} alt={"A smiling team gathered around a laptop in a bright office"} width={1600} height={900} loading={"lazy"} />
</div>
{" "}
<dl className={"ab__facts"}>
<div>
<dt>
{"4"}
</dt>
<dd>
{"Industries served"}
</dd>
</div>
<div>
<dt>
{"10"}
</dt>
<dd>
{"Services offered"}
</dd>
</div>
</dl>
{" "}
</div>
{" "}
</div>
</section>
<section className={"slats o4"} id={"industries"}>
{" "}
<div className={"wrap"}>
<header className={"head rv"}>
<p className={"eyebrow"}>
{"Industries we serve"}
</p>
<h2>
{"Choose a field. Step inside."}
</h2>
</header>
</div>
{" "}
<div className={"wrap"}>
<div className={"slatrow"}>
<Link className={"slat"} href="/technology" style={{ "--c": "#315CFF" } as React.CSSProperties}>
{" "}
<img src={asset("/assets/img/photo-f102345379-960.webp")} alt={"A laptop screen showing lines of source code"} width={960} height={640} loading={"lazy"} />
{" "}
<span className={"slat__n"}>
{"01"}
</span>
{" "}
<span className={"slat__v"}>
{"Technology"}
</span>
{" "}
<span className={"slat__in"}>
<b>
{"Information Technology"}
</b>
<em>
{"Building what comes next."}
</em>
<span className={"slat__go"}>
{"Explore technology talent"}
<svg className={"arr"} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</span>
{" "}
</Link>
<Link className={"slat"} href="/professional" style={{ "--c": "#FF8752" } as React.CSSProperties}>
{" "}
<img src={asset("/assets/img/photo-f189854780-960.webp")} alt={"Two engineers in safety vests walking through a large steel-framed building"} width={960} height={640} loading={"lazy"} />
{" "}
<span className={"slat__n"}>
{"02"}
</span>
{" "}
<span className={"slat__v"}>
{"Professional"}
</span>
{" "}
<span className={"slat__in"}>
<b>
{"Non-IT & Professional Services"}
</b>
<em>
{"Powering the people behind business."}
</em>
<span className={"slat__go"}>
{"Explore professional talent"}
<svg className={"arr"} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</span>
{" "}
</Link>
<Link className={"slat"} href="/agriculture" style={{ "--c": "#19A878" } as React.CSSProperties}>
{" "}
<img src={asset("/assets/img/photo-f197661-960.webp")} alt={"A crop scientist in a green field writing notes on a clipboard"} width={960} height={640} loading={"lazy"} />
{" "}
<span className={"slat__n"}>
{"03"}
</span>
{" "}
<span className={"slat__v"}>
{"Agriculture"}
</span>
{" "}
<span className={"slat__in"}>
<b>
{"Agriculture & Agritech"}
</b>
<em>
{"Growing ideas. Cultivating the future."}
</em>
<span className={"slat__go"}>
{"Explore agricultural talent"}
<svg className={"arr"} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</span>
{" "}
</Link>
<Link className={"slat"} href="/life-sciences" style={{ "--c": "#31C8C4" } as React.CSSProperties}>
{" "}
<img src={asset("/assets/img/photo-f147925165-960.webp")} alt={"A bright laboratory where technicians work at analyser instruments"} width={960} height={640} loading={"lazy"} />
{" "}
<span className={"slat__n"}>
{"04"}
</span>
{" "}
<span className={"slat__v"}>
{"Biomedical"}
</span>
{" "}
<span className={"slat__in"}>
<b>
{"Biomedical & Life Sciences"}
</b>
<em>
{"Connecting talent. Advancing science."}
</em>
<span className={"slat__go"}>
{"Explore life sciences talent"}
<svg className={"arr"} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 3.5 13.5 8 9 12.5"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</span>
</span>
{" "}
</Link>
</div>
</div>
{" "}
</section>
<section className={"o1"} id={"services"} aria-labelledby={"services-h"}>
{" "}
<div className={"wrap"}>
{" "}
<div className={"sv__head rv"}>
<div>
<p className={"eyebrow"}>
{"Our services"}
</p>
<h2 id={"services-h"}>
{"Ten services for employers and candidates."}
</h2>
</div>
<Link className={"btn btn--ghost"} href="/services">
{"All service details"}
</Link>
</div>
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
{" "}
<p className={"eyebrow rv"}>
{"How it works"}
</p>
{" "}
<h2 className={"rv"}>
{"Your recruitment journey. One portal."}
</h2>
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
<section className={"band cta"}>
<div className={"wrap"}>
<h2 className={"big rv"}>
{"One platform. Smarter recruitment. "}
<em>
{"Better connections."}
</em>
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
<section className={"band band--paper"} id={"hire"}>
<div className={"wrap"}>
{" "}
<p className={"eyebrow rv"}>
{"Contact"}
</p>
{" "}
<h2 className={"rv"}>
{"Tell us who you need."}
</h2>
{" "}
<div className={"contactgrid"}>
{" "}
<EnquiryForm />
{" "}
<aside className={"panel"}>
{" "}
<h2>
{"Reach us"}
</h2>
{" "}
<dl className={"reach"}>
<dt>
{"Email"}
</dt>
<dd>
{"[company email]"}
</dd>
<dt>
{"Phone"}
</dt>
<dd>
{"[phone number]"}
</dd>
<dt>
{"Office"}
</dt>
<dd>
{"[office address]"}
</dd>
</dl>
{" "}
<h2>
{"Looking for work?"}
</h2>
{" "}
<p className={"muted"}>
{"Apply to a role and follow it in the candidate portal."}
</p>
{" "}
<div className={"row"}>
<Link className={"btn btn--ghost"} href="/careers">
{"Browse careers"}
</Link>
</div>
{" "}
</aside>
{" "}
</div>
{" "}
</div>
</section>
    </PageShell>
  );
}
