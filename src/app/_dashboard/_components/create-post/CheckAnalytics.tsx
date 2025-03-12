import { cn } from "@/lib/utils";
import { Clipboard, ClipboardCheck } from "lucide-react";
import { useEffect, useState } from "react";

const copyText =
  '<script async src="https://postribute.com/pbanalytics.js"></script>';

export default function CheckAnalytics() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;

    const timeoutId = setTimeout(() => {
      setCopied(false);
    }, 2000);

    // Cleanup function to clear the timeout if the component unmounts
    return () => clearTimeout(timeoutId);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(copyText);
        setCopied(true);
      }}
      className="relative w-full rounded-xl border p-4 text-start"
    >
      {copyText}
      <div className="absolute right-3 top-3 flex items-center">
        {copied ? (
          <>
            <ClipboardCheck className="h-4 w-4" />
            <span className="ml-1 text-sm">Copied</span>
          </>
        ) : (
          <Clipboard className="h-4 w-4" />
        )}
      </div>
    </button>
  );
}
