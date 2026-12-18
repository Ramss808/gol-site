"use client";

import { useEffect, useRef, useState } from "react";

export default function VideoHero({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = ref.current!;
    const media = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    function update() {
      if (media.matches) {
        video.src = "/videos/hero.mp4";
        video.play().catch(() => setPlaying(false));
      } else {
        video.removeAttribute("src");
        video.load();
      }
    }
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <section className="hero">
      <video ref={ref} muted loop playsInline aria-hidden="true"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <div className="hero-copy">{children}</div>
      <button type="button" className="video-control" aria-label={playing ? "توقف ویدیو" : "پخش ویدیو"}
        onClick={() => playing ? ref.current?.pause() : ref.current?.play().catch(() => setPlaying(false))}>
        <span aria-hidden>{playing ? "Ⅱ" : "▶"}</span>
      </button>
    </section>
  );
}
