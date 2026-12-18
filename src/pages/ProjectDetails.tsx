import { CalendarCheck, ClipboardList, MessageSquare, ThumbsDown, ThumbsUp, WalletCards } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { projects } from "../data/mockData";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { ProgressBar } from "../components/ProgressBar";

export function ProjectDetails() {
  const project = projects[0];
  const timeline = ["Planning", "Tender", "Construction", "Inspection", "Completion"];
  const facts: Array<{ label: string; value: string; icon: LucideIcon }> = [
    { label: "Project ID", value: project.id, icon: ClipboardList },
    { label: "Budget", value: project.budget, icon: WalletCards },
    { label: "Start date", value: project.startDate, icon: CalendarCheck },
    { label: "Expected end", value: project.endDate, icon: CalendarCheck }
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <section className="premium-card overflow-hidden">
        <div className="relative h-72">
          <img src={project.image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <Badge tone="green">{project.status}</Badge>
            <h1 className="mt-3 text-4xl font-black tracking-tight">{project.title}</h1>
            <p className="mt-2 text-slate-100">{project.description}</p>
          </div>
        </div>
        <div className="grid gap-6 p-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-xl font-black">Progress overview</h2>
            <div className="mt-4 flex justify-between text-sm font-bold">
              <span>Current completion</span>
              <span className="text-civic-green">{project.progress}%</span>
            </div>
            <div className="mt-2"><ProgressBar value={project.progress} /></div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {facts.map(({ label, value, icon: Icon }) => (
                <div key={label} className="rounded-2xl border border-slate-200 p-4">
                  <Icon className="h-5 w-5 text-civic-blue" />
                  <p className="mt-3 text-sm text-slate-500">{label}</p>
                  <p className="font-bold">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="rounded-3xl bg-slate-50 p-5">
            <h3 className="font-black">Project timeline</h3>
            <div className="mt-6 space-y-4">
              {timeline.map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${index < 3 ? "bg-civic-green text-white" : "bg-white text-slate-400 ring-1 ring-slate-200"}`}>{index + 1}</span>
                  <span className="font-semibold text-slate-700">{step}</span>
                </div>
              ))}
            </div>
            <h3 className="mt-8 font-black">Citizen feedback</h3>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white p-4 text-center"><ThumbsUp className="mx-auto h-5 w-5 text-civic-green" /><p className="mt-2 text-xl font-black">{project.feedback.good}</p><p className="text-xs">Good</p></div>
              <div className="rounded-2xl bg-white p-4 text-center"><MessageSquare className="mx-auto h-5 w-5 text-amber-500" /><p className="mt-2 text-xl font-black">{project.feedback.neutral}</p><p className="text-xs">Neutral</p></div>
              <div className="rounded-2xl bg-white p-4 text-center"><ThumbsDown className="mx-auto h-5 w-5 text-red-500" /><p className="mt-2 text-xl font-black">{project.feedback.bad}</p><p className="text-xs">Bad</p></div>
            </div>
            <Button className="mt-5 w-full">Give feedback</Button>
          </aside>
        </div>
      </section>
    </div>
  );
}
