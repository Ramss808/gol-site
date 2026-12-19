import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { SITE_URL } from "@/lib/site";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "گیتی صنعت بزرگمهر | ساخت قطعات صنعتی نفت، گاز و پتروشیمی",
    template: "%s | گیتی صنعت بزرگمهر",
  },
  description:
    "طراحی، ساخت و بازسازی قطعات صنعتی نفت، گاز، پتروشیمی و فولاد. عضو فهرست بلند سازندگان صنعت نفت.",
    robots:
    process.env.SITE_STATE === "live"
      ? undefined
      : { index: false, follow: false },
    openGraph: {
    images: [{ url: "/images/hero-mobile.jpg", alt: "کارگاه گیتی صنعت بزرگمهر" }],
    siteName: "گیتی صنعت بزرگمهر",
    locale: "fa_IR",
    type: "website",
  },
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl">
      <body className="flex min-h-screen flex-col">
        <a className="skip" href="#content">رفتن به محتوای اصلی</a>
        <Header />
        <div id="content" tabIndex={-1} className="flex-1">{children}</div>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
