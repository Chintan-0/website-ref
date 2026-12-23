"use client";

import { useEffect, useState } from "react";
import { Arrow } from "./Arrow";
import { Select } from "./Select";

const INDUSTRY = [
  { value: "technology", label: "Information Technology" },
  { value: "professional", label: "Professional Services" },
  { value: "agriculture", label: "Agriculture & Agritech" },
  { value: "lifescience", label: "Biomedical & Life Sciences" },
];
const SERVICE = [
  { value: "permanent-staffing", label: "Permanent Staffing" },
  { value: "contract-staffing", label: "Contract Staffing" },
  { value: "contract-to-hire", label: "Contract-to-Hire" },
  { value: "executive-search", label: "Executive Search" },
  { value: "talent-acquisition-rpo", label: "Talent Acquisition / RPO" },
];

/* Demo form: it checks the fields and sends nothing. Connect it to a form service or API before launch. */
export function EnquiryForm() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const [industry, setIndustry] = useState(INDUSTRY[0].value);
  const [service, setService] = useState(SERVICE[0].value);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wanted = (key: string, list: typeof INDUSTRY) => list.find((o) => o.value === params.get(key))?.value;
    // the address is only known in the browser, after the static page has loaded
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIndustry((v) => wanted("industry", INDUSTRY) ?? v);
    setService((v) => wanted("service", SERVICE) ?? v);
  }, []);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = new FormData(e.currentTarget);
    const text = (name: string) => String(values.get(name) ?? "").trim();
    const message = !text("name") ? "Enter your name."
      : !/^\S+@\S+\.\S+$/.test(text("email")) ? "Enter a valid email address."
      : !text("message") ? "Tell us which roles you are hiring for."
      : "";
    setError(message);
    setSent(!message);
    if (!message) {
      e.currentTarget.reset();
      setIndustry(INDUSTRY[0].value);
      setService(SERVICE[0].value);
    }
  }

  return (
    <form method="post" className="panel" id="enquiry" noValidate onSubmit={submit}>
      <div className="f2">
        <label>Your name<input name="name" autoComplete="name" /></label>
        <label>Company<input name="company" autoComplete="organization" /></label>
      </div>
      <div className="f2">
        <label>Work email<input name="email" type="email" autoComplete="email" /></label>
        <label>Industry<Select name="industry" label="Industry" options={INDUSTRY} value={industry} onChange={setIndustry} /></label>
      </div>
      <label>Service<Select name="service" label="Service" options={SERVICE} value={service} onChange={setService} /></label>
      <label>Roles you are hiring for<textarea name="message" rows={4} /></label>
      <p className="err" role="alert">{error}</p>
      <button className="btn" type="submit">Send inquiry <Arrow /></button>
      <p className="done-note" id="sent" role="status" hidden={!sent}>
        Thank you. In the live site your inquiry would reach our team. This demo sends nothing.
      </p>
    </form>
  );
}
