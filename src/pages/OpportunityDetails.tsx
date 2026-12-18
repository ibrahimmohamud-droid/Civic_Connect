import { Bookmark, CalendarDays, CheckCircle2, FileCheck2, MapPin, Send, Share2, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { opportunities } from "../data/mockData";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";

export function OpportunityDetails() {
  const opportunity = opportunities[0];
  const details: Array<{ label: string; value: string; icon: LucideIcon }> = [
    { label: "Provider", value: opportunity.provider, icon: ShieldCheck },
    { label: "Deadline", value: opportunity.deadline, icon: CalendarDays },
    { label: "Location", value: opportunity.location, icon: MapPin },
    { label: "Value", value: opportunity.value, icon: FileCheck2 }
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <section className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-blue-950 to-civic-blue p-6 text-white shadow-soft md:p-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div>
            <Badge tone="green">{opportunity.type}</Badge>
            <h1 className="mt-5 max-w-2xl text-4xl font-black tracking-tight">{opportunity.title}</h1>
            <p className="mt-3 max-w-2xl text-blue-100">{opportunity.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button icon={Send}>Apply now</Button>
              <Button icon={Share2} variant="secondary">Share opportunity</Button>
            </div>
          </div>
          <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">
            <Bookmark className="ml-auto h-6 w-6 text-white" />
            <p className="mt-12 text-5xl font-black">{opportunity.match}%</p>
            <p className="text-sm font-semibold text-blue-100">profile match</p>
          </div>
        </div>
      </section>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="premium-card p-6">
          <h2 className="text-xl font-black">Opportunity overview</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {details.map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-2xl border border-slate-200 p-4">
                <Icon className="h-5 w-5 text-civic-green" />
                <p className="mt-3 text-sm text-slate-500">{label}</p>
                <p className="font-bold text-slate-950">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <h3 className="font-black">Eligibility</h3>
            <div className="mt-3 space-y-3">
              {opportunity.eligibility.map((item) => (
                <p key={item} className="flex items-center gap-3 text-sm text-slate-700"><CheckCircle2 className="h-4 w-4 text-civic-green" /> {item}</p>
              ))}
            </div>
          </div>
        </section>
        <section className="premium-card p-6">
          <h2 className="text-xl font-black">Required documents</h2>
          <div className="mt-4 space-y-3">
            {opportunity.documents.map((document) => (
              <div key={document} className="flex items-center justify-between rounded-2xl border border-slate-200 p-4">
                <span className="font-semibold text-slate-700">{document}</span>
                <FileCheck2 className="h-5 w-5 text-civic-blue" />
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-civic-mist p-4">
            <p className="font-bold text-civic-green">Application readiness</p>
            <p className="mt-1 text-sm text-slate-600">Your saved profile already covers most fields required for this program.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
