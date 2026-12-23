import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Contact | Merit Group Inc.", "Tell us who you need.", "/contact/");

export default function Page() {
  return (
    <PageShell page="contact">
<section className={"pagehead"}>
<div className={"wrap"}>
<p className={"eyebrow eyebrow--teal"}>
{"Contact"}
</p>
<h1>
{"Tell us who you need."}
</h1>
<p className={"lead"}>
{"Share the role and we will take it from there. This form is a demo: nothing is sent."}
</p>
</div>
</section>
<section className={"band band--paper"}>
<div className={"wrap contactgrid"}>
{" "}
<EnquiryForm />
{" "}
<aside className={"panel"}>
{" "}
<h2>
{"Reach us"}
</h2>
{" "}
<dl className={"reach"}>
<dt>
{"Email"}
</dt>
<dd>
{"[company email]"}
</dd>
<dt>
{"Phone"}
</dt>
<dd>
{"[phone number]"}
</dd>
<dt>
{"Office"}
</dt>
<dd>
{"[office address]"}
</dd>
</dl>
{" "}
<h2>
{"Looking for work?"}
</h2>
{" "}
<p className={"muted"}>
{"Apply to a role and follow it in the candidate portal."}
</p>
{" "}
<div className={"row"}>
<Link className={"btn btn--ghost"} href="/careers">
{"Browse careers"}
</Link>
</div>
{" "}
</aside>
{" "}
</div>
</section>
    </PageShell>
  );
}
