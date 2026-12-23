import Link from "next/link";
import { asset } from "@/lib/site";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Industries | Merit Group Inc.", "The four industries we recruit for.", "/industries/");

export default function Page() {
  return (
    <PageShell page="industries">
<section className={"pagehead"}>
<div className={"wrap"}>
<p className={"eyebrow eyebrow--teal"}>
{"Industries"}
</p>
<h1>
{"Four industries. One connected partner."}
</h1>
<p className={"lead"}>
{"Choose an industry to see the roles we recruit for and the current sample openings."}
</p>
</div>
</section>
<section className={"slats o4"} id={"industries"}>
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
<section className={"band cta"}>
<div className={"wrap"}>
<h2 className={"big rv"}>
{"Hiring in one of these fields?"}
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
