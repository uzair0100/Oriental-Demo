import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function Typewriter({
  phrases,
  className,
  typeSpeed = 45,
  eraseSpeed = 22,
  hold = 1800,
}: {
  phrases: string[];
  className?: string;
  typeSpeed?: number;
  eraseSpeed?: number;
  hold?: number;
}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    const phrase = phrases[index % phrases.length] ?? "";
    if (!erasing && text === phrase) {
      const t = setTimeout(() => setErasing(true), hold);
      return () => clearTimeout(t);
    }
    if (erasing && text === "") {
      setErasing(false);
      setIndex((i) => (i + 1) % phrases.length);
      return;
    }
    const t = setTimeout(
      () =>
        setText((prev) =>
          erasing ? phrase.slice(0, prev.length - 1) : phrase.slice(0, prev.length + 1),
        ),
      erasing ? eraseSpeed : typeSpeed,
    );
    return () => clearTimeout(t);
  }, [text, erasing, index, phrases, typeSpeed, eraseSpeed, hold]);

  return (
    <span className={cn("inline", className)} aria-live="polite">
      {text}
      <span className="animate-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.1em] bg-primary align-middle" />
    </span>
  );
}
