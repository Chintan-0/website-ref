import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Security | Merit Group Inc.", "Planned technology and security layers.", "/security/");

export default function Page() {
  return (
    <PageShell page="security">
<section className={"pagehead"}>
<div className={"wrap"}>
<p className={"eyebrow eyebrow--teal"}>
{"Technology and security"}
</p>
<h1>
{"Secure. Reliable. Built to scale."}
</h1>
<p className={"lead"}>
{"These are the layers planned for the live platform. They are not part of this review build."}
</p>
</div>
</section>
<section className={"band band--deep"}>
<div className={"wrap split split--sec"}>
{" "}
<ul className={"layers"}>
<li className={"glass rv"} style={{ "--d": "0" } as React.CSSProperties}>
<b>
{"Secure cloud hosting"}
</b>
<small>
{"Encrypted connections and managed infrastructure."}
</small>
</li>
<li className={"glass rv"} style={{ "--d": "1" } as React.CSSProperties}>
<b>
{"Database infrastructure"}
</b>
<small>
{"Structured candidate and job records."}
</small>
</li>
<li className={"glass rv"} style={{ "--d": "2" } as React.CSSProperties}>
<b>
{"Website security"}
</b>
<small>
{"Protection for forms, uploads and accounts."}
</small>
</li>
<li className={"glass rv"} style={{ "--d": "3" } as React.CSSProperties}>
<b>
{"Data protection"}
</b>
<small>
{"Access limited by role."}
</small>
</li>
<li className={"glass rv"} style={{ "--d": "4" } as React.CSSProperties}>
<b>
{"Monitoring & backups"}
</b>
<small>
{"Health checks and regular restore points."}
</small>
</li>
</ul>
{" "}
<div className={"shield rv"} aria-hidden={"true"}>
<i />
<i />
<i />
{" "}
<svg viewBox={"0 0 200 240"}>
<path d={"M100 8 184 40v78c0 54-36 90-84 114C52 208 16 172 16 118V40z"} fill={"rgba(47,107,255,.18)"} stroke={"#19D3C5"} strokeWidth={"3"} />
<path className={"tick"} d={"m66 122 24 24 46-54"} fill={"none"} stroke={"#fff"} strokeWidth={"10"} strokeLinecap={"round"} strokeLinejoin={"round"} />
</svg>
{" "}
</div>
{" "}
</div>
</section>
<section className={"band cta"}>
<div className={"wrap"}>
<h2 className={"big rv"}>
{"Questions about your data?"}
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
