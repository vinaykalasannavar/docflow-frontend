import { useState, useEffect } from "react";
import { getAiHealth, getAiMetrics } from "../api/documents";
import type { HealthStatus, Metrics } from "../types";

export function useServiceHealth(intervalMs = 15_000) {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [metrics, setMetrics] = useState<Metrics | null>(null);

  const refresh = async () => {
    const [h, m] = await Promise.all([getAiHealth(), getAiMetrics()]);
    setHealth(h);
    setMetrics(m);
  };

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return { health, metrics, refresh };
}
