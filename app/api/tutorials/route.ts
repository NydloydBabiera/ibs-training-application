import { NextRequest, NextResponse } from "next/server";

const FILE_SERVER = process.env.FILE_SERVER_URL;

function formatTitle(filename: string) {
  return filename
    .replace(/\.[^/.]+$/, "") // remove extension
    .replace(/_/g, " ")       // replace underscores with spaces
    .replace(/\b\w/g, (char) => char.toUpperCase()); // capitalize words
}

export async function GET(req: NextRequest) {
  const roles = JSON.parse(
    req.nextUrl.searchParams.get("roles") || "[]"
  );

  const videos: any[] = [];

  for (const role of roles) {
    const transformRole = role.toLowerCase().replace(" ", "_");
    console.log("🚀 ~ GET ~ transformRole:", transformRole)

    try {
      const response = await fetch(
        `${FILE_SERVER}/${encodeURIComponent(transformRole)}/`
      );

      const html = await response.text();

      const matches = [
        ...html.matchAll(/href="([^"]+\.(mp4|webm|mov))"/gi),
      ];

      matches.forEach((match) => {
        const fileName = match[1];

        videos.push({
          role,
          name: fileName,
          url: `${FILE_SERVER}/${transformRole}/${fileName}`,
          title: formatTitle(fileName)
        });
      });
    } catch (error) {
      console.error(error);
    }
  }

  return NextResponse.json(videos);
}