import Link from "next/link";
import { BookCover } from "@/components/book-cover";
import { StatusBadge } from "@/components/status-badge";
import type { Book } from "@/lib/library";

type BookCardProps = {
  book: Book;
  className?: string;
};

export function BookCard({ book, className = "" }: BookCardProps) {
  return (
    <article
      className={[
        "group flex h-full flex-col rounded-xl border border-outline-variant bg-surface-container-lowest p-3 shadow-level-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-outline hover:shadow-level-2 sm:p-4",
        className,
      ].join(" ")}
    >
      <Link
        href={`/katalog/${book.slug}`}
        className="group/link flex h-full flex-col rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container"
      >
        <div className="relative">
          <div className="aspect-[2/3] w-full">
            <BookCover book={book} size="sm" />
          </div>
          <span className="absolute right-2 top-2 z-20">
            <StatusBadge status={book.status} className="shadow-level-1 backdrop-blur-sm" />
          </span>
          {book.khazanah ? (
            <span className="absolute bottom-2 left-2 z-20 inline-flex items-center gap-1 rounded-full border border-[#fde047] bg-[#fef9c3]/95 px-2 py-0.5 text-[10px] font-semibold text-[#854d0e] shadow-level-1">
              <span aria-hidden className="material-symbols-outlined text-[11px]">
                star
              </span>
              Khazanah
            </span>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col px-0.5 pb-0.5 pt-3.5">
          <div className="flex items-center gap-1.5 text-label-sm text-primary">
            <span>{book.category}</span>
            <span aria-hidden className="h-1 w-1 rounded-full bg-outline-variant" />
            <span className="text-outline">{book.year}</span>
          </div>
          <h3 className="mt-1 line-clamp-2 text-label-lg leading-snug text-on-surface transition-colors group-hover/link:text-primary">
            {book.title}
          </h3>
          <p className="mt-1 line-clamp-1 text-body-sm text-on-surface-variant">
            {book.author}
          </p>
          <div className="mt-auto flex items-center justify-between gap-2 pt-3">
            <span className="inline-flex items-center gap-1 text-label-sm text-on-surface-variant">
              <span
                aria-hidden
                className="material-symbols-outlined text-[15px] text-tertiary-container"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
              <span className="font-semibold text-on-surface">{book.rating}</span>
              <span className="text-outline">({book.reviews})</span>
            </span>
            <span
              aria-hidden
              className="material-symbols-outlined text-lg text-outline transition-all group-hover/link:translate-x-0.5 group-hover/link:text-primary"
            >
              arrow_forward
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
