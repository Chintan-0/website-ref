import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("FAQ | Merit Group Inc.", "Questions from candidates and employers.", "/faq/");

export default function Page() {
  return (
    <PageShell page="faq">
<section className={"pagehead"}>
<div className={"wrap"}>
<p className={"eyebrow eyebrow--teal"}>
{"Help"}
</p>
<h1>
{"Frequently asked questions."}
</h1>
<p className={"lead"}>
{"Answers for candidates and employers."}
</p>
</div>
</section>
<section className={"band"}>
<div className={"wrap doc"}>
<h2>
{"For candidates"}
</h2>
<details>
<summary>
{"How do I apply?"}
</summary>
<p>
{"Open a role on the Careers page, choose Apply now, and add your name, email and resume."}
</p>
</details>
<details>
<summary>
{"How do I follow my application?"}
</summary>
<p>
{"The candidate portal shows your current step, interview details, offer letter and messages."}
</p>
</details>
<details>
<summary>
{"Which file types can I upload?"}
</summary>
<p>
{"PDF, DOC or DOCX, up to 5 MB."}
</p>
</details>
<details>
<summary>
{"Are the listed jobs real openings?"}
</summary>
<p>
{"Not in this review build. They are sample vacancies that show how searching and applying work."}
</p>
</details>
<h2>
{"For employers"}
</h2>
<details>
<summary>
{"How do I request talent?"}
</summary>
<p>
{"Send the roles you are hiring for through the contact page."}
</p>
</details>
<details>
<summary>
{"What hiring types do you support?"}
</summary>
<p>
{"Permanent, contract, contract-to-hire, executive search and recruitment process outsourcing."}
</p>
</details>
<details>
<summary>
{"Which industries do you cover?"}
</summary>
<p>
{"Information Technology, Professional Services, Agriculture and Agritech, and Biomedical and Life Sciences."}
</p>
</details>
</div>
</section>
<section className={"band cta"}>
<div className={"wrap"}>
<h2 className={"big rv"}>
{"Still have a question?"}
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
