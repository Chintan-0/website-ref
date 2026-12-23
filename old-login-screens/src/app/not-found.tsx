import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Page not found | Merit Group Inc.", "This page could not be found.", "/404/");

export default function Page() {
  return (
    <PageShell page="404">
<section className={"pagehead"}>
<div className={"wrap"}>
<p className={"eyebrow eyebrow--teal"}>
{"Error 404"}
</p>
<h1>
{"Page not found"}
</h1>
<p className={"lead"}>
{"The link may be old, or the address was typed wrongly."}
</p>
</div>
</section>
<section className={"band"}>
<div className={"wrap nf"}>
<h2>
{"Where would you like to go?"}
</h2>
<p>
<Link className={"btn"} href="/">
{"Go to the home page"}
</Link>
{" "}
<Link className={"btn"} href="/careers">
{"Find a role"}
</Link>
{" "}
<Link className={"btn"} href="/contact">
{"Hire talent"}
</Link>
</p>
</div>
</section>
    </PageShell>
  );
}
