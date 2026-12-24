import { companyAddress } from "@/lib/address";
import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="foot-inner">
        <div><strong>گیتی صنعت بزرگمهر</strong>
          <p>{companyAddress}</p>
          <a dir="ltr" href="mailto:gitisanat.bozorgmehr@gmail.com">gitisanat.bozorgmehr@gmail.com</a>
        </div>
        <nav aria-label="دسترسی سریع">
          <Link href="/parts">قطعات صنعتی</Link><Link href="/services">خدمات ساخت</Link>
          <Link href="/machines">ماشین‌آلات</Link><Link href="/materials">متریال و آلیاژها</Link>
          <Link href="/articles">مقالات تخصصی</Link>
          <Link href="/about">درباره ما</Link><Link href="/contact">ارسال نقشه و استعلام</Link>
        </nav>
        <div className="phones">
          <a href="tel:+985135411062">دفتر <bdi dir="ltr">۰۵۱ ۳۵۴۱ ۱۰۶۲</bdi></a>
          <a href="tel:+989151025540">همراه <bdi dir="ltr">۰۹۱۵ ۱۰۲ ۵۵۴۰</bdi></a>
          <a href="tel:+989927464164">همراه <bdi dir="ltr">۰۹۹۲ ۷۴۶ ۴۱۶۴</bdi></a>
        </div>
      </div>
    </footer>
  );
}
