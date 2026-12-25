# شفايف 💋 — تطبيق غرف صوت وشات وتحدي المفتاح

مشروع Next.js جاهز للرفع على GitHub والنشر على Vercel (أو أي استضافة تدعم متغيرات البيئة).

## 1) التشغيل محلياً
```bash
npm install
cp .env.example .env.local
# افتح .env.local وحط مفتاح OpenAI بتاعك في OPENAI_API_KEY
npm run dev
```

## 2) الأمان (مهم جداً!)
- مفتاح `OPENAI_API_KEY` بيُقرأ داخل السيرفر فقط في `app/api/challenge/route.ts`.
- ملف `.env.local` مضاف في `.gitignore` عشان مستحيل يترفع على GitHub.

## 3) تشغيل سيرفر الصوت الحي (WebRTC Signaling)
```bash
npm run signaling
```
وبعدين حط رابطه في `NEXT_PUBLIC_SIGNALING_URL` جوه إعدادات الاستضافة.

## 4) النشر على Vercel
1. ارفع المشروع على GitHub (بدون `.env.local`).
2. اربط الريبو على Vercel.
3. من **Settings → Environment Variables** ضيف `OPENAI_API_KEY`.
4. اعمل **Deploy** 🎉

© Abdo — كل الحقوق محفوظة
