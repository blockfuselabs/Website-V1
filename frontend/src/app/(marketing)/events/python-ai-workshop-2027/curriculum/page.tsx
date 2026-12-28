import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, PageShell } from "@/components/ui/page-hero";
import { workshopPath } from "@/features/python-workshop/content";
import { BTN_GHOST } from "@/lib/styles";

export const metadata: Metadata = { title: "Workshop Curriculum | Blockfuse Labs", description: "A practical two-day Python and agentic AI curriculum for beginners." };

const modules = [
  ["Python fundamentals", "Write a small program using variables, strings, conditions and loops. Build a command-line greeting that accepts a name."],
  ["Functions and data structures", "Organise code into functions and work with lists and dictionaries. Model a list of workshop tasks and filter completed items."],
  ["APIs and error handling", "Read JSON responses from a public sample API, handle missing fields and practise exceptions. Keep a local JSON sample for offline exercises."],
  ["Introduction to AI agents", "Describe how an agent receives input, chooses a step and evaluates an outcome. Map a simple study-planning assistant into these stages."],
  ["Building AI workflows", "Compose small Python functions into a workflow that accepts a goal, drafts a plan and reviews the result. Start with deterministic example responses."],
  ["Project development and demonstration", "Build a small assistant that turns a learning goal into a study plan. Test normal and unexpected inputs, debug failures and demonstrate the result."],
  ["Publishing your project", "Write a README explaining setup and usage, add tests and publish your own project to GitHub. Share the learning outcomes with peers."],
];

export default function CurriculumPage() {
  const repository = process.env.WORKSHOP_CURRICULUM_GITHUB_URL;
  return <PageShell>
    <Link href={workshopPath} className="mb-6 inline-block text-sm underline">← Workshop overview</Link>
    <PageHero eyebrow="Learning materials" title="Workshop curriculum" lead="A beginner-friendly learning path from Python fundamentals to a working AI-inspired agent workflow." />
    <div className="mt-10 max-w-3xl space-y-6">
      {modules.map(([title, body], i) => <section key={title} className="rounded-2xl border border-(--line-strong) bg-(--card) p-6"><p className="font-mono text-xs text-(--accent)">Module {String(i + 1).padStart(2, "0")}</p><h2 className="mt-2 font-heading text-2xl font-bold">{title}</h2><p className="mt-3 leading-relaxed text-(--muted)">{body}</p></section>)}
      <section><h2 className="font-heading text-2xl font-bold">Practice example</h2><p className="mt-3 text-(--muted)">This simple workflow separates planning from review.</p><pre className="mt-4 overflow-x-auto rounded-xl bg-[#14141c] p-5 text-sm text-[#f4f4f8]"><code>{`def make_plan(goal):
    return [f"Read about {goal}", "Build a small example", "Review the result"]

def review_plan(steps):
    return len(steps) >= 3

plan = make_plan("Python functions")
print(plan)
print(review_plan(plan))`}</code></pre></section>
      <a href="/python-workshop-curriculum.zip" download className={BTN_GHOST}>Download learning materials</a>
      {repository && <a href={repository} className={BTN_GHOST} target="_blank" rel="noreferrer">Open GitHub curriculum repository ↗</a>}
    </div>
  </PageShell>;
}
