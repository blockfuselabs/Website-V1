"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { postJson } from "@/lib/api";
import { BTN_PRIMARY, FIELD_INPUT, FIELD_LABEL, FIELD_SELECT, FIELD_TEXTAREA } from "@/lib/styles";
import { workshopPath } from "./content";

const fields = [
  { name: "fullName", label: "Full name", type: "text", auto: "name" },
  { name: "email", label: "Email address", type: "email", auto: "email" },
  { name: "phone", label: "Phone number", type: "tel", auto: "tel" },
  { name: "state", label: "State of residence", type: "text", auto: "address-level1" },
];

const selects = [
  { name: "ageRange", label: "Age range", options: ["Under 18", "18–24", "25–34", "35–44", "45 or older"] },
  { name: "gender", label: "Gender (optional)", options: ["Female", "Male", "Non-binary", "Prefer not to say"], optional: true },
  { name: "experience", label: "Programming experience", options: ["Complete beginner", "Some self-study", " Beginner projects", " Early-career developer"] },
  { name: "laptop", label: "Laptop availability", options: ["I can bring a laptop", "I need help with a laptop", "Not sure yet"] },
];

export function RegistrationForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    setStatus("sending");
    try {
      await postJson("/python-workshop/registrations", { ...data, conductConsent: data.conductConsent === "on", privacyConsent: data.privacyConsent === "on" });
      setStatus("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to submit your application. Please try again.");
      setStatus("error");
    }
  }

  if (status === "done") return <div role="status" className="mt-7 rounded-2xl border border-(--accent-line) bg-(--card) p-6"><h3 className="font-heading text-xl font-bold">Application received</h3><p className="mt-2 text-(--muted)">Thank you for applying. The organisers will contact selected participants by email.</p><button type="button" className="mt-4 cursor-pointer text-sm font-semibold underline" onClick={() => setStatus("idle")}>Submit another application</button></div>;

  return <form onSubmit={submit} className="mt-7 max-w-3xl rounded-[20px] border border-(--line-strong) bg-(--card) p-5 sm:p-8">
    <p className="mb-5 text-xs text-(--muted)">All fields are required unless marked optional.</p>
    <div className="grid gap-5 sm:grid-cols-2">
      {fields.map(f => <div key={f.name}><label className={FIELD_LABEL} htmlFor={f.name}>{f.label}</label><input className={FIELD_INPUT} id={f.name} name={f.name} type={f.type} autoComplete={f.auto} required maxLength={f.name === "email" ? 254 : 160} /></div>)}
      {selects.map(f => <div key={f.name}><label className={FIELD_LABEL} htmlFor={f.name}>{f.label}</label><select className={FIELD_SELECT} id={f.name} name={f.name} required={!f.optional} defaultValue=""><option value="">{f.optional ? "Select if you wish" : "Select an option"}</option>{f.options.map(o => <option key={o} value={o.trim()}>{o.trim()}</option>)}</select></div>)}
      <div className="sm:col-span-2"><label className={FIELD_LABEL} htmlFor="background">Educational or professional background</label><textarea className={FIELD_TEXTAREA} id="background" name="background" required maxLength={1000} rows={3} /></div>
      <div className="sm:col-span-2"><label className={FIELD_LABEL} htmlFor="github">GitHub profile (optional)</label><input className={FIELD_INPUT} id="github" name="github" type="url" placeholder="https://github.com/yourname" maxLength={255} /></div>
      <div className="sm:col-span-2"><label className={FIELD_LABEL} htmlFor="motivation">Why do you want to attend?</label><textarea className={FIELD_TEXTAREA} id="motivation" name="motivation" required maxLength={2000} rows={4} /></div>
      <div className="sm:col-span-2"><label className={FIELD_LABEL} htmlFor="accessibility">Accessibility requirements (optional)</label><textarea className={FIELD_TEXTAREA} id="accessibility" name="accessibility" maxLength={1000} rows={3} /></div>
    </div>
    <div className="mt-6 space-y-4 text-sm leading-relaxed">
      <label className="flex items-start gap-3"><input className="mt-1 accent-(--accent)" type="checkbox" name="conductConsent" required /><span>I agree to the <Link className="underline" href={`${workshopPath}/code-of-conduct`} target="_blank">Code of Conduct</Link>.</span></label>
      <label className="flex items-start gap-3"><input className="mt-1 accent-(--accent)" type="checkbox" name="privacyConsent" required /><span>I consent to the processing of my application information as described in the <Link className="underline" href={`${workshopPath}/privacy`} target="_blank">privacy notice</Link>.</span></label>
    </div>
    {status === "error" && <p role="alert" className="mt-4 text-sm text-red-500">{error}</p>}
    <button type="submit" disabled={status === "sending"} className={`${BTN_PRIMARY} mt-6`}>{status === "sending" ? "Submitting…" : "Submit application"}</button>
  </form>;
}
