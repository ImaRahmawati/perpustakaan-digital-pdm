import type { Book } from "@/lib/library";

type BookCoverProps = {
  book: Book;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
  priority?: boolean;
};

const sizeStyles = {
  xs: {
    padding: "p-2.5",
    category: "text-[7px]",
    title: "text-[10px] leading-[1.25]",
    author: "text-[7px]",
    icon: "text-sm",
    rule: "mt-1.5",
  },
  sm: {
    padding: "p-3",
    category: "text-[8px]",
    title: "text-[12px] leading-[1.3]",
    author: "text-[8px]",
    icon: "text-base",
    rule: "mt-2",
  },
  md: {
    padding: "p-4",
    category: "text-[9px]",
    title: "text-[15px] leading-[1.3]",
    author: "text-[9px]",
    icon: "text-xl",
    rule: "mt-2.5",
  },
  lg: {
    padding: "p-5 sm:p-6",
    category: "text-[10px]",
    title: "text-headline-sm leading-snug",
    author: "text-[10px]",
    icon: "text-2xl",
    rule: "mt-3",
  },
};

const patternClass = {
  star: "cover-pattern-star",
  arch: "cover-pattern-arch",
  grid: "cover-pattern-grid",
  wave: "cover-pattern-wave",
};

export function BookThumb({
  book,
  className = "",
}: {
  book: Book;
  className?: string;
}) {
  return (
    <div
      className={[
        "relative flex h-full w-full items-center justify-center overflow-hidden rounded shadow-level-1",
        book.cover.gradient,
        book.cover.ink,
        className,
      ].join(" ")}
    >
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 opacity-[0.18] ${patternClass[book.cover.pattern]}`}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1 w-px bg-white/20"
      />
      <span
        aria-hidden
        className="material-symbols-outlined relative z-10 text-[11px] opacity-80"
        style={{ fontVariationSettings: "'FILL' 1" }}
      >
        auto_stories
      </span>
    </div>
  );
}

export function BookCover({
  book,
  size = "md",
  className = "",
}: BookCoverProps) {
  const styles = sizeStyles[size];

  return (
    <div
      className={[
        "relative flex h-full w-full flex-col justify-between overflow-hidden rounded-lg shadow-level-2",
        book.cover.gradient,
        book.cover.ink,
        styles.padding,
        className,
      ].join(" ")}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 opacity-[0.16] ${patternClass[book.cover.pattern]}`}
      />
      <span
        aria-hidden
        className="font-arabic pointer-events-none absolute -bottom-5 -left-2 select-none text-[92px] leading-none text-white/5"
      >
        اقرأ
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1.5 w-px bg-white/15"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-2 w-px bg-black/10"
      />

      <div className="relative z-10 flex items-start justify-between gap-2">
        <span
          className={`font-semibold uppercase tracking-[0.18em] ${styles.category} opacity-90`}
        >
          {book.category}
        </span>
        <span
          aria-hidden
          className={`material-symbols-outlined ${styles.icon} ${book.cover.accent} opacity-90`}
        >
          {book.khazanah ? "workspace_premium" : "menu_book"}
        </span>
      </div>

      <div className="relative z-10">
        <span className={`block h-px w-7 bg-current opacity-50 ${styles.rule}`} />
        <p className={`mt-2 font-semibold tracking-tight ${styles.title}`}>
          {book.title}
        </p>
        <p className={`mt-1 opacity-75 ${styles.author}`}>{book.author}</p>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-2">
        <span
          className={`font-semibold uppercase tracking-[0.14em] ${styles.category} opacity-60`}
        >
          PDM
        </span>
        <span className={`${styles.author} tabular-nums opacity-60`}>
          {book.year}
        </span>
      </div>
    </div>
  );
}
