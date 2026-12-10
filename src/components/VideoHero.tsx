export default function VideoHero({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-900 text-white">
      {/* موبایل */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden md:hidden">
        {/* لایه‌ی تار: کل بخش را می‌پوشاند */}
        <div
          className="absolute inset-0 scale-125 bg-cover bg-center blur-2xl"
          style={{ backgroundImage: "url(/images/hero-mobile.jpg)" }}
        />
        {/* لایه‌ی واضح: عکس کامل در بالا */}
        <div
          className="absolute inset-x-0 top-0 h-[56.25vw] bg-cover bg-center"
          style={{ backgroundImage: "url(/images/hero-mobile.jpg)" }}
        />
        {/* سایه: بالا سبک، پایین سنگین تا متن خوانا شود */}
        <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/60 to-black/85" />
      </div>

      {/* دسکتاپ: ویدیو */}
      <video
        className="absolute inset-0 -z-10 hidden h-full w-full object-cover md:block motion-reduce:hidden"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster="/images/hero-mobile.jpg"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-linear-to-l from-black/75 via-black/45 to-black/10 md:block"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 hidden h-24 bg-linear-to-t from-black/40 to-transparent md:block"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-[calc(56.25vw+2rem)] md:pb-32 md:pt-28">
        {children}
      </div>
    </section>
  );
}