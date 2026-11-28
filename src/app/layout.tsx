import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "گیتی صنعت بزرگمهر | ساخت قطعات صنعتی نفت، گاز و پتروشیمی",
    template: "%s | گیتی صنعت بزرگمهر",
  },
  description:
    "طراحی، ساخت و بازسازی قطعات صنعتی نفت، گاز، پتروشیمی و فولاد. عضو فهرست بلند سازندگان صنعت نفت.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-full flex flex-col"><Header />
{children}
<Footer /></body>
    </html>
  );
}
