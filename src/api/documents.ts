import { documentApi, aiApi } from "./client";
import type { UploadResponse, HealthStatus, Metrics } from "../types";

export async function uploadDocument(file: File): Promise<UploadResponse> {
  const form = new FormData();
  form.append("file", file);
  const { data } = await documentApi.post<UploadResponse>(
    "/documents/upload",
    form,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return data;
}

export async function getAiHealth(): Promise<HealthStatus> {
  try {
    const { data } = await aiApi.get<HealthStatus>("/health");
    return data;
  } catch {
    return { status: "offline" };
  }
}

export async function getAiMetrics(): Promise<Metrics | null> {
  try {
    const { data } = await aiApi.get<Metrics>("/metrics");
    return data;
  } catch {
    return null;
  }
}
