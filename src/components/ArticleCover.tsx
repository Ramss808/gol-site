import Image from "next/image";
import type { Article } from "@/payload-types";
import { imageUrl } from "@/lib/catalog";

export default function ArticleCover({ article }: { article: Pick<Article, "image" | "title" | "slug"> }) {
  const src = imageUrl(article.image);
  if (src) return <div className="relative aspect-[2/1] overflow-hidden rounded-xl">
    <Image fill src={src} alt={typeof article.image === "object" && article.image?.alt || article.title}
      sizes="(min-width: 1024px) 480px, 95vw" className="object-cover" />
  </div>;
  const design = article.slug;
  return (
    <svg viewBox="0 0 400 200" aria-hidden="true" className="w-full rounded-xl bg-brand-900 text-brand-300" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M0 100H400M200 0V200M42 20H358V180H42Z" strokeDasharray="5 5" opacity=".3" />
      <g transform="translate(200 100)">
        {design === "ball-valve-repair-or-replacement" ? <>
          <circle r="65"/><ellipse rx="35" ry="65"/><ellipse rx="65" ry="25"/>
          <path d="M-140 -45H-90L-60 -25V25L-90 45H-140ZM140 -45H90L60 -25V25L90 45H140ZM-10 -65V-79H10V-65"/>
        </> : design === "cnc-machining-cost" ? <>
          <path d="M-35 -80V-42L-18 -22V15H18V-22L35 -42V-80M-120 0H-21V19H72V0H120V60H-120ZM-35 -42H35M-18 -22H18M-18 -6L18 -22M-18 10L18 -6M-7 15L18 4"/>
          <path d="M45 -28H110L98 -40M110 -28L98 -16M-120 40H120" strokeDasharray="5 3"/>
        </> : design === "industrial-pump-material-selection" ? <>
          <circle r="72"/><circle r="66"/><circle r="19"/><circle r="10"/>
          {Array.from({length: 8}, (_,i)=><path key={i} transform={`rotate(${45*i})`} d="M18 0Q58 5 48 45Q51 10 17 6Z" fill="currentColor"/>)}
        </> : design === "grinding-vs-lapping" ? <>
          <circle cx="-75" cy="-29" r="48"/><circle cx="-75" cy="-29" r="14"/>
          <path d="M-137 23H-13V52H-137ZM16 23H140V52H16ZM16 -34H140V8H16ZM40 -56H116L106 -66M40 -56L50 -46"/>
          <path d="M20 16H138" strokeWidth="5" strokeDasharray="3 6"/>
        </> : <>
          <path d="M-130 -19H-65V-42H-21V-55H21V-42H65V-19H130V19H65V42H21V55H-21V42H-65V19H-130ZM-65 -42V42M65 -42V42M-21 -55V55M21 -55V55"/>
          <path d="M-130 -33V-76M130 -33V-76M-130 -68H130M-121 -74L-130 -68L-121 -62M121 -74L130 -68L121 -62"/>
        </>}
      </g>
    </svg>
  );
}
