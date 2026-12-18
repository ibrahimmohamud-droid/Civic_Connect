import { Bell, CheckCircle2 } from "lucide-react";
import notifications from "../data/notifications.json";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";

export function Notifications() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-white p-6 shadow-soft">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-civic-green">Notification center</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight">Stay updated on civic activity</h1>
        <p className="mt-3 text-slate-600">Mock alerts for saved opportunities, reports, project movement, and national dashboard updates.</p>
      </section>
      <div className="grid gap-4">
        {notifications.map((notification) => (
          <article key={notification.id} className="premium-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
            <div className="rounded-2xl bg-civic-sky p-3 text-civic-blue">
              <Bell className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-black">{notification.title}</h2>
                {notification.unread ? <Badge tone="green">Unread</Badge> : <Badge>Read</Badge>}
                <Badge tone="blue">{notification.type}</Badge>
              </div>
              <p className="mt-1 text-sm leading-6 text-slate-600">{notification.body}</p>
              <p className="mt-2 text-xs font-semibold text-slate-400">{notification.time}</p>
            </div>
            <Button icon={CheckCircle2} variant="secondary">Mark reviewed</Button>
          </article>
        ))}
      </div>
    </div>
  );
}
