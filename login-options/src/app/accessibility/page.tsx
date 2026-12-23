import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Accessibility | Merit Group Inc.", "Accessibility statement.", "/accessibility/");

export default function Page() {
  return (
    <PageShell page="accessibility">
<section className={"pagehead"}>
<div className={"wrap"}>
<p className={"eyebrow eyebrow--teal"}>
{"Legal"}
</p>
<h1>
{"Accessibility"}
</h1>
<p className={"lead"}>
{"We want everyone to be able to use this site."}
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
{"What we aim for"}
</h2>
<p>
{"We aim to meet WCAG 2.1 level AA: keyboard access, readable contrast, labelled form fields and layouts that work on small screens. The site has not had a formal audit."}
</p>
<h2>
{"Tell us about a problem"}
</h2>
<p>
{"If something does not work for you, contact [company email] and describe the page and the problem."}
</p>
</div>
</section>
    </PageShell>
  );
}
