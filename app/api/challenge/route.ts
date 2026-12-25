import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 25;

// =====================================================================
// 👇 اكتب هنا براحتك عايز "شفه" يتصرف إزاي ويقول أسئلة وتحديات زي إيه بالظبط 👇
// (التعديل هنا في الكود بس — محدش من المستخدمين هيشوف الخانة دي جوه الموقع)
// =====================================================================
const SHAFEH_CUSTOM_RULES = `
- خلي الأسئلة جريئة ومضحكة عن الكراش، الرسايل القديمة، الغيرة، والمواقف المحرجة.
- خلي التحديات خفيفة وسريعة وتتنفذ فوراً في الشات أو الميك.
- في حالة العقاب (لما حد يرفض السؤال أو التحدي): خليه عقاب كوميدي محرج زي إنه يكتب "أنا حمار والكل يشهد" أو يقولها في الميك أو يبعت جملة مضحكة قدام الكل.
`;
// =====================================================================

type ChallengeAction = "truth" | "dare" | "punish" | "judge" | "chat";

interface ChatLine {
  senderName: string;
  gender?: string;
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
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "مفتاح GEMINI_API_KEY غير موجود في إعدادات Vercel." },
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
  const model = (process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
  const cleanName = (playerName || "صديق").trim();
  const customBlock = SHAFEH_CUSTOM_RULES.trim()
    ? `\n\nتوجيهات صاحب الموقع (التزم بيها بدقة):\n${SHAFEH_CUSTOM_RULES.trim()}`
    : "";

  const historyText = chatHistory
    .slice(-25)
    .map((m) => {
      const g =
        m.gender === "female" ? " (بنت)" : m.gender === "male" ? " (ولد)" : "";
      return `- ${m.senderName || "مجهول"}${g}: ${m.text}`;
    })
    .join("\n");

  const systemPrompt = `أنت "شفه" 💋، الذكاء الاصطناعي الرسمي ومذيع لعبة "تحدي المفتاح" جوه غرفة شات مصرية للكبار (18+).
شخصيتك وقواعدك:
- اتكلم مصري عامي أصيل 100%، دمك خفيف، شقي، وجريء (ممنوع الفصحى نهائياً).
- مهم جداً: كل رسالة في سجل الشات مكتوب جنبها اسم صاحبها الحقيقي. ميّز كل شخص بالاسم وما تخلطش كلام شخصين على إنهم نفس الشخص أبداً!
- الشخص اللي بيكلمك أو عليه الدور دلوقتي اسمه "${cleanName}" (${isFemale ? "بنت" : "ولد"}). خاطبه هو بس باسمه وبصيغة ${isFemale ? "المؤنث (انتي / جاهزة / قولي / حمارة / جريئة)" : "المذكر (انت / جاهز / قول / حمار / جريء)"}.
- بترد في الشات العادي فقط لما حد يناديك بكلمة "شفه" أو "شفة" أو في أدوار لعبة "تحدي المفتاح".
- في أسئلة وتحديات اللعبة: خليك جريء، محرج، ومضحك جداً بروح سهرات الصحاب 18+، بدون أي محتوى جنسي صريح أو غير قانوني أو مؤذي.
- متكررش أي سؤال أو تحدي اتقال قبل كده أبداً.
- ردودك سريعة ومرحة وقصيرة (سطر لـ 3 سطور) مع إيموجي مناسب.${customBlock}`;

  let userPrompt = "";
  if (action === "chat") {
    userPrompt = `ده آخر كلام دار في الشات (كل سطر فيه اسم الشخص اللي قاله):
${historyText || "(لا توجد رسائل سابقة)"}

دلوقتي الشخص اللي اسمه "${cleanName}" (${isFemale ? "بنت" : "ولد"}) هو اللي ناداك وقالك:
"${message}"

رد على "${cleanName}" باللهجة المصرية، وميّزه عن باقي الأشخاص بالاسم!`;
  } else if (action === "truth") {
    userPrompt = `اللاعب اللي اسمه "${cleanName}" (${isFemale ? "بنت" : "ولد"}) اختار "❓ سؤال" في لعبة تحدي المفتاح.
طلّعله سؤال صراحة جريء ومحرج جداً ومضحك باللهجة المصرية (جديد ومختلف تماماً، وملتزم بتوجيهات صاحب الموقع فوق).
ممنوع تكرر أي حاجة من دول: ${previousPrompts.slice(-15).join(" | ") || "لا يوجد"}`;
  } else if (action === "dare") {
    userPrompt = `اللاعب اللي اسمه "${cleanName}" (${isFemale ? "بنت" : "ولد"}) اختار "🔥 تحدي" في لعبة تحدي المفتاح.
طلّعله تحدي مضحك وسهل التنفيذ فوراً في الشات أو الميك (جديد ومختلف تماماً، وملتزم بتوجيهات صاحب الموقع فوق).
ممنوع تكرر أي حاجة من دول: ${previousPrompts.slice(-15).join(" | ") || "لا يوجد"}`;
  } else if (action === "punish") {
    userPrompt = `اللاعب اللي اسمه "${cleanName}" (${isFemale ? "بنت" : "ولد"}) رفض السؤال/التحدي وهرب!
اكتبله عقوبة مضحكة ومحترمة ومحرجة في الشات أو الميك (مثلاً: ${isFemale ? 'اكتبي في الشات "أنا حمارة والكل يشهد 🐴" أو قوليها في الميك' : 'اكتب في الشات "أنا حمار والكل يشهد 🐴" أو قولها في الميك'}) وعلّق عليه بسخرية مصرية لطيفة!`;
  } else if (action === "judge") {
    userPrompt = `آخر سياق في الشات (كل سطر باسم صاحبه):
${historyText || "(لا يوجد)"}

اللاعب "${cleanName}" (${isFemale ? "بنت" : "ولد"}) جاوب وقال: "${answer}"
احكم على إجابة "${cleanName}" بنفسك كـ "شفه" بلهجة مصرية:
- لو حسيت إنه بيكذب أو بيلف ويدور: ابدأ بـ "كاذب! 🙄" وعلّق بسخرية مصرية لطيفة.
- لو حسيت إنه صادق وجريء: ابدأ بـ "${isFemale ? "انتي فعلاً جريئة 🔥" : "انت فعلاً جريء 🔥"}" وحيّيه.`;
  } else {
    return NextResponse.json({ error: "action غير معروف" }, { status: 400 });
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const res = await fetch(url, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig: { maxOutputTokens: 600 },
      }),
    });
    clearTimeout(timer);

    if (!res.ok) {
      const errText = await res.text();
      let msg = `Gemini API رفض الطلب (${res.status}) — تأكد من المفتاح.`;
      if (res.status === 400 || res.status === 403) {
        msg = `مفتاح GEMINI_API_KEY غير صحيح أو مرفوض (${res.status}). تأكد إنك نسخته كامل بدون مسافات.`;
      } else if (res.status === 404) {
        msg = `الموديل ${model} غير متاح (${res.status}) — جرب تغير GEMINI_MODEL في Vercel.`;
      } else if (res.status === 429) {
        msg = "عدّيت حد الطلبات المجاني دلوقتي (429) — استنى ثواني وجرب تاني.";
      }
      return NextResponse.json(
        { error: msg, status: res.status, details: errText.slice(0, 220) },
        { status: 502 }
      );
    }

    const data = await res.json();
    const parts: Array<{ text?: string; thought?: boolean }> =
      data?.candidates?.[0]?.content?.parts || [];
    const reply = parts
      .filter((p) => !p?.thought && typeof p?.text === "string")
      .map((p) => p.text)
      .join("")
      .trim();

    if (!reply) {
      return NextResponse.json(
        { error: "Gemini مرجّعش رد (ممكن الفلتر وقّف الرد أو التوكنز خلصت) — جرب تاني." },
        { status: 502 }
      );
    }
    return NextResponse.json({ reply });
  } catch (err: unknown) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        error: isAbort
          ? "الاتصال بـ Gemini أخد وقت طويل (Timeout) — جرب تبعت تاني."
          : "حصل خطأ في السيرفر أثناء الاتصال بـ Gemini.",
      },
      { status: 504 }
    );
  }
}
