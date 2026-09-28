import { useMemo, useState } from "react";
import { Check, Copy, Download, RotateCcw } from "lucide-react";
import { readmeMarkdown } from "@/lib/delegation/model";
import { useHouse } from "@/lib/delegation/store";

export function ReadmePanel() {
  const settings = useHouse((s) => s.settings);
  const people = useHouse((s) => s.people);
  const zones = useHouse((s) => s.zones);
  const tasks = useHouse((s) => s.tasks);
  const reset = useHouse((s) => s.reset);
  const [copied, setCopied] = useState(false);

  const md = useMemo(
    () => readmeMarkdown({ settings, people, zones, tasks }),
    [settings, people, zones, tasks],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  function download() {
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-4 font-semibold text-ink"
        >
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          {copied ? "Copied" : "Copy README"}
        </button>
        <button
          type="button"
          onClick={download}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 font-semibold text-fg"
        >
          <Download className="size-4" aria-hidden="true" />
          Download .md
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 text-muted"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Reset plan
        </button>
      </div>
      <pre className="max-h-screen overflow-auto rounded-lg border border-line bg-bg p-4 text-sm leading-relaxed whitespace-pre-wrap text-fg">
        {md}
      </pre>
    </div>
  );
}
