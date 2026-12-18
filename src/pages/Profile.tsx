import { Bell, Bookmark, BriefcaseBusiness, CheckCircle2, Clock3, FileText, MapPin, ShieldCheck, Star, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import users from "../data/users.json";
import notifications from "../data/notifications.json";
import { opportunities, reports } from "../data/mockData";
import politicians from "../data/politicians.json";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { PersonAvatar } from "../components/PersonAvatar";

export function Profile() {
  const user = users[0];
  const interests = ["Scholarships", "Digital jobs", "Youth grants", "Road projects", "Waste management"];
  const readiness: Array<{ label: string; icon: LucideIcon }> = [
    { label: "Identity verified", icon: ShieldCheck },
    { label: "Opportunity preferences saved", icon: BriefcaseBusiness },
    { label: "Notification channels enabled", icon: Bell },
    { label: "Community profile complete", icon: UserRound }
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <section className="premium-card overflow-hidden">
        <div className="h-40 bg-gradient-to-r from-civic-green via-teal-500 to-civic-blue" />
        <div className="-mt-12 flex flex-col gap-5 p-6 sm:flex-row sm:items-end">
          <div className="rounded-3xl border-4 border-white shadow-soft">
            <PersonAvatar name={`${user.firstName} ${user.lastName}`} />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-black tracking-tight">{user.firstName} {user.lastName}</h1>
            <p className="mt-1 flex items-center gap-2 text-slate-600"><MapPin className="h-4 w-4" /> {user.constituency}, {user.county}, Kenya</p>
          </div>
          <Button variant="secondary">Edit profile</Button>
        </div>
      </section>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="premium-card p-6">
          <h2 className="text-xl font-black">Account readiness</h2>
          <div className="mt-5 space-y-4">
            {readiness.map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4">
                <CheckCircle2 className="h-5 w-5 text-civic-green" />
                <Icon className="h-5 w-5 text-civic-blue" />
                <span className="font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="premium-card p-6">
          <h2 className="text-xl font-black">Saved civic interests</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {interests.map((interest) => (
              <Badge key={interest} tone="blue">{interest}</Badge>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-civic-mist p-4"><p className="text-2xl font-black text-civic-green">{user.savedOpportunities.length}</p><p className="text-sm text-slate-600">Saved opportunities</p></div>
            <div className="rounded-2xl bg-civic-sky p-4"><p className="text-2xl font-black text-civic-blue">{user.savedPoliticians.length}</p><p className="text-sm text-slate-600">Saved politicians</p></div>
            <div className="rounded-2xl bg-slate-100 p-4"><p className="text-2xl font-black text-slate-950">{user.savedReports.length}</p><p className="text-sm text-slate-600">Saved reports</p></div>
          </div>
        </section>
      </div>
      <section className="grid gap-6 xl:grid-cols-3">
        <SavedPanel title="Saved opportunities" icon={Bookmark} items={opportunities.slice(0, 3).map((item) => `${item.title} - ${item.deadline}`)} />
        <SavedPanel title="Saved politicians" icon={Star} items={politicians.filter((item) => user.savedPoliticians.includes(item.id)).map((item) => `${item.name} - ${item.county}`)} />
        <SavedPanel title="Saved reports" icon={FileText} items={reports.slice(0, 2).map((item) => `${item.title} - ${item.status}`)} />
      </section>
      <section className="grid gap-6 xl:grid-cols-2">
        <div className="premium-card p-6">
          <h2 className="flex items-center gap-2 text-xl font-black"><Clock3 className="h-5 w-5 text-civic-blue" /> Activity history</h2>
          <div className="mt-4 space-y-3">
            {user.activity.map((item) => <p key={item} className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">{item}</p>)}
          </div>
        </div>
        <div className="premium-card p-6">
          <h2 className="flex items-center gap-2 text-xl font-black"><Bell className="h-5 w-5 text-civic-blue" /> Notification center</h2>
          <div className="mt-4 space-y-3">
            {notifications.slice(0, 3).map((item) => <p key={item.id} className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">{item.title}: <span className="font-normal">{item.body}</span></p>)}
          </div>
        </div>
      </section>
    </div>
  );
}

function SavedPanel({ title, items, icon: Icon }: { title: string; items: string[]; icon: LucideIcon }) {
  return (
    <article className="premium-card p-6">
      <h2 className="flex items-center gap-2 text-xl font-black"><Icon className="h-5 w-5 text-civic-green" /> {title}</h2>
      <div className="mt-4 space-y-3">
        {items.map((item) => <p key={item} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700">{item}</p>)}
      </div>
    </article>
  );
}
