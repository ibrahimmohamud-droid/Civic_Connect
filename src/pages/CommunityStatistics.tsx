import { Activity, Landmark, UsersRound } from "lucide-react";
import { CategoryChart, EngagementChart, ProjectBarChart } from "../components/Charts";
import { MetricCard } from "../components/MetricCard";

export function CommunityStatistics() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-civic-green">Community statistics</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight">Understand civic participation at a glance</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard icon={UsersRound} label="Verified citizens" value="12,438" change="+1,020 in 30 days" />
        <MetricCard icon={Activity} label="Monthly actions" value="1,946" change="Reports, saves, views" />
        <MetricCard icon={Landmark} label="Agencies tracked" value="28" change="National and county bodies" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.5fr_0.8fr]">
        <EngagementChart />
        <CategoryChart />
      </div>
      <ProjectBarChart />
    </div>
  );
}
