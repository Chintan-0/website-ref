import Link from "next/link";
import { asset } from "@/lib/site";
import { IndustryJobs } from "@/components/IndustryJobs";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Biomedical & Life Sciences | Merit Group Inc.", "Laboratory, clinical and regulatory roles.", "/life-sciences/");

export default function Page() {
  return (
    <PageShell page="life-sciences">
<section className={"hero hero--ind"} style={{ "--c": "#0FA6A0" } as React.CSSProperties}>
<div className={"wrap hero__in"}>
{" "}
<div className={"hero__copy"}>
<p className={"eyebrow"}>
{"Biomedical & Life Sciences"}
</p>
<h1>
{"Specialists for science that matters."}
</h1>
<p className={"lead"}>
{"Laboratory, clinical and regulatory roles. Permanent, contract and contract-to-hire."}
</p>
{" "}
<div className={"row"}>
<Link className={"btn"} href="/contact?industry=lifescience">
{"Hire talent "}
<svg width={16} height={16} viewBox={"0 0 16 16"} aria-hidden={"true"}>
<path d={"M2 8h11M9 4l4 4-4 4"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.8"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
</Link>
<Link className={"hero__link"} href="/careers?industry=lifescience">
{"See open roles"}
</Link>
</div>
</div>
{" "}
<div className={"hero__media"}>
<img src={asset("/assets/img/photo-f147925165-960.webp")} alt={""} width={960} height={640} />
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
{"15 specializations."}
</h2>
{" "}
<ul className={"roles"}>
<li className={"rv"}>
<b>
{"Biomedical engineering"}
</b>
<small>
{"Biomedical Engineer"}
</small>
</li>
<li className={"rv"}>
<b>
{"Biotechnology"}
</b>
<small>
{"Biotechnologist, Research Associate"}
</small>
</li>
<li className={"rv"}>
<b>
{"Clinical research"}
</b>
<small>
{"Clinical Research Associate, Coordinator"}
</small>
</li>
<li className={"rv"}>
<b>
{"Pharmaceutical sciences"}
</b>
<small>
{"Pharmaceutical Scientist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Medical devices"}
</b>
<small>
{"Medical Device Engineer"}
</small>
</li>
<li className={"rv"}>
<b>
{"Bioinformatics"}
</b>
<small>
{"Bioinformatics Analyst"}
</small>
</li>
<li className={"rv"}>
<b>
{"Laboratory sciences"}
</b>
<small>
{"Laboratory Technician, Scientist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Regulatory affairs"}
</b>
<small>
{"Regulatory Affairs Specialist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Quality assurance"}
</b>
<small>
{"QA Specialist, QC Analyst"}
</small>
</li>
<li className={"rv"}>
<b>
{"Microbiology"}
</b>
<small>
{"Microbiologist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Biochemistry"}
</b>
<small>
{"Biochemist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Clinical data"}
</b>
<small>
{"Clinical Data Analyst"}
</small>
</li>
<li className={"rv"}>
<b>
{"Healthcare technology"}
</b>
<small>
{"Healthcare IT Specialist"}
</small>
</li>
<li className={"rv"}>
<b>
{"Validation"}
</b>
<small>
{"Validation Engineer"}
</small>
</li>
<li className={"rv"}>
<b>
{"Molecular biology"}
</b>
<small>
{"Molecular Biologist"}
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
<IndustryJobs industry="lifescience" />
{" "}
<div className={"row"}>
<Link className={"btn"} href="/careers?industry=lifescience">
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
<Link href="/agriculture">
{"Agriculture & Agritech "}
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
{"Hiring in Biomedical & Life Sciences?"}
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
