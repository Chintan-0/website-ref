import Link from "next/link";
import { asset } from "@/lib/site";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("About | Merit Group Inc.", "A multi-industry staffing partner.", "/about/");

export default function Page() {
  return (
    <PageShell page="about">
<section className={"pagehead"}>
<div className={"wrap"}>
<p className={"eyebrow eyebrow--teal"}>
{"About Merit Group"}
</p>
<h1>
{"The right connection can change everything."}
</h1>
<p className={"lead"}>
{"Merit Group Inc. is a multi-industry staffing partner for technology, professional services, agriculture and life sciences."}
</p>
</div>
</section>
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
<Link className={"btn"} href="/industries">
{"See our industries"}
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
<section className={"band band--navy"}>
<div className={"wrap"}>
{" "}
<p className={"eyebrow eyebrow--teal rv"}>
{"What we value"}
</p>
{" "}
<h2 className={"rv"}>
{"How we work with people."}
</h2>
{" "}
<div className={"cols3"}>
<article className={"glass rv"}>
<h3>
{"Industry-focused"}
</h3>
<p>
{"Recruitment organized around four industries."}
</p>
</article>
<article className={"glass rv"}>
<h3>
{"People-first"}
</h3>
<p>
{"Stronger teams and meaningful career growth."}
</p>
</article>
<article className={"glass rv"}>
<h3>
{"Transparent"}
</h3>
<p>
{"Integrity and accountability in every step."}
</p>
</article>
</div>
{" "}
</div>
</section>
<section className={"band cta"}>
<div className={"wrap"}>
<h2 className={"big rv"}>
{"Build your team with us."}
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
