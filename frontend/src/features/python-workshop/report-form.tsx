"use client";

import { useState, type FormEvent } from "react";
import { postJson } from "@/lib/api";
import { BTN_PRIMARY, FIELD_INPUT, FIELD_LABEL, FIELD_TEXTAREA } from "@/lib/styles";

export function ReportForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    setStatus("sending");
    try {
      await postJson("/python-workshop/reports", data);
      setStatus("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "The report could not be delivered. Please try again.");
      setStatus("error");
    }
  }
  if (status === "done") return <p role="status" className="mt-4 text-(--accent)">Your report has been delivered to the designated organisers.</p>;
  return <form className="mt-5 space-y-4" onSubmit={submit}>
    <div><label className={FIELD_LABEL} htmlFor="reportContact">Safe contact email (optional)</label><input className={FIELD_INPUT} id="reportContact" name="contact" type="email" maxLength={254} /></div>
    <div><label className={FIELD_LABEL} htmlFor="reportDetails">What happened?</label><textarea className={FIELD_TEXTAREA} id="reportDetails" name="details" required rows={6} maxLength={5000} placeholder="Share only the information you feel comfortable providing." /></div>
    {status === "error" && <p role="alert" className="text-sm text-red-500">{error}</p>}
    <button className={BTN_PRIMARY} disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send confidential report"}</button>
  </form>;
}
