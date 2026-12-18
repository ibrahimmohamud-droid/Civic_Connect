export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2.5 overflow-hidden rounded-full bg-slate-200">
      <div
        className="h-full rounded-full bg-gradient-to-r from-civic-green to-civic-blue transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
