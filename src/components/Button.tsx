import type React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "../utils/format";

interface ButtonProps {
  children: React.ReactNode;
  icon?: LucideIcon;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: () => void;
}

export function Button({ children, icon: Icon, variant = "primary", className, onClick }: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition",
        variant === "primary" && "bg-civic-green text-white shadow-sm hover:bg-emerald-700",
        variant === "secondary" && "border border-slate-200 bg-white text-slate-800 hover:border-civic-blue hover:text-civic-blue",
        variant === "ghost" && "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
        className
      )}
    >
      {Icon ? <Icon className="h-4 w-4" /> : null}
      {children}
    </button>
  );
}
