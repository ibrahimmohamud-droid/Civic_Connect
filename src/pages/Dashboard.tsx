import { AlertTriangle, BarChart3, BriefcaseBusiness, Building2, CircleDollarSign, FileWarning, Landmark, MapPinned, Megaphone, Percent, Search, ShieldAlert, TrendingUp, Users } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { opportunities, projects, reports } from "../data/mockData";
import statistics from "../data/statistics.json";
import { PageKey } from "../types";
import { Button } from "../components/Button";
import { CategoryChart, EngagementChart } from "../components/Charts";
import { InsightCard } from "../components/InsightCard";
import { MetricCard } from "../components/MetricCard";
import { OpportunityCard } from "../components/OpportunityCard";
import { ProjectCard } from "../components/ProjectCard";
import { ReportCard } from "../components/ReportCard";

export function Dashboard({ onNavigate }: { onNavigate: (page: PageKey) => void }) {
  const statIcons = [Landmark, Building2, ShieldAlert, Megaphone, Users, Percent, TrendingUp, CircleDollarSign, BarChart3];

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[2rem] bg-white shadow-soft">
        <div className="grid gap-8 p-6 lg:grid-cols-[1.4fr_0.9fr] lg:p-8">
          <div>
            <div className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-civic-green">
              National civic dashboard
            </div>
            <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Track public projects, economic signals, leaders, and citizen reports in one place.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              CivicConnect brings transparency data, opportunity discovery, public project tracking, politician records, and community reporting into a single civic intelligence workspace.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button icon={Search} onClick={() => onNavigate("politicians")}>Search politician insights</Button>
              <Button icon={Megaphone} variant="secondary" onClick={() => onNavigate("report")}>Report an issue</Button>
            </div>
          </div>
          <div className="rounded-3xl bg-slate-950 p-5 text-white">
            <div className="flex items-center justify-between">
              <p className="font-bold">Live civic pulse</p>
              <MapPinned className="h-5 w-5 text-civic-green" />
            </div>
            <div className="mt-5 rounded-2xl bg-white/10 p-4">
              <div className="h-52 rounded-2xl border border-white/15 bg-[linear-gradient(135deg,rgba(7,148,85,.3),rgba(23,92,211,.28)),repeating-linear-gradient(0deg,transparent,transparent_27px,rgba(255,255,255,.08)_28px),repeating-linear-gradient(90deg,transparent,transparent_27px,rgba(255,255,255,.08)_28px)]">
                <div className="relative h-full">
                  <span className="absolute left-[18%] top-[30%] h-4 w-4 rounded-full bg-civic-green ring-8 ring-emerald-400/20" />
                  <span className="absolute left-[58%] top-[52%] h-4 w-4 rounded-full bg-blue-400 ring-8 ring-blue-400/20" />
                  <span className="absolute left-[72%] top-[24%] h-4 w-4 rounded-full bg-amber-400 ring-8 ring-amber-400/20" />
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-300">Location-aware civic layer for nearby projects, issue reports, offices, opportunities, and local statistics.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-950 sm:flex-row sm:items-center sm:justify-between">
        <p><strong>Portfolio prototype:</strong> figures, projects, reports, people, and opportunities shown here are demonstration data.</p>
        <Button variant="secondary" onClick={() => onNavigate("about")}>Read about the platform</Button>
      </section>

      <section>
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-civic-green">Latest statistics</p>
            <h2 className="text-2xl font-black tracking-tight">National civic and economic pulse</h2>
          </div>
          <Button variant="secondary" onClick={() => onNavigate("economy")}>Open economy page</Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
          {statistics.latest.map((stat, index) => (
            <InsightCard key={stat.label} label={stat.label} value={stat.value} change={stat.change} trend={stat.trend} icon={statIcons[index] ?? BarChart3} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="premium-card p-5">
          <h3 className="text-lg font-bold text-slate-950">National dashboard trend</h3>
          <p className="mt-1 text-sm text-slate-500">Mock monthly movement in projects, satisfaction, citizen reports, and budget use.</p>
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={statistics.nationalTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Line dataKey="satisfaction" name="Satisfaction score" stroke="#079455" strokeWidth={3} />
                <Line dataKey="budget" name="Budget utilization %" stroke="#175CD3" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="premium-card p-5">
          <h3 className="text-lg font-bold text-slate-950">County snapshot</h3>
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statistics.countySnapshot}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="county" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="projects" fill="#079455" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={BriefcaseBusiness} label="Open opportunities" value="128" change="+18 added this month" />
        <MetricCard icon={Building2} label="Tracked projects" value="42" change="KSh 4.8B monitored" />
        <MetricCard icon={AlertTriangle} label="Community reports" value="316" change="67% moving or resolved" />
        <MetricCard icon={Users} label="Active citizens" value="12.4k" change="+9% engagement growth" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.6fr_0.8fr]">
        <div className="premium-card p-5">
          <h3 className="text-lg font-bold text-slate-950">Citizen reports over time</h3>
          <p className="mt-1 text-sm text-slate-500">Growth in community issue submissions across the mock national dashboard.</p>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statistics.nationalTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="reports" stroke="#175CD3" fill="#DBEAFE" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <CategoryChart />
      </section>

      <section className="grid gap-8 xl:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-black tracking-tight">Featured opportunities</h2>
            <Button variant="ghost" onClick={() => onNavigate("opportunities")}>View all</Button>
          </div>
          <div className="space-y-4">
            {opportunities.slice(0, 3).map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-black tracking-tight">Nearby public projects</h2>
            <Button variant="ghost" onClick={() => onNavigate("projects")}>View all</Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            {projects.slice(0, 2).map((project) => (
              <ProjectCard key={project.id} project={project} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-civic-blue" />
          <h2 className="text-2xl font-black tracking-tight">Recent community reports</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {reports.slice(0, 3).map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      </section>
    </div>
  );
}
