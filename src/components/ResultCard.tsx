import React from "react";
import { CheckCircle, AlertTriangle, Tag, Users, AlignLeft, ExternalLink } from "lucide-react";
import type { ProcessedDocument } from "../types";

interface ResultCardProps {
  doc: ProcessedDocument;
}

export function ResultCard({ doc }: ResultCardProps) {
  const statusColour =
    doc.status === "completed"
      ? "text-emerald-400"
      : doc.status === "partial"
      ? "text-amber-400"
      : "text-red-400";

  const StatusIcon = doc.status === "completed" ? CheckCircle : AlertTriangle;

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-white truncate max-w-xs">{doc.fileName}</p>
          <p className="text-xs text-slate-500 mt-0.5">{doc.documentId}</p>
        </div>
        <span className={`flex items-center gap-1.5 text-sm font-medium ${statusColour}`}>
          <StatusIcon size={15} />
          {doc.status}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <Chip icon={<Tag size={12} />} label={doc.classification} colour="indigo" />
        <Chip icon={<Users size={12} />} label={`${doc.entityCount} entities`} colour="violet" />
        <Chip icon={null} label={`${Math.round(doc.confidence * 100)}% confidence`} colour="slate" />
      </div>

      {doc.summary && doc.summary !== "[LLM summarisation disabled]" && (
        <div>
          <p className="flex items-center gap-1 text-xs font-medium text-slate-400 mb-1">
            <AlignLeft size={12} />
            Summary
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">{doc.summary}</p>
        </div>
      )}

      {doc.entities && doc.entities.length > 0 && (
        <div>
          <p className="text-xs font-medium text-slate-400 mb-2">Top Entities</p>
          <div className="flex flex-wrap gap-1.5">
            {doc.entities.slice(0, 12).map((e, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-full text-xs bg-slate-800 text-slate-300 border border-slate-700"
              >
                <span className="text-brand-400 font-mono mr-1">{e.label}</span>
                {e.text}
              </span>
            ))}
          </div>
        </div>
      )}

      <a
        href={doc.blobUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300 transition-colors"
      >
        <ExternalLink size={12} />
        View in storage
      </a>
    </div>
  );
}

function Chip({
  icon,
  label,
  colour,
}: {
  icon: React.ReactNode;
  label: string;
  colour: "indigo" | "violet" | "slate";
}) {
  const cls = {
    indigo: "bg-indigo-900/50 text-indigo-300 border-indigo-800",
    violet: "bg-violet-900/50 text-violet-300 border-violet-800",
    slate: "bg-slate-800 text-slate-300 border-slate-700",
  }[colour];

  return (
    <span className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs border capitalize ${cls}`}>
      {icon}
      {label}
    </span>
  );
}
