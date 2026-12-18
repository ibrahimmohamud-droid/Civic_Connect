import { MapPinned } from "lucide-react";
import { projects } from "../data/mockData";
import { ProjectCard } from "../components/ProjectCard";
import { PageKey } from "../types";

export function Projects({ onNavigate }: { onNavigate: (page: PageKey) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-civic-green">Public project tracking</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Follow budgets, timelines, and delivery progress</h1>
          <p className="mt-3 max-w-2xl text-slate-600">Transparent project cards show who is responsible, how much is budgeted, and what citizens are saying.</p>
        </div>
      </div>
      <section className="premium-card grid gap-5 p-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl bg-[linear-gradient(135deg,rgba(7,148,85,.14),rgba(23,92,211,.16)),repeating-linear-gradient(0deg,transparent,transparent_31px,rgba(15,23,42,.07)_32px),repeating-linear-gradient(90deg,transparent,transparent_31px,rgba(15,23,42,.07)_32px)] p-6">
          <MapPinned className="h-8 w-8 text-civic-blue" />
          <h2 className="mt-20 text-2xl font-black">County project map</h2>
          <p className="mt-2 text-slate-600">A placeholder map for roadworks, water, health, and energy projects near you.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.slice(0, 4).map((project) => (
            <div key={project.id} className="rounded-2xl border border-slate-200 p-4">
              <p className="text-sm text-slate-500">{project.category}</p>
              <p className="mt-1 font-bold">{project.title}</p>
              <p className="mt-3 text-2xl font-black text-civic-green">{project.progress}%</p>
              <p className="text-sm text-slate-500">{project.budget}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="grid gap-5 xl:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}
