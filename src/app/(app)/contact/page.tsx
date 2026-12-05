import ContactForm from "./ContactForm";
export const metadata = { title: "قطعات" };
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
            ۰۹۱۵۱۰۲۵۵۴۰ - ۰۹۹۲۷۴۶۴۱۶۴ - ۰۵۱۳۵۴۱۱۰۶۲
          </p>
          <p>
            <span className="font-bold text-brand-900">ایمیل: </span>
            gitisanat.bozorgmehr@gmail.com
          </p>
        </div>

        <ContactForm />
      </div>
    </main>
  );
}