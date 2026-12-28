import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { BTN_PRIMARY, BTN_GHOST, EYEBROW, SURFACE_CARD } from "@/lib/styles";
import { audience, confirmedMentors, outcomes, schedule, workshopPath } from "@/features/python-workshop/content";
import { RegistrationForm } from "@/features/python-workshop/registration-form";

const description = "A free, beginner-friendly two-day Python and agentic AI workshop by Blockfuse Labs in Jos, Nigeria, June 12–13, 2027.";
export const metadata: Metadata = {
  title: "Python & Agentic AI Workshop 2027 | Blockfuse Labs",
  description,
  alternates: { canonical: workshopPath },
  openGraph: { title: "Python & Agentic AI Workshop 2027 | Blockfuse Labs", description, url: workshopPath, type: "website", images: [{ url: "/brand/event3.JPG", alt: "Blockfuse Labs community workshop" }] },
  twitter: { card: "summary_large_image", title: "Python & Agentic AI Workshop 2027", description, images: ["/brand/event3.JPG"] },
};

const section = "mx-auto max-w-[1120px] px-5 py-14 sm:px-7 sm:py-20";
const heading = "mt-3 font-heading text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-[-0.045em] text-(--page-fg)";
const facts = [
  { icon: CalendarDays, label: "Date", value: "June 12–13, 2027" },
  { icon: MapPin, label: "Location", value: "Blockfuse Labs, Jos" },
  { icon: Clock, label: "Duration", value: "2 days · 12 instructional hours" },
  { icon: Users, label: "Capacity", value: "40 participants · Free" },
];
const faq = [
  ["Is the workshop free?", "Yes. Selected participants will attend at no cost."],
  ["Do I need programming experience?", "No. The workshop is designed to accommodate beginners."],
  ["Do I need a laptop?", "Participants should bring a laptop suitable for programming."],
  ["Will the learning materials be available after the workshop?", "Yes. We intend to publish reusable learning materials and code examples for the wider Python community."],
];

export default function WorkshopPage() {
  return (
    <main>
      <section className="mx-auto max-w-[1240px] px-5 pb-8 pt-14 sm:px-7 sm:pt-20">
        <div className="grid items-center gap-9 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div>
            <span className={EYEBROW}>Blockfuse Labs / Community workshop</span>
            <h1 className="mt-5 font-heading text-[clamp(2.6rem,5.6vw,5rem)] font-bold leading-[1.02] tracking-[-0.055em]">Build Your First AI Agent with <span className="text-(--accent)">Python.</span></h1>
            <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-(--muted) sm:text-lg">Join a free, two-day hands-on workshop designed to introduce aspiring developers to Python programming and practical AI application development.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#registration" className={BTN_PRIMARY}>Apply to Attend <ArrowRight size={17} aria-hidden /></Link>
              <Link href="#schedule" className={BTN_GHOST}>View schedule <ArrowDown size={16} aria-hidden /></Link>
            </div>
          </div>
          <figure className="overflow-hidden rounded-[20px] border border-(--line-strong) bg-(--surface-2)">
            <div className="relative aspect-[4/3]">
              <Image src="/brand/event3.JPG" alt="Participants working together at a Blockfuse Labs community session" fill priority sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="flex items-center justify-between gap-3 px-5 py-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-(--muted)"><span>Blockfuse Labs community</span><span>Jos, NG</span></figcaption>
          </figure>
        </div>
        <dl className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, label, value }) => <div key={label} className={`${SURFACE_CARD} flex items-start gap-3 p-4`}>
            <Icon size={20} className="mt-1 shrink-0 text-(--accent)" aria-hidden />
            <div><dt className="font-mono text-[0.65rem] uppercase tracking-widest text-(--muted)">{label}</dt><dd className="mt-1 text-sm font-semibold">{value}</dd></div>
          </div>)}
        </dl>
      </section>
      <section className={section}>
        <span className={EYEBROW}>01 / The workshop</span>
        <h2 className={heading}>About the workshop</h2>
        <div className="mt-5 max-w-[72ch] space-y-4 leading-relaxed text-(--muted)">
          <p>The Python &amp; Agentic AI Workshop is a community education initiative by Blockfuse Labs designed to make Python programming and AI engineering accessible to aspiring developers across North-Central Nigeria.</p>
          <p>Participants will gain practical programming experience, work alongside experienced mentors and build functional Python applications. This free community initiative is independent of our paid academy programmes.</p>
          <p>Join us in person at Blockfuse Labs, Jos, Plateau State, Nigeria. The workshop is beginner-friendly and runs for two days.</p>
        </div>
      </section>
      <section className="border-y border-(--line) bg-(--surface-2)">
        <div className={section}>
          <span className={EYEBROW}>02 / Learning outcomes</span>
          <h2 className={heading}>What you will learn</h2>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((item, i) => <div key={item} className={`${SURFACE_CARD} p-5`}><span className={EYEBROW}>{String(i + 1).padStart(2, "0")}</span><h3 className="mt-3 font-heading text-lg font-semibold">{item}</h3></div>)}
          </div>
          <Link href={`${workshopPath}/curriculum`} className="mt-6 inline-flex items-center gap-2 font-semibold text-(--accent) underline underline-offset-4">Explore the curriculum <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </section>
      <section id="schedule" className={`${section} scroll-mt-24`}>
        <span className={EYEBROW}>03 / Programme</span><h2 className={heading}>Workshop schedule</h2>
        <div className="mt-7 overflow-x-auto rounded-[20px] border border-(--line-strong)">
          <table className="w-full min-w-[570px] border-collapse text-left text-sm">
            <caption className="sr-only">Two-day workshop timetable, local time in Jos</caption>
            <thead className="bg-(--surface-2)"><tr>{["Time · WAT", "Day 1: Python Fundamentals", "Day 2: Agentic AI with Python"].map(t => <th key={t} scope="col" className="p-4 font-semibold">{t}</th>)}</tr></thead>
            <tbody>{schedule.map(([time, one, two]) => <tr key={time} className="border-t border-(--line)"><th scope="row" className="p-4 font-mono text-xs font-medium">{time}</th><td className="p-4 text-(--muted)">{one}</td><td className="p-4 text-(--muted)">{two}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="border-y border-(--line)">
        <div className={section}>
          <span className={EYEBROW}>04 / Participation</span><h2 className={heading}>Who should attend?</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{audience.map(a => <li key={a} className={`${SURFACE_CARD} p-5 font-medium`}>{a}</li>)}</ul>
        </div>
      </section>
      <section className={section}>
        <span className={EYEBROW}>05 / Guidance</span><h2 className={heading}>Mentors and instructors</h2>
        {confirmedMentors.length ? <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{confirmedMentors.map(m => <article key={m.name} className={`${SURFACE_CARD} overflow-hidden`}>
          <div className="relative aspect-square"><Image src={m.photo} alt={m.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" /></div>
          <div className="p-5"><h3 className="font-heading text-xl font-bold">{m.name}</h3><p className="mt-1 font-semibold text-(--accent)">{m.role}</p><p className="mt-3 text-sm text-(--muted)">{m.experience}</p><a href={m.profile} className="mt-3 inline-block text-sm underline">Professional profile ↗</a></div>
        </article>)}</div> : <p className="mt-4 text-(--muted)">Confirmed mentor profiles will be shared here when available.</p>}
        <div className={`${SURFACE_CARD} mt-8 p-6 sm:p-8`}><h3 className="font-heading text-2xl font-bold">A respectful space for everyone</h3><p className="mt-2 text-(--muted)">Read the workshop Code of Conduct and learn how to report an incident confidentially.</p><Link href={`${workshopPath}/code-of-conduct`} className={`${BTN_GHOST} mt-5`}>Code of Conduct <ArrowRight size={16} aria-hidden /></Link></div>
      </section>
      <section id="registration" className="scroll-mt-24 border-y border-(--line) bg-(--surface-2)">
        <div className={section}><span className={EYEBROW}>06 / Registration</span><h2 className={heading}>Apply to attend</h2><p className="mt-3 max-w-[62ch] text-(--muted)">Complete the application below. Places are limited to 40 participants. Submitting an application does not guarantee a place.</p><RegistrationForm /></div>
      </section>
      <section className={section}>
        <span className={EYEBROW}>07 / Questions</span><h2 className={heading}>Frequently asked questions</h2>
        <div className="mt-6 divide-y divide-(--line) border-y border-(--line)">{faq.map(([q, a]) => <details key={q} className="py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 text-(--muted)">{a}</p></details>)}</div>
      </section>
    </main>
  );
}
