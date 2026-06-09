import fs from "fs";
import path from "path";

export type VideoFile = {
  role: string;
  name: string;
  url: string;
};

const FILE_SERVER_URL = process.env.FILE_SERVER_URL;
console.log("🚀 ~ FILE_SERVER_URL:", FILE_SERVER_URL)
// e.g. http://123.123.123.123:3001

export async function getVideosByRoles(roles: string[]) {
  const results = [];

  for (const role of roles) {
    const roleConverted = role.toLocaleLowerCase().replace(" ", "_")
    try {
      const res = await fetch(
        `${FILE_SERVER_URL}/${roleConverted}}`
      );
      console.log("🚀 ~ getVideosByRoles ~ res:", res)
    
      if (!res.ok) continue;

      const data = await res.json();
      results.push(...data);
    } catch (err) {
      console.error(`Failed role ${role}:`, err);
    }
  }

  return results;
}