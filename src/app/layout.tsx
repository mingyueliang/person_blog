import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Tech Navigator — 我的技术栈",
  description: "一个可视化的个人技术导航网站",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-bg-dark text-slate-200 antialiased pt-16">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
