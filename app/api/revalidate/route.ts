import { revalidatePath, revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

type Body = { _type?: string; slug?: { current?: string } };

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return new Response("SANITY_REVALIDATE_SECRET is not configured", { status: 500 });
  }
  try {
    const { isValidSignature, body } = await parseBody<Body>(request, secret);
    if (isValidSignature !== true) return new Response("Invalid signature", { status: 401 });

    revalidateTag("post");
    revalidatePath("/");
    revalidatePath("/post");
    revalidatePath("/post/[slug]", "page");
    revalidatePath("/sitemap.xml");
    if (body?.slug?.current) revalidatePath(`/post/${body.slug.current}`);
    return Response.json({ revalidated: true, now: Date.now() });
  } catch (error) {
    return new Response(error instanceof Error ? error.message : "Error revalidating", { status: 500 });
  }
}
