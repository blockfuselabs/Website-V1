import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, PageShell } from "@/components/ui/page-hero";
import { workshopPath } from "@/features/python-workshop/content";

export const metadata: Metadata = { title: "Workshop Privacy Notice | Blockfuse Labs" };
export default function WorkshopPrivacy() {
  return <PageShell>
    <Link href={workshopPath} className="mb-6 inline-block text-sm underline">← Workshop overview</Link>
    <PageHero eyebrow="Community workshop" title="Privacy notice" lead="How information submitted for the Python & Agentic AI Workshop is used." />
    <div className="mt-10 max-w-3xl space-y-7 leading-relaxed text-(--muted)">
      <section><h2 className="font-heading text-2xl font-bold text-(--page-fg)">Application information</h2><p className="mt-3">Blockfuse Labs collects your contact details, background, experience, motivation and availability to review applications and communicate workshop arrangements. Optional information, including accessibility requirements, helps organisers plan support. Please share only what is necessary.</p></section>
      <section><h2 className="font-heading text-2xl font-bold text-(--page-fg)">Access and choices</h2><p className="mt-3">Application records are available to authorised organisers. For questions or requests to correct or delete your information, contact <a className="underline" href="mailto:admin@blockfuselabs.xyz">admin@blockfuselabs.xyz</a>. Information is retained only as needed for organising and reviewing the workshop.</p></section>
      <section><h2 className="font-heading text-2xl font-bold text-(--page-fg)">Incident reports</h2><p className="mt-3">Confidential reports are delivered separately to the designated reporting contact for handling conduct concerns. Providing contact details is optional.</p></section>
    </div>
  </PageShell>;
}
