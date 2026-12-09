import type { NextRequest } from "next/server";
import { getSanityWriteClient } from "@/sanity/lib/client";
import { enquiryInterests } from "@/lib/content";

export const runtime = "nodejs";

const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX = 5;

function rateLimit(key: string) {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX) return false;
  entry.count += 1;
  return true;
}

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (!rateLimit(ip)) {
    return Response.json({ ok: false, error: "Too many requests." }, { status: 429 });
  }

  let input: Record<string, unknown>;
  try {
    input = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Could not read that request." }, { status: 400 });
  }
  // Honeypot: bots that fill every field get a quiet success.
  if (text(input.company, 200)) return Response.json({ ok: true }, { status: 201 });

  const name = text(input.name, 80);
  const email = text(input.email, 160);
  const interest = enquiryInterests.includes(text(input.interest, 64) as never)
    ? text(input.interest, 64)
    : "General enquiry";

  if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ ok: false, error: "Please add your name and a valid email." }, { status: 422 });
  }

  const client = getSanityWriteClient();
  if (!client) {
    // Report failure so the form opens the visitor's mail app instead of
    // claiming an enquiry was sent when nobody could receive it.
    return Response.json({ ok: false, error: "Enquiries are not configured." }, { status: 503 });
  }
  try {
    await client.create({
      _type: "enquiry",
      name,
      email,
      interest,
      dates: text(input.dates, 120),
      message: text(input.message, 2000),
      submittedAt: new Date().toISOString(),
      handled: false,
    });
  } catch (error) {
    console.error("Could not save enquiry to Sanity", error);
    return Response.json({ ok: false, error: "Could not save the enquiry." }, { status: 503 });
  }
  return Response.json({ ok: true, saved: true }, { status: 201 });
}
