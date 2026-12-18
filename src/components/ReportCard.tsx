import { AlertCircle, MapPin } from "lucide-react";
import { CommunityReport } from "../types";
import { Badge } from "./Badge";

export function ReportCard({ report }: { report: CommunityReport }) {
  return (
    <article className="premium-card flex gap-4 p-4">
      <img src={report.image} alt="" className="h-20 w-24 shrink-0 rounded-xl object-cover" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-slate-950">{report.title}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><MapPin className="h-3.5 w-3.5" /> {report.location}</p>
          </div>
          <Badge tone="status">{report.status}</Badge>
        </div>
        <p className="mt-3 flex items-center gap-2 text-sm text-slate-600"><AlertCircle className="h-4 w-4 text-amber-500" /> {report.category} - {report.priority} priority</p>
      </div>
    </article>
  );
}
