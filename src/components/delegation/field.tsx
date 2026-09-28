import type { ReactNode } from "react";

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex min-w-0 flex-col gap-1 text-sm text-muted">
      <span>{label}</span>
      {children}
    </label>
  );
}

export const control =
  "min-h-11 w-full rounded-md border border-line bg-bg px-3 text-base text-fg outline-none focus-visible:border-accent";
