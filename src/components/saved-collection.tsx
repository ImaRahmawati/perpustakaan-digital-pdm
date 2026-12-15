"use client";

import Link from "next/link";
import { useState } from "react";
import { BookCover } from "@/components/book-cover";
import { StatusBadge } from "@/components/status-badge";
import type { Book } from "@/lib/library";

type SavedCollectionProps = {
  initialBooks: Book[];
};

export function SavedCollection({ initialBooks }: SavedCollectionProps) {
  const [books, setBooks] = useState(initialBooks);
  const [removed, setRemoved] = useState<Book | null>(null);

  function remove(book: Book) {
    setBooks((current) => current.filter((item) => item.slug !== book.slug));
    setRemoved(book);
  }

  function undo() {
    if (!removed) return;
    setBooks((current) =>
      [removed, ...current].filter(
        (item, index, array) =>
          array.findIndex((candidate) => candidate.slug === item.slug) === index,
      ),
    );
    setRemoved(null);
  }

  return (
    <div className="space-y-4">
      {removed ? (
        <div
          role="status"
          className="animate-fade flex flex-wrap items-center gap-3 rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 text-body-sm text-on-surface-variant"
        >
          <span aria-hidden className="material-symbols-outlined text-lg text-outline">
            bookmark_remove
          </span>
          <span className="flex-1">
            <span className="font-medium text-on-surface">{removed.title}</span>{" "}
            dihapus dari koleksi tersimpan.
          </span>
          <button
            type="button"
            onClick={undo}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-primary-container px-2.5 text-label-sm text-primary transition-colors hover:bg-primary-subtle"
          >
            <span aria-hidden className="material-symbols-outlined text-base">
              undo
            </span>
            Urungkan
          </button>
          <button
            type="button"
            onClick={() => setRemoved(null)}
            aria-label="Tutup pemberitahuan"
            className="rounded p-1 text-outline hover:text-on-surface"
          >
            <span aria-hidden className="material-symbols-outlined text-base">
              close
            </span>
          </button>
        </div>
      ) : null}

      {books.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {books.map((book) => (
            <article
              key={book.slug}
              className="flex flex-col rounded-xl border border-outline-variant bg-surface-container-lowest p-3 shadow-level-1 transition-shadow hover:shadow-level-2"
            >
              <Link
                href={`/katalog/${book.slug}`}
                className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container"
              >
                <div className="relative aspect-[2/3]">
                  <BookCover book={book} size="sm" />
                  <span className="absolute right-2 top-2 z-20">
                    <StatusBadge status={book.status} />
                  </span>
                </div>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.06em] text-primary">
                  {book.category} · {book.year}
                </p>
                <h2 className="mt-0.5 line-clamp-2 text-label-md leading-snug text-on-surface group-hover:text-primary">
                  {book.title}
                </h2>
                <p className="mt-0.5 line-clamp-1 text-body-sm text-on-surface-variant">
                  {book.author}
                </p>
              </Link>
              <div className="mt-3 flex items-center gap-1.5 border-t border-outline-variant/60 pt-2.5">
                <Link
                  href={`/baca/${book.slug}`}
                  className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-primary-container text-label-sm text-on-primary transition-colors hover:bg-primary"
                >
                  <span aria-hidden className="material-symbols-outlined text-base">
                    auto_stories
                  </span>
                  Baca
                </Link>
                <button
                  type="button"
                  onClick={() => remove(book)}
                  aria-label={`Hapus ${book.title} dari tersimpan`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant transition-colors hover:border-error/40 hover:text-error"
                >
                  <span aria-hidden className="material-symbols-outlined text-base">
                    bookmark_remove
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-outline-variant bg-surface-container-lowest px-6 py-14 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container text-on-surface-variant">
            <span aria-hidden className="material-symbols-outlined text-2xl">
              bookmark_border
            </span>
          </span>
          <h2 className="mt-4 text-headline-sm text-on-surface">
            Belum ada koleksi tersimpan
          </h2>
          <p className="mx-auto mt-1.5 max-w-sm text-body-sm leading-relaxed text-on-surface-variant">
            Simpan koleksi dari katalog agar mudah ditemukan kembali. Daftar ini
            tersimpan pada akun Anda.
          </p>
          <Link
            href="/katalog"
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary transition-colors hover:bg-primary"
          >
            <span aria-hidden className="material-symbols-outlined text-lg">
              search
            </span>
            Telusuri katalog
          </Link>
        </div>
      )}
    </div>
  );
}
