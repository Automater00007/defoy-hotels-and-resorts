import type { NextRequest } from "next/server";
import { getSanityWriteClient } from "@/sanity/lib/client";

export const runtime = "nodejs";

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: NextRequest) {
  let input: Record<string, unknown>;
  try {
    input = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Could not read that request." }, { status: 400 });
  }
  if (text(input.company, 200)) return Response.json({ ok: true }, { status: 201 });

  const name = text(input.name, 80);
  const body = text(input.body, 1500);
  const rating = Number.parseInt(text(input.rating, 2), 10);
  if (name.length < 2 || body.length < 10 || rating < 1 || rating > 5) {
    return Response.json({ ok: false, error: "Please check your review." }, { status: 422 });
  }

  const client = getSanityWriteClient();
  if (!client) return Response.json({ ok: false, error: "Reviews are unavailable right now." }, { status: 503 });
  try {
    await client.create({
      _type: "review",
      status: "pending",
      name,
      location: text(input.location, 80),
      rating,
      body,
      title: text(input.title, 120),
      source: "website",
      submittedAt: new Date().toISOString(),
    });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    return new Response(error instanceof Error ? error.message : "Could not save review", { status: 500 });
  }
}
