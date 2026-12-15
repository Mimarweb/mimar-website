import { NextResponse } from "next/server";
import { buildLlmsTxt } from "@/lib/llms-txt";

/** /llms.txt - the short summary for AI assistants; /llms-full.txt has everything (see `buildLlmsTxt`). */
export async function GET() {
  return new NextResponse(await buildLlmsTxt(false), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
