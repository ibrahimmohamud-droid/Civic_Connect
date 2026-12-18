import { AlertTriangle, CheckCircle2, Clock3, ListFilter } from "lucide-react";
import { reports } from "../data/mockData";
import { MetricCard } from "../components/MetricCard";
import { ReportCard } from "../components/ReportCard";
import { Button } from "../components/Button";

export function ReportsDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-civic-green">Community reporting</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight">Issue tracking dashboard</h1>
          <p className="mt-3 text-slate-600">Monitor status, priority, and resolution flow for community problem reports.</p>
        </div>
        <Button icon={ListFilter} variant="secondary">Filter reports</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard icon={AlertTriangle} label="Open reports" value="86" change="High priority: 14" />
        <MetricCard icon={Clock3} label="Avg response time" value="3.2d" change="18% faster this month" />
        <MetricCard icon={CheckCircle2} label="Resolved reports" value="212" change="67% completion rate" />
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        {reports.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>
    </div>
  );
}
