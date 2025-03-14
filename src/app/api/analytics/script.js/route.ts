import { NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "script.txt");

// export async function OPTION() {
//   return Response.json({ ok: true });
// }

export async function GET(request: Request) {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");

  console.log("Request originated from:", { origin, referer });

  // Get the full path to the script

  try {
    const file = await fs.readFile(filePath);

    // Serve the script
    return new NextResponse(file, {
      headers: {
        "Content-Type": "application/javascript; charset=UTF-8",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET",
        // "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  } catch (error) {
    console.error("Error serving the script:", error);
    return NextResponse.json(
      { error: "Error serving the script" },
      {
        status: 404,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET",
          // "Access-Control-Allow-Headers": "Content-Type",
        },
      },
    );
  }
}
