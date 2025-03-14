// import { parse } from "node-html-parser";
import ogs from "open-graph-scraper";

// export default async function getSiteData(url: string) {
//   const response = await fetch(url, { mode: "no-cors" });
//   const html = await response.text();
//
//   const doc = parse(html);
//
//   // Get the values of the meta tags
//   const title =
//     doc.querySelector('meta[property="og:title"]')?.getAttribute("content") ??
//     doc.querySelector('meta[name="og:title"]')?.getAttribute("content") ??
//     doc.querySelector("title")?.textContent;
//
//   const image =
//     doc.querySelector('meta[property="og:image"]')?.getAttribute("content") ??
//     doc.querySelector('meta[name="og:image"]')?.getAttribute("content");
//
//   return {
//     title,
//     image,
//   };
// }

export default async function getSiteData(url: string) {
  const graph = await ogs({ url });
  if (graph.error) {
    throw new Error("Graph error");
  }

  const image =
    graph.result.ogImage?.[0]?.url ?? graph.result.twitterImage?.[0]?.url;
  const title = graph.result.ogTitle ?? graph.result.dcTitle;

  return {
    title,
    image,
  };
}
