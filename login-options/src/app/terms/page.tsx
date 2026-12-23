import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Terms of Use | Merit Group Inc.", "Terms of use draft.", "/terms/");

export default function Page() {
  return (
    <PageShell page="terms">
<section className={"pagehead"}>
<div className={"wrap"}>
<p className={"eyebrow eyebrow--teal"}>
{"Legal"}
</p>
<h1>
{"Terms of Use"}
</h1>
<p className={"lead"}>
{"The terms for using this website."}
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
{"Use of the site"}
</h2>
<p>
{"Use the site lawfully and do not interfere with its operation or try to access data that is not yours."}
</p>
<h2>
{"Job information"}
</h2>
<p>
{"Vacancies shown in this review build are samples. Listing a role does not promise an interview, an offer or employment."}
</p>
<h2>
{"Content"}
</h2>
<p>
{"Text, logo and design belong to Merit Group Inc. Photographs are used under the licenses listed on the photo credits page."}
</p>
<h2>
{"Changes"}
</h2>
<p>
{"These terms may be updated. The version on this page applies."}
</p>
</div>
</section>
    </PageShell>
  );
}
