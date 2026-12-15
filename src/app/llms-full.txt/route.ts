import { NextResponse } from "next/server";
import { buildLlmsTxt } from "@/lib/llms-txt";

/** /llms-full.txt - the complete version of /llms.txt: every article, plus the Arabic projects, articles and FAQs. */
export async function GET() {
  return new NextResponse(await buildLlmsTxt(true), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
