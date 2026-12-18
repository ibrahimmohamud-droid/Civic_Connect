import { BriefcaseBusiness, CalendarDays, MapPin, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Opportunity, PageKey } from "../types";
import { Badge } from "./Badge";
import { Button } from "./Button";

export function OpportunityCard({ opportunity, onNavigate }: { opportunity: Opportunity; onNavigate: (page: PageKey) => void }) {
  return (
    <motion.article whileHover={{ y: -5 }} className="premium-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-civic-sky text-civic-blue">
            <BriefcaseBusiness className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-slate-950">{opportunity.title}</h3>
              <Badge tone={opportunity.type === "Grant" ? "green" : "blue"}>{opportunity.type}</Badge>
            </div>
            <p className="mt-1 text-sm text-slate-500">{opportunity.provider}</p>
          </div>
        </div>
        <div className="hidden rounded-xl bg-emerald-50 px-3 py-2 text-center sm:block">
          <p className="text-lg font-bold text-civic-green">{opportunity.match}%</p>
          <p className="text-xs font-medium text-emerald-700">match</p>
        </div>
      </div>
      <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-600">{opportunity.description}</p>
      <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
        <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-civic-green" /> {opportunity.deadline}</span>
        <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-civic-green" /> {opportunity.location}</span>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-slate-700"><Sparkles className="h-4 w-4 text-civic-blue" /> {opportunity.value}</p>
        <Button onClick={() => onNavigate("opportunity-detail")}>View</Button>
      </div>
    </motion.article>
  );
}
