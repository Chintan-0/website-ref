import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Privacy Policy | Merit Group Inc.", "Privacy policy draft.", "/privacy/");

export default function Page() {
  return (
    <PageShell page="privacy">
<section className={"pagehead"}>
<div className={"wrap"}>
<p className={"eyebrow eyebrow--teal"}>
{"Legal"}
</p>
<h1>
{"Privacy Policy"}
</h1>
<p className={"lead"}>
{"What happens to information you enter on this site."}
</p>
</div>
</section>
<section className={"band"}>
<div className={"wrap doc"}>
<p className={"draft"}>
<b>
{"Draft for legal review."}
</b>
{" This wording is a starting point and is not a final policy. Merit Group should have it reviewed before launch."}
</p>
<h2>
{"This review build"}
</h2>
<p>
{"Applications, job changes and saved jobs are kept in your own browser. They are not sent to Merit Group or stored on a server. Resume files are not read or uploaded."}
</p>
<h2>
{"Third parties"}
</h2>
<p>
{"Fonts are loaded from Google Fonts, so your browser contacts Google when a page loads. The hosting provider keeps standard server logs."}
</p>
<h2>
{"The live site"}
</h2>
<p>
{"Before launch this policy must say what is collected, why, how long it is kept, who it is shared with, and how to ask for access or deletion, including rights under applicable US state privacy laws."}
</p>
<h2>
{"Contact"}
</h2>
<p>
{"Questions about privacy: [company email]."}
</p>
</div>
</section>
    </PageShell>
  );
}
