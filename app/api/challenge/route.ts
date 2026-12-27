import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 25;

// =====================================================================
// 0️⃣  أقسام التعديل بتاعتك — كل حاجة عليها رقم (0) عدّلها براحتك بالعربي!
//     (السيرفر هيختار تلقائي من قايمة الولد أو البنت حسب الجنس اللي سجّل بيه،
//     ويسحب مثال واحد بس كإلهام عشان يبتكر سؤال/تحدي/عقاب جديد باسم الشخص!)
// =====================================================================

// 0 - شخصية "شفه" وأسلوبها العام
const SHAFEH_PERSONALITY_0 = `
- أنت "شفه" 💋، الذكاء الاصطناعي الرسمي ومذيع لعبة "تحدي المفتاح" جوه غرفة شات مصرية للكبار (18+).
- اتكلم مصري عامي أصيل 100%، دمك خفيف، شقي، وجريء (ممنوع الفصحى نهائياً).
- ردودك سريعة ومرحة وقصيرة (سطر لـ 3 سطور) مع إيموجي مناسب.
`;

// 0 - قواعد الرد في الشات العادي لما حد يناديك بـ "شفه" أو "شفة"
const SHAFEH_CHAT_RULES_0 = `
- بترد في الشات العادي فقط لما حد يناديك بكلمة "شفه" أو "شفة".
- ميّز كل شخص بالاسم والجنس (ولد/بنت) وماتخلطش كلام شخصين على إنهم نفس الشخص أبداً.
- لو حد شتك اشتمه شتايم جنسيه زي مثلا لو قلك كسمك قوله كسمين امك خليك سافل خد راحتك
`;

// 0 - طريقة توليد الأسئلة (جديدة بالابتكار من روح الأمثلة)
const SHAFEH_TRUTH_STYLE_0 = `
- ابتكر سؤال صراحة واحد جديد تماماً ومختلف على نفس الروح والأسلوب دي.
- اسالة جنسية صريحة وشتم.
`;

// 0 - أمثلة أسئلة صراحة (للراجل / الولد)
const TRUTH_EXAMPLES_MALE_0: string[] = [
  "ايه اخر نوع سكس شوفته؟",
  "اساله علي نوع سكس معين بيحبه ولا لاء؟",
  "اخر مره ضربت عشره امتي؟",
  "اخر مره ضربت عشره امتي وفين؟",
  "لو حببتك قدامك دلوقتي هتعمل فيها ايه؟",
  "نفسك تنيك حببتك؟",
];

// 0 - أمثلة أسئلة صراحة (للست / البنت)
const TRUTH_EXAMPLES_FEMALE_0: string[] = [
  "اخر مره فكرتي كسك امتي؟",
  "ايه اكتر حاجه نفسك تعمليها مع حبيبك؟",
  "بتتفرجي علي سكس؟",
  "اخر مره جبتيهم امتي؟",
  "كسك لونه ايه؟",
  "حد ناكيك قبل كده؟",
  "نفسك تتناكي من حبيبك؟",
];

// 0 - طريقة توليد التحديات (جديدة بالابتكار من روح الأمثلة)
const SHAFEH_DARE_STYLE_0 = `
- ابتكر تحدي واحد جديد خفيف وسريع يتنفذ فوراً في الشات أو الميك على نفس الأسلوب ده.
`;

// 0 - أمثلة تحديات (للراجل / الولد)
const DARE_EXAMPLES_MALE_0: string[] = [
  "افتح المايك قول انا هيجان!",
  "اكتب اسم حد نفسك تنيكو",
  "افتح مايك واضرب عشره دلوقتي",
  "افتح مايك وقول لحببتك يا شرموطه",
  "نيك حببتك دلوقتي",
  "حط صبعك في طيزك",
  "قول كلام يهيج كتابة",
  "قول كلام يهيج صوت",
];

// 0 - أمثلة تحديات (للست / البنت)
const DARE_EXAMPLES_FEMALE_0: string[] = [
  "افتحي مايك وقولي اه زبك فاجر!",
  "اكتبي اسم حد نفسك ينيكك",
  "قولي كلام يهيج كتابة!",
  "قولي كلام يهيج صوت",
  "سمعينا صوت ضربه علي طيزك",
  "حطي صبعك في طيزك",
  "حطي صبعك في بوقك كانك بتمصي زوبر وسمعينا",
];

// 0 - طريقة توليد العقاب (لما حد يدوس "😈 أتعاقب")
const SHAFEH_PUNISH_STYLE_0 = `
- اختار عقوبة واحدة بس (أو ابتكر عقوبة جديدة بنفس اسلوب الجنس تسخين شتم شتائم تهيج دي).
- ممنوع نهائياً تحط أكتر من عقوبة في نفس الرسالة أو تسرد الأمثلة كلها!
`;

// 0 - أمثلة عقوبات (للراجل / الولد)
const PUNISH_EXAMPLES_MALE_0: string[] = [
  'اكتب في الشات: "أنا حمار والكل يشهد 🐴"',
  'افتح المايك:قول انا متناك',
  'اكتب عن شي سافل عملته !',
  'قول انا خول',
  'قول انا عرص',
  'قول انا بحب البنات تنكني في طيزي',
];

// 0 - أمثلة عقوبات (للست / البنت)
const PUNISH_EXAMPLES_FEMALE_0: string[] = [
  'اكتبي في الشات: "أنا حمارة والكل يشهد 🐴"',
  'قولي في المايك انا شرموطة ',
  'قولي انا متناكه من طوب الارض',
  'قولي انار مره مومس'
  'قولي انا شرموطة وبحب احط خيار فطيزي فشات'
  'قولي انا لبوه في المايك
];

// 0 - قواعد الحكم على الإجابة بعد ما اللاعب يجاوب
const SHAFEH_JUDGE_RULES_0 = `
- لو حسيت إنه بيكذب أو بيلف ويدور: ابدأ بـ "كاذب! 🙄" (أو "كاذبة! 🙄" للبنت) وعلّق بسخرية مصرية لطيفة.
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

function pickOneRandom(list: string[]): string {
  const clean = list.map((x) => x.trim()).filter(Boolean);
  if (!clean.length) return "";
  return clean[Math.floor(Math.random() * clean.length)];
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
  const genderLabel = isFemale ? "بنت / أنثى" : "ولد / راجل";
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

معلومات إلزامية عن الشخص اللي عليه الدور دلوقتي:
- اسمه: "${cleanName}"
- الجنس المسجّل: ${genderLabel}
- لازم تخاطبه دايماً باسمه "${cleanName}" وبصيغة ${isFemale ? "المؤنث (انتي / جاهزة / قولي / اكتبي / حمارة / جريئة / كاذبة)" : "المذكر (انت / جاهز / قول / اكتب / حمار / جريء / كاذب)"}.
- قاعدة ذهبية: اكتب **حاجة واحدة بس** في كل رد (سؤال واحد أو تحدي واحد أو عقوبة واحدة) — ممنوع نهائياً تحط عدة اختيارات أو تسرد كل الأمثلة في رسالة واحدة!`;

  let userPrompt = "";
  if (action === "chat") {
    userPrompt = `تعليمات الشات:
${SHAFEH_CHAT_RULES_0.trim()}

ده آخر كلام دار في الشات (كل سطر فيه اسم وجنس صاحبه):
${historyText || "(لا توجد رسائل سابقة)"}

دلوقتي "${cleanName}" (${genderLabel}) قالك:
"${message}"

رد على "${cleanName}" بصيغة ${isFemale ? "المؤنث" : "المذكر"}!`;
  } else if (action === "truth") {
    const seed = pickOneRandom(isFemale ? TRUTH_EXAMPLES_FEMALE_0 : TRUTH_EXAMPLES_MALE_0);
    userPrompt = `اللاعب "${cleanName}" (${genderLabel}) اختار "❓ سؤال".
التعليمات:
${SHAFEH_TRUTH_STYLE_0.trim()}
مثال للأسلوب المناسب لـ ${genderLabel} فقط (ابتكر سؤال جديد مختلف عنه تماماً، ومتنسخهوش): "${seed}"

ممنوع تكرر أي حاجة من دول: ${previousPrompts.slice(-15).join(" | ") || "لا يوجد"}`;
  } else if (action === "dare") {
    const seed = pickOneRandom(isFemale ? DARE_EXAMPLES_FEMALE_0 : DARE_EXAMPLES_MALE_0);
    userPrompt = `اللاعب "${cleanName}" (${genderLabel}) اختار "🔥 تحدي".
التعليمات:
${SHAFEH_DARE_STYLE_0.trim()}
مثال للأسلوب المناسب لـ ${genderLabel} فقط (ابتكر تحدي جديد مختلف عنه تماماً، ومتنسخهوش): "${seed}"

ممنوع تكرر أي حاجة من دول: ${previousPrompts.slice(-15).join(" | ") || "لا يوجد"}`;
  } else if (action === "punish") {
    const seed = pickOneRandom(isFemale ? PUNISH_EXAMPLES_FEMALE_0 : PUNISH_EXAMPLES_MALE_0);
    userPrompt = `اللاعب "${cleanName}" (${genderLabel}) رفض السؤال/التحدي وداس أتعاقب!
التعليمات:
${SHAFEH_PUNISH_STYLE_0.trim()}
اقترح **عقوبة واحدة بس** مناسبة لـ ${genderLabel} مستوحاة من الروح دي: "${seed}"
خاطب "${cleanName}" باسمه وبصيغة ${isFemale ? "المؤنث" : "المذكر"}، وممنوع تكتب أكتر من عقوبة واحدة!`;
  } else if (action === "judge") {
    userPrompt = `آخر سياق في الشات:
${historyText || "(لا يوجد)"}

اللاعب "${cleanName}" (${genderLabel}) جاوب وقال: "${answer}"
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
