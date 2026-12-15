import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoanManager } from "@/components/loan-manager";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Peminjaman",
};

export default async function PeminjamanPage() {
  const session = await getSession();
  if (!session) {
    redirect("/?next=/dashboard/peminjaman");
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-body-sm text-outline"
          >
            <Link href="/dashboard" className="hover:text-primary">
              Ringkasan
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <span className="text-on-surface-variant">Peminjaman</span>
          </nav>
          <h2 className="mt-2 text-headline-sm text-on-surface">
            Peminjaman &amp; Bukti Transaksi
          </h2>
          <p className="mt-0.5 text-body-sm text-on-surface-variant">
            Kelola jatuh tempo, jalur pengambilan/pengembalian, dan cetak Bukti
            Transaksi resmi.
          </p>
        </div>
        <Link
          href="/katalog?status=Tersedia"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary transition-colors hover:bg-primary"
        >
          <span aria-hidden className="material-symbols-outlined text-lg">
            add
          </span>
          Pinjam koleksi baru
        </Link>
      </div>

      <LoanManager userNbm={session.nbm} />
    </div>
  );
}
