/* What the profile form asks for. Edit this list to add, remove or reorder questions;
   the form draws itself from it. A backend can use the same names as its fields. */
import { INDUSTRIES } from "./site";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "url" | "date" | "number" | "textarea" | "select" | "checks" | "radio" | "tags" | "file" | "consent" | "group";
  required?: boolean;
  wide?: boolean;
  placeholder?: string;
  hint?: string;
  autoComplete?: string;
  options?: string[];
  /** for `group`: the fields of one entry, and what one entry is called */
  fields?: Field[];
  item?: string;
};
export type Step = { id: string; title: string; intro: string; fields: Field[] };

const industry = INDUSTRIES.map((i) => i.name);
const years = ["Less than 1 year", "1 to 3 years", "3 to 5 years", "5 to 10 years", "More than 10 years"];
const jobTypes = ["Permanent", "Contract", "Contract-to-hire"];
const workModes = ["On-site", "Hybrid", "Remote"];

export const CANDIDATE: Step[] = [
  {
    id: "about", title: "About you", intro: "How recruiters can reach you.",
    fields: [
      { name: "firstName", label: "First name", required: true, autoComplete: "given-name" },
      { name: "lastName", label: "Last name", required: true, autoComplete: "family-name" },
      { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email" },
      { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
      { name: "city", label: "City", required: true, autoComplete: "address-level2" },
      { name: "state", label: "State", required: true, autoComplete: "address-level1" },
      { name: "linkedin", label: "LinkedIn URL", type: "url", placeholder: "https://www.linkedin.com/in/you" },
      { name: "portfolio", label: "Website or portfolio", type: "url", placeholder: "https://" },
    ],
  },
  {
    id: "work", title: "Experience", intro: "The role you want and where you have worked.",
    fields: [
      { name: "targetRole", label: "Target role", required: true, placeholder: "Data Engineer" },
      { name: "industry", label: "Industry", type: "select", required: true, options: industry },
      { name: "years", label: "Total experience", type: "select", required: true, options: years },
      { name: "headline", label: "Current job title", autoComplete: "organization-title" },
      { name: "summary", label: "Short summary", type: "textarea", wide: true, hint: "Two or three sentences about your strengths." },
      {
        name: "jobs", label: "Work history", type: "group", item: "position", wide: true,
        fields: [
          { name: "title", label: "Job title" },
          { name: "company", label: "Company" },
          { name: "from", label: "Start date", type: "date" },
          { name: "to", label: "End date", type: "date", hint: "Leave empty if you work there now." },
          { name: "duties", label: "What you did", type: "textarea", wide: true },
        ],
      },
    ],
  },
  {
    id: "skills", title: "Education and skills", intro: "What you know and where you learned it.",
    fields: [
      {
        name: "education", label: "Education", type: "group", item: "qualification", wide: true,
        fields: [
          { name: "school", label: "School or university" },
          { name: "degree", label: "Degree or course" },
          { name: "field", label: "Field of study" },
          { name: "year", label: "Year completed", type: "number" },
        ],
      },
      { name: "skills", label: "Skills", type: "tags", required: true, wide: true, hint: "Type a skill and press Enter." },
      { name: "certificates", label: "Certifications", type: "tags", wide: true, hint: "Type a certificate and press Enter." },
      { name: "languages", label: "Languages", type: "tags", wide: true, hint: "Type a language and press Enter." },
    ],
  },
  {
    id: "preferences", title: "Preferences", intro: "The kind of work that suits you.",
    fields: [
      { name: "jobTypes", label: "Job type", type: "checks", options: jobTypes },
      { name: "workModes", label: "Work mode", type: "checks", options: workModes },
      { name: "authorized", label: "Are you authorized to work in the US?", type: "radio", required: true, options: ["Yes", "No"] },
      { name: "sponsorship", label: "Will you need visa sponsorship?", type: "radio", required: true, options: ["Yes", "No"] },
      { name: "relocate", label: "Open to relocation?", type: "radio", options: ["Yes", "No"] },
      { name: "available", label: "Available from", type: "date" },
      { name: "locations", label: "Preferred locations", type: "tags", wide: true, hint: "Type a city and press Enter." },
      { name: "salary", label: "Expected pay (optional)", placeholder: "For example $90,000 a year" },
    ],
  },
  {
    id: "documents", title: "Resume", intro: "Add your documents and confirm.",
    fields: [
      { name: "resume", label: "Resume", type: "file", required: true, wide: true, hint: "PDF, DOC or DOCX, up to 5 MB." },
      { name: "cover", label: "Cover letter (optional)", type: "file", wide: true, hint: "PDF, DOC or DOCX, up to 5 MB." },
      { name: "consent", label: "I agree that Merit Group may store these details and contact me about roles.", type: "consent", required: true, wide: true },
    ],
  },
];

export const EMPLOYER: Step[] = [
  {
    id: "company", title: "Company", intro: "Who is hiring.",
    fields: [
      { name: "company", label: "Company name", required: true, autoComplete: "organization" },
      { name: "website", label: "Website", type: "url", placeholder: "https://" },
      { name: "industry", label: "Industry", type: "select", required: true, options: industry },
      { name: "size", label: "Company size", type: "select", options: ["1 to 10 people", "11 to 50 people", "51 to 200 people", "201 to 1,000 people", "More than 1,000 people"] },
      { name: "city", label: "City", autoComplete: "address-level2" },
      { name: "state", label: "State", autoComplete: "address-level1" },
    ],
  },
  {
    id: "contact", title: "Your details", intro: "Who we should talk to.",
    fields: [
      { name: "firstName", label: "First name", required: true, autoComplete: "given-name" },
      { name: "lastName", label: "Last name", required: true, autoComplete: "family-name" },
      { name: "jobTitle", label: "Your job title", autoComplete: "organization-title" },
      { name: "email", label: "Business email", type: "email", required: true, autoComplete: "email" },
      { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
    ],
  },
  {
    id: "need", title: "Hiring needs", intro: "The first role you want filled.",
    fields: [
      { name: "role", label: "Role title", required: true },
      { name: "employment", label: "Employment type", type: "select", required: true, options: jobTypes },
      { name: "openings", label: "Number of openings", type: "number" },
      { name: "experience", label: "Experience needed", type: "select", options: years },
      { name: "workMode", label: "Work mode", type: "select", options: workModes },
      { name: "location", label: "Job location" },
      { name: "start", label: "Target start date", type: "date" },
      { name: "description", label: "Job description", type: "textarea", required: true, wide: true },
      { name: "requirements", label: "Requirements", type: "textarea", wide: true },
      { name: "consent", label: "I agree that Merit Group may store these details and contact me about hiring.", type: "consent", required: true, wide: true },
    ],
  },
];
