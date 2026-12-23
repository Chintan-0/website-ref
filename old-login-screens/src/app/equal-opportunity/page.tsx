import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Equal Opportunity | Merit Group Inc.", "Equal employment opportunity statement.", "/equal-opportunity/");

export default function Page() {
  return (
    <PageShell page="equal-opportunity">
<section className={"pagehead"}>
<div className={"wrap"}>
<p className={"eyebrow eyebrow--teal"}>
{"Legal"}
</p>
<h1>
{"Equal Employment Opportunity"}
</h1>
<p className={"lead"}>
{"Our commitment to fair hiring."}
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
{"Statement"}
</h2>
<p>
{"Merit Group Inc. is an equal opportunity employer. All qualified applicants are considered without regard to race, color, religion, sex (including pregnancy, sexual orientation and gender identity), national origin, age, disability, genetic information, veteran status or any other characteristic protected by law."}
</p>
<h2>
{"Accommodations"}
</h2>
<p>
{"If you need a reasonable accommodation to apply or interview, contact [company email] or [phone number]."}
</p>
</div>
</section>
    </PageShell>
  );
}
