import { readdir } from "node:fs/promises";
import path from "node:path";
const imagePattern = /\.(avif|gif|jpe?g|png|webp)$/i;
export async function getProjectImages(): Promise<string[]> { try { const files = await readdir(path.join(process.cwd(), "public", "projects")); return files.filter(file => imagePattern.test(file)).sort().map(file => `/projects/${encodeURIComponent(file)}`); } catch { return []; } }
