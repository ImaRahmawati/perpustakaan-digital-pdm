import type { Metadata } from "next";
import Link from "next/link";
import { SavedCollection } from "@/components/saved-collection";
import { savedBooks } from "@/lib/member";

export const metadata: Metadata = {
  title: "Koleksi Tersimpan",
};

export default function TersimpanPage() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-sm text-outline">
            <Link href="/dashboard" className="hover:text-primary">
              Ringkasan
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <span className="text-on-surface-variant">Tersimpan</span>
          </nav>
          <h2 className="mt-2 text-headline-sm text-on-surface">Koleksi tersimpan</h2>
          <p className="mt-0.5 text-body-sm text-on-surface-variant">
            {savedBooks.length} koleksi disimpan untuk dibaca nanti.
          </p>
        </div>
        <Link
          href="/katalog"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-primary-container bg-surface-container-lowest px-4 text-label-lg text-primary transition-colors hover:bg-primary-subtle"
        >
          <span aria-hidden className="material-symbols-outlined text-lg">
            add
          </span>
          Tambah dari katalog
        </Link>
      </div>

      <div className="rounded-xl border border-primary-fixed bg-primary-subtle px-4 py-3">
        <p className="flex items-start gap-2 text-body-sm leading-relaxed text-on-secondary-container">
          <span aria-hidden className="material-symbols-outlined mt-px text-base">
            info
          </span>
          Daftar tersimpan bersifat pribadi. Koleksi yang tidak lagi tersedia
          tetap ditampilkan dengan status terbaru agar Anda dapat mengajukan
          reservasi.
        </p>
      </div>

      <SavedCollection initialBooks={savedBooks} />
    </div>
  );
}
