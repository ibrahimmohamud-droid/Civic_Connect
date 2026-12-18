import { Bell, Eye, Lock, MapPin, Moon, ShieldCheck } from "lucide-react";
import { Button } from "../components/Button";

const settings = [
  { title: "Project updates", description: "Notify me when followed public projects change budget, progress, or status.", icon: Bell },
  { title: "Opportunity reminders", description: "Send reminders before saved opportunity deadlines.", icon: ShieldCheck },
  { title: "Location personalization", description: "Use my stored county and constituency to prioritize local civic data.", icon: MapPin },
  { title: "Privacy mode", description: "Hide sensitive saved activity from shared screens.", icon: Lock },
  { title: "Dark interface", description: "Keep the dark mode toggle available across all pages.", icon: Moon },
  { title: "Source visibility", description: "Show verified source sections on public profile records.", icon: Eye }
];

export function Settings() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-white p-6 shadow-soft">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-civic-green">Settings</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight">Control your prototype experience</h1>
        <p className="mt-3 text-slate-600">These controls are UI-only in the current prototype and do not connect to a backend service.</p>
      </section>
      <section className="grid gap-4 lg:grid-cols-2">
        {settings.map((item) => (
          <article key={item.title} className="premium-card flex items-start gap-4 p-5">
            <div className="rounded-2xl bg-civic-mist p-3 text-civic-green">
              <item.icon className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h2 className="font-black">{item.title}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
            </div>
            <button className="h-7 w-12 rounded-full bg-civic-green p-1">
              <span className="block h-5 w-5 translate-x-5 rounded-full bg-white shadow" />
            </button>
          </article>
        ))}
      </section>
      <Button>Save settings</Button>
    </div>
  );
}
