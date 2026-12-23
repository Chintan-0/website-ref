import Link from "next/link";
import { asset } from "@/lib/site";
import { IndustryJobs } from "@/components/IndustryJobs";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Professional Services | Merit Group Inc.", "Finance, operations, engineering and business roles.", "/professional/");

export default function Page() {
  return (
    <PageShell page="professional">
<section className={"hero hero--ind"} style={{ "--c": "#F08A52" } as React.CSSProperties}>
<div className={"wrap hero__in"}>
{" "}
<div className={"hero__copy"}>
<p className={"eyebrow"}>
{"Professional Services"}
</p>
<h1>
{"People who keep business moving."}
</h1>
<p className={"lead"}>
{"Finance, operations, engineering and business roles. Permanent, contract and contract-to-hire."}
</p>
{" "}
<div className={"row"}>
<Link className={"btn"} href="/contact?industry=professional">
{"Hire talent "}
<svg width={16} height={16} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 4l4 4-4 4"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</Link>
<Link className={"hero__link"} href="/careers?industry=professional">
{"See open roles"}
</Link>
</div>
</div>
{" "}
<div className={"hero__media"}>
<img src={asset("/assets/img/photo-f189854780-960.webp")} alt={""} width={960} height={640} />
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
{"Finance and accounting"}
</b>
<small>
{"Financial Analyst, Accountant, Auditor"}
</small>
</li>
<li className={"rv"}>
<b>
{"Supply chain"}
</b>
<small>
{"Supply Chain Analyst, Procurement Specialist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Logistics"}
</b>
<small>
{"Logistics Coordinator, Inventory Analyst"}
</small>
</li>
<li className={"rv"}>
<b>
{"Mechanical engineering"}
</b>
<small>
{"Mechanical Engineer, Design Engineer"}
</small>
</li>
<li className={"rv"}>
<b>
{"Civil engineering"}
</b>
<small>
{"Civil Engineer, Structural Engineer"}
</small>
</li>
<li className={"rv"}>
<b>
{"Manufacturing"}
</b>
<small>
{"Production Engineer, Operations Manager"}
</small>
</li>
<li className={"rv"}>
<b>
{"Human resources"}
</b>
<small>
{"HR Generalist, Talent Acquisition Specialist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Sales and marketing"}
</b>
<small>
{"Business Development Executive, Marketing Analyst"}
</small>
</li>
<li className={"rv"}>
<b>
{"Administration"}
</b>
<small>
{"Administrative Assistant, Office Manager"}
</small>
</li>
<li className={"rv"}>
<b>
{"Business operations"}
</b>
<small>
{"Operations Analyst, Business Analyst"}
</small>
</li>
<li className={"rv"}>
<b>
{"Quality and compliance"}
</b>
<small>
{"Quality Analyst, Compliance Specialist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Banking and insurance"}
</b>
<small>
{"Risk Analyst, Credit Analyst"}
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
<IndustryJobs industry="professional" />
{" "}
<div className={"row"}>
<Link className={"btn"} href="/careers?industry=professional">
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
<Link href="/technology">
{"Information Technology "}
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
{"Hiring in Professional Services?"}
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
