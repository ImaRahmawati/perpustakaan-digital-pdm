import type { Metadata } from "next";
import Link from "next/link";
import { HistoryTable } from "@/components/history-table";
import { historyEntries } from "@/lib/member";

export const metadata: Metadata = {
  title: "Riwayat Bacaan",
};

export default function RiwayatPage() {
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
            <span className="text-on-surface-variant">Riwayat</span>
          </nav>
          <h2 className="mt-2 text-headline-sm text-on-surface">Riwayat bacaan</h2>
          <p className="mt-0.5 text-body-sm text-on-surface-variant">
            Catatan koleksi yang telah selesai dipinjam dan dibaca.
          </p>
        </div>
        <Link
          href="/katalog"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-primary-container bg-surface-container-lowest px-4 text-label-lg text-primary transition-colors hover:bg-primary-subtle"
        >
          <span aria-hidden className="material-symbols-outlined text-lg">
            auto_stories
          </span>
          Cari bacaan baru
        </Link>
      </div>

      <HistoryTable entries={historyEntries} />
    </div>
  );
}
