import Flame from "@/components/Flame";
function Gear({
  className = "",
  teeth = 40,
}: {
  className?: string;
  teeth?: number;
}) {
  const radius = 170;
  const dash = (2 * Math.PI * radius) / (teeth * 2);
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden
      fill="none"
      stroke="currentColor"
      className={className}
    >
      <circle
        cx="200"
        cy="200"
        r={radius}
        strokeWidth="26"
        strokeDasharray={`${dash} ${dash}`}
      />
      <circle cx="200" cy="200" r={radius - 22} strokeWidth="10" />
      <circle cx="200" cy="200" r="70" strokeWidth="8" />
      <circle cx="200" cy="200" r="22" strokeWidth="8" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <line
          key={deg}
          x1="200"
          y1="130"
          x2="200"
          y2="52"
          strokeWidth="8"
          transform={`rotate(${deg} 200 200)`}
        />
      ))}
    </svg>
  );
}

export default function AnimatedHero({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-900 text-white">
      {/* شبکه‌ی مهندسی */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 animate-grid-pan opacity-[0.07] motion-reduce:animate-none"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* درخشش */}
      <div
        aria-hidden
        className="absolute -bottom-40 right-0 -z-10 h-[30rem] w-[30rem] animate-glow rounded-full bg-brand-300/25 blur-3xl motion-reduce:animate-none"
      />
      <div
        aria-hidden
        className="absolute -left-40 -top-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand-700/40 blur-3xl"
      />

      {/* چرخ‌دنده‌ها */}
      <Gear
        teeth={40}
        className="absolute -left-32 top-1/2 -z-10 h-[34rem] w-[34rem] -translate-y-1/2 animate-spin-slow text-brand-300/20 motion-reduce:animate-none"
      />
      <Gear
        teeth={24}
        className="absolute -bottom-16 left-[16rem] -z-10 hidden h-[20rem] w-[20rem] animate-spin-slow-reverse text-brand-300/15 md:block motion-reduce:animate-none"
      />
      {/* شعله‌ی لوگو */}
      <Flame className="absolute bottom-0 left-[9rem] -z-10 hidden h-[26rem] w-auto text-brand-300/30 md:block" />
      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-28 md:pb-32 md:pt-36">
        {children}
      </div>
    </section>
  );
}