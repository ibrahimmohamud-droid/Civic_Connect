export function PersonAvatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const sizeClass = size === "lg" ? "h-72 w-full" : size === "sm" ? "h-16 w-16" : "h-28 w-28";
  const headClass = size === "lg" ? "h-24 w-24" : size === "sm" ? "h-7 w-7" : "h-12 w-12";
  const bodyClass = size === "lg" ? "h-32 w-44" : size === "sm" ? "h-8 w-12" : "h-14 w-20";
  const textClass = size === "lg" ? "text-5xl" : size === "sm" ? "text-xs" : "text-xl";

  return (
    <div className={`${sizeClass} relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-100 via-blue-50 to-slate-100`}>
      <div className="absolute inset-0 opacity-70 [background-image:radial-gradient(circle_at_20%_20%,rgba(7,148,85,.22),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(23,92,211,.2),transparent_30%)]" />
      <div className="relative flex flex-col items-center">
        <div className={`${headClass} rounded-full bg-[#4A2C1D] shadow-inner`} />
        <div className={`${bodyClass} -mt-1 rounded-t-[999px] bg-slate-900 shadow-lg`} />
      </div>
      <span className={`${textClass} absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 font-black text-civic-blue shadow-sm`}>
        {initials}
      </span>
    </div>
  );
}
