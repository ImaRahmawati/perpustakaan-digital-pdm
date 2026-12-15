"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { BookCard } from "@/components/book-card";
import type { Book } from "@/lib/library";

type CatalogBrowserProps = {
  books: Book[];
  initialQuery?: string;
  initialCategory?: string;
  initialAvailability?: string;
};

const availabilityOptions = [
  "Semua status",
  "Tersedia",
  "Terbatas",
  "Dipinjam",
] as const;

type SortKey = "relevan" | "terbaru" | "judul" | "rating";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "relevan", label: "Paling relevan" },
  { value: "terbaru", label: "Terbitan terbaru" },
  { value: "judul", label: "Judul A–Z" },
  { value: "rating", label: "Rating tertinggi" },
];

function normalize(value: string | undefined) {
  return (value ?? "").trim();
}

export function CatalogBrowser({
  books,
  initialQuery = "",
  initialCategory = "Semua",
  initialAvailability = "Semua status",
}: CatalogBrowserProps) {
  const allCategories = useMemo(
    () => ["Semua", ...Array.from(new Set(books.map((book) => book.category))).sort()],
    [books],
  );

  const normalizedCategory = allCategories.find(
    (category) => category.toLowerCase() === normalize(initialCategory).toLowerCase(),
  ) ?? "Semua";
  const normalizedAvailability = availabilityOptions.find(
    (status) => status.toLowerCase() === normalize(initialAvailability).toLowerCase(),
  ) ?? "Semua status";

  const [query, setQuery] = useState(initialQuery);
  const deferredQuery = useDeferredValue(query);
  const [category, setCategory] = useState(normalizedCategory);
  const [availability, setAvailability] = useState<string>(normalizedAvailability);
  const [sort, setSort] = useState<SortKey>("relevan");
  const [visible, setVisible] = useState(8);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setVisible(8);
  }, [deferredQuery, category, availability, sort]);

  useEffect(() => {
    if (!drawerOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [drawerOpen]);

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();

    const result = books.filter((book) => {
      const matchesCategory = category === "Semua" || book.category === category;
      const matchesAvailability =
        availability === "Semua status" || book.status === availability;
      const matchesQuery =
        !needle ||
        [
          book.title,
          book.subtitle,
          book.author,
          book.publisher,
          book.category,
          book.ddc,
          ...book.tags,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle);

      return matchesCategory && matchesAvailability && matchesQuery;
    });

    return result.sort((a, b) => {
      if (sort === "terbaru") return b.year - a.year;
      if (sort === "judul") return a.title.localeCompare(b.title, "id");
      if (sort === "rating") return b.rating - a.rating;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.year - a.year;
    });
  }, [books, category, availability, deferredQuery, sort]);

  const activeFilterCount =
    (category !== "Semua" ? 1 : 0) +
    (availability !== "Semua status" ? 1 : 0) +
    (query.trim() ? 1 : 0);

  function resetFilters() {
    setQuery("");
    setCategory("Semua");
    setAvailability("Semua status");
    setSort("relevan");
  }

  const renderFilterPanel = (prefix: string) => (
    <div className="space-y-6">
      <fieldset>
        <legend className="text-label-md uppercase tracking-[0.06em] text-on-surface-variant">
          Bidang koleksi
        </legend>
        <div className="mt-3 space-y-1.5">
          {allCategories.map((item) => {
            const active = category === item;
            return (
              <label
                key={item}
                className={[
                  "flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-label-lg transition-colors",
                  active
                    ? "bg-primary-subtle text-primary"
                    : "text-on-surface-variant hover:bg-surface-container-low",
                ].join(" ")}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name={`${prefix}-category`}
                    value={item}
                    checked={active}
                    onChange={() => setCategory(item)}
                    className="h-4 w-4 border-outline-variant text-primary-container accent-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
                  />
                  {item}
                </span>
                <span className="text-label-sm text-outline">
                  {item === "Semua"
                    ? books.length
                    : books.filter((book) => book.category === item).length}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="border-t border-outline-variant/60 pt-5">
        <legend className="text-label-md uppercase tracking-[0.06em] text-on-surface-variant">
          Ketersediaan
        </legend>
        <div className="mt-3 space-y-1.5">
          {availabilityOptions.map((item) => {
            const active = availability === item;
            return (
              <label
                key={item}
                className={[
                  "flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-label-lg transition-colors",
                  active
                    ? "bg-primary-subtle text-primary"
                    : "text-on-surface-variant hover:bg-surface-container-low",
                ].join(" ")}
              >
                <input
                  type="radio"
                  name={`${prefix}-availability`}
                  value={item}
                  checked={active}
                  onChange={() => setAvailability(item)}
                  className="h-4 w-4 border-outline-variant accent-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
                />
                {item}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3.5">
        <p className="flex items-center gap-1.5 text-label-md uppercase tracking-[0.05em] text-primary">
          <span aria-hidden className="material-symbols-outlined text-base">
            lightbulb
          </span>
          Tips penelusuran
        </p>
        <p className="mt-1.5 text-body-sm leading-relaxed text-on-surface-variant">
          Gunakan nomor DDC, misalnya <span className="font-semibold text-on-surface">297.14</span>,
          atau ketik nama pengarang untuk mempersempit hasil.
        </p>
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-label-lg text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary"
      >
        <span aria-hidden className="material-symbols-outlined text-lg">
          restart_alt
        </span>
        Atur ulang filter
      </button>
    </div>
  );

  return (
    <div className="mx-auto grid w-full max-w-[1320px] gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8 lg:py-10">
      <aside className="hidden lg:block">
        <div className="sticky top-28 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-label-lg text-on-surface">Filter koleksi</h2>
            {activeFilterCount > 0 ? (
              <span className="rounded-full bg-primary-container px-2 py-0.5 text-[10px] font-semibold text-on-primary">
                {activeFilterCount}
              </span>
            ) : null}
          </div>
          {renderFilterPanel("desktop")}
        </div>
      </aside>

      <div className="min-w-0">
        <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-3 shadow-level-1 sm:p-4">
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative flex-1">
              <span
                aria-hidden
                className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-outline"
              >
                search
              </span>
              <label htmlFor="catalog-search" className="sr-only">
                Cari koleksi
              </label>
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari judul, pengarang, DDC, atau kata kunci…"
                className="h-11 w-full rounded-lg border border-outline-variant bg-surface-container-lowest pl-11 pr-10 text-body-md text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Hapus pencarian"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-outline transition-colors hover:text-on-surface"
                >
                  <span aria-hidden className="material-symbols-outlined text-lg">
                    close
                  </span>
                </button>
              ) : null}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-outline-variant px-3 text-label-lg text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary lg:hidden"
              >
                <span aria-hidden className="material-symbols-outlined text-lg">
                  tune
                </span>
                Filter
                {activeFilterCount > 0 ? (
                  <span className="rounded-full bg-primary-container px-1.5 text-[10px] font-semibold text-on-primary">
                    {activeFilterCount}
                  </span>
                ) : null}
              </button>

              <label htmlFor="catalog-sort" className="sr-only">
                Urutkan koleksi
              </label>
              <select
                id="catalog-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="h-11 flex-1 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-label-lg text-on-surface-variant focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container sm:flex-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-outline-variant/60 pt-3">
            <p className="text-body-sm text-on-surface-variant">
              <span className="font-semibold text-on-surface">{filtered.length}</span>{" "}
              koleksi ditemukan
            </p>
            {category !== "Semua" ? (
              <button
                type="button"
                onClick={() => setCategory("Semua")}
                className="inline-flex items-center gap-1 rounded-full border border-primary-fixed bg-primary-subtle px-2.5 py-1 text-label-sm text-primary"
              >
                {category}
                <span aria-hidden className="material-symbols-outlined text-[14px]">
                  close
                </span>
              </button>
            ) : null}
            {availability !== "Semua status" ? (
              <button
                type="button"
                onClick={() => setAvailability("Semua status")}
                className="inline-flex items-center gap-1 rounded-full border border-primary-fixed bg-primary-subtle px-2.5 py-1 text-label-sm text-primary"
              >
                {availability}
                <span aria-hidden className="material-symbols-outlined text-[14px]">
                  close
                </span>
              </button>
            ) : null}
            {query.trim() ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="inline-flex max-w-[16rem] items-center gap-1 rounded-full border border-primary-fixed bg-primary-subtle px-2.5 py-1 text-label-sm text-primary"
              >
                <span className="truncate">&ldquo;{query}&rdquo;</span>
                <span aria-hidden className="material-symbols-outlined text-[14px]">
                  close
                </span>
              </button>
            ) : null}
          </div>
        </div>

        {filtered.length > 0 ? (
          <>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
              {filtered.slice(0, visible).map((book) => (
                <BookCard key={book.slug} book={book} />
              ))}
            </div>

            <div className="mt-6 flex flex-col items-center gap-3">
              <p className="text-body-sm text-outline">
                Menampilkan {Math.min(visible, filtered.length)} dari {filtered.length} koleksi
              </p>
              {visible < filtered.length ? (
                <button
                  type="button"
                  onClick={() => setVisible((value) => value + 6)}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-5 text-label-lg text-primary transition-colors hover:border-primary-container hover:bg-primary-subtle"
                >
                  <span aria-hidden className="material-symbols-outlined text-lg">
                    expand_more
                  </span>
                  Tampilkan lebih banyak
                </button>
              ) : (
                <p className="flex items-center gap-1.5 text-body-sm text-outline">
                  <span aria-hidden className="material-symbols-outlined text-base">
                    check_circle
                  </span>
                  Semua koleksi sudah ditampilkan
                </p>
              )}
            </div>
          </>
        ) : (
          <div className="mt-5 rounded-xl border border-dashed border-outline-variant bg-surface-container-lowest px-6 py-14 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container text-on-surface-variant">
              <span aria-hidden className="material-symbols-outlined text-2xl">
                search_off
              </span>
            </span>
            <h2 className="mt-4 text-headline-sm text-on-surface">
              Koleksi tidak ditemukan
            </h2>
            <p className="mx-auto mt-1.5 max-w-sm text-body-sm leading-relaxed text-on-surface-variant">
              Coba kata kunci lain, longgarkan filter, atau telusuri seluruh
              katalog perpustakaan.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary transition-colors hover:bg-primary"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">
                restart_alt
              </span>
              Tampilkan semua koleksi
            </button>
          </div>
        )}
      </div>

      <div
        className={[
          "fixed inset-0 z-50 lg:hidden",
          drawerOpen ? "visible" : "invisible",
        ].join(" ")}
        aria-hidden={!drawerOpen}
      >
        <button
          type="button"
          tabIndex={drawerOpen ? 0 : -1}
          onClick={() => setDrawerOpen(false)}
          aria-label="Tutup filter"
          className={[
            "absolute inset-0 bg-on-surface/45 backdrop-blur-sm transition-opacity",
            drawerOpen ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter koleksi"
          className={[
            "absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-surface shadow-level-3 transition-transform duration-200",
            drawerOpen ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
        >
          <div className="flex items-center justify-between border-b border-outline-variant px-4 py-3.5">
            <div>
              <h2 className="text-label-lg text-on-surface">Filter koleksi</h2>
              <p className="text-body-sm text-on-surface-variant">
                {filtered.length} koleksi cocok
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Tutup filter"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container-low"
            >
              <span aria-hidden className="material-symbols-outlined text-xl">
                close
              </span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4">{renderFilterPanel("mobile")}</div>
          <div className="border-t border-outline-variant p-4">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary-container text-label-lg text-on-primary"
            >
              Tampilkan {filtered.length} koleksi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
