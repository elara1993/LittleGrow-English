import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LittleGrow English 🌱",
  description: "3-7岁儿童的趣味英语学习平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${fredoka.variable} h-full`}>
      <body className="min-h-full flex flex-col pb-24 antialiased">
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
