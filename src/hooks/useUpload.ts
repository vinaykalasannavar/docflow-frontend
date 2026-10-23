import { useState, useCallback } from "react";
import { uploadDocument } from "../api/documents";
import type { UploadStatus, UploadResponse } from "../types";

export function useUpload() {
  const [status, setStatus] = useState<UploadStatus>("idle");
  const [result, setResult] = useState<UploadResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const upload = useCallback(async (file: File) => {
    setStatus("uploading");
    setError(null);
    setResult(null);
    setProgress(0);

    const ticker = setInterval(() => {
      setProgress((p) => Math.min(p + 8, 85));
    }, 300);

    try {
      const data = await uploadDocument(file);
      clearInterval(ticker);
      setProgress(100);
      setResult(data);
      setStatus("success");
    } catch (err: unknown) {
      clearInterval(ticker);
      const msg =
        err instanceof Error ? err.message : "Upload failed. Please try again.";
      setError(msg);
      setStatus("error");
      setProgress(0);
    }
  }, []);

  const reset = useCallback(() => {
    setStatus("idle");
    setResult(null);
    setError(null);
    setProgress(0);
  }, []);

  return { status, result, error, progress, upload, reset };
}
