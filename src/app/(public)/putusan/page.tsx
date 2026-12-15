import type { Metadata } from "next";
import Link from "next/link";
import { DecisionArchive } from "@/components/decision-archive";
import { decisions } from "@/lib/library";

export const metadata: Metadata = {
  title: "Putusan & Fatwa",
  description:
    "Arsip resmi putusan, fatwa, dan maklumat Majelis Tarjih dan Tajdid Pimpinan Daerah Muhammadiyah.",
};

const archiveStats = [
  { value: "860", label: "Dokumen arsip" },
  { value: "214", label: "Putusan Tarjih" },
  { value: "98%", label: "Terverifikasi" },
];

export default function PutusanPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-outline-variant/60 bg-surface-container-lowest">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-24 h-80 w-80 rounded-full bg-tertiary-fixed/20 blur-3xl"
        />
        <div className="relative mx-auto w-full max-w-[1320px] px-4 pb-8 pt-6 sm:px-6 lg:pb-10 lg:pt-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-sm text-outline">
            <Link href="/beranda" className="transition-colors hover:text-primary">
              Beranda
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <span className="text-on-surface-variant">Putusan &amp; fatwa</span>
          </nav>

          <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
                Arsip resmi Persyarikatan
              </span>
              <h1 className="mt-2 text-balance text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                Putusan, fatwa, dan maklumat
              </h1>
              <p className="mt-2 max-w-2xl text-pretty text-body-md leading-relaxed text-on-surface-variant">
                Rujukan hukum dan panduan keagamaan yang ditetapkan oleh Majelis
                Tarjih dan Tajdid PDM. Setiap dokumen mencantumkan nomor, tanggal,
                dan lembaga yang berwenang.
              </p>
            </div>
            <dl className="grid grid-cols-3 gap-3 rounded-xl border border-outline-variant bg-surface p-3 sm:gap-4 sm:p-4 lg:col-span-4">
              {archiveStats.map((stat) => (
                <div key={stat.label} className="border-l border-outline-variant/70 pl-3 first:border-l-0 first:pl-0">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.06em] text-outline">
                    {stat.label}
                  </dt>
                  <dd className="mt-0.5 text-headline-sm text-on-surface">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-fixed bg-primary-subtle px-3 py-1.5 text-label-sm text-primary">
              <span aria-hidden className="material-symbols-outlined text-[15px]">
                verified_user
              </span>
              Sumber resmi PDM
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-lowest px-3 py-1.5 text-label-sm text-on-surface-variant">
              <span aria-hidden className="material-symbols-outlined text-[15px]">
                picture_as_pdf
              </span>
              PDF terverifikasi
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-lowest px-3 py-1.5 text-label-sm text-on-surface-variant">
              <span aria-hidden className="material-symbols-outlined text-[15px]">
                gavel
              </span>
              Majelis Tarjih &amp; Tajdid
            </span>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <DecisionArchive decisions={decisions} />
      </section>

      <section className="border-t border-outline-variant/60 bg-surface-container-low">
        <div className="mx-auto grid w-full max-w-[1320px] gap-6 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:py-12">
          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
              <span aria-hidden className="material-symbols-outlined text-xl">
                format_quote
              </span>
            </span>
            <h2 className="mt-3 text-label-lg text-on-surface">Cara mengutip</h2>
            <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
              Sertakan nomor putusan, tanggal penetapan, dan nama lembaga.
              Contoh: Putusan No. 01/TARJIH/2025, Majelis Tarjih dan Tajdid PDM.
            </p>
          </div>
          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
              <span aria-hidden className="material-symbols-outlined text-xl">
                update
              </span>
            </span>
            <h2 className="mt-3 text-label-lg text-on-surface">Pembaruan dokumen</h2>
            <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
              Arsip diperbarui setiap awal bulan. Dokumen yang direvisi diberi
              keterangan versi dan tanggal perubahan.
            </p>
          </div>
          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
              <span aria-hidden className="material-symbols-outlined text-xl">
                contact_support
              </span>
            </span>
            <h2 className="mt-3 text-label-lg text-on-surface">Butuh penjelasan?</h2>
            <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
              Hubungi Sekretariat Majelis Tarjih PDM untuk klarifikasi isi
              putusan melalui kanal resmi Persyarikatan.
            </p>
            <Link
              href="/tentang#kontak"
              className="mt-2 inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
            >
              Lihat kontak
              <span aria-hidden className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
