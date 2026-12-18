import { Filter, Search } from "lucide-react";
import { opportunities } from "../data/mockData";
import { OpportunityCard } from "../components/OpportunityCard";
import { Button } from "../components/Button";
import { PageKey } from "../types";

export function Opportunities({ onNavigate }: { onNavigate: (page: PageKey) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-civic-green">Opportunity discovery</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Find programs you can act on today</h1>
          <p className="mt-3 max-w-2xl text-slate-600">Scholarships, grants, jobs, internships, and tenders gathered into one searchable civic workspace.</p>
        </div>
        <Button icon={Filter} variant="secondary">Filters</Button>
      </div>
      <div className="premium-card flex flex-col gap-3 p-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 outline-none focus:border-civic-blue" placeholder="Search by title, provider, county, or deadline" />
        </div>
        <select className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none">
          <option>All opportunity types</option>
          <option>Scholarships</option>
          <option>Jobs</option>
          <option>Grants</option>
          <option>Internships</option>
          <option>Tenders</option>
        </select>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        {opportunities.map((opportunity) => (
          <OpportunityCard key={opportunity.id} opportunity={opportunity} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}
