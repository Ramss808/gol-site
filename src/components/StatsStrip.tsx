"use client";

import { useEffect, useRef, useState } from "react";

export type Stat = {
  key: "parts" | "services" | "machines" | "clients";
  label: string;
  value: number;
};

const faNumber = new Intl.NumberFormat("fa-IR");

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

const icons: Record<Stat["key"], React.ReactNode> = {
  parts: (
    <>
      <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
      <path d="M12 22V12" />
      <path d="m3.3 7 8.7 5 8.7-5" />
    </>
  ),
  services: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  machines: (
    <>
      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M17 18h1" />
      <path d="M12 18h1" />
      <path d="M7 18h1" />
    </>
  ),
  clients: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
};

export default function StatsStrip({ stats }: { stats: readonly Stat[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const statsRef = useRef(stats);
  const started = useRef(false);
  const [values, setValues] = useState<number[]>(() => stats.map(() => 0));
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function run() {
      if (started.current) return;
      started.current = true;
      const items = statsRef.current;

      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduce) {
        setValues(items.map((s) => s.value));
        setDone(true);
        return;
      }

      const begin = performance.now();
      // هر شمارنده کمی دیرتر از قبلی می‌ایستد
      const durations = items.map((_, i) => 1600 + i * 350);
      const longest = Math.max(...durations);

      const tick = (now: number) => {
        const t = now - begin;
        setValues(
          items.map((s, i) => {
            const p = Math.min(1, t / durations[i]);
            return Math.round(s.value * (1 - Math.pow(1 - p, 3)));
          })
        );
        if (t < longest) {
          raf = requestAnimationFrame(tick);
        } else {
          timer = setTimeout(() => setDone(true), 350);
        }
      };
      raf = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-6">
      <ul
        ref={listRef}
        className="grid grid-cols-2 gap-2 rounded-2xl bg-white p-4 shadow-xl lg:grid-cols-5"
      >
        {stats.map((stat, i) => (
          <li key={stat.key} className="flex items-center gap-4 p-3">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-300/30 text-brand-700">
              <Icon>{icons[stat.key]}</Icon>
            </span>
            <span>
              <span
                aria-hidden
                className="block text-3xl font-extrabold leading-9 text-brand-900 tabular-nums"
              >
                {faNumber.format(values[i] ?? 0)}
              </span>
              <span className="sr-only">{faNumber.format(stat.value)}</span>
              <span className="mt-1 block text-sm text-gray-500">
                {stat.label}
              </span>
            </span>
          </li>
        ))}

               {/* نشان فهرست بلند: بعد از ایستادن شمارنده‌ها آرام ظاهر می‌شود */}
        <li
          className={`col-span-2 flex items-center justify-center gap-4 p-3 transition-all duration-[1400ms] ease-out motion-reduce:transition-none lg:col-span-1 ${
            done
              ? "scale-100 opacity-100 blur-0"
              : "scale-90 opacity-0 blur-sm"
          }`}
        >
          <span className="relative flex h-16 w-16 shrink-0 items-center justify-center drop-shadow-[0_3px_6px_rgba(160,115,15,0.35)]">
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="avl-gold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e6cf7a" />
                  <stop offset="45%" stopColor="#f0c24a" />
                  <stop offset="100%" stopColor="#a87a14" />
                </linearGradient>
              </defs>
              <path
                d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                fill="url(#avl-gold)"
                stroke="#8a620c"
                strokeWidth="0.6"
                strokeLinejoin="round"
              />
            </svg>
            <span className="relative text-sm font-extrabold text-[#4a3306]">
              AVL
            </span>
          </span>
          <span className="text-sm leading-6 text-[#6b4a09]">
            عضو فهرست بلند
            <br />
            سازندگان صنعت نفت و گاز
          </span>
        </li>
             </ul>
    </section>
  );
}