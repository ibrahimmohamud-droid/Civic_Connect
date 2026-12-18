import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { categoryBreakdown, monthlyEngagement } from "../data/mockData";

const colors = ["#079455", "#175CD3", "#14B8A6", "#F59E0B", "#6366F1"];

export function EngagementChart() {
  return (
    <div className="premium-card p-5">
      <h3 className="text-lg font-bold text-slate-950">Civic engagement trend</h3>
      <p className="mt-1 text-sm text-slate-500">Monthly activity across opportunities, reports, and public projects.</p>
      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlyEngagement}>
            <defs>
              <linearGradient id="greenFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#079455" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#079455" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="blueFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#175CD3" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#175CD3" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip />
            <Area type="monotone" dataKey="opportunities" stroke="#079455" fill="url(#greenFill)" strokeWidth={3} />
            <Area type="monotone" dataKey="reports" stroke="#175CD3" fill="url(#blueFill)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function CategoryChart() {
  return (
    <div className="premium-card p-5">
      <h3 className="text-lg font-bold text-slate-950">Opportunity mix</h3>
      <div className="mt-5 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={categoryBreakdown} innerRadius={56} outerRadius={88} paddingAngle={4} dataKey="value">
              {categoryBreakdown.map((entry, index) => (
                <Cell key={entry.name} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-3">
        {categoryBreakdown.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2 text-sm text-slate-600">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colors[index] }} />
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectBarChart() {
  return (
    <div className="premium-card p-5">
      <h3 className="text-lg font-bold text-slate-950">Project completion by sector</h3>
      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={[
            { sector: "Roads", progress: 75 },
            { sector: "Health", progress: 50 },
            { sector: "Water", progress: 38 },
            { sector: "Energy", progress: 64 }
          ]}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="sector" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip />
            <Bar dataKey="progress" radius={[8, 8, 0, 0]} fill="#079455" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
