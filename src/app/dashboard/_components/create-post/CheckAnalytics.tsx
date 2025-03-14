import GoogleTrack from "@/components/GoogleTrack";
import { Clipboard, ClipboardCheck } from "lucide-react";
import { useEffect, useState } from "react";

const copyText =
  '<script async src="https://postribute.com/api/analytics/script.js"></script>';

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
      className="relative w-full break-all rounded-xl border p-4 text-start"
    >
      <GoogleTrack eventName="create-post-3" />

      {copyText}
      <div className="bg-muted absolute right-2 top-2 flex items-center rounded-md p-1">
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
