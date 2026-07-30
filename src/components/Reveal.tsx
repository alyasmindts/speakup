import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "../utils/cn";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "span";
};

export default function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.style.transitionDelay = `${delay}ms`;
            el.classList.add("is-visible");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  const Tag = as as any;
  return (
    <Tag ref={ref as any} className={cn("reveal", className)}>
      {children}
    </Tag>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  desc,
  light = false,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  desc?: ReactNode;
  light?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      {eyebrow && (
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-extrabold tracking-[0.18em] uppercase",
            light
              ? "bg-white/10 text-flame-300 ring-1 ring-white/20"
              : "bg-flame-100 text-flame-700 ring-1 ring-flame-200",
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-flame-500" />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "mt-4 font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-[2.7rem]",
          light ? "text-white" : "text-navy-950",
        )}
      >
        {title}
      </h2>
      {desc && (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", light ? "text-navy-100/80" : "text-slate-600")}>
          {desc}
        </p>
      )}
    </div>
  );
}
