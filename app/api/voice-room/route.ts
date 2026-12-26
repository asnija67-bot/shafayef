import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const apiKey = process.env.DAILY_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "مفتاح DAILY_API_KEY غير موجود في إعدادات Vercel." },
      { status: 500 }
    );
  }

  let roomId = "";
  try {
    const body = await req.json();
    roomId = String(body?.roomId || "")
      .replace(/[^A-Za-z0-9_-]/g, "")
      .slice(0, 60);
  } catch {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }

  if (!roomId) {
    return NextResponse.json({ error: "roomId مطلوب" }, { status: 400 });
  }

  const roomName = `shafayef-${roomId}`;
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
  };

  try {
    // 1) Try to fetch existing Daily room first
    const getRes = await fetch(
      `https://api.daily.co/v1/rooms/${encodeURIComponent(roomName)}`,
      { headers }
    );
    if (getRes.ok) {
      const existing = await getRes.json();
      if (existing?.url) {
        return NextResponse.json({ url: existing.url, roomName });
      }
    }

    // 2) Otherwise create it cleanly with audio-first properties
    const createRes = await fetch("https://api.daily.co/v1/rooms", {
      method: "POST",
      headers,
      body: JSON.stringify({
        name: roomName,
        privacy: "public",
        properties: {
          enable_chat: false,
          start_video_off: true,
          start_audio_off: true,
          enable_screenshare: false,
        },
      }),
    });

    if (!createRes.ok) {
      const errText = await createRes.text();
      return NextResponse.json(
        {
          error: `Daily API رفض الطلب (${createRes.status}) — تأكد من DAILY_API_KEY.`,
          details: errText.slice(0, 200),
        },
        { status: 502 }
      );
    }

    const created = await createRes.json();
    if (!created?.url) {
      return NextResponse.json(
        { error: "Daily مرجّعش رابط الغرفة." },
        { status: 502 }
      );
    }

    return NextResponse.json({ url: created.url, roomName });
  } catch {
    return NextResponse.json(
      { error: "حصل خطأ في السيرفر أثناء إنشاء غرفة الصوت." },
      { status: 500 }
    );
  }
}
