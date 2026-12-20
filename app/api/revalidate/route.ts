import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const secret = process.env.HEADLESS_REVALIDATE_TOKEN;
  const headerToken = request.headers.get("x-revalidate-token");
  const queryToken = request.nextUrl.searchParams.get("token");

  if (secret && headerToken !== secret && queryToken !== secret) {
    return NextResponse.json({ message: "Invalid token" }, { status: 401 });
  }

  let slug: string | undefined;
  try {
    const body = await request.json();
    if (typeof body?.slug === "string" && body.slug.trim()) {
      slug = body.slug.trim();
    }
  } catch {
    // Empty or non-JSON body is fine; revalidate /blog
  }

  revalidatePath("/blog");
  if (slug) {
    revalidatePath(`/blog/${slug}`);
  }

  return NextResponse.json({
    revalidated: true,
    paths: slug ? ["/blog", `/blog/${slug}`] : ["/blog"],
    now: Date.now(),
  });
}
