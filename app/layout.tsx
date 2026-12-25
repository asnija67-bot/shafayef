import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "شفايف 💋 — غرف صوت وشات وتحديات",
  description: "تطبيق غرف صوتية وشات ولعبة تحدي المفتاح بالذكاء الاصطناعي باللهجة المصرية",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
