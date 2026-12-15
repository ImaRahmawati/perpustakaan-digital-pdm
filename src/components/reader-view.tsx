"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand";
import type { Book } from "@/lib/library";
import { readerSections } from "@/lib/reader";

type ReaderViewProps = {
  book: Book;
  user: { name: string; role: string } | null;
};

export function ReaderView({ book, user }: ReaderViewProps) {
  const [fontSize, setFontSize] = useState(17);
  const [paper, setPaper] = useState<"white" | "sepia">("white");
  const [bookmarked, setBookmarked] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [activeId, setActiveId] = useState(readerSections[0]?.id ?? "");
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (doc.scrollTop / max) * 100)) : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = readerSections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!tocOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [tocOpen]);

  async function copyCitation() {
    const citation = `${book.author}. ${book.title}. ${book.publisher}, ${book.year}.`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  const toc = (
    <>
      <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-label-md uppercase tracking-[0.06em] text-outline">
              Sedang dibaca
            </p>
            <p className="mt-0.5 line-clamp-2 text-label-md text-on-surface">
              {book.title}
            </p>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary">
            <span aria-hidden className="material-symbols-outlined text-lg">
              auto_stories
            </span>
          </span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-container">
          <div
            className="h-full rounded-full bg-primary-container transition-[width] duration-150"
            style={{ width: `${Math.round(progress)}%` }}
          />
        </div>
        <p className="mt-1.5 text-right text-[10px] font-semibold text-outline">
          {Math.round(progress)}% selesai
        </p>
      </div>

      <nav aria-label="Daftar isi" className="mt-4">
        <p className="mb-2 text-label-md uppercase tracking-[0.06em] text-on-surface-variant">
          Daftar isi
        </p>
        <ol className="space-y-0.5">
          {readerSections.map((section) => {
            const active = activeId === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setTocOpen(false)}
                  aria-current={active ? "location" : undefined}
                  className={[
                    "flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-body-sm transition-colors",
                    active
                      ? "bg-primary-subtle text-primary"
                      : "text-on-surface-variant hover:bg-surface-container-low",
                  ].join(" ")}
                >
                  <span className="mt-0.5 w-4 shrink-0 text-[10px] font-semibold tabular-nums text-outline">
                    {section.number}
                  </span>
                  <span className="leading-snug">{section.title}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="mt-4 rounded-xl border border-outline-variant bg-surface-container-low p-3.5">
        <p className="flex items-center gap-1.5 text-label-md uppercase tracking-[0.05em] text-primary">
          <span aria-hidden className="material-symbols-outlined text-base">
            info
          </span>
          Catatan akses
        </p>
        <p className="mt-1.5 text-body-sm leading-relaxed text-on-surface-variant">
          Pratinjau ini memuat enam bab. Anggota terverifikasi dapat membuka
          versi lengkap dan menyimpan progres bacaan.
        </p>
        <Link
          href={user ? "/dashboard" : "/daftar"}
          className="mt-2.5 inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
        >
          {user ? "Buka ruang anggota" : "Daftar keanggotaan"}
          <span aria-hidden className="material-symbols-outlined text-sm">
            arrow_forward
          </span>
        </Link>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-surface">
      <header className="sticky top-0 z-40 border-b border-outline-variant/70 bg-surface/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href={`/katalog/${book.slug}`}
              aria-label="Kembali ke detail koleksi"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary"
            >
              <span aria-hidden className="material-symbols-outlined text-xl">
                arrow_back
              </span>
            </Link>
            <div className="hidden min-w-0 sm:block">
              <Link
                href="/beranda"
                aria-label="Beranda Perpustakaan Digital Majelis PDM"
                className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container"
              >
                <BrandMark variant="dark" compact />
              </Link>
            </div>
            <span className="hidden h-6 w-px bg-outline-variant sm:block" />
            <div className="min-w-0">
              <p className="line-clamp-1 text-label-lg text-on-surface">{book.title}</p>
              <p className="line-clamp-1 text-body-sm text-outline">
                Ruang baca · {book.author}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setTocOpen(true)}
              aria-label="Buka daftar isi dan pengaturan"
              aria-expanded={tocOpen}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-outline-variant px-2.5 text-label-sm text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary lg:hidden"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">
                toc
              </span>
              <span className="hidden sm:inline">Daftar isi</span>
            </button>
            <button
              type="button"
              onClick={copyCitation}
              className="hidden h-9 items-center gap-1.5 rounded-lg border border-outline-variant px-3 text-label-sm text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary sm:inline-flex"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">
                {copied ? "check" : "content_copy"}
              </span>
              {copied ? "Tersalin" : "Kutip"}
            </button>
            <button
              type="button"
              onClick={() => setBookmarked((value) => !value)}
              aria-pressed={bookmarked}
              className={[
                "inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-label-sm transition-colors",
                bookmarked
                  ? "border-tertiary-container bg-tertiary-fixed/40 text-tertiary"
                  : "border-outline-variant text-on-surface-variant hover:border-primary-container hover:text-primary",
              ].join(" ")}
            >
              <span
                aria-hidden
                className="material-symbols-outlined text-lg"
                style={bookmarked ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                bookmark
              </span>
              <span className="hidden sm:inline">{bookmarked ? "Tersimpan" : "Simpan"}</span>
            </button>
            <Link
              href={user ? "/dashboard" : "/"}
              className="hidden h-9 items-center gap-1.5 rounded-lg bg-primary-container px-3 text-label-sm text-on-primary transition-colors hover:bg-primary md:inline-flex"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">
                {user ? "space_dashboard" : "login"}
              </span>
              {user ? "Ruang anggota" : "Masuk"}
            </Link>
          </div>
        </div>
        <div
          aria-hidden
          className="h-0.5 w-full bg-surface-container"
          title={`Progres bacaan ${Math.round(progress)}%`}
        >
          <div
            className="h-full bg-primary-container transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-[1320px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8 lg:py-8">
        <aside className="hidden lg:block">
          <div className="sticky top-24">{toc}</div>
        </aside>

        <main className="min-w-0">
          <div className="mx-auto max-w-3xl">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest px-3 py-2.5 shadow-level-1">
              <div className="flex items-center gap-1.5">
                <span className="hidden text-label-sm text-outline sm:inline">
                  Ukuran teks
                </span>
                <button
                  type="button"
                  onClick={() => setFontSize((value) => Math.max(15, value - 1))}
                  disabled={fontSize <= 15}
                  aria-label="Perkecil ukuran teks"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-outline-variant text-label-lg text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary disabled:opacity-40"
                >
                  A−
                </button>
                <span className="w-8 text-center text-label-sm tabular-nums text-on-surface">
                  {fontSize}
                </span>
                <button
                  type="button"
                  onClick={() => setFontSize((value) => Math.min(23, value + 1))}
                  disabled={fontSize >= 23}
                  aria-label="Perbesar ukuran teks"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-outline-variant text-label-lg text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary disabled:opacity-40"
                >
                  A+
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaper((value) => (value === "white" ? "sepia" : "white"))}
                  aria-pressed={paper === "sepia"}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-outline-variant px-2.5 text-label-sm text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary"
                >
                  <span aria-hidden className="material-symbols-outlined text-base">
                    contrast
                  </span>
                  {paper === "sepia" ? "Kertas krem" : "Putih bersih"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  aria-label="Cetak halaman"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary"
                >
                  <span aria-hidden className="material-symbols-outlined text-lg">
                    print
                  </span>
                </button>
              </div>
            </div>

            <article
              className={[
                "rounded-2xl border border-outline-variant shadow-level-1 transition-colors",
                paper === "sepia" ? "bg-[#fbf6ea]" : "bg-surface-container-lowest",
              ].join(" ")}
            >
              <header className="border-b border-outline-variant/70 px-5 py-7 sm:px-9 sm:py-9">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-primary-fixed bg-primary-subtle px-2.5 py-1 text-label-sm text-primary">
                    {book.category}
                  </span>
                  <span className="rounded-full border border-outline-variant bg-surface-container-low px-2.5 py-1 text-label-sm text-on-surface-variant">
                    Pratinjau digital
                  </span>
                  <span className="rounded-full border border-outline-variant bg-surface-container-low px-2.5 py-1 text-label-sm text-on-surface-variant">
                    {readerSections.length} bab
                  </span>
                </div>
                <h1 className="mt-4 text-balance text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                  {book.title}
                </h1>
                <p className="mt-2 text-body-md text-on-surface-variant">
                  {book.subtitle}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-body-sm text-outline">
                  <span className="flex items-center gap-1.5">
                    <span aria-hidden className="material-symbols-outlined text-base">
                      person
                    </span>
                    {book.author}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span aria-hidden className="material-symbols-outlined text-base">
                      calendar_month
                    </span>
                    {book.year}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span aria-hidden className="material-symbols-outlined text-base">
                      verified
                    </span>
                    Arsip terverifikasi PDM
                  </span>
                </div>
              </header>

              <div className="px-5 py-6 sm:px-9 sm:py-8">
                <div className="rounded-xl border border-primary-fixed bg-primary-subtle/60 p-4 sm:p-5">
                  <p className="text-label-sm uppercase tracking-[0.08em] text-primary">
                    Catatan pembuka
                  </p>
                  <p className="mt-1.5 text-body-sm leading-relaxed text-on-surface-variant">
                    Teks Arab ditampilkan dengan harakat lengkap. Gunakan
                    pengaturan ukuran teks di atas untuk kenyamanan membaca.
                    Kutipan dapat disalin melalui tombol &ldquo;Kutip&rdquo;.
                  </p>
                </div>

                <div className="mt-8 space-y-10">
                  {readerSections.map((section) => (
                    <section
                      key={section.id}
                      id={section.id}
                      aria-labelledby={`judul-${section.id}`}
                      className="scroll-mt-28"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-container text-label-sm font-semibold text-on-primary">
                          {section.number}
                        </span>
                        <h2
                          id={`judul-${section.id}`}
                          className="pt-1 text-headline-sm text-on-surface"
                        >
                          {section.title}
                        </h2>
                      </div>

                      <figure className="mt-4 rounded-xl border-l-4 border-primary-container bg-primary-subtle/70 p-4 sm:p-5">
                        <blockquote>
                          <p
                            className="font-arabic text-right leading-[2.2] text-on-surface"
                            dir="rtl"
                            lang="ar"
                            style={{ fontSize: `${Math.round(fontSize * 1.35)}px` }}
                          >
                            {section.arabic}
                          </p>
                          <p className="mt-2 text-body-sm leading-relaxed text-on-surface-variant">
                            {section.translation}
                          </p>
                        </blockquote>
                        <figcaption className="mt-2 text-label-sm uppercase tracking-[0.05em] text-primary">
                          {section.source}
                        </figcaption>
                      </figure>

                      <div
                        className="mt-4 space-y-4 text-on-surface-variant"
                        style={{ fontSize: `${fontSize}px`, lineHeight: 1.75 }}
                      >
                        {section.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>

                      {section.note ? (
                        <aside className="mt-4 flex items-start gap-2.5 rounded-lg border border-outline-variant bg-surface-container-low p-3.5">
                          <span
                            aria-hidden
                            className="material-symbols-outlined mt-px text-lg text-tertiary"
                          >
                            lightbulb
                          </span>
                          <p className="text-body-sm leading-relaxed text-on-surface-variant">
                            <span className="font-semibold text-on-surface">Catatan: </span>
                            {section.note}
                          </p>
                        </aside>
                      ) : null}
                    </section>
                  ))}
                </div>

                <footer className="mt-10 border-t border-outline-variant/70 pt-6">
                  <div className="rounded-xl bg-surface-container-low p-4 sm:p-5">
                    <p className="text-label-sm uppercase tracking-[0.08em] text-primary">
                      Selesai membaca pratinjau
                    </p>
                    <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                      Lanjutkan dengan versi lengkap melalui keanggotaan, atau
                      kembali ke detail koleksi untuk meminjam salinan cetak.
                    </p>
                    <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                      <Link
                        href={`/katalog/${book.slug}`}
                        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary transition-colors hover:bg-primary"
                      >
                        <span aria-hidden className="material-symbols-outlined text-lg">
                          arrow_back
                        </span>
                        Detail koleksi
                      </Link>
                      <Link
                        href={user ? "/dashboard" : "/daftar"}
                        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-4 text-label-lg text-primary transition-colors hover:border-primary-container hover:bg-primary-subtle"
                      >
                        {user ? "Buka ruang anggota" : "Daftar anggota"}
                        <span aria-hidden className="material-symbols-outlined text-lg">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </footer>
              </div>
            </article>
          </div>
        </main>
      </div>

      <div
        className={[
          "fixed inset-0 z-50 lg:hidden",
          tocOpen ? "visible" : "invisible",
        ].join(" ")}
        aria-hidden={!tocOpen}
      >
        <button
          type="button"
          tabIndex={tocOpen ? 0 : -1}
          onClick={() => setTocOpen(false)}
          aria-label="Tutup daftar isi"
          className={[
            "absolute inset-0 bg-on-surface/45 backdrop-blur-sm transition-opacity",
            tocOpen ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Daftar isi dan pengaturan"
          className={[
            "absolute inset-y-0 left-0 flex w-[86%] max-w-xs flex-col bg-surface p-4 shadow-level-3 transition-transform duration-200",
            tocOpen ? "translate-x-0" : "-translate-x-full",
          ].join(" ")}
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-label-lg text-on-surface">Navigasi bacaan</h2>
            <button
              type="button"
              onClick={() => setTocOpen(false)}
              aria-label="Tutup daftar isi"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container-low"
            >
              <span aria-hidden className="material-symbols-outlined text-xl">
                close
              </span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">{toc}</div>
        </div>
      </div>
    </div>
  );
}
