import { AlertTriangle, ArrowUpRight, BrainCircuit, CheckCircle2, Gauge, ShieldAlert, Sparkles } from "lucide-react";
import economy from "../data/economy.json";
import { Badge } from "../components/Badge";
import { ProgressBar } from "../components/ProgressBar";

export function AICivicInsights() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-300">AI civic insights</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Policy Impact Simulator</h1>
            <p className="mt-3 max-w-3xl text-slate-300">
              These are simulated projections based on historical and economic trends and are not factual predictions. The prototype never presents political opinions as facts or forecasts candidate outcomes.
            </p>
          </div>
          <BrainCircuit className="h-16 w-16 text-emerald-300" />
        </div>
      </section>
      <section className="grid gap-5 xl:grid-cols-2">
        {economy.policyScenarios.map((scenario) => (
          <article key={scenario.title} className="premium-card p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <Badge tone={scenario.risk === "High" ? "default" : "blue"}>{scenario.risk} risk</Badge>
                <h2 className="mt-4 text-2xl font-black">{scenario.title}</h2>
              </div>
              <div className="rounded-2xl bg-civic-mist p-3 text-civic-green">
                <Sparkles className="h-6 w-6" />
              </div>
            </div>
            <p className="mt-3 leading-7 text-slate-600">{scenario.description}</p>
            <div className="mt-5">
              <div className="mb-2 flex justify-between text-sm font-bold"><span className="flex items-center gap-2"><Gauge className="h-4 w-4" /> Confidence meter</span><span>{scenario.confidence}%</span></div>
              <ProgressBar value={scenario.confidence} />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-emerald-50 p-4">
                <p className="flex items-center gap-2 font-bold text-civic-green"><CheckCircle2 className="h-5 w-5" /> Opportunity indicator</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">{scenario.opportunity}</p>
              </div>
              <div className="rounded-2xl bg-amber-50 p-4">
                <p className="flex items-center gap-2 font-bold text-amber-700"><ShieldAlert className="h-5 w-5" /> Risk indicator</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">Scenario risk level is {scenario.risk.toLowerCase()} because implementation depends on budget discipline, timing, and service delivery quality.</p>
              </div>
            </div>
            <p className="mt-5 flex items-center gap-2 text-lg font-black text-civic-blue"><ArrowUpRight className="h-5 w-5" /> {scenario.effect}</p>
          </article>
        ))}
      </section>
      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <p className="flex items-center gap-2 font-black text-amber-800"><AlertTriangle className="h-5 w-5" /> Demonstration disclaimer</p>
        <p className="mt-2 text-sm leading-6 text-amber-900">All simulations use mock data and simplified assumptions for UI demonstration only. They should not be used as financial, legal, electoral, or policy advice.</p>
      </section>
    </div>
  );
}
