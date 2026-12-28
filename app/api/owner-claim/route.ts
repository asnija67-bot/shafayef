import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export const runtime = "nodejs";

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}

export async function POST(req: NextRequest) {
  const expectedSecret = (process.env.OWNER_SECRET_CODE || "").trim();
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  const supaUrl = (
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    "https://oykxphicwljtputuzpts.supabase.co"
  ).trim();

  if (!expectedSecret) {
    return NextResponse.json(
      { error: "متغير OWNER_SECRET_CODE غير مضاف في إعدادات Vercel." },
      { status: 500 }
    );
  }
  if (!serviceKey) {
    return NextResponse.json(
      { error: "متغير SUPABASE_SERVICE_ROLE_KEY غير مضاف في إعدادات Vercel." },
      { status: 500 }
    );
  }

  let body: {
    deviceKey?: string;
    secretCode?: string;
    displayName?: string;
    gender?: string;
    avatarUrl?: string;
    bio?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }

  const secretCode = (body.secretCode || "").trim();
  const deviceKey = (body.deviceKey || "").trim();
  const displayName = (body.displayName || "المالك").trim().slice(0, 40);
  const gender = body.gender === "female" ? "female" : "male";
  const avatarUrl = typeof body.avatarUrl === "string" ? body.avatarUrl : "";
  const bio = typeof body.bio === "string" ? body.bio.slice(0, 180) : "";

  if (!deviceKey) {
    return NextResponse.json({ error: "معرف الجهاز مفقود." }, { status: 400 });
  }
  if (!secretCode || !safeEqual(secretCode, expectedSecret)) {
    return NextResponse.json({ error: "كود المالك غير صحيح!" }, { status: 403 });
  }

  const headers = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    "Content-Type": "application/json",
    Prefer: "return=representation",
  };

  try {
    // 1. Delete any temporary non-owner row that currently holds this device_key
    await fetch(
      `${supaUrl}/rest/v1/profiles?device_key=eq.${encodeURIComponent(deviceKey)}&id=neq.1`,
      { method: "DELETE", headers }
    );

    // 2. Check if id=1 already exists
    const checkRes = await fetch(
      `${supaUrl}/rest/v1/profiles?id=eq.1&select=*`,
      { headers }
    );
    const existing = checkRes.ok ? await checkRes.json() : [];

    let savedProfile = null;
    if (Array.isArray(existing) && existing.length > 0) {
      const prevBadges: string[] = Array.isArray(existing[0].badges)
        ? existing[0].badges
        : [];
      const mergedBadges = Array.from(new Set(["owner", "xmas2027", ...prevBadges]));
      const patchRes = await fetch(`${supaUrl}/rest/v1/profiles?id=eq.1`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({
          device_key: deviceKey,
          display_name: displayName || existing[0].display_name,
          gender,
          avatar_url: avatarUrl || existing[0].avatar_url || "",
          bio: bio || existing[0].bio || "",
          badges: mergedBadges,
          is_owner: true,
          updated_at: new Date().toISOString(),
        }),
      });
      if (!patchRes.ok) {
        const err = await patchRes.text();
        return NextResponse.json(
          { error: "تعذر تحديث بروفايل المالك: " + err.slice(0, 140) },
          { status: 500 }
        );
      }
      const rows = await patchRes.json();
      savedProfile = rows[0] || null;
    } else {
      const insRes = await fetch(`${supaUrl}/rest/v1/profiles`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          id: 1,
          device_key: deviceKey,
          display_name: displayName,
          gender,
          avatar_url: avatarUrl,
          bio,
          badges: ["owner", "xmas2027"],
          stats: { messages: 0, photos: 0, games: 0, punishments: 0, songs: 0 },
          is_owner: true,
        }),
      });
      if (!insRes.ok) {
        const err = await insRes.text();
        return NextResponse.json(
          { error: "تعذر إنشاء بروفايل المالك: " + err.slice(0, 140) },
          { status: 500 }
        );
      }
      const rows = await insRes.json();
      savedProfile = rows[0] || null;
    }

    return NextResponse.json({ ok: true, profile: savedProfile });
  } catch (e) {
    return NextResponse.json(
      { error: "خطأ في الاتصال بقاعدة البيانات." },
      { status: 500 }
    );
  }
}
