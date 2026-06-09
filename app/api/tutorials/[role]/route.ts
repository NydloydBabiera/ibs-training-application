import fs from "fs";
import path from "path";

export const runtime = "nodejs";

const BASE_PATH = "/var/www/html/tutorials";

const normalizeRole = (role: string) =>
  role.toLowerCase().replace(/\s+/g, "_").trim();

export async function GET(
  req: Request,
  { params }: { params: Promise<{ role: string }> }
) {
  try {
    const { role } = await params;

    const cleanRole = normalizeRole(role);
    const rolePath = path.join(BASE_PATH, cleanRole);

    console.log("ROLE PATH:", rolePath);

    if (!fs.existsSync(rolePath)) {
      return Response.json(
        { error: "Folder not found", role: cleanRole },
        { status: 404 }
      );
    }

    const files = fs.readdirSync(rolePath);

    const videos = files
      .filter((f) => f.endsWith(".mp4"))
      .map((file) => ({
        name: file,
        url: `${process.env.FILE_SERVER_URL}/tutorials/${cleanRole}/${file}`,
      }));

    return Response.json(videos);
  } catch (err: any) {
    console.error("API ERROR:", err);

    return Response.json(
      { error: "Server crash", details: err.message },
      { status: 500 }
    );
  }
}