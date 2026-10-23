import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, FileType } from "lucide-react";

interface DropZoneProps {
  onFile: (file: File) => void;
  disabled?: boolean;
}

const ACCEPTED = {
  "application/pdf": [".pdf"],
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/tiff": [".tiff", ".tif"],
};

export function DropZone({ onFile, disabled }: DropZoneProps) {
  const onDrop = useCallback(
    (accepted: File[]) => {
      if (accepted[0]) onFile(accepted[0]);
    },
    [onFile]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED,
    maxFiles: 1,
    disabled,
  });

  return (
    <div
      {...getRootProps()}
      className={`relative flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-8 py-16 transition-colors cursor-pointer select-none ${
        isDragActive
          ? "border-brand-500 bg-brand-900/20"
          : "border-slate-700 bg-slate-900/40 hover:border-brand-600 hover:bg-slate-900/60"
      } ${disabled ? "opacity-50 pointer-events-none" : ""}`}
    >
      <input {...getInputProps()} />
      <div className="rounded-full bg-brand-900/50 p-4 text-brand-400">
        {isDragActive ? (
          <FileType size={32} strokeWidth={1.5} />
        ) : (
          <UploadCloud size={32} strokeWidth={1.5} />
        )}
      </div>
      <div className="text-center">
        <p className="text-base font-medium text-slate-200">
          {isDragActive ? "Drop it here" : "Drag & drop a document"}
        </p>
        <p className="mt-1 text-sm text-slate-500">
          or click to browse · PDF, PNG, JPG, TIFF
        </p>
      </div>
    </div>
  );
}
