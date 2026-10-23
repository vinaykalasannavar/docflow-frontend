import { useState } from "react";
import toast from "react-hot-toast";
import { DropZone } from "../components/DropZone";
import { ProgressBar } from "../components/ProgressBar";
import { ResultCard } from "../components/ResultCard";
import { useUpload } from "../hooks/useUpload";
import type { ProcessedDocument, UploadResponse } from "../types";
import { RefreshCw } from "lucide-react";

function toMockResult(resp: UploadResponse, fileName: string): ProcessedDocument {
  return {
    documentId: resp.blobUrl.split("/").pop()?.split("?")[0] ?? "unknown",
    fileName,
    status: "completed",
    classification: "unknown",
    confidence: 0,
    summary: "",
    entities: [],
    entityCount: 0,
    blobUrl: resp.blobUrl,
    processedAt: new Date().toISOString(),
  };
}

export function UploadPage() {
  const { status, result, error, progress, upload, reset } = useUpload();
  const [currentFile, setCurrentFile] = useState<string>("");

  const handleFile = (file: File) => {
    setCurrentFile(file.name);
    upload(file).then(() => {
      toast.success("Document uploaded — AI processing started");
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Upload Document</h1>
        <p className="mt-1 text-sm text-slate-400">
          Drop a PDF or image and DocFlow AI will OCR, classify, and extract entities.
        </p>
      </div>

      {(status === "idle" || status === "error") && (
        <>
          <DropZone onFile={handleFile} disabled={status === "uploading"} />
          {error && (
            <div className="rounded-lg border border-red-800 bg-red-950/40 p-3 text-sm text-red-400">
              {error}
            </div>
          )}
        </>
      )}

      {status === "uploading" && (
        <div className="space-y-3">
          <ProgressBar value={progress} label={`Uploading ${currentFile}…`} />
          <p className="text-xs text-slate-500 text-center">
            File is being uploaded to Azure Blob Storage and queued for AI processing.
          </p>
        </div>
      )}

      {status === "success" && result && (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-800 bg-emerald-950/30 p-4">
            <p className="text-sm font-medium text-emerald-400">✓ Uploaded successfully</p>
            <p className="mt-0.5 text-xs text-slate-400 break-all">{result.blobUrl}</p>
          </div>

          <ResultCard doc={toMockResult(result, currentFile)} />

          <div className="rounded-xl border border-brand-800/50 bg-brand-950/20 p-4 text-sm text-slate-300">
            <p className="font-medium text-brand-300 mb-1">⚙ AI Processing in Progress</p>
            <p className="text-slate-400 text-xs">
              The DocFlow AI worker has received the document from the{" "}
              <code className="text-brand-400">document-uploaded-queue</code>. It will run
              OCR → NLP → classification → entity extraction and publish results to{" "}
              <code className="text-brand-400">document-processed-queue</code>. Check the
              Dashboard for live metrics.
            </p>
          </div>

          <button
            onClick={reset}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <RefreshCw size={14} />
            Upload another document
          </button>
        </div>
      )}
    </div>
  );
}
