import { Fragment } from "react";

export default function WordReveal({
  text,
  start = 1000,
  step = 100,
  className = "",
}: {
  text: string;
  start?: number;
  step?: number;
  className?: string;
}) {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <span className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span
            className="inline-block animate-word motion-reduce:animate-none"
            style={{ animationDelay: `${start + i * step}ms` }}
          >
            {word}
          </span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </span>
  );
}