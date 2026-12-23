import Link from "next/link";
import { asset } from "@/lib/site";
import { IndustryJobs } from "@/components/IndustryJobs";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Agriculture & Agritech | Merit Group Inc.", "Agronomy, research and field technology roles.", "/agriculture/");

export default function Page() {
  return (
    <PageShell page="agriculture">
<section className={"hero hero--ind"} style={{ "--c": "#1FB67A" } as React.CSSProperties}>
<div className={"wrap hero__in"}>
{" "}
<div className={"hero__copy"}>
<p className={"eyebrow"}>
{"Agriculture & Agritech"}
</p>
<h1>
{"Talent for the field, the lab and the farm."}
</h1>
<p className={"lead"}>
{"Agronomy, research and field technology roles. Permanent, contract and contract-to-hire."}
</p>
{" "}
<div className={"row"}>
<Link className={"btn"} href="/contact?industry=agriculture">
{"Hire talent "}
<svg width={16} height={16} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 4l4 4-4 4"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</Link>
<Link className={"hero__link"} href="/careers?industry=agriculture">
{"See open roles"}
</Link>
</div>
</div>
{" "}
<div className={"hero__media"}>
<img src={asset("/assets/img/photo-f197661-960.webp")} alt={""} width={960} height={640} />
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
{"14 specializations."}
</h2>
{" "}
<ul className={"roles"}>
<li className={"rv"}>
<b>
{"Agricultural science"}
</b>
<small>
{"Agricultural Scientist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Agronomy"}
</b>
<small>
{"Agronomist, Crop Specialist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Engineering"}
</b>
<small>
{"Agricultural Engineer"}
</small>
</li>
<li className={"rv"}>
<b>
{"Food science"}
</b>
<small>
{"Food Scientist, Food Technologist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Agribusiness"}
</b>
<small>
{"Agribusiness Analyst, Business Manager"}
</small>
</li>
<li className={"rv"}>
<b>
{"Soil science"}
</b>
<small>
{"Soil Scientist, Soil Technician"}
</small>
</li>
<li className={"rv"}>
<b>
{"Plant science"}
</b>
<small>
{"Plant Scientist, Plant Breeder"}
</small>
</li>
<li className={"rv"}>
<b>
{"Research"}
</b>
<small>
{"Research Associate"}
</small>
</li>
<li className={"rv"}>
<b>
{"Precision agriculture"}
</b>
<small>
{"Agritech Specialist, GIS Analyst"}
</small>
</li>
<li className={"rv"}>
<b>
{"Sustainability"}
</b>
<small>
{"Sustainability Analyst"}
</small>
</li>
<li className={"rv"}>
<b>
{"Food safety"}
</b>
<small>
{"Food Safety Specialist, Quality Inspector"}
</small>
</li>
<li className={"rv"}>
<b>
{"Operations"}
</b>
<small>
{"Farm Manager, Operations Coordinator"}
</small>
</li>
<li className={"rv"}>
<b>
{"Horticulture"}
</b>
<small>
{"Horticulturist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Supply chain"}
</b>
<small>
{"Agricultural Supply Chain Analyst"}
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
<IndustryJobs industry="agriculture" />
{" "}
<div className={"row"}>
<Link className={"btn"} href="/careers?industry=agriculture">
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
<Link href="/professional">
{"Professional Services "}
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
{"Hiring in Agriculture & Agritech?"}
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
