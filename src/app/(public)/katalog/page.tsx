import type { Metadata } from "next";
import Link from "next/link";
import { CatalogBrowser } from "@/components/catalog-browser";
import { books } from "@/lib/library";

export const metadata: Metadata = {
  title: "Katalog Koleksi",
  description:
    "Telusuri katalog Perpustakaan Digital Majelis PDM: kitab, tafsir, hadis, jurnal, putusan Tarjih, dan arsip digital.",
};

type CatalogPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function KatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : "";
  const kategori = typeof params.kategori === "string" ? params.kategori : "Semua";
  const status = typeof params.status === "string" ? params.status : "Semua status";

  return (
    <>
      <section className="relative overflow-hidden border-b border-outline-variant/60 bg-surface-container-lowest">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary-fixed/30 blur-3xl"
        />
        <div className="relative mx-auto w-full max-w-[1320px] px-4 pb-8 pt-6 sm:px-6 lg:pb-10 lg:pt-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-sm text-outline">
            <Link href="/beranda" className="transition-colors hover:text-primary">
              Beranda
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <span className="text-on-surface-variant">Katalog</span>
          </nav>

          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
                Katalog perpustakaan
              </span>
              <h1 className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                Temukan rujukan yang tepat
              </h1>
              <p className="mt-2 text-pretty text-body-md leading-relaxed text-on-surface-variant">
                Telusuri koleksi berdasarkan bidang, ketersediaan, atau nomor
                klasifikasi DDC. Gunakan kata kunci judul, pengarang, dan topik
                untuk hasil yang lebih spesifik.
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-3 rounded-xl border border-outline-variant bg-surface p-3 sm:gap-5 sm:p-4">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-outline">
                  Koleksi
                </dt>
                <dd className="mt-0.5 text-headline-sm text-on-surface">12.480</dd>
              </div>
              <div className="border-l border-outline-variant/70 pl-3 sm:pl-5">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-outline">
                  Tersedia
                </dt>
                <dd className="mt-0.5 text-headline-sm text-success">9.842</dd>
              </div>
              <div className="border-l border-outline-variant/70 pl-3 sm:pl-5">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-outline">
                  Baru
                </dt>
                <dd className="mt-0.5 text-headline-sm text-primary">128</dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { label: "Semua koleksi", href: "/katalog", icon: "apps" },
              { label: "Khazanah utama", href: "/katalog?kategori=Khazanah", icon: "workspace_premium" },
              { label: "Putusan Tarjih", href: "/putusan", icon: "gavel" },
              { label: "Tersedia sekarang", href: "/katalog?status=Tersedia", icon: "check_circle" },
              { label: "Jurnal & riset", href: "/katalog?kategori=Jurnal", icon: "science" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-lowest px-3 text-label-sm text-on-surface-variant transition-colors hover:border-primary-container hover:bg-primary-subtle hover:text-primary"
              >
                <span aria-hidden className="material-symbols-outlined text-[15px]">
                  {item.icon}
                </span>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CatalogBrowser
        books={books}
        initialQuery={q}
        initialCategory={kategori}
        initialAvailability={status}
      />

      <section className="border-t border-outline-variant/60 bg-surface-container-low">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-container-lowest text-primary-container">
              <span aria-hidden className="material-symbols-outlined text-xl">
                support_agent
              </span>
            </span>
            <div>
              <h2 className="text-label-lg text-on-surface">
                Tidak menemukan koleksi yang Anda cari?
              </h2>
              <p className="mt-0.5 text-body-sm text-on-surface-variant">
                Pustakawan PDM dapat membantu penelusuran dan permintaan
                pengadaan koleksi baru.
              </p>
            </div>
          </div>
          <Link
            href="/panduan#bantuan"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-primary-container bg-surface-container-lowest px-4 text-label-lg text-primary transition-colors hover:bg-primary-subtle"
          >
            Hubungi pustakawan
            <span aria-hidden className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
