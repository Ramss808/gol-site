export default function VideoHero({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-neutral-900 text-white">
      <video
        className="absolute inset-0 -z-10 hidden h-full w-full object-cover md:block motion-reduce:hidden"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/hero-poster.jpg"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* سایه‌ی تدریجی: سمت متن تیره‌تر، بقیه تقریباً شفاف */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-l from-black/75 via-black/45 to-black/10"
      />
      {/* محو شدن کم‌رنگ پایین، برای اتصال نرم به بخش بعدی */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-linear-to-t from-black/40 to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-28 md:pb-32 md:pt-36">
        {children}
      </div>
    </section>
  );
}