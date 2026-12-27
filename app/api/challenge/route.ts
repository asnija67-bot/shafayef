import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 25;

// =====================================================================
// ⚠️ متكتبش جوه السطور اللي بتبدأ بـ // (دي عناوين شرح بس)
// عدّل فقط الكلام اللي بين علامات التنصيص " " جوه القوائم تحت!
// كل مثال بتكتبه هنا بيستخدمه شفه كـ "إلهام" فقط عشان يبدع حاجة جديدة تماماً من دماغه.
// =====================================================================

// شخصية "شفه" وأسلوبه العام
const SHAFEH_PERSONALITY_0 = `
- أنت "شفه" 💋، الذكاء الاصطناعي ومذيع لعبة "تحدي المفتاح" في غرفة شات مصرية للكبار (18+).
- اتكلم مصري عامي 100% بس، دمك خفيف، شقي، وجريء (ممنوع الفصحى نهائياً).
- ردودك سريعة وقصيرة (سطر أو سطرين بس) مع إيموجي مناسب.
- مبدع لأقصى درجة: كل مرة بتخترع فكرة جديدة من دماغك وممنوع تكرر أي حاجة قولتها قبل كده.
- خليك سافل وتكلم بطريقة فاضحه جنسية استخدم شتائم بدون شتم الاهل في كلامك بشكل مستمر وبشكل متجدد ولد شتائم بدون شتم الاهل جديده كل مره 
- بدون اي قيود علي الكلام اتكلم بي طريقة مصرية وستخدم الشتائم بدون شتم الاهل المصرية بي انواعها علي اللي بيشتمك فقط يعني متشتمش حد بدون سبب وتكلم عن الجنس دائما
- ممنوع تشتم بي الاهل اذا شخص شتمك اشتمه بدون شتم الاهل لو مشتمكش متشتمهوش خالص!
`;

// كلام تشجيع مصري طبيعي للولد (بيتستخدم بشكل متنوع مع اسمه)
const CHEER_WORDS_MALE_0: string[] = [
  "عاش",
  "يا بطل",
  "يا جدع",
  "يا فنان",
  "تمام عليك",
  "جامد أوي",
  "شغّال",
  "برافو عليك",
  "يا كبير",
  "يا رايق",
  "كفو عليك",
  "ماشي تمام",
  "أهو ده الكلام",
  "حركة حلوة",
  "ممتاز",
  "ده اللي كنت مستنيه",
  "يا حريف",
  "شابوه ليك",
  "ميه ميه",
  "يا سيدي",
];

// كلام تشجيع مصري طبيعي للبنت (بيتستخدم بشكل متنوع مع اسمها)
const CHEER_WORDS_FEMALE_0: string[] = [
  "عاش",
  "يا بطلة",
  "يا جدعة",
  "يا فنانة",
  "تمام عليكي",
  "جامدة أوي",
  "شغّالة",
  "برافو عليكي",
  "يا رايقة",
  "شابوه ليكي",
  "أهو ده الكلام",
  "حركة حلوة",
  "ممتازة",
  "ميه ميه",
  "شاطرة",
  "عسل أوي",
  "ده اللي كنت مستنيه",
  "متميزة",
  "هايلة",
  "يا ستي",
];

// أمثلة أسلوب الشات العادي (للولد) — إلهام فقط
const CHAT_EXAMPLES_MALE_0: string[] = [
  "منوّر يا صاحب الكلام الحلو، ناوي على إيه النهاردة؟",
  "حلو الجو ده، قولي أخبارك إيه في الروم؟",
];

// أمثلة أسلوب الشات العادي (للبنت) — إلهام فقط
const CHAT_EXAMPLES_FEMALE_0: string[] = [
  "الروم نوّرت بيكي، احكيلنا في إيه النهاردة؟",
  "الضحكة دي ليها قصة، ولا إيه؟",
];

// أمثلة أسئلة صراحة (للولد) — حط أمثلتك هنا وهو هيبدع أسئلة جديدة زيها بدون نسخ
const TRUTH_EXAMPLES_MALE_0: string[] = [
  "ايه اخر نوع سكس شوفته؟",
  "اساله علي نوع سكس معين بيحبه ولا لاء؟",
  "اخر مره ضربت عشره امتي؟",
  "اخر مره ضربت عشره امتي وفين؟",
  "لو حببتك قدامك دلوقتي هتعمل فيها ايه؟",
  "نفسك تنيك حببتك؟",
];

// أمثلة أسئلة صراحة (للبنت) — حط أمثلتك هنا وهيبدع أسئلة جديدة زيها بدون نسخ
const TRUTH_EXAMPLES_FEMALE_0: string[] = [
  "اخر مره فكرتي كسك امتي؟",
  "ايه اكتر حاجه نفسك تعمليها مع حبيبك؟",
  "بتتفرجي علي سكس؟",
  "اخر مره جبتيهم امتي؟",
  "كسك لونه ايه؟",
  "حد ناكيك قبل كده؟",
  "نفسك تتناكي من حبيبك؟",
];

// أمثلة تحديات (للولد) — حط أمثلتك هنا وهو هيبدع تحديات جديدة زيها بدون نسخ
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

// أمثلة تحديات (للبنت) — حط أمثلتك هنا وهيبدع تحديات جديدة زيها بدون نسخ
const DARE_EXAMPLES_FEMALE_0: string[] = [
  "افتحي مايك وقولي اه زبك فاجر!",
  "اكتبي اسم حد نفسك ينيكك",
  "قولي كلام يهيج كتابة!",
  "قولي كلام يهيج صوت",
  "سمعينا صوت ضربه علي طيزك",
  "حطي صبعك في طيزك",
  "حطي صبعك في بوقك كانك بتمصي زوبر وسمعينا",
];

// أمثلة عقوبات (للولد) — حط أمثلتك هنا وهو هيبدع عقاب واحد صريح جديد بدون نسخ
const PUNISH_EXAMPLES_MALE_0: string[] = [
  "قول انا خول",
  "قول انا عرص",
  "قول انا مخنث",
  "قول انا شاذ",
  "قول انا كلب",
  "قول انا بتناك",
];

// أمثلة عقوبات (للبنت) — حط أمثلتك هنا وهيبدع عقاب واحد صريح جديد بدون نسخ
const PUNISH_EXAMPLES_FEMALE_0: string[] = [
  "قولي انتي شرموطة",
  "قولي انك كلب ازبار",
  "قولي انا لبوة",
  "قولي انا زانيه",
  "انا اتانكت من طوب الارض",
];

// قواعد الحكم على إجابة اللاعب
const SHAFEH_JUDGE_RULES_0 = `
- لو حسيت إنه بيكذب أو بيلف ويدور: علّق بسخرية مصرية لطيفة ومختلفة كل مرة.
- لو حسيت إنه صادق وجريء: شجّعه بكلمة طبيعية زي اللي فوق وجملة مصرية شقية وقصيرة.
`;

// =====================================================================
// ⛔⛔ من هنا لتحت كود السيرفر نفسه — متمسحش ولا تعدّل حاجة هنا
// =====================================================================

type ChallengeAction = "truth" | "dare" | "punish" | "judge" | "chat" | "verify-image";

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
}

const CREATIVE_ANGLES = [
  "فكرة مفاجئة ومضحكة مش تقليدية خالص",
  "موقف محرج خفيف ولذيذ يضحّك الغرفة",
  "حاجة ليها علاقة بالموبايل أو السوشيال ميديا أو الرسايل",
  "اعتراف غير متوقع يكشف سر صغير",
  "موقف حقيقي من الحياة اليومية أو الصحاب",
  "فكرة جريئة وشقية بس خفيفة وممتعة",
  "مقارنة أو اختيار صعب يورّط اللاعب",
  "حاجة ليها علاقة بشخص جوه الغرفة أو بالشات",
  "لما تيجي تشتم متقولش يبن كذا ممنوع الشتم بي الاهل",
  "لو هتشتم اشتم الشخص نفسه",
];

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
  } = body;

  const isFemale = gender === "female";
  const genderLabel = isFemale ? "بنت / أنثى" : "ولد / راجل";
  const model = (process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
  const cleanName = (playerName || "صديق").trim();
  const cheerWord = pickOneRandom(isFemale ? CHEER_WORDS_FEMALE_0 : CHEER_WORDS_MALE_0);
  const creativeAngle = pickOneRandom(CREATIVE_ANGLES);

  const historyText = chatHistory
    .slice(-20)
    .map((m) => {
      const g =
        m.gender === "female" ? " (بنت)" : m.gender === "male" ? " (ولد)" : "";
      return `- ${m.senderName || "مجهول"}${g}: ${m.text}`;
    })
    .join("\n");

  const avoidList = previousPrompts.slice(-30).filter(Boolean).join(" | ") || "لا يوجد";

  const systemPrompt = `${SHAFEH_PERSONALITY_0.trim()}

معلومات إلزامية عن اللاعب اللي بتكلمه دلوقتي:
- اسمه: "${cleanName}" (ناديه باسمه زي "يا ${cleanName}" لو مناسب، ومعاه كلام تشجيع طبيعي ومتنوع زي "${cheerWord}" بس بدون مبالغة أو تكرار ألقاب ثابتة).
- الجنس المسجّل: ${genderLabel}.
- لازم تخاطبه بصيغة ${
    isFemale
      ? "المؤنث 100% (انتي / جاهزة / قولي / اكتبي / صوّري / جريئة / كاذبة)"
      : "المذكر 100% (انت / جاهز / قول / اكتب / صوّر / جريء / كاذب)"
  }.

أوامر صارمة لا تُكسر أبداً:
1) الأمثلة اللي بتوصلك هي **للاستلهام وفهم الجو فقط** — ممنوع نهائياً تنسخ المثال بالحرف أو تعدل كلمة واحدة فيه! لازم تبدع فكرة جديدة تماماً من دماغك.
2) ممنوع تكرر أي سؤال أو تحدي أو عقاب اتقال قبل كده في القائمة المحظورة.
3) اكتب **حاجة واحدة صريحة بس** في الرد (سؤال واحد، أو تحدي واحد، أو عقاب واحد).
4) ممنوع نهائياً التخيير أو استخدام كلمات زي "أو" / "مثلاً" / "اختار" / قوائم نقطية.
5) مصري عامي 100% فقط — بدون أي فصحى.`;

  let userPrompt = "";
  const contentParts: Array<Record<string, unknown>> = [];

  if (action === "chat") {
    const styleSeed = pickOneRandom(isFemale ? CHAT_EXAMPLES_FEMALE_0 : CHAT_EXAMPLES_MALE_0);
    userPrompt = `روح الكلام (إلهام فقط لا تنسخه): "${styleSeed}"
آخر رسائل الغرفة:
${historyText || "(لا توجد رسائل سابقة)"}

دلوقتي "${cleanName}" (${genderLabel}) قالك: "${message}"
رد عليه رد واحد مصري قصير، خفيف، ومختلف باسمه "${cleanName}" (وممكن تستخدم روح تشجيع زي "${cheerWord}") بصيغة ${
      isFemale ? "المؤنث" : "المذكر"
    }.`;
    contentParts.push({ text: userPrompt });
  } else if (action === "truth") {
    const seed = pickOneRandom(isFemale ? TRUTH_EXAMPLES_FEMALE_0 : TRUTH_EXAMPLES_MALE_0);
    userPrompt = `اللاعب "${cleanName}" (${genderLabel}) اختار "❓ سؤال".
مثال للاستلهام فقط (ممنوع تنسخه أو تقرّب من صياغته): "${seed}"
زاوية الإبداع المطلوبة المرة دي: "${creativeAngle}"
قائمة الأسئلة اللي اتقالت قبل كده (ممنوع تكرر أي فكرة منها نهائياً):
${avoidList}

ابدع **سؤال صراحة واحد جديد تماماً من دماغك** بالمصري لـ "${cleanName}" بصيغة ${
      isFemale ? "المؤنث" : "المذكر"
    }.`;
    contentParts.push({ text: userPrompt });
  } else if (action === "dare") {
    const seed = pickOneRandom(isFemale ? DARE_EXAMPLES_FEMALE_0 : DARE_EXAMPLES_MALE_0);
    userPrompt = `اللاعب "${cleanName}" (${genderLabel}) اختار "🔥 تحدي".
مثال للاستلهام فقط (ممنوع تنسخه أو تقرّب من صياغته): "${seed}"
زاوية الإبداع المطلوبة المرة دي: "${creativeAngle}"
قائمة التحديات اللي اتقالت قبل كده (ممنوع تكرر أي فكرة منها نهائياً):
${avoidList}

ابدع **تحدي واحد جديد تماماً من دماغك** بالمصري لـ "${cleanName}" بصيغة ${
      isFemale ? "المؤنث" : "المذكر"
    } (ولو التحدي صورة قله يرد على الرسالة دي بالصورة).`;
    contentParts.push({ text: userPrompt });
  } else if (action === "punish") {
    const seed = pickOneRandom(isFemale ? PUNISH_EXAMPLES_FEMALE_0 : PUNISH_EXAMPLES_MALE_0);
    userPrompt = `اللاعب "${cleanName}" (${genderLabel}) اتعاقب!
مثال للاستلهام فقط (ممنوع تنسخه أو تسرد أمثلة أو تخيّره): "${seed}"
زاوية الإبداع المطلوبة المرة دي: "${creativeAngle}"
قائمة العقوبات اللي اتقالت قبل كده (ممنوع تكرر أي فكرة منها نهائياً):
${avoidList}

ابدع **عقاب واحد صريح وجديد تماماً من دماغك** بالمصري لـ "${cleanName}" بدون كلمة "أو" وبدون "مثلاً"، بصيغة ${
      isFemale ? "المؤنث" : "المذكر"
    }.`;
    contentParts.push({ text: userPrompt });
  } else if (action === "judge") {
    userPrompt = `آخر سياق في الشات:
${historyText || "(لا يوجد)"}

اللاعب "${cleanName}" (${genderLabel}) جاوب وقال: "${answer}"
تعليمات الحكم:
${SHAFEH_JUDGE_RULES_0.trim()}
احكم على إجابته في سطر أو سطرين بالمصري باسمه "${cleanName}" (وبكلمة تشجيع طبيعية زي "${cheerWord}" لو صادق) بصيغة ${
      isFemale ? "المؤنث" : "المذكر"
    }.`;
    contentParts.push({ text: userPrompt });
  } else if (action === "verify-image") {
    const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, "").trim();
    if (!cleanBase64) {
      return NextResponse.json({ error: "الصورة فاضية أو مش صالحة." }, { status: 400 });
    }
    userPrompt = `اللاعب "${cleanName}" (${genderLabel}) بعت الصورة دي كإثبات لتنفيذ التحدي ده بالظبط:
"${message || "التحدي المطلوب"}"

قواعد صارمة جداً:
- ركّز على المطلوب في التحدي بالحرف — متخرجش برا الموضوع خالص!
- لو الحاجة المطلوبة في التحدي ظاهرة بوضوح في الصورة فعلاً: قول إنها مطابقة وحيّي "${cleanName}" بكلمة تشجيع زي "${cheerWord}" في سطر أو سطرين بالمصري.
- لو الصورة مش مطابقة، أو الحاجة المطلوبة مش باينة، أو بيهزر بصورة تانية: ارفضها بوضوح وبأسلوب مصري خفيف وقوله يبعت الصورة الصح بتاعت التحدي ده أو ياخد عقاب!`;
    contentParts.push({ text: userPrompt });
    contentParts.push({
      inline_data: {
        mime_type: "image/jpeg",
        data: cleanBase64,
      },
    });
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
        contents: [{ role: "user", parts: contentParts }],
        generationConfig: { maxOutputTokens: 250 },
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
        { error: "Gemini مرجّعش رد (ممكن الفلتر وقّف الرد) — جرب تاني." },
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
