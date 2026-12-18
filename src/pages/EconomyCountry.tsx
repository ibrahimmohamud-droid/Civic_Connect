import { Banknote, BriefcaseBusiness, Car, GraduationCap, HeartPulse, Landmark, LineChart, ShoppingBasket, Sprout, Wifi } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import economy from "../data/economy.json";
import { InsightCard } from "../components/InsightCard";

const indicatorIcons = [LineChart, Landmark, Banknote, Landmark, BriefcaseBusiness, ShoppingBasket, Car, ShoppingBasket];
const sectorIcons: Record<string, typeof Landmark> = {
  Education: GraduationCap,
  Health: HeartPulse,
  Infrastructure: Landmark,
  Agriculture: Sprout,
  ICT: Wifi
};

export function EconomyCountry() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-white p-6 shadow-soft">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-civic-green">Economy & country</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">National economic indicators and spending signals</h1>
        <p className="mt-3 max-w-3xl text-slate-600">Mock economic data for civic education, dashboard design, and scenario exploration. Figures are illustrative and not connected to live data sources.</p>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {economy.indicators.map((item, index) => (
          <InsightCard key={item.label} {...item} icon={indicatorIcons[index] ?? LineChart} />
        ))}
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="premium-card p-5">
          <h2 className="text-xl font-black">How has the economy changed over time?</h2>
          <p className="mt-1 text-sm text-slate-500">GDP, inflation, debt, and employment indicators across recent years.</p>
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={economy.history}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="year" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Area dataKey="gdp" name="GDP growth %" stroke="#079455" fill="#DFF7EA" strokeWidth={3} />
                <Area dataKey="inflation" name="Inflation %" stroke="#F59E0B" fill="#FEF3C7" strokeWidth={3} />
                <Area dataKey="employment" name="Employment %" stroke="#175CD3" fill="#DBEAFE" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="premium-card p-5">
          <h2 className="text-xl font-black">Government spending</h2>
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={economy.spending}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="sector" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="amount" name="KSh billions" fill="#175CD3" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {economy.spending.slice(0, 5).map((sector) => {
          const Icon = sectorIcons[sector.sector] ?? Landmark;
          return (
            <article key={sector.sector} className="premium-card p-5">
              <Icon className="h-6 w-6 text-civic-blue" />
              <p className="mt-4 font-black">{sector.sector}</p>
              <p className="mt-1 text-2xl font-black text-civic-green">KSh {sector.amount}B</p>
              <p className="text-sm text-slate-500">{sector.share}% of tracked spending</p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
