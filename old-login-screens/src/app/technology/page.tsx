import Link from "next/link";
import { asset } from "@/lib/site";
import { IndustryJobs } from "@/components/IndustryJobs";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Information Technology | Merit Group Inc.", "Software, data, cloud and security roles.", "/technology/");

export default function Page() {
  return (
    <PageShell page="technology">
<section className={"hero hero--ind"} style={{ "--c": "#2F6BFF" } as React.CSSProperties}>
<div className={"wrap hero__in"}>
{" "}
<div className={"hero__copy"}>
<p className={"eyebrow"}>
{"Information Technology"}
</p>
<h1>
{"Technology talent, from support to leadership."}
</h1>
<p className={"lead"}>
{"Software, data, cloud and security roles. Permanent, contract and contract-to-hire."}
</p>
{" "}
<div className={"row"}>
<Link className={"btn"} href="/contact?industry=technology">
{"Hire talent "}
<svg width={16} height={16} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 4l4 4-4 4"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</Link>
<Link className={"hero__link"} href="/careers?industry=technology">
{"See open roles"}
</Link>
</div>
</div>
{" "}
<div className={"hero__media"}>
<img src={asset("/assets/img/photo-f102345379-960.webp")} alt={""} width={960} height={640} />
</div>
{" "}
</div>
</section>
<section className={"band"}>
<div className={"wrap"}>
{" "}
<p className={"eyebrow rv"}>
{"Roles we recruit for"}
</p>
{" "}
<h2 className={"rv"}>
{"12 specializations."}
</h2>
{" "}
<ul className={"roles"}>
<li className={"rv"}>
<b>
{"Software development"}
</b>
<small>
{"Java, Python, .NET, Full Stack Developer"}
</small>
</li>
<li className={"rv"}>
<b>
{"AI and ML"}
</b>
<small>
{"AI Engineer, ML Engineer, NLP Engineer"}
</small>
</li>
<li className={"rv"}>
<b>
{"Data and analytics"}
</b>
<small>
{"Data Analyst, Data Scientist, Data Engineer"}
</small>
</li>
<li className={"rv"}>
<b>
{"Cloud"}
</b>
<small>
{"AWS, Azure, GCP Engineer"}
</small>
</li>
<li className={"rv"}>
<b>
{"Cybersecurity"}
</b>
<small>
{"SOC Analyst, Security Engineer"}
</small>
</li>
<li className={"rv"}>
<b>
{"DevOps"}
</b>
<small>
{"DevOps Engineer, SRE"}
</small>
</li>
<li className={"rv"}>
<b>
{"Quality assurance"}
</b>
<small>
{"QA Analyst, Automation Tester, SDET"}
</small>
</li>
<li className={"rv"}>
<b>
{"Enterprise applications"}
</b>
<small>
{"SAP, Salesforce, ServiceNow"}
</small>
</li>
<li className={"rv"}>
<b>
{"Web and mobile"}
</b>
<small>
{"React, Angular, Android, iOS Developer"}
</small>
</li>
<li className={"rv"}>
<b>
{"Infrastructure"}
</b>
<small>
{"Network Engineer, System Administrator"}
</small>
</li>
<li className={"rv"}>
<b>
{"Business technology"}
</b>
<small>
{"Business Analyst, Product Manager"}
</small>
</li>
<li className={"rv"}>
<b>
{"Project management"}
</b>
<small>
{"Scrum Master, Project Manager"}
</small>
</li>
</ul>
{" "}
</div>
</section>
<section className={"band band--paper"}>
<div className={"wrap"}>
{" "}
<p className={"eyebrow rv"}>
{"Sample openings"}
</p>
{" "}
<h2 className={"rv"}>
{"Roles in this industry."}
</h2>
{" "}
<p className={"muted"}>
{"Sample vacancies for the demo. They are not confirmed openings."}
</p>
{" "}
<IndustryJobs industry="technology" />
{" "}
<div className={"row"}>
<Link className={"btn"} href="/careers?industry=technology">
{"Search and apply "}
<svg width={16} height={16} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 4l4 4-4 4"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</Link>
</div>
{" "}
</div>
</section>
<section className={"band"}>
<div className={"wrap"}>
{" "}
<p className={"eyebrow rv"}>
{"Other industries"}
</p>
{" "}
<div className={"others"}>
<Link href="/professional">
{"Professional Services "}
<svg width={16} height={16} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 4l4 4-4 4"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</Link>
<Link href="/agriculture">
{"Agriculture & Agritech "}
<svg width={16} height={16} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 4l4 4-4 4"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</Link>
<Link href="/life-sciences">
{"Biomedical & Life Sciences "}
<svg width={16} height={16} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 4l4 4-4 4"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</Link>
</div>
{" "}
</div>
</section>
<section className={"band cta"}>
<div className={"wrap"}>
<h2 className={"big rv"}>
{"Hiring in Information Technology?"}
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
