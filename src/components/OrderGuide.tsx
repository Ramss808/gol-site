import Link from "next/link";

const guides = {
  "pump-parts": {
    title: "برای سفارش قطعه پمپ از کجا شروع کنیم؟",
    rows: [
      ["اگر شماره قطعه دارید", "مدل پمپ و نام سازنده را همراه شماره قطعه بفرستید. اگر نقشه مونتاژی دارید، ردیف قطعه را روی آن مشخص کنید تا نوع و محل نصب قطعه روشن باشد."],
      ["اگر فقط نمونه فرسوده دارید", "از پلاک پمپ و دو سمت قطعه عکس بگیرید. برای پروانه، جهت چرخش و قطر خارجی و برای شافت، محل نشستن یاتاقان و آب‌بند را مشخص کنید. ابعاد قسمت‌های ساییده‌شده را جداگانه علامت بزنید."],
      ["اگر جنس قطعه مشخص نیست", "نام سیال، دمای کار و سابقه خوردگی یا سایش را بنویسید. اگر کارفرما گرید مشخصی خواسته، همان مشخصات را ضمیمه کنید."],
    ],
    link: ["/materials", "بررسی متریال و آلیاژهای قابل تأمین"],
  },
  "precision-parts": {
    title: "برای استعلام تراش و فرز CNC چه اطلاعاتی لازم است؟",
    rows: [
      ["تراشکاری شافت، بوش و رینگ", "قطر خام، طول نهایی و جنس قطعه را بنویسید. روی نقشه، قطرهای محل مونتاژ و تلرانس هر کدام را مشخص کنید."],
      ["فرزکاری قطعات سفارشی", "اگر قطعه شیار، سوراخ یا سطح اتصال دارد، جهت نصب و سطح مبنا را روی نقشه نشان دهید. برای سوراخ‌های رزوه‌دار، اندازه رزوه و عمق را هم بنویسید."],
      ["تعداد و قیمت ساخت", "تعداد نمونه اولیه و تیراژ بعدی را جدا بنویسید. تأمین ماده خام، عملیات حرارتی، پرداخت نهایی و گزارش اندازه‌گیری روی برآورد قیمت اثر دارند."],
    ],
    link: ["/machines", "مشاهده ماشین‌آلات کارگاه مشهد"],
  },
  "ball-valve-ball": {
    title: "بازسازی توپی بال ولو یا ساخت قطعه جدید؟",
    rows: [
      ["بررسی وضعیت توپی", "برای بررسی اولیه، عکس نمای کامل توپی و محل خط‌وخش، خوردگی یا جداشدگی پوشش را بفرستید. اگر شیر نشتی دارد، وضعیت سیت‌رینگ و محل نشتی را هم شرح دهید."],
      ["سنگ‌زنی و لپینگ", "برای بررسی امکان پرداخت مجدد، ابعاد فعلی توپی با نقشه و حدود مجاز مقایسه می‌شود. اگر پوشش خاصی لازم است، نوع پوشش و ضخامت نهایی مورد نیاز را اعلام کنید."],
      ["استعلام ساخت جایگزین", "اگر امکان بازسازی هنوز مشخص نیست، در فرم درخواست کنید هر دو گزینه بررسی شوند. نقشه اتصال توپی به استم و الزامات آزمون و تحویل را در صورت دسترسی پیوست کنید."],
    ],
    link: ["/categories/valves", "مشاهده سیت‌رینگ و سایر قطعات شیرآلات صنعتی"],
  },
};

export default function OrderGuide({ topic, name }: { topic: string; name: string }) {
  if (!Object.hasOwn(guides, topic)) return null;
  const guide = guides[topic as keyof typeof guides];
  return (
    <section className="my-10 rounded-2xl bg-gray-50 p-5 md:p-8">
      <h2 className="text-xl font-bold leading-9 text-brand-900">{guide.title}</h2>
      <div className="my-6 grid gap-6 md:grid-cols-3">
        {guide.rows.map(([heading, detail]) => (
          <div key={heading} className="border-t-2 border-brand-300 pt-4">
            <h3 className="font-bold text-brand-900">{heading}</h3>
            <p className="mt-2 text-sm leading-7 text-gray-700">{detail}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <Link className="rounded-lg bg-brand-700 px-5 py-3 text-white hover:bg-brand-900" href={`/contact?part=${encodeURIComponent(name)}`}>ارسال مشخصات برای استعلام</Link>
        <Link className="text-brand-700 underline underline-offset-4" href={guide.link[0]}>{guide.link[1]}</Link>
      </div>
    </section>
  );
}
