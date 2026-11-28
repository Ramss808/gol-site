const inputClass =
  "mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-brand-700 focus:outline-none";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold text-brand-900">تماس با ما</h1>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div className="space-y-4 text-gray-700">
          <p>
            <span className="font-bold text-brand-900">نشانی: </span>
            مشهد، شهرک صنعتی توس، فاز ۳، کارگاهی ۳۱۲
          </p>
          <p>
            <span className="font-bold text-brand-900">تلفن: </span>
            ۰۹۱۵۱۰۲۵۵۴۰ - ۰۹۹۲۷۴۶۴۱۶۴
          </p>
          <p>
            <span className="font-bold text-brand-900">ایمیل: </span>
            gitisanat.bozorgmehr@gmail.com
          </p>
        </div>

        <form className="space-y-4">
          <label className="block">
            نام و نام خانوادگی
            <input type="text" name="name" className={inputClass} />
          </label>
          <label className="block">
            نام شرکت
            <input type="text" name="company" className={inputClass} />
          </label>
          <label className="block">
            شماره تماس
            <input type="tel" name="phone" className={inputClass} />
          </label>
          <label className="block">
            ایمیل
            <input type="email" name="email" className={inputClass} />
          </label>
          <label className="block">
            شرح درخواست
            <textarea name="message" rows={5} className={inputClass} />
          </label>
          <button
            type="button"
            className="rounded bg-brand-700 px-6 py-3 text-white hover:bg-brand-900"
          >
            ارسال درخواست
          </button>
        </form>
      </div>
    </main>
  );
}