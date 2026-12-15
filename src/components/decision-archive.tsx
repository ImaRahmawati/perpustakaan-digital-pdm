"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import type { Decision } from "@/lib/library";

type DecisionArchiveProps = {
  decisions: Decision[];
};

const types = ["Semua", "Putusan", "Fatwa", "Maklumat"] as const;

export function DecisionArchive({ decisions }: DecisionArchiveProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [type, setType] = useState<(typeof types)[number]>("Semua");
  const [year, setYear] = useState("Semua tahun");
  const [preview, setPreview] = useState<Decision | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const years = useMemo(
    () => ["Semua tahun", ...Array.from(new Set(decisions.map((d) => String(d.year)))).sort((a, b) => Number(b) - Number(a))],
    [decisions],
  );

  useEffect(() => {
    if (!preview) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreview(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [preview]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();
    return decisions.filter((item) => {
      const matchesType = type === "Semua" || item.type === type;
      const matchesYear = year === "Semua tahun" || String(item.year) === year;
      const matchesQuery =
        !needle ||
        [
          item.title,
          item.number,
          item.topic,
          item.summary,
          item.type,
          ...item.tags,
          String(item.year),
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      return matchesType && matchesYear && matchesQuery;
    });
  }, [decisions, deferredQuery, type, year]);

  function reset() {
    setQuery("");
    setType("Semua");
    setYear("Semua tahun");
  }

  return (
    <div className="mx-auto w-full max-w-[1320px] px-4 py-8 sm:px-6 lg:py-10">
      <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-3 shadow-level-1 sm:p-4">
        <div className="flex flex-col gap-2.5 md:flex-row">
          <div className="relative flex-1">
            <span
              aria-hidden
              className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-outline"
            >
              search
            </span>
            <label htmlFor="decision-search" className="sr-only">
              Cari putusan atau fatwa
            </label>
            <input
              id="decision-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari nomor, topik, atau kata kunci putusan…"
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
            <label htmlFor="decision-year" className="sr-only">
              Filter tahun
            </label>
            <select
              id="decision-year"
              value={year}
              onChange={(event) => setYear(event.target.value)}
              className="h-11 flex-1 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-label-lg text-on-surface-variant focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container md:flex-none"
            >
              {years.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-outline-variant/60 pt-3">
          {types.map((item) => {
            const active = type === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setType(item)}
                aria-pressed={active}
                className={[
                  "inline-flex h-8 items-center rounded-full border px-3 text-label-sm transition-colors",
                  active
                    ? "border-primary-container bg-primary-subtle text-primary"
                    : "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary-container hover:text-primary",
                ].join(" ")}
              >
                {item}
              </button>
            );
          })}
          <span className="ml-auto text-body-sm text-outline">
            {filtered.length} dokumen
          </span>
          {query || type !== "Semua" || year !== "Semua tahun" ? (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
            >
              <span aria-hidden className="material-symbols-outlined text-sm">
                restart_alt
              </span>
              Atur ulang
            </button>
          ) : null}
        </div>
      </div>

      {notice ? (
        <div
          role="status"
          className="animate-fade mt-4 flex items-start gap-2.5 rounded-lg border border-primary-fixed bg-primary-subtle px-4 py-3 text-body-sm leading-snug text-on-secondary-container"
        >
          <span aria-hidden className="material-symbols-outlined mt-px text-base">
            info
          </span>
          {notice}
        </div>
      ) : null}

      {filtered.length > 0 ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {filtered.map((decision) => (
            <article
              key={decision.id}
              id={decision.id}
              className="scroll-mt-28 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1 transition-colors hover:border-outline sm:p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={[
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-label-sm",
                    decision.type === "Putusan"
                      ? "bg-primary-subtle text-primary"
                      : decision.type === "Fatwa"
                        ? "bg-[#fef9c3] text-[#854d0e]"
                        : "bg-surface-container text-on-surface-variant",
                  ].join(" ")}
                >
                  <span aria-hidden className="material-symbols-outlined text-[13px]">
                    {decision.type === "Fatwa" ? "verified" : "gavel"}
                  </span>
                  {decision.type}
                </span>
                <span className="text-label-sm text-outline">No. {decision.number}</span>
                <span className="ml-auto text-body-sm text-outline">{decision.date}</span>
              </div>

              <p
                className="font-arabic mt-4 text-right text-xl leading-loose text-primary"
                dir="rtl"
                lang="ar"
              >
                {decision.arabicTitle}
              </p>

              <h2 className="mt-2 text-headline-sm leading-snug text-on-surface">
                {decision.title}
              </h2>
              <p className="mt-2 text-body-sm leading-relaxed text-on-surface-variant">
                {decision.summary}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {decision.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-outline-variant bg-surface-container-low px-2 py-0.5 text-label-sm text-on-surface-variant"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/60 pt-3">
                <span className="flex items-center gap-3 text-body-sm text-outline">
                  <span className="flex items-center gap-1">
                    <span aria-hidden className="material-symbols-outlined text-base">
                      description
                    </span>
                    {decision.pages} hlm.
                  </span>
                  <span className="flex items-center gap-1">
                    <span aria-hidden className="material-symbols-outlined text-base">
                      download
                    </span>
                    {decision.fileSize}
                  </span>
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPreview(decision)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary-container px-3 text-label-sm text-on-primary transition-colors hover:bg-primary"
                  >
                    <span aria-hidden className="material-symbols-outlined text-base">
                      visibility
                    </span>
                    Pratinjau
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setNotice(
                        `Berkas demo ${decision.number} disiapkan. Pada implementasi produksi, tombol ini mengunduh PDF resmi dari arsip PDM.`,
                      )
                    }
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-outline-variant px-3 text-label-sm text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary"
                  >
                    <span aria-hidden className="material-symbols-outlined text-base">
                      download
                    </span>
                    Unduh
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-outline-variant bg-surface-container-lowest px-6 py-14 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container text-on-surface-variant">
            <span aria-hidden className="material-symbols-outlined text-2xl">
              history_edu
            </span>
          </span>
          <h2 className="mt-4 text-headline-sm text-on-surface">
            Dokumen tidak ditemukan
          </h2>
          <p className="mx-auto mt-1.5 max-w-sm text-body-sm leading-relaxed text-on-surface-variant">
            Coba kata kunci lain atau longgarkan filter jenis dan tahun
            penetapan.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary transition-colors hover:bg-primary"
          >
            <span aria-hidden className="material-symbols-outlined text-lg">
              restart_alt
            </span>
            Tampilkan semua dokumen
          </button>
        </div>
      )}

      {preview ? (
        <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
          <button
            type="button"
            aria-label="Tutup pratinjau"
            onClick={() => setPreview(null)}
            className="absolute inset-0 bg-on-surface/45 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-title"
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-3 sm:rounded-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-primary-subtle px-2.5 py-1 text-label-sm text-primary">
                    {preview.type}
                  </span>
                  <span className="text-label-sm text-outline">
                    No. {preview.number}
                  </span>
                </div>
                <h2
                  id="preview-title"
                  className="mt-2 text-headline-sm leading-snug text-on-surface"
                >
                  {preview.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Tutup pratinjau"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container-low"
              >
                <span aria-hidden className="material-symbols-outlined text-xl">
                  close
                </span>
              </button>
            </div>

            <p
              className="font-arabic mt-4 rounded-xl bg-primary-subtle/60 p-4 text-right text-2xl leading-loose text-primary"
              dir="rtl"
              lang="ar"
            >
              {preview.arabicTitle}
            </p>

            <p className="mt-4 text-body-md leading-relaxed text-on-surface-variant">
              {preview.summary}
            </p>

            <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-outline-variant bg-surface-container-low p-4 text-body-sm">
              <div>
                <dt className="text-label-sm text-outline">Tanggal penetapan</dt>
                <dd className="mt-0.5 font-medium text-on-surface">{preview.date}</dd>
              </div>
              <div>
                <dt className="text-label-sm text-outline">Bidang</dt>
                <dd className="mt-0.5 font-medium text-on-surface">{preview.topic}</dd>
              </div>
              <div>
                <dt className="text-label-sm text-outline">Jumlah halaman</dt>
                <dd className="mt-0.5 font-medium text-on-surface">{preview.pages} halaman</dd>
              </div>
              <div>
                <dt className="text-label-sm text-outline">Ukuran berkas</dt>
                <dd className="mt-0.5 font-medium text-on-surface">{preview.fileSize}</dd>
              </div>
            </dl>

            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest p-3.5">
              <span aria-hidden className="material-symbols-outlined mt-px text-lg text-primary">
                verified_user
              </span>
              <p className="text-body-sm leading-relaxed text-on-surface-variant">
                Dokumen ditetapkan oleh Majelis Tarjih dan Tajdid PDM. Kutipan
                resmi wajib mencantumkan nomor putusan dan tanggal penetapan.
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setNotice(
                    `Berkas demo ${preview.number} disiapkan. Pada implementasi produksi, tombol ini mengunduh PDF resmi dari arsip PDM.`,
                  );
                  setPreview(null);
                }}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-primary-container text-label-lg text-on-primary transition-colors hover:bg-primary"
              >
                <span aria-hidden className="material-symbols-outlined text-lg">
                  download
                </span>
                Unduh PDF resmi
              </button>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-lg border border-outline-variant text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
