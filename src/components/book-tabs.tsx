"use client";

import Link from "next/link";
import { useState } from "react";
import type { Book } from "@/lib/library";
import { readerSections } from "@/lib/reader";

type BookTabsProps = {
  book: Book;
};

const tabs = [
  { id: "ringkasan", label: "Ringkasan" },
  { id: "detail", label: "Detail bibliografi" },
  { id: "isi", label: "Daftar isi" },
  { id: "ulasan", label: "Ulasan" },
] as const;

type TabId = (typeof tabs)[number]["id"];

const reviews = [
  {
    name: "Nur Hidayah",
    role: "Guru Muhammadiyah",
    rating: 5,
    date: "2 Desember 2026",
    text: "Bahasa dan sistematikanya tenang. Cocok untuk bahan pengajian karena setiap bab memberi ruang untuk berpikir, bukan hanya menghafal putusan.",
  },
  {
    name: "Rizky Pratama",
    role: "Anggota PDM",
    rating: 5,
    date: "24 November 2026",
    text: "Bagian muamalah digital sangat relevan. Saya gunakan sebagai rujukan diskusi di majelis ekonomi cabang.",
  },
  {
    name: "Siti Aminah",
    role: "Mahasiswa",
    rating: 4,
    date: "9 November 2026",
    text: "Catatan dalilnya membantu. Akan lebih baik jika versi digital dilengkapi indeks yang bisa diklik langsung ke bagian kitab.",
  },
];

export function BookTabs({ book }: BookTabsProps) {
  const [active, setActive] = useState<TabId>("ringkasan");

  return (
    <div className="rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1">
      <div
        role="tablist"
        aria-label="Informasi koleksi"
        className="hide-scrollbar flex gap-1 overflow-x-auto border-b border-outline-variant px-2 pt-2 sm:px-3"
      >
        {tabs.map((tab) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActive(tab.id)}
              className={[
                "relative shrink-0 rounded-t-lg px-3.5 py-2.5 text-label-lg transition-colors sm:px-4",
                selected
                  ? "text-primary"
                  : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface",
              ].join(" ")}
            >
              {tab.label}
              {selected ? (
                <span
                  aria-hidden
                  className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary-container"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="p-5 sm:p-6">
        {active === "ringkasan" ? (
          <div
            role="tabpanel"
            id="panel-ringkasan"
            aria-labelledby="tab-ringkasan"
            className="space-y-4"
          >
            <p className="text-body-lg leading-relaxed text-on-surface">
              {book.description}
            </p>
            {book.summary.map((paragraph) => (
              <p
                key={paragraph}
                className="text-body-md leading-[1.7] text-on-surface-variant"
              >
                {paragraph}
              </p>
            ))}
            {book.arabic ? (
              <figure className="mt-6 rounded-xl border-l-4 border-primary-container bg-primary-subtle p-4 sm:p-5">
                <blockquote>
                  <p
                    className="font-arabic text-right text-2xl leading-loose text-on-surface"
                    dir="rtl"
                    lang="ar"
                  >
                    {book.arabic.text}
                  </p>
                  <p className="mt-2 text-body-md leading-relaxed text-on-surface-variant">
                    &ldquo;{book.arabic.translation}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-2 text-label-md uppercase tracking-[0.06em] text-primary">
                  {book.arabic.source}
                </figcaption>
              </figure>
            ) : null}
          </div>
        ) : null}

        {active === "detail" ? (
          <div
            role="tabpanel"
            id="panel-detail"
            aria-labelledby="tab-detail"
          >
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {[
                { label: "Judul", value: book.title },
                { label: "Anak judul", value: book.subtitle },
                { label: "Pengarang / penyusun", value: book.author },
                { label: "Penerbit", value: book.publisher },
                { label: "Tahun terbit", value: String(book.year) },
                { label: "Edisi", value: book.edition },
                { label: "ISBN", value: book.isbn },
                { label: "Nomor klasifikasi DDC", value: book.ddc },
                { label: "Jumlah halaman", value: `${book.pages} halaman` },
                { label: "Bahasa", value: book.language },
                { label: "Bidang", value: book.category },
                { label: "Nomor panggil", value: `${book.ddc} ${book.author.split(" ")[0].toUpperCase()}` },
              ].map((item) => (
                <div key={item.label} className="border-b border-outline-variant/60 pb-3">
                  <dt className="text-label-md uppercase tracking-[0.05em] text-outline">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-body-md text-on-surface">{item.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              {book.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-outline-variant bg-surface-container-low px-2.5 py-1 text-label-sm text-on-surface-variant"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {active === "isi" ? (
          <div
            role="tabpanel"
            id="panel-isi"
            aria-labelledby="tab-isi"
          >
            <p className="text-body-md leading-relaxed text-on-surface-variant">
              Pratinjau daftar isi tersedia pada ruang baca digital. Pilih bab
              untuk langsung membuka halaman terkait.
            </p>
            <ol className="mt-4 divide-y divide-outline-variant/60 overflow-hidden rounded-lg border border-outline-variant">
              {readerSections.map((section) => (
                <li key={section.id}>
                  <Link
                    href={`/baca/${book.slug}#${section.id}`}
                    className="flex items-center gap-3 bg-surface-container-lowest px-4 py-3 transition-colors hover:bg-primary-subtle/50"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-container text-label-sm text-on-surface-variant">
                      {section.number}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-label-lg text-on-surface">
                      {section.title}
                    </span>
                    <span
                      aria-hidden
                      className="material-symbols-outlined text-lg text-outline"
                    >
                      arrow_forward
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <Link
              href={`/baca/${book.slug}`}
              className="mt-4 inline-flex items-center gap-1.5 text-label-lg text-primary transition-colors hover:text-primary-container"
            >
              Buka ruang baca
              <span aria-hidden className="material-symbols-outlined text-base">
                north_east
              </span>
            </Link>
          </div>
        ) : null}

        {active === "ulasan" ? (
          <div
            role="tabpanel"
            id="panel-ulasan"
            aria-labelledby="tab-ulasan"
          >
            <div className="flex flex-col gap-4 rounded-xl border border-outline-variant bg-surface-container-low p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-on-surface">
                  {book.rating}
                </span>
                <div>
                  <div className="flex items-center gap-0.5 text-tertiary-container">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <span
                        key={index}
                        aria-hidden
                        className="material-symbols-outlined text-base"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="mt-0.5 text-body-sm text-on-surface-variant">
                    Berdasarkan {book.reviews} ulasan anggota
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-label-lg text-primary transition-colors hover:border-primary-container hover:bg-primary-subtle"
              >
                <span aria-hidden className="material-symbols-outlined text-lg">
                  rate_review
                </span>
                Tulis ulasan
              </button>
            </div>

            <ul className="mt-4 space-y-4">
              {reviews.map((review) => (
                <li
                  key={review.name}
                  className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-fixed text-label-md text-primary">
                      {review.name
                        .split(" ")
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-label-lg text-on-surface">{review.name}</p>
                          <p className="text-body-sm text-outline">{review.role}</p>
                        </div>
                        <span className="text-body-sm text-outline">{review.date}</span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-0.5 text-tertiary-container">
                        {Array.from({ length: review.rating }).map((_, index) => (
                          <span
                            key={index}
                            aria-hidden
                            className="material-symbols-outlined text-sm"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            star
                          </span>
                        ))}
                      </div>
                      <p className="mt-2 text-body-sm leading-relaxed text-on-surface-variant">
                        {review.text}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
