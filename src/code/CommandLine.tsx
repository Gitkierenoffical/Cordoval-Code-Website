import { useState } from "react";

export function CommandLine({
  command,
  note,
  tone = "light",
}: {
  command: string;
  note?: string;
  tone?: "light" | "dark";
}) {
  const [copied, setCopied] = useState(false);
  const dark = tone === "dark";

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-3 min-w-0">
      {note ? (
        <p className={`mb-2 text-sm leading-relaxed ${dark ? "text-[#E7EEFF]" : "text-[#1C2E5A]"}`}>{note}</p>
      ) : null}
      <pre
        className={`max-w-full overflow-x-auto rounded-xl px-4 py-3 font-mono text-sm leading-6 ${
          dark ? "bg-[#07111F] text-[#E7EEFF] ring-1 ring-white/15" : "bg-[#07111F] text-[#E7EEFF]"
        }`}
      >
        <code className="whitespace-pre-wrap break-all">{command}</code>
      </pre>
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? "Copied" : `Copy ${command}`}
        className={`mt-2 inline-flex min-h-11 items-center rounded-xl px-4 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
          dark
            ? "bg-white text-[#0A5CFF] hover:bg-[#E8F0FF] focus-visible:outline-white"
            : "bg-[#0A5CFF] text-white hover:bg-[#0847CC] focus-visible:outline-[#0A5CFF]"
        }`}
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <p className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </p>
    </div>
  );
}
