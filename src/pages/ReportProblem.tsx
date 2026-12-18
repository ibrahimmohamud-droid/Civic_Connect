import { Camera, LocateFixed, Send, UploadCloud } from "lucide-react";
import { reports } from "../data/mockData";
import { Button } from "../components/Button";
import { ReportCard } from "../components/ReportCard";

export function ReportProblem() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
      <section className="premium-card overflow-hidden">
        <div className="bg-gradient-to-br from-civic-blue to-civic-green p-6 text-white">
          <Camera className="h-9 w-9" />
          <h1 className="mt-4 text-3xl font-black tracking-tight">Report a community problem</h1>
          <p className="mt-2 max-w-2xl text-blue-50">Submit issues with location context, category, image evidence, and a clear description so teams can triage faster.</p>
        </div>
        <form className="grid gap-5 p-6">
          <label className="grid gap-2">
            <span className="text-sm font-bold text-slate-700">Issue category</span>
            <select className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-civic-blue">
              <option>Select issue type</option>
              <option>Road damage</option>
              <option>Street lighting</option>
              <option>Waste management</option>
              <option>Drainage</option>
              <option>Water access</option>
            </select>
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-bold text-slate-700">GPS location placeholder</span>
            <div className="flex gap-3">
              <input className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-civic-blue" defaultValue="Nairobi, Kenya" />
              <button className="rounded-xl border border-slate-200 px-4 text-civic-blue hover:bg-civic-sky" type="button" aria-label="Use current location">
                <LocateFixed className="h-5 w-5" />
              </button>
            </div>
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-bold text-slate-700">Description</span>
            <textarea className="min-h-36 rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-civic-blue" placeholder="Describe the issue, when it started, and who is affected." maxLength={500} />
            <span className="text-right text-xs text-slate-500">0/500</span>
          </label>
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <UploadCloud className="mx-auto h-8 w-8 text-civic-blue" />
            <p className="mt-3 font-bold">Tap to upload photo</p>
            <p className="text-sm text-slate-500">PNG or JPG, up to 10MB</p>
          </div>
          <Button icon={Send} className="w-full">Submit report</Button>
        </form>
      </section>
      <aside className="space-y-4">
        <div className="premium-card p-5">
          <h2 className="text-xl font-black">Recent reports</h2>
          <p className="mt-1 text-sm text-slate-500">A quick view of what residents nearby have already flagged.</p>
        </div>
        {reports.slice(0, 3).map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </aside>
    </div>
  );
}
