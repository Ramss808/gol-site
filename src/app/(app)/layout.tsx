import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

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
      <body className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}