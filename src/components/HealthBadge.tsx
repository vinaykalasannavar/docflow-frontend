import { Circle } from "lucide-react";
import type { HealthStatus } from "../types";

interface HealthBadgeProps {
  health: HealthStatus | null;
  label: string;
}

export function HealthBadge({ health, label }: HealthBadgeProps) {
  const colour =
    health?.status === "healthy"
      ? "text-emerald-400"
      : health?.status === "degraded"
      ? "text-amber-400"
      : "text-red-400";

  const text = health?.status ?? "checking…";

  return (
    <div className="flex items-center gap-2">
      <Circle size={9} className={`${colour} fill-current`} />
      <span className="text-sm text-slate-300">
        {label}:{" "}
        <span className={`font-medium ${colour}`}>{text}</span>
      </span>
    </div>
  );
}
