import { NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";

const imageFolderPath = path.join(process.cwd(), "public/");

// export async function OPTION() {
//   return Response.json({ ok: true });
// }

export async function GET(
  request: Request,
  { params }: { params: Promise<{ trackId: string }> },
) {
  const { trackId } = await params; // 'a', 'b', or 'c'
  console.log({ trackId });
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");

  console.log("Request originated from:", { origin, referer });

  // Get the full path to the image
  const imagePath = path.join(imageFolderPath, "stamp.jpg");

  try {
    const file = await fs.readFile(imagePath);

    // Serve the image
    return new NextResponse(file, {
      headers: { "Content-Type": "image/jpeg" },
    });
  } catch (error) {
    console.error("Error serving image:", error);
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }
}
