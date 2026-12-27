import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

function base64Url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function signLiveKitJwt(
  apiKey: string,
  apiSecret: string,
  roomName: string,
  identity: string,
  name: string
): string {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "HS256", typ: "JWT" };
  const payload = {
    iss: apiKey,
    sub: identity,
    name: name || "ضيف",
    nbf: now - 10,
    exp: now + 6 * 3600,
    video: {
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    },
  };

  const encodedHeader = base64Url(JSON.stringify(header));
  const encodedPayload = base64Url(JSON.stringify(payload));
  const signingInput = `${encodedHeader}.${encodedPayload}`;
  const signature = crypto
    .createHmac("sha256", apiSecret)
    .update(signingInput)
    .digest();

  return `${signingInput}.${base64Url(signature)}`;
}

export async function POST(req: NextRequest) {
  const livekitUrl = process.env.LIVEKIT_URL?.trim();
  const apiKey = process.env.LIVEKIT_API_KEY?.trim();
  const apiSecret = process.env.LIVEKIT_API_SECRET?.trim();

  if (!livekitUrl || !apiKey || !apiSecret) {
    const missing = [
      !livekitUrl ? "LIVEKIT_URL" : "",
      !apiKey ? "LIVEKIT_API_KEY" : "",
      !apiSecret ? "LIVEKIT_API_SECRET" : "",
    ]
      .filter(Boolean)
      .join(", ");

    return NextResponse.json(
      { error: `ناقص في إعدادات Vercel: ${missing}` },
      { status: 500 }
    );
  }

  let roomId = "";
  let identity = "";
  let name = "ضيف";
  try {
    const body = await req.json();
    roomId = String(body?.roomId || "")
      .replace(/[^A-Za-z0-9_-]/g, "")
      .slice(0, 60);
    identity = String(body?.identity || "")
      .replace(/[^A-Za-z0-9_-]/g, "")
      .slice(0, 60);
    name = String(body?.name || "ضيف").slice(0, 40);
  } catch {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }

  if (!roomId) {
    return NextResponse.json({ error: "roomId مطلوب" }, { status: 400 });
  }

  if (!identity) {
    identity = `u-${crypto.randomBytes(6).toString("hex")}`;
  }

  const roomName = `shafayef-${roomId}`;
  const normalizedUrl = livekitUrl.startsWith("http")
    ? livekitUrl.replace(/^http/, "ws")
    : livekitUrl;

  const token = signLiveKitJwt(apiKey, apiSecret, roomName, identity, name);

  return NextResponse.json({
    url: normalizedUrl,
    token,
    roomName,
  });
}
