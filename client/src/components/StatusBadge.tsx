import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  type?: "claim" | "charge";
}

export function StatusBadge({ status, type = "claim" }: StatusBadgeProps) {
  // Normalize status for comparison
  const s = status.toLowerCase();

  let variant = "bg-gray-100 text-gray-700 border-gray-200";

  if (type === "claim") {
    if (s === "pending") variant = "bg-amber-100 text-amber-700 border-amber-200";
    else if (s === "hold") variant = "bg-rose-100 text-rose-700 border-rose-200";
    else if (s === "approved") variant = "bg-emerald-100 text-emerald-700 border-emerald-200";
    else if (s === "rejected") variant = "bg-slate-100 text-slate-700 border-slate-200";
  } else {
    // File Charge Status
    if (s === "pending") variant = "bg-amber-50 text-amber-600 border-amber-100";
    else if (s === "complete") variant = "bg-blue-50 text-blue-600 border-blue-100";
  }

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variant
      )}
    >
      {status}
    </span>
  );
}
