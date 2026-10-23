interface MetricCardProps {
  label: string;
  value: string | number | null;
  sub?: string;
  colour?: "default" | "emerald" | "amber" | "red";
}

export function MetricCard({ label, value, sub, colour = "default" }: MetricCardProps) {
  const ring = {
    default: "border-slate-700",
    emerald: "border-emerald-800",
    amber: "border-amber-800",
    red: "border-red-800",
  }[colour];

  const val = {
    default: "text-white",
    emerald: "text-emerald-400",
    amber: "text-amber-400",
    red: "text-red-400",
  }[colour];

  return (
    <div className={`rounded-xl border ${ring} bg-slate-900/60 p-4`}>
      <p className="text-xs text-slate-500 uppercase tracking-wide">{label}</p>
      <p className={`mt-1 text-2xl font-bold tabular-nums ${val}`}>
        {value ?? "—"}
      </p>
      {sub && <p className="mt-0.5 text-xs text-slate-500">{sub}</p>}
    </div>
  );
}
