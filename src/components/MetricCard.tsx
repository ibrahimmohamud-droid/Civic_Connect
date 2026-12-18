import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

export function MetricCard({ label, value, change, icon: Icon }: { label: string; value: string; change: string; icon: LucideIcon }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="premium-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
        </div>
        <div className="rounded-2xl bg-civic-mist p-3 text-civic-green">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-4 text-sm font-medium text-civic-blue">{change}</p>
    </motion.div>
  );
}
