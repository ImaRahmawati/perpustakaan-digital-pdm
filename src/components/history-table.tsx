"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { BookThumb } from "@/components/book-cover";
import type { HistoryEntry } from "@/lib/member";

type HistoryTableProps = {
  entries: HistoryEntry[];
};

export function HistoryTable({ entries }: HistoryTableProps) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const [year, setYear] = useState("Semua tahun");
  const [notice, setNotice] = useState<string | null>(null);

  const years = useMemo(
    () => [
      "Semua tahun",
      ...Array.from(new Set(entries.map((entry) => entry.returnedAt.split(" ").at(-1) ?? "")))
        .filter(Boolean)
        .sort((a, b) => Number(b) - Number(a)),
    ],
    [entries],
  );

  const filtered = useMemo(() => {
    const needle = deferred.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesYear =
        year === "Semua tahun" || entry.returnedAt.endsWith(year);
      const matchesQuery =
        !needle ||
        [entry.book.title, entry.book.author, entry.book.category]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      return matchesYear && matchesQuery;
    });
  }, [entries, deferred, year]);

  return (
    <div className="space-y-4">
      {notice ? (
        <div
          role="status"
          className="animate-fade flex items-start gap-2.5 rounded-lg border border-primary-fixed bg-primary-subtle px-4 py-3 text-body-sm text-on-secondary-container"
        >
          <span aria-hidden className="material-symbols-outlined mt-px text-base">
            info
          </span>
          <span className="flex-1">{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Tutup pemberitahuan"
            className="rounded p-0.5 text-on-secondary-container/70 hover:text-on-secondary-container"
          >
            <span aria-hidden className="material-symbols-outlined text-base">
              close
            </span>
          </button>
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Total selesai dibaca", value: String(entries.length), icon: "task_alt" },
          { label: "Halaman terbaca", value: "1.248", icon: "menu_book" },
          { label: "Rata-rata rating", value: "4,5", icon: "star" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-center justify-between gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1"
          >
            <div>
              <p className="text-label-md uppercase tracking-[0.04em] text-on-surface-variant">
                {stat.label}
              </p>
              <p className="mt-1 text-headline-sm text-on-surface">{stat.value}</p>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
              <span aria-hidden className="material-symbols-outlined text-xl">
                {stat.icon}
              </span>
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-3 shadow-level-1 sm:p-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <span
              aria-hidden
              className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-outline"
            >
              search
            </span>
            <label htmlFor="history-search" className="sr-only">
              Cari riwayat
            </label>
            <input
              id="history-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari judul atau pengarang…"
              className="h-10 w-full rounded-lg border border-outline-variant pl-11 pr-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
            />
          </div>
          <div className="flex gap-2">
            <label htmlFor="history-year" className="sr-only">
              Filter tahun
            </label>
            <select
              id="history-year"
              value={year}
              onChange={(event) => setYear(event.target.value)}
              className="h-10 flex-1 rounded-lg border border-outline-variant px-3 text-label-sm text-on-surface-variant focus:border-primary-container focus:outline-none sm:flex-none"
            >
              {years.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() =>
                setNotice(
                  "Rekap riwayat demo disiapkan. Pada implementasi produksi, tombol ini mengunduh CSV/PDF dari data sirkulasi anggota.",
                )
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-outline-variant px-3 text-label-sm text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary"
            >
              <span aria-hidden className="material-symbols-outlined text-base">
                download
              </span>
              <span className="hidden sm:inline">Unduh rekap</span>
            </button>
          </div>
        </div>
        <p className="mt-2 border-t border-outline-variant/60 pt-2 text-body-sm text-outline">
          {filtered.length} catatan ditemukan
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1">
        <table className="hidden w-full text-left md:table">
          <thead>
            <tr className="border-b border-outline-variant bg-surface">
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Koleksi
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Dipinjam
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Dikembalikan
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Rating
              </th>
              <th className="px-4 py-2.5 text-right text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/50">
            {filtered.map((entry) => (
              <tr key={entry.id} className="transition-colors hover:bg-surface">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="aspect-[2/3] w-9 shrink-0 overflow-hidden rounded">
                      <BookThumb book={entry.book} />
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={`/katalog/${entry.book.slug}`}
                        className="line-clamp-1 text-label-md text-on-surface hover:text-primary"
                      >
                        {entry.book.title}
                      </Link>
                      <p className="line-clamp-1 text-body-sm text-outline">
                        {entry.book.author}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-body-sm text-on-surface-variant">
                  {entry.borrowedAt}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-body-sm text-on-surface-variant">
                  {entry.returnedAt}
                </td>
                <td className="px-4 py-3">
                  {entry.rating ? (
                    <span className="flex items-center gap-0.5 text-tertiary-container">
                      {Array.from({ length: entry.rating }).map((_, index) => (
                        <span
                          key={index}
                          aria-hidden
                          className="material-symbols-outlined text-sm"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span className="text-body-sm text-outline">Belum dinilai</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/katalog/${entry.book.slug}`}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant px-2.5 text-label-sm text-primary transition-colors hover:border-primary-container hover:bg-primary-subtle"
                  >
                    Pinjam lagi
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <ul className="divide-y divide-outline-variant/60 md:hidden">
          {filtered.map((entry) => (
            <li key={entry.id} className="flex gap-3 p-4">
              <div className="aspect-[2/3] w-12 shrink-0 overflow-hidden rounded">
                <BookThumb book={entry.book} />
              </div>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/katalog/${entry.book.slug}`}
                  className="line-clamp-2 text-label-md text-on-surface hover:text-primary"
                >
                  {entry.book.title}
                </Link>
                <p className="text-body-sm text-outline">{entry.book.author}</p>
                <p className="mt-1 text-[11px] text-on-surface-variant">
                  {entry.borrowedAt} → {entry.returnedAt}
                </p>
                {entry.rating ? (
                  <span className="mt-1 flex items-center gap-0.5 text-tertiary-container">
                    {Array.from({ length: entry.rating }).map((_, index) => (
                      <span
                        key={index}
                        aria-hidden
                        className="material-symbols-outlined text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </span>
                ) : null}
              </div>
              <Link
                href={`/katalog/${entry.book.slug}`}
                aria-label={`Pinjam lagi ${entry.book.title}`}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-outline-variant text-primary"
              >
                <span aria-hidden className="material-symbols-outlined text-base">
                  arrow_forward
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {filtered.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container text-on-surface-variant">
              <span aria-hidden className="material-symbols-outlined text-xl">
                history_toggle_off
              </span>
            </span>
            <p className="mt-3 text-label-lg text-on-surface">Belum ada catatan</p>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Coba ubah kata kunci atau filter tahun.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
