import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../utils/format";

export function InsightCard({
  label,
  value,
  change,
  trend,
  icon: Icon
}: {
  label: string;
  value: string;
  change: string;
  trend?: string;
  icon: LucideIcon;
}) {
  const TrendIcon = trend === "down" ? ArrowDownRight : trend === "flat" ? ArrowRight : ArrowUpRight;
  return (
    <motion.article whileHover={{ y: -4 }} className="premium-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-black text-slate-950">{value}</p>
        </div>
        <div className="rounded-2xl bg-civic-sky p-3 text-civic-blue">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className={cn("mt-4 flex items-center gap-1 text-sm font-bold", trend === "down" ? "text-civic-green" : trend === "up" ? "text-amber-600" : "text-slate-500")}>
        <TrendIcon className="h-4 w-4" />
        {change}
      </p>
    </motion.article>
  );
}
