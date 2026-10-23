import { RefreshCw } from "lucide-react";
import { HealthBadge } from "../components/HealthBadge";
import { MetricCard } from "../components/MetricCard";
import { useServiceHealth } from "../hooks/useServiceHealth";

export function DashboardPage() {
  const { health, metrics, refresh } = useServiceHealth(15_000);

  const total =
    (metrics?.documents_processed ?? 0) +
    (metrics?.documents_failed ?? 0) +
    (metrics?.documents_partial ?? 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-400">
            Live health and processing metrics from the DocFlow AI worker.
          </p>
        </div>
        <button
          onClick={refresh}
          className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5 space-y-3">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Service Health</p>
        <div className="space-y-2">
          <HealthBadge health={health} label="AI Worker (localhost:5002)" />
          {health?.rabbitmq && (
            <div className="flex items-center gap-2 text-sm text-slate-400 pl-4 border-l border-slate-700">
              RabbitMQ:{" "}
              <span className={health.rabbitmq === "connected" ? "text-emerald-400 font-medium" : "text-red-400 font-medium"}>
                {health.rabbitmq}
              </span>
            </div>
          )}
        </div>
        {health?.version && <p className="text-xs text-slate-600">version {health.version}</p>}
        {health?.status === "offline" && (
          <p className="text-xs text-amber-500 mt-1">
            Start the AI service:{" "}
            <code className="bg-slate-800 px-1 rounded">docker compose up</code> in{" "}
            <code className="bg-slate-800 px-1 rounded">docflow-ai-service/</code>
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <MetricCard label="Processed" value={metrics?.documents_processed ?? null} colour="emerald" />
        <MetricCard label="Partial" value={metrics?.documents_partial ?? null} colour="amber" />
        <MetricCard label="Failed" value={metrics?.documents_failed ?? null} colour="red" />
        <MetricCard label="Total" value={total || null} />
      </div>

      {metrics?.avg_processing_time_ms !== undefined && (
        <MetricCard
          label="Avg Processing Time"
          value={`${Math.round(metrics.avg_processing_time_ms)} ms`}
          sub="per document"
        />
      )}

      <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-4">Pipeline Stages</p>
        <div className="flex flex-wrap gap-2">
          {[
            { n: "1", label: "Download Blob" },
            { n: "2", label: "OCR (Tesseract)" },
            { n: "3", label: "NLP Pre-processing" },
            { n: "4", label: "Classification" },
            { n: "5", label: "Entity Extraction" },
            { n: "6", label: "LLM Summary" },
          ].map((s) => (
            <div
              key={s.n}
              className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2"
            >
              <span className="w-5 h-5 rounded-full bg-brand-700 text-white text-xs font-bold flex items-center justify-center">
                {s.n}
              </span>
              <span className="text-xs text-slate-300">{s.label}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-600">
          Stages 1–2 are fatal. Stages 3–6 are non-fatal and result in a{" "}
          <span className="text-amber-400">partial</span> status.
        </p>
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5 space-y-2">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">RabbitMQ Queues</p>
        <QueueRow name="document-uploaded-queue" role="Consume — triggers AI pipeline" colour="indigo" />
        <QueueRow name="document-processed-queue" role="Publish — AI results" colour="emerald" />
        <QueueRow name="document-dlq" role="Dead-letter — failed after max retries" colour="red" />
      </div>
    </div>
  );
}

function QueueRow({ name, role, colour }: { name: string; role: string; colour: "indigo" | "emerald" | "red" }) {
  const dot = { indigo: "bg-indigo-500", emerald: "bg-emerald-500", red: "bg-red-500" }[colour];
  return (
    <div className="flex items-start gap-3">
      <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${dot}`} />
      <div>
        <code className="text-xs text-slate-200 font-mono">{name}</code>
        <p className="text-xs text-slate-500">{role}</p>
      </div>
    </div>
  );
}
