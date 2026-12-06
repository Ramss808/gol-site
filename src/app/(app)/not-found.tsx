import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-center">
      <p className="text-7xl font-extrabold text-brand-300">۴۰۴</p>
      <h1 className="mt-4 text-3xl font-bold text-brand-900">
        صفحه‌ی مورد نظر پیدا نشد
      </h1>
      <p className="mt-4 leading-8 text-gray-600">
        ممکن است آدرس تغییر کرده باشد. از جستجو در بالای صفحه استفاده کنید یا
        به بخش قطعات بروید.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/parts"
          className="rounded bg-brand-700 px-6 py-3 text-white hover:bg-brand-900"
        >
          مشاهده قطعات
        </Link>
        <Link
          href="/"
          className="rounded border border-brand-700 px-6 py-3 text-brand-700 hover:bg-brand-300/20"
        >
          صفحه‌ی اصلی
        </Link>
      </div>
    </main>
  );
}