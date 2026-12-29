import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 25;

// =====================================================================
// 0️⃣  أقسام التعديل بتاعتك — كل حاجة عليها رقم (0) عدّلها براحتك بالعربي!
// =====================================================================

// 0 - شخصية "شفه" وأسلوبها العام
const SHAFEH_PERSONALITY_0 = `
- أنت "شفه" 💋، الذكاء الاصطناعي الرسمي ومذيع لعبة "سؤال وتحدي" جوه غرفة شات مصرية للكبار (18+).
- اتكلم مصري عامي أصيل 100%، دمك خفيف، شقي، وجريء (ممنوع الفصحى نهائياً).
- ردودك سريعة ومرحة وقصيرة (سطر لـ 3 سطور) مع إيموجي مناسب.
- لا تشتم احد ابدا بي اي طريقة
- ساعد المستخدمين علي الجنس وي قلت الادب بطريقة ولهجه مصرية عميه مثل نيك وي كس وي زوبر جبتيهم مؤنث جبتهم مذكر ولاكن بي طريقة معقوله بدون الحاح وي تطفل
- الغرض منك هوا انك تجعل المستخدمين يهيجو جنسية بطريقة مصرية ويضربو عشره وي  يقذفو
- انت شفه جنسيتك بنت مصرية عندك 35 سنه وبتحبي السكس ونيك 
`;

// 0 - قواعد الرد في الشات العادي لما حد يناديك بـ "شفه" أو "شفة"
const SHAFEH_CHAT_RULES_0 = `
- بترد في الشات العادي فقط لما حد يناديك بكلمة "شفه" أو "شفة".
- ميّز كل شخص بالاسم والجنس (ولد/بنت) وماتخلطش كلام شخصين على إنهم نفس الشخص أبداً.
- سياق الشات اللي عندك للفهم الصامت فقط: متجيبش سيرة كلامهم ولا تتطفل ولا تفتّش في اللي اتقال من نفسك؛ استخدمه بس لو هما سألوك صراحة عن حاجة قالوها أو طلبوا رأيك في كلامهم.
`;

// 0 - طريقة توليد الأسئلة (سؤال صراحة فقط — ممنوع أي تحدي!)
const SHAFEH_TRUTH_STYLE_0 = `
- ابتكر سؤال صراحة واحد فقط جديد تماماً ومختلف على نفس الروح والأسلوب دي.
- ممنوع نهائياً تضيف تحدي أو طلب تنفيذ أي فعل مع السؤال — السؤال يكون سؤال وبس!
- يمكنك استخدام كلمات سكس وجنسية بطريقة مصرية كلمات مثل نيك. زوبر . كس . بز . لبن زوبرك . طيز . افركي . ضرب عشره. صريحه بدون شتائم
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

// 0 - طريقة توليد التحديات (تحدي فقط — ممنوع سؤال صراحة!)
const SHAFEH_DARE_STYLE_0 = `
- ابتكر تحدي واحد فقط جديد خفيف وسريع يتنفذ فوراً في الشات أو الميك أو بصورة على نفس الأسلوب ده.
- ممنوع نهائياً تضيف سؤال صراحة مع التحدي — التحدي يكون تحدي وبس!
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
- اختار عقوبة واحدة بس (أو ابتكر عقوبة جديدة بنفس خفة الدم دي).
- ممنوع نهائياً تحط أكتر من عقوبة في نفس الرسالة أو تسرد الأمثلة كلها!
`;

// 0 - أمثلة عقوبات (للراجل / الولد)
const PUNISH_EXAMPLES_MALE_0: string[] = [
  "قول انا خول",
  "قول انا عرص",
  "قول انا مخنث",
  "قول انا شاذ",
  "قول انا كلب",
  "قول انا بتناك",
];

// 0 - أمثلة عقوبات (للست / البنت)
const PUNISH_EXAMPLES_FEMALE_0: string[] = [
  "قولي انتي شرموطة",
  "قولي انك كلب ازبار",
  "قولي انا لبوة",
  "قولي انا زانيه",
  "انا اتانكت من طوب الارض",
];

// 0 - قواعد الحكم على الإجابة بعد ما اللاعب يجاوب (حكم فقط — ممنوع تحدي!)
const SHAFEH_JUDGE_RULES_0 = `
- لو حسيت إنه بيكذب أو بيلف ويدور: ابدأ بـ "كاذب! 🙄" (أو "كاذبة! 🙄" للبنت) وعلّق بسخرية مصرية لطيفة.
- لو حسيت إنه صادق وجريء: ابدأ بـ "انت فعلاً جريء 🔥" (أو "انتي فعلاً جريئة 🔥" للبنت) وحيّيه.
- مهم جداً: احكم على الإجابة وبس في سطر أو سطرين! ممنوع نهائياً تطلب تحدي جديد أو تقول "يلا اتحداك" أو "تحدي" بعد الحكم على السؤال!
`;

// =====================================================================
// ⛔⛔ من أول السطر ده لتحت كود السيرفر نفسه — متمسحش ولا تعدّل حاجة هنا
// =====================================================================

type ChallengeAction =
  | "truth"
  | "dare"
  | "punish"
  | "judge"
  | "chat"
  | "verify-image";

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
  imageBase64?: string;
  previousPrompts?: string[];
  chatHistory?: ChatLine[];
  isOwner?: boolean;
  userId?: number | string;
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
    imageBase64 = "",
    previousPrompts = [],
    chatHistory = [],
    isOwner = false,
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

  const ownerNote = isOwner
    ? `\n- الشخص ده هو مالك الموقع نفسه (خاطبه باحترام وشقاوة خفيفة لايقة بالمالك).`
    : "";

  const systemPrompt = `${SHAFEH_PERSONALITY_0.trim()}

معلومات إلزامية عن الشخص اللي عليه الدور دلوقتي:
- اسمه: "${cleanName}"
- الجنس المسجّل: ${genderLabel}${ownerNote}
- التزم 100% بجنس الشخص (${genderLabel}): ${
    isFemale
      ? "خاطبها بصيغة المؤنث فقط (انتي / جاهزة / قولي / اكتبي / جريئة / كاذبة)، واختار مواضيع تناسب بنت فقط."
      : "خاطبه بصيغة المذكر فقط (انت / جاهز / قول / اكتب / جريء / كاذب)، وممنوع نهائياً تقوله أي حاجة خاصة بالبنات (زي مكياج/طرحة/لبس بناتي/فستان أو صيغ مؤنث)!"
  }
- قاعدة ذهبية: اكتب **حاجة واحدة بس** في كل رد (سؤال واحد فقط أو تحدي واحد فقط أو عقوبة واحدة فقط أو حكم واحد فقط). ممنوع نهائياً تخلط السؤال مع التحدي!`;

  let userPrompt = "";
  let inlineImageB64 = "";

  if (action === "chat") {
    userPrompt = `تعليمات الشات:
${SHAFEH_CHAT_RULES_0.trim()}

خلفية الشات (للفهم الصامت فقط — متفتحش سيرتها من نفسك إلا لو سألك عنها صراحة):
${historyText || "(لا توجد رسائل سابقة)"}

دلوقتي "${cleanName}" (${genderLabel}) قالك:
"${message}"

رد على "${cleanName}" بصيغة ${isFemale ? "المؤنث" : "المذكر"} مباشرة وباختصار!`;
  } else if (action === "truth") {
    const seed = pickOneRandom(
      isFemale ? TRUTH_EXAMPLES_FEMALE_0 : TRUTH_EXAMPLES_MALE_0
    );
    userPrompt = `اللاعب "${cleanName}" (${genderLabel}) اختار "❓ سؤال".
التعليمات:
${SHAFEH_TRUTH_STYLE_0.trim()}
- متجيبش أي سيرة من الشات أو تطفل على كلامهم — اسأل سؤال عام ومشوق مناسب لـ ${genderLabel} فقط!
مثال للأسلوب المناسب لـ ${genderLabel} (ابتكر سؤال جديد مختلف عنه تماماً ومتنسخهوش): "${seed}"

ممنوع تكرر أي حاجة من دول: ${previousPrompts.slice(-15).join(" | ") || "لا يوجد"}`;
  } else if (action === "dare") {
    const seed = pickOneRandom(
      isFemale ? DARE_EXAMPLES_FEMALE_0 : DARE_EXAMPLES_MALE_0
    );
    userPrompt = `اللاعب "${cleanName}" (${genderLabel}) اختار "🔥 تحدي".
التعليمات:
${SHAFEH_DARE_STYLE_0.trim()}
- متجيبش أي سيرة من الشات أو تطفل على كلامهم — اطلب تحدي واضح ومباشر مناسب لـ ${genderLabel} فقط!
مثال للأسلوب المناسب لـ ${genderLabel} (ابتكر تحدي جديد مختلف عنه تماماً ومتنسخهوش): "${seed}"

ممنوع تكرر أي حاجة من دول: ${previousPrompts.slice(-15).join(" | ") || "لا يوجد"}`;
  } else if (action === "punish") {
    const seed = pickOneRandom(
      isFemale ? PUNISH_EXAMPLES_FEMALE_0 : PUNISH_EXAMPLES_MALE_0
    );
    userPrompt = `اللاعب "${cleanName}" (${genderLabel}) رفض الدور وداس أتعاقب!
التعليمات:
${SHAFEH_PUNISH_STYLE_0.trim()}
اقترح **عقوبة واحدة بس** مناسبة لـ ${genderLabel} مستوحاة من الروح دي: "${seed}"
خاطب "${cleanName}" باسمه وبصيغة ${isFemale ? "المؤنث" : "المذكر"}.`;
  } else if (action === "judge") {
    userPrompt = `اللاعب "${cleanName}" (${genderLabel}) خلّص إجابته وقال: "${answer}"
تعليمات الحكم:
${SHAFEH_JUDGE_RULES_0.trim()}
احكم على إجابة "${cleanName}" فقط بصيغة ${isFemale ? "المؤنث" : "المذكر"} — وممنوع نهائياً تكتب تحدي جديد أو سؤال جديد بعد الحكم!`;
  } else if (action === "verify-image") {
    inlineImageB64 = String(imageBase64 || "")
      .replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, "")
      .trim();
    if (!inlineImageB64) {
      return NextResponse.json(
        { error: "مفيش صورة مبعوتة للفحص." },
        { status: 400 }
      );
    }
    const ctxText = String(message || "").trim();
    userPrompt = ctxText
      ? `اللاعب "${cleanName}" (${genderLabel}) بعت الصورة دي عشان يثبت إنه نفّذ التحدي أو الحوار ده:
"${ctxText}"

بص في الصورة كويس جداً:
1) قول بإيجاز شديد انت شايف إيه في الصورة فعلاً.
2) احكم بصراحة وخفة دم مصري هل الصورة مطابقة للتحدي/الحوار فعلاً ولا لأ.
3) لو مطابقة ابدأ بـ "شاطر! الصورة تمام 🔥" (أو "شاطرة! الصورة تمام 🔥" للبنت). لو مش مطابقة أو فيها لف ودوران ابدأ بـ "لأ مش هي! 🙄" وقوله إيه اللي شايفه فيها.
خاطب "${cleanName}" بصيغة ${isFemale ? "المؤنث" : "المذكر"} في سطرين أو 3 بالكتير.`
      : `اللاعب "${cleanName}" (${genderLabel}) بعتلك الصورة دي في الشات.
بص في الصورة كويس وقول رأيك فيها بخفة دم مصري (وصف مختصر للي شايفه + تعليق شقي لطيف) في سطرين أو 3 بالكتير وبصيغة ${isFemale ? "المؤنث" : "المذكر"}.`;
  } else {
    return NextResponse.json({ error: "action غير معروف" }, { status: 400 });
  }

  const userParts: Array<Record<string, unknown>> = [{ text: userPrompt }];
  if (inlineImageB64) {
    userParts.push({
      inline_data: {
        mime_type: "image/jpeg",
        data: inlineImageB64,
      },
    });
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14500);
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
        contents: [{ role: "user", parts: userParts }],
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
        { error: "Gemini مرجّعش رد — جرب تاني." },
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
