import Reveal from "@/components/Reveal";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

const items = [
  {
    title: "عضو فهرست بلند سازندگان",
    text: "صنعت نفت، گاز و پتروشیمی",
    icon: (
      <>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "ماشین‌آلات سی‌ان‌سی",
    text: "هفت تراش و سه فرز سی‌ان‌سی",
    icon: (
      <>
        <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M17 18h1" />
        <path d="M12 18h1" />
        <path d="M7 18h1" />
      </>
    ),
  },
  {
    title: "ساخت بر اساس نقشه یا نمونه",
    text: "همراه با مهندسی معکوس",
    icon: (
      <>
        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
        <path d="m14.5 12.5 2-2" />
        <path d="m11.5 9.5 2-2" />
        <path d="m8.5 6.5 2-2" />
        <path d="m17.5 15.5 2-2" />
      </>
    ),
  },
  {
    title: "کنترل کیفیت در همه‌ی مراحل",
    text: "از انتخاب مواد تا آزمون نهایی",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
];

export default function TrustStrip() {
  return (
    <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-6">
      <Reveal>
        <ul className="grid gap-2 rounded-2xl bg-white p-4 shadow-xl sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.title} className="flex items-center gap-4 p-3">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-300/30 text-brand-700">
                <Icon>{item.icon}</Icon>
              </span>
              <span>
                <span className="block font-bold leading-6 text-brand-900">
                  {item.title}
                </span>
                <span className="mt-1 block text-sm text-gray-500">
                  {item.text}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}