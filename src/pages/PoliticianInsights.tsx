import { Award, BookOpen, Briefcase, CheckCircle2, FileText, Search, ShieldCheck, SlidersHorizontal, Star, ThumbsDown } from "lucide-react";
import { useMemo, useState } from "react";
import politicians from "../data/politicians.json";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { PersonAvatar } from "../components/PersonAvatar";
import { ProgressBar } from "../components/ProgressBar";

export function PoliticianInsights() {
  const [query, setQuery] = useState("");
  const [county, setCounty] = useState("All counties");
  const [party, setParty] = useState("All parties");
  const [sort, setSort] = useState("Popularity");

  const counties = ["All counties", ...Array.from(new Set(politicians.map((p) => p.county)))];
  const parties = ["All parties", ...Array.from(new Set(politicians.map((p) => p.party)))];

  const filtered = useMemo(() => {
    return politicians
      .filter((p) => [p.name, p.county, p.constituency, p.party].join(" ").toLowerCase().includes(query.toLowerCase()))
      .filter((p) => county === "All counties" || p.county === county)
      .filter((p) => party === "All parties" || p.party === party)
      .sort((a, b) => (sort === "Alphabetical" ? a.name.localeCompare(b.name) : b.popularity - a.popularity));
  }, [county, party, query, sort]);

  const featured = filtered[0] ?? politicians[0];

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] bg-white p-6 shadow-soft">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-civic-green">Politician insights</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Search public records with balanced context</h1>
            <p className="mt-3 max-w-3xl text-slate-600">
              Explore mock profiles that show promises, achievements, missed commitments, sponsored bills, projects, citizen comments, and verified source categories without presenting opinions as facts.
            </p>
          </div>
          <Badge tone="blue">{filtered.length} profiles</Badge>
        </div>
        <div className="mt-6 grid gap-3 lg:grid-cols-[1fr_180px_220px_190px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 outline-none focus:border-civic-blue" placeholder="Search by name, county, constituency, party" />
          </div>
          <select value={county} onChange={(event) => setCounty(event.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none">{counties.map((item) => <option key={item}>{item}</option>)}</select>
          <select value={party} onChange={(event) => setParty(event.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none">{parties.map((item) => <option key={item}>{item}</option>)}</select>
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none">
            <option>Popularity</option>
            <option>Alphabetical</option>
          </select>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <article className="premium-card overflow-hidden">
          <PersonAvatar name={featured.name} size="lg" />
          <div className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black">{featured.name}</h2>
                <p className="mt-1 text-slate-600">{featured.position} - {featured.constituency}, {featured.county}</p>
              </div>
              <Badge tone="green">{featured.party}</Badge>
            </div>
            <p className="mt-4 leading-7 text-slate-600">{featured.biography}</p>
            <div className="mt-6">
              <div className="mb-2 flex justify-between text-sm font-bold"><span>Public approval rating</span><span className="text-civic-green">{featured.approval}%</span></div>
              <ProgressBar value={featured.approval} />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-civic-mist p-4"><Award className="h-5 w-5 text-civic-green" /><p className="mt-2 text-2xl font-black">{featured.projectsCompleted}</p><p className="text-sm text-slate-600">Projects completed</p></div>
              <div className="rounded-2xl bg-civic-sky p-4"><FileText className="h-5 w-5 text-civic-blue" /><p className="mt-2 text-2xl font-black">{featured.billsSponsored.length}</p><p className="text-sm text-slate-600">Bills sponsored</p></div>
              <div className="rounded-2xl bg-slate-100 p-4"><Star className="h-5 w-5 text-amber-500" /><p className="mt-2 text-2xl font-black">{featured.popularity}</p><p className="text-sm text-slate-600">Popularity score</p></div>
            </div>
          </div>
        </article>

        <article className="premium-card p-6">
          <div className="grid gap-5 lg:grid-cols-2">
            <RecordList title="Promises made" icon={Briefcase} items={featured.promisesMade} tone="blue" />
            <RecordList title="Achievements" icon={CheckCircle2} items={featured.achievements} tone="green" />
            <RecordList title="Failed or delayed promises" icon={ThumbsDown} items={featured.failedPromises} tone="red" />
            <RecordList title="Verified sources" icon={ShieldCheck} items={featured.sources} tone="slate" />
            <RecordList title="Education" icon={BookOpen} items={featured.education} tone="slate" />
            <RecordList title="Citizen comments" icon={SlidersHorizontal} items={featured.comments} tone="slate" />
          </div>
        </article>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {filtered.map((politician) => (
          <button key={politician.id} onClick={() => setQuery(politician.name)} className="premium-card p-4 text-left">
            <div className="flex gap-3">
              <PersonAvatar name={politician.name} size="sm" />
              <div className="min-w-0">
                <p className="truncate font-black">{politician.name}</p>
                <p className="text-sm text-slate-500">{politician.county}</p>
                <p className="mt-1 text-xs font-bold text-civic-blue">{politician.party}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span>Approval</span>
              <span className="font-black text-civic-green">{politician.approval}%</span>
            </div>
          </button>
        ))}
      </section>
    </div>
  );
}

function RecordList({ title, items, icon: Icon, tone }: { title: string; items: string[]; icon: typeof Award; tone: "green" | "blue" | "red" | "slate" }) {
  const color = tone === "green" ? "text-civic-green" : tone === "blue" ? "text-civic-blue" : tone === "red" ? "text-red-500" : "text-slate-500";
  return (
    <div>
      <h3 className="flex items-center gap-2 font-black"><Icon className={`h-5 w-5 ${color}`} /> {title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => <li key={item} className="rounded-xl bg-slate-50 px-3 py-2 text-sm leading-6 text-slate-700">{item}</li>)}
      </ul>
    </div>
  );
}
