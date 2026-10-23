export type UploadStatus = "idle" | "uploading" | "success" | "error";

export interface UploadResponse {
  message: string;
  blobUrl: string;
}

export interface Entity {
  text: string;
  label: string;
  start: number;
  end: number;
}

export interface ProcessedDocument {
  documentId: string;
  fileName: string;
  status: "completed" | "failed" | "partial";
  classification: string;
  confidence: number;
  summary: string;
  entities: Entity[];
  entityCount: number;
  blobUrl: string;
  processedAt: string;
}

export interface HealthStatus {
  status: "healthy" | "degraded" | "unhealthy" | "offline";
  service?: string;
  rabbitmq?: string;
  version?: string;
}

export interface Metrics {
  documents_processed: number;
  documents_failed: number;
  documents_partial: number;
  avg_processing_time_ms?: number;
}
