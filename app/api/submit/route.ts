// Forwards RSVPs and wishes to the Google Apps Script web app (see google-apps-script/Code.gs),
// which appends them to the "RSVP" and "Wishes" sheets. The script URL stays server-side.

import { NextResponse } from "next/server";

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

export async function POST(req: Request) {
  const url = process.env.GOOGLE_SCRIPT_URL;
  if (!url) return NextResponse.json({ ok: false, error: "GOOGLE_SCRIPT_URL is not configured" }, { status: 500 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  let payload: Record<string, unknown>;
  if (body.type === "rsvp") {
    const name = clip(body.name, 100);
    const guests = Math.min(20, Math.max(1, Math.floor(Number(body.guests) || 1)));
    if (!name || typeof body.attending !== "boolean") return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
    payload = { type: "rsvp", name, attending: body.attending, guests: body.attending ? guests : 0, invitedAs: clip(body.invitedAs, 100) };
  } else if (body.type === "wish") {
    const name = clip(body.name, 100);
    // keep line breaks in wishes, just trim and cap them
    const message = typeof body.message === "string" ? body.message.trim().slice(0, 1000) : "";
    if (!name || !message) return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
    payload = { type: "wish", name, message, invitedAs: clip(body.invitedAs, 100) };
  } else {
    return NextResponse.json({ ok: false, error: "Unknown type" }, { status: 400 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      cache: "no-store",
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !data?.ok) return NextResponse.json({ ok: false, error: data?.error || "Sheet rejected the entry" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not reach Google Sheets" }, { status: 502 });
  }
}
