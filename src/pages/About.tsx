import { Building2, FileSearch, Megaphone, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function About() {
  const pillars: Array<{ title: string; copy: string; icon: LucideIcon }> = [
    { title: "Opportunity access", copy: "Make scholarships, grants, jobs, internships, and tenders easier to find.", icon: FileSearch },
    { title: "Project transparency", copy: "Show budgets, timelines, contractors, and delivery progress in plain language.", icon: Building2 },
    { title: "Citizen reporting", copy: "Help residents submit actionable local issue reports with evidence and location context.", icon: Megaphone },
    { title: "Trust by design", copy: "Use clear status labels, traceable records, and respectful civic communication.", icon: ShieldCheck }
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] bg-white p-8 shadow-soft">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-civic-green">About CivicConnect</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-tight sm:text-5xl">A transparent civic workspace for opportunity, accountability, and community action.</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
          CivicConnect is an interactive UI prototype for a public-interest platform where citizens can discover meaningful programs, monitor public spending, and report local problems without navigating scattered portals.
        </p>
      </section>
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {pillars.map(({ title, copy, icon: Icon }) => (
          <article key={title} className="premium-card p-6">
            <Icon className="h-8 w-8 text-civic-blue" />
            <h2 className="mt-5 text-lg font-black">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
          </article>
        ))}
      </section>
      <section className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6">
        <h2 className="text-xl font-black text-amber-950">Prototype status</h2>
        <p className="mt-2 max-w-4xl leading-7 text-amber-900">
          The current release uses demonstration data and browser-only interactions. It does not connect to government systems, create real accounts, submit official reports, or provide verified public records.
        </p>
      </section>
    </div>
  );
}
