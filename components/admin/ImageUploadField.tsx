"use client";

import { ImagePlus, Loader2 } from "lucide-react";
import { type ChangeEvent, useState } from "react";

type ImageUploadFieldProps = {
  label: string;
  folder: "events" | "gallery" | "stories";
  value: string;
  onChange: (nextUrl: string) => void;
};

async function resizeImageBeforeUpload(file: File): Promise<File> {
  if (typeof window === "undefined" || !file.type.startsWith("image/")) {
    return file;
  }

  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 1400;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const width = Math.max(1, Math.round(img.width * scale));
      const height = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve(file);
            return;
          }
          const baseName = file.name.replace(/\.[^.]+$/, "");
          resolve(new File([blob], `${baseName}.webp`, { type: "image/webp" }));
        },
        "image/webp",
        0.84,
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };
    img.src = objectUrl;
  });
}

export function ImageUploadField({ label, folder, value, onChange }: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileSelect(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const optimized = await resizeImageBeforeUpload(file);
      const body = new FormData();
      body.append("file", optimized);
      body.append("folder", folder);

      const response = await fetch("/api/admin/media", { method: "POST", body });
      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        setError(data.error ?? "Upload failed. You can also paste an image URL below.");
        setUploading(false);
        return;
      }

      onChange(data.url);
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-sm font-bold text-ink">{label}</label>
        <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-ink bg-bg px-3 text-xs font-bold text-ink hover:bg-surface">
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <ImagePlus className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
          )}
          <span>{uploading ? "Resizing & uploading..." : "Upload Photo (Auto-Resized)"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            disabled={uploading}
            onChange={(e) => void handleFileSelect(e)}
            className="sr-only"
          />
        </label>
      </div>

      <input
        type="text"
        placeholder="Uploaded URL or paste external image path..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[44px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
      />

      {error ? <p className="text-xs font-semibold text-danger">{error}</p> : null}
    </div>
  );
}
