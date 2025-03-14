import { env } from "@/env";
import { parse } from "node-html-parser";

export default async function isScriptIncluded(url: string) {
  const response = await fetch(url, { mode: "no-cors" });
  const html = await response.text();
  const doc = parse(html);

  // Look for the script in both <head> and <body>
  const script = doc.querySelector(
    `script[async][src="${env.NODE_ENV === "production" ? "https://postribute.com" : "http://localhost:3000"}/api/analytics/script.js"]`,
  );

  return !!script; // Convert to boolean
}
