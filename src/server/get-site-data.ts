import { parse } from "node-html-parser";

export default async function getSiteData(url: string) {
  const response = await fetch(url, { mode: "no-cors" });
  const html = await response.text();

  const doc = parse(html);

  // Get the values of the meta tags
  const title =
    doc.querySelector('meta[property="og:title"]')?.getAttribute("content") ??
    doc.querySelector('meta[name="og:title"]')?.getAttribute("content") ??
    doc.querySelector("title")?.textContent;

  const image =
    doc.querySelector('meta[property="og:image"]')?.getAttribute("content") ??
    doc.querySelector('meta[name="og:image"]')?.getAttribute("content");

  return {
    title,
    image,
  };
}
