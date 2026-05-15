"use client";

import { CheckCircle2, AlertCircle, X } from "lucide-react";

export function Toast({
  message,
  type = "success",
  onClose,
}: {
  message: string;
  type?: "success" | "error";
  onClose?: () => void;
}) {
  if (!message) return null;

  const Icon = type === "error" ? AlertCircle : CheckCircle2;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl border border-surface-700 bg-surface-900 px-4 py-3 text-sm text-white shadow-2xl">
      <Icon className={type === "error" ? "h-4 w-4 text-red-400" : "h-4 w-4 text-green-400"} />
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="text-surface-500 hover:text-white">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
