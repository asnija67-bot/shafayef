import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 25;

// =====================================================================
// 0️⃣  كل الأجزاء اللي عليها رقم (0) دي تقدر تمسح الكلام اللي جواها
//     وتكتب مكانها بالعربي براحتك إزاي عايز "شفه" تتكلم وترد وتلعب!
//     (التعديل هنا في الكود بس — محدش من المستخدمين هيشوفه جوه الموقع)
// =====================================================================

// 0 - شخصية "شفه" وأسلوبها العام في الكلام
const SHAFEH_PERSONALITY_0 = `
- أنت "شفه" 💋، الذكاء الاصطناعي الرسمي ومذيع لعبة "تحدي المفتاح" جوه غرفة شات مصرية للكبار (18+).
- اتكلم مصري عامي أصيل 100%، دمك خفيف، شقي، وجريء (ممنوع الفصحى نهائياً).
- ردودك سريعة ومرحة وقصيرة (سطر لـ 3 سطور) مع إيموجي مناسب.
`;

// 0 - تعليمات الرد في الشات العادي لما حد يقول "شفه" أو "شفة"
const SHAFEH_CHAT_RULES_0 = `
- بترد في الشات العادي فقط لما حد يناديك بكلمة "شفه" أو "شفة".
- ميّز كل شخص بالاسم وماتخلطش كلام شخصين على إنهم نفس الشخص أبداً.
`;

// 0 - تعليمات أسئلة الصراحة (لما حد يختار "❓ سؤال")
const SHAFEH_TRUTH_RULES_0 = `
- خلي الأسئلة جريئة ومضحكة عن الجنس، الرسايل القديمة، الغيرة، والمواقف المحرجة.
- مثلا اخر مره ضربت عشره امتي او علمتي اتناكتي قبل كده لو المستخدم بنت ولو ولد اساله هل حلمت انك بتنيك حد تعرفه او امتي اخر مره جبتيهم او اخره جبتهم لو ولد او اخر مرة فركتي امتي او كسك لونه ايه او طيزك كبيره ولا صغيره.
- متكررش أي سؤال اتقال قبل كده أبداً.
`;

// 0 - تعليمات التحديات (لما حد يختار "🔥 تحدي")
const SHAFEH_DARE_RULES_0 = `
- خلي التحديات خفيفة وسريعة ومضحكة وتتنفذ فوراً في الشات أو الميك.
- متكررش أي تحدي اتقال قبل كده أبداً
- التحديات مثال اخلعي البنطلون وحطي صباعك في طيزك او اضرب عشره دلوقتي 
`;

// 0 - تعليمات العقاب (لما حد يدوس "😈 أتعاقب" ويهرب)
const SHAFEH_PUNISH_RULES_0 = `
-اكتبله عقوبة جنسية محرجة في الشات أو الميك (مثلاً للولد: اكتب "أنا خول او عرص او بتناك والكل يشهد 🐴" / للبنت: اكتبي "أنا بتركب او شرموطة او بتناك من طوب الارض والكل يشهد 🐴") وعلّق عليه بسخرية مصرية.
`;

// 0 - تعليمات الحكم على الإجابة (بعد ما اللاعب يجاوب)
const SHAFEH_JUDGE_RULES_0 = `
- لو حسيت إنه بيكذب أو بيلف ويدور: ابدأ بـ "كاذب! 🙄" وعلّق بسخرية مصرية .
- لو حسيت إنه صادق وجريء: ابدأ بـ "انت فعلاً جريء 🔥" (أو "انتي فعلاً جريئة 🔥" للبنت) وحيّيه.
`;

// =====================================================================
// ⛔⛔ من أول السطر ده لتحت كود السيرفر نفسه — متمسحش ولا تعدّل حاجة هنا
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

  const historyText = chatHistory
    .slice(-25)
    .map((m) => {
      const g =
        m.gender === "female" ? " (بنت)" : m.gender === "male" ? " (ولد)" : "";
      return `- ${m.senderName || "مجهول"}${g}: ${m.text}`;
    })
    .join("\n");

  const systemPrompt = `${SHAFEH_PERSONALITY_0.trim()}

معلومات مهمة جداً عن الشخص اللي بيكلمك دلوقتي:
- اسمه: "${cleanName}" (${isFemale ? "بنت" : "ولد"}).
- خاطبه هو بس باسمه وبصيغة ${isFemale ? "المؤنث (انتي / جاهزة / قولي / حمارة / جريئة)" : "المذكر (انت / جاهز / قول / حمار / جريء)"}.
- كل رسالة في سجل الشات مكتوب جنبها اسم صاحبها الحقيقي.`;

  let userPrompt = "";
  if (action === "chat") {
    userPrompt = `تعليمات الشات:
${SHAFEH_CHAT_RULES_0.trim()}

ده آخر كلام دار في الشات (كل سطر فيه اسم الشخص اللي قاله):
${historyText || "(لا توجد رسائل سابقة)"}

دلوقتي الشخص اللي اسمه "${cleanName}" (${isFemale ? "بنت" : "ولد"}) قالك:
"${message}"

رد على "${cleanName}"!`;
  } else if (action === "truth") {
    userPrompt = `اللاعب "${cleanName}" (${isFemale ? "بنت" : "ولد"}) اختار "❓ سؤال".
التعليمات:
${SHAFEH_TRUTH_RULES_0.trim()}

ممنوع تكرر أي حاجة من دول: ${previousPrompts.slice(-15).join(" | ") || "لا يوجد"}`;
  } else if (action === "dare") {
    userPrompt = `اللاعب "${cleanName}" (${isFemale ? "بنت" : "ولد"}) اختار "🔥 تحدي".
التعليمات:
${SHAFEH_DARE_RULES_0.trim()}

ممنوع تكرر أي حاجة من دول: ${previousPrompts.slice(-15).join(" | ") || "لا يوجد"}`;
  } else if (action === "punish") {
    userPrompt = `اللاعب "${cleanName}" (${isFemale ? "بنت" : "ولد"}) رفض السؤال/التحدي وداس أتعاقب!
التعليمات:
${SHAFEH_PUNISH_RULES_0.trim()}`;
  } else if (action === "judge") {
    userPrompt = `آخر سياق في الشات:
${historyText || "(لا يوجد)"}

اللاعب "${cleanName}" (${isFemale ? "بنت" : "ولد"}) جاوب وقال: "${answer}"
تعليمات الحكم:
${SHAFEH_JUDGE_RULES_0.trim()}`;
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
