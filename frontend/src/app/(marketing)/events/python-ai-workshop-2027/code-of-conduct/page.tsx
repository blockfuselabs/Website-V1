import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, PageShell } from "@/components/ui/page-hero";
import { ReportForm } from "@/features/python-workshop/report-form";
import { workshopPath } from "@/features/python-workshop/content";

export const metadata: Metadata = { title: "Workshop Code of Conduct | Blockfuse Labs", description: "Participation standards and confidential incident reporting for the Python & Agentic AI Workshop." };

export default function ConductPage() {
  return <PageShell>
    <Link href={workshopPath} className="mb-6 inline-block text-sm underline underline-offset-4">← Workshop overview</Link>
    <PageHero eyebrow="Community workshop" title="Code of Conduct" lead="Everyone attending, mentoring or organising the workshop deserves a respectful and inclusive environment." />
    <div className="mt-10 max-w-3xl space-y-8 text-(--muted) leading-relaxed">
      <section><h2 className="font-heading text-2xl font-bold text-(--page-fg)">Our commitment</h2><p className="mt-3">Be considerate, listen to others and respect different backgrounds, identities and experience levels. Harassment and discrimination are unacceptable, including on the basis of gender, disability, ethnicity, religion or age.</p></section>
      <section><h2 className="font-heading text-2xl font-bold text-(--page-fg)">Unacceptable behaviour</h2><p className="mt-3">This includes intimidation, threats, discriminatory remarks, unwanted sexual attention, deliberate exclusion and sharing another person’s private information without permission.</p></section>
      <section><h2 className="font-heading text-2xl font-bold text-(--page-fg)">Reporting an incident</h2><p className="mt-3">Use the confidential form below to contact the designated Blockfuse Labs workshop organisers responsible for complaints. You may report without providing your name. Include a safe way to contact you if you would like a response. In an immediate emergency, contact local emergency services or seek help from a venue organiser.</p><p className="mt-3">Reports are sent to the designated reporting contact. Organisers should restrict access to those handling the complaint and respect the reporter’s privacy as far as possible.</p><ReportForm /></section>
      <section><h2 className="font-heading text-2xl font-bold text-(--page-fg)">Enforcement</h2><p className="mt-3">The designated organisers will assess reports, seek relevant information and determine appropriate action. Consequences may include a warning, removal from a session or exclusion from the workshop. Retaliation against someone who reports a concern is unacceptable.</p></section>
    </div>
  </PageShell>;
}
