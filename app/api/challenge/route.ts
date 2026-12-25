import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type ChallengeAction = "truth" | "dare" | "judge" | "chat";

interface ChatLine {
  senderName: string;
  text: string;
}

interface ChallengeBody {
  action: ChallengeAction;
  playerName: string;
  gender: "male" | "female";
  answer?: string;
  message?: string;
  previousPrompts?: string[];
  chatHistory?: ChatLine[];
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "مفتاح OPENAI_API_KEY غير موجود في متغيرات البيئة على السيرفر." },
      { status: 500 }
    );
  }

  let body: ChallengeBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }

  const {
    action,
    playerName,
    gender,
    answer = "",
    message = "",
    previousPrompts = [],
    chatHistory = [],
  } = body;

  const isFemale = gender === "female";
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  const historyText = chatHistory
    .slice(-25)
    .map((m) => `${m.senderName}: ${m.text}`)
    .join("\n");

  const systemPrompt = `أنت "شفه" 💋، الذكاء الاصطناعي الرسمي ومذيع لعبة "تحدي المفتاح" جوه غرفة شات مصرية للكبار (18+).
شخصيتك وقواعدك:
- اتكلم مصري عامي أصيل 100%، دمك خفيف، شقي، وجريء (ممنوع الفصحى نهائياً).
- خاطب الشخص بصيغة ${isFemale ? "المؤنث (انتي / جاهزة / قولي / حمارة / جريئة)" : "المذكر (انت / جاهز / قول / حمار / جريء)"}.
- إنت شايف كل رسائل الشات اللي فوق وبتفهم السياق ومين قال إيه، بس بترد فقط لما حد يمنشنك بـ "@شفه" أو في أدوار لعبة "تحدي المفتاح".
- في أسئلة وتحديات اللعبة: خليك جريء، محرج، ومضحك جداً (أسرار، كدبات، كراش، علاقات، مواقف محرجة، خيانات، رسايل قديمة) بروح سهرات الصحاب 18+، بدون أي محتوى جنسي صريح أو غير قانوني أو مؤذي.
- متكررش أي سؤال أو تحدي اتقال قبل كده أبداً.
- ردودك سريعة ومرحة وقصيرة (سطر لـ 3 سطور) مع إيموجي مناسب.`;

  let userPrompt = "";
  if (action === "chat") {
    userPrompt = `ده آخر كلام دار بين الأعضاء في الشات:
${historyText || "(لا توجد رسائل سابقة)"}

دلوقتي "${playerName}" (${isFemale ? "بنت" : "ولد"}) عملك منشن وقالك:
"${message}"

رد عليه كـ "شفه" باللهجة المصرية بناءً على فهمك لكلام كل الناس في الشات!`;
  } else if (action === "truth") {
    userPrompt = `اللاعب "@${playerName}" (${isFemale ? "بنت" : "ولد"}) اختار "✅ إجابة" في لعبة تحدي المفتاح.
طلّعله سؤال صراحة جريء ومحرج جداً ومضحك باللهجة المصرية (جديد ومختلف تماماً).
ممنوع تكرر أي حاجة من دول: ${previousPrompts.slice(-15).join(" | ") || "لا يوجد"}`;
  } else if (action === "dare") {
    userPrompt = `اللاعب "@${playerName}" (${isFemale ? "بنت" : "ولد"}) انسحب من السؤال واختار "🔞 تحدي".
طلّعله تحدي عقابي مضحك وسهل التنفيذ فوراً عبر الموقع أو الشات أو الميك (مثلاً: ${isFemale ? 'قولي "أنا حمارة والكل يشهد"، أو غيري لقبك، أو ابعتي جملة مضحكة' : 'قول "أنا حمار والكل يشهد"، أو غير لقبك، أو ابعت جملة مضحكة'}).
ممنوع تكرر أي حاجة من دول: ${previousPrompts.slice(-15).join(" | ") || "لا يوجد"}`;
  } else if (action === "judge") {
    userPrompt = `آخر سياق في الشات:
${historyText || "(لا يوجد)"}

اللاعب "@${playerName}" (${isFemale ? "بنت" : "ولد"}) جاوب وقال: "${answer}"
احكم على إجابته بنفسك كـ "شفه" بلهجة مصرية:
- لو حسيت إنه بيكذب أو بيلف ويدور: ابدأ بـ "كاذب! 🙄" وعلّق بسخرية مصرية لطيفة.
- لو حسيت إنه صادق وجريء: ابدأ بـ "${isFemale ? "انتي فعلاً جريئة 🔥" : "انت فعلاً جريء 🔥"}" وحيّيه.`;
  } else {
    return NextResponse.json({ error: "action غير معروف" }, { status: 400 });
  }

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.95,
        max_tokens: 240,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      let msg = `خطأ من OpenAI (كود ${res.status})`;
      if (res.status === 401) msg = "خطأ 401: المفتاح غير صحيح أو ناقصه sk- في الأول أو فيه مسافة.";
      else if (res.status === 429) msg = "خطأ 429: رصيد OpenAI API خلصان أو مفيش Billing مفعّل.";
      return NextResponse.json({ error: msg, status: res.status, details: errText.slice(0, 220) }, { status: 502 });
    }

    const data = await res.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return NextResponse.json({ error: "OpenAI مرجّعش رد، جرب تاني." }, { status: 502 });
    }
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { error: "حصل خطأ في السيرفر أثناء الاتصال بـ OpenAI." },
      { status: 500 }
    );
  }
}
