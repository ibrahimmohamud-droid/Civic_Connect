import { cn, statusClass } from "../utils/format";
import type React from "react";

export function Badge({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "green" | "blue" | "status" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
        tone === "default" && "border-slate-200 bg-slate-50 text-slate-700",
        tone === "green" && "border-emerald-200 bg-emerald-50 text-emerald-700",
        tone === "blue" && "border-blue-200 bg-blue-50 text-blue-700",
        tone === "status" && statusClass(String(children))
      )}
    >
      {children}
    </span>
  );
}
