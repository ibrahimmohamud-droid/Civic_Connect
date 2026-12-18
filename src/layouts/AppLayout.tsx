import {
  Bell,
  BrainCircuit,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CircleDollarSign,
  FileText,
  Home,
  Info,
  Menu,
  Moon,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  User,
  UsersRound,
  X
} from "lucide-react";
import type React from "react";
import { useState } from "react";
import { PageKey, NavItem } from "../types";
import { PersonAvatar } from "../components/PersonAvatar";
import { cn } from "../utils/format";

const navItems: NavItem[] = [
  { key: "dashboard", label: "Dashboard", icon: Home },
  { key: "politicians", label: "Politician Insights", icon: UsersRound },
  { key: "projects", label: "Projects", icon: Building2 },
  { key: "economy", label: "Economy", icon: CircleDollarSign },
  { key: "ai-insights", label: "AI Insights", icon: BrainCircuit },
  { key: "opportunities", label: "Opportunities", icon: BriefcaseBusiness },
  { key: "report", label: "Report Issue", icon: ShieldCheck },
  { key: "statistics", label: "Statistics", icon: BarChart3 },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "profile", label: "Profile", icon: User },
  { key: "settings", label: "Settings", icon: Settings },
  { key: "about", label: "About", icon: Info }
];

export function AppLayout({
  children,
  currentPage,
  onNavigate,
  isDark,
  setIsDark
}: {
  children: React.ReactNode;
  currentPage: PageKey;
  onNavigate: (page: PageKey) => void;
  isDark: boolean;
  setIsDark: (value: boolean) => void;
}) {
  const [open, setOpen] = useState(false);

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <aside className={cn("flex h-full flex-col border-r border-slate-200 bg-white", mobile ? "w-80" : "hidden w-72 lg:flex")}>
      <div className="flex h-20 items-center gap-3 px-6">
        <img src="/civic-mark.svg" alt="" className="h-11 w-11" />
        <div>
          <p className="text-xl font-black tracking-tight text-slate-950">CivicConnect</p>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-civic-green">Public access hub</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-4">
        {navItems.map((item) => {
          const active = currentPage === item.key;
          return (
            <button
              key={item.key}
              onClick={() => {
                onNavigate(item.key);
                setOpen(false);
              }}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition",
                active ? "bg-civic-mist text-civic-green" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="m-4 rounded-2xl bg-slate-950 p-4 text-white">
        <p className="font-bold">National civic pulse</p>
        <p className="mt-1 text-sm text-slate-300">Budget utilization and satisfaction signals are improving in the latest mock dashboard.</p>
        <div className="mt-4 h-2 rounded-full bg-white/15">
          <div className="h-full w-2/3 rounded-full bg-civic-green" />
        </div>
      </div>
    </aside>
  );

  return (
    <div className={cn("min-h-screen bg-slate-50 text-slate-950", isDark && "dark-surface")}>
      <div className="flex min-h-screen">
        <Sidebar />
        {open ? (
          <div className="fixed inset-0 z-50 bg-slate-950/40 lg:hidden">
            <div className="h-full w-80 bg-white shadow-2xl">
              <div className="flex justify-end p-3">
                <button className="rounded-xl p-2 hover:bg-slate-100" onClick={() => setOpen(false)} aria-label="Close menu">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <Sidebar mobile />
            </div>
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
            <div className="flex h-20 items-center gap-4 px-4 sm:px-6 lg:px-8">
              <button className="rounded-xl p-2 hover:bg-slate-100 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </button>
              <div className="relative hidden max-w-xl flex-1 md:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-civic-blue focus:bg-white"
                  placeholder="Search politicians, projects, economy, reports..."
                />
              </div>
              <div className="ml-auto flex items-center gap-2">
                <button
                  onClick={() => setIsDark(!isDark)}
                  className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-600 transition hover:text-civic-blue"
                  aria-label="Toggle dark mode"
                >
                  {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </button>
                <button onClick={() => onNavigate("notifications")} className="relative rounded-2xl border border-slate-200 bg-white p-3 text-slate-600 transition hover:text-civic-blue" aria-label="Notifications">
                  <Bell className="h-5 w-5" />
                  <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
                </button>
                <button onClick={() => onNavigate("login")} className="hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:text-civic-blue md:block">
                  Login
                </button>
                <div className="hidden items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 sm:flex">
                  <PersonAvatar name="Manna Ibrahim" size="sm" />
                  <div>
                    <p className="text-sm font-bold">Manna Ibrahim</p>
                    <p className="text-xs text-slate-500">Nairobi, Kenya</p>
                  </div>
                </div>
              </div>
            </div>
          </header>
          <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
          <footer className="border-t border-slate-200 bg-white px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <span>CivicConnect prototype · Built by Manna Ibrahim</span>
              <span>Demonstration data only · Not an official government service</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
