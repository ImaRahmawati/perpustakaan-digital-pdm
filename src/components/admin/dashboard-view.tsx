"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AdminNotice } from "@/components/admin/admin-notice";
import { useAdminStore } from "@/components/admin-store";
import { BookThumb } from "@/components/book-cover";
import { StatusBadge } from "@/components/status-badge";
import { TransactionReceiptModal } from "@/components/transaction-receipt-modal";
import {
  formatRupiah,
  toBookPreview,
  type AdminLoanRecord,
} from "@/lib/admin";

export function AdminDashboardView() {
  const { catalog, loans, branches, stats, approveLoan, completeLoan } =
    useAdminStore();
  const [notice, setNotice] = useState<string | null>(null);
  const [receiptLoan, setReceiptLoan] = useState<AdminLoanRecord | null>(null);

  const summaryCards = [
    {
      label: "Total Koleksi Buku",
      value: String(stats.totalBooks),
      hint: `${stats.totalBookCopies} eksemplar · ${stats.activeBranches} lokasi`,
      icon: "menu_book",
      tone: "bg-primary-subtle text-primary",
    },
    {
      label: "Dokumen Putusan",
      value: String(stats.totalDecisions),
      hint: "Putusan, Fatwa & Maklumat",
      icon: "gavel",
      tone: "bg-warning-container text-on-warning-container",
    },
    {
      label: "Peminjaman Aktif & Pending",
      value: String(stats.activeAndPendingLoans),
      hint: `${stats.pendingLoans} menunggu · ${stats.overdueLoans} terlambat`,
      icon: "swap_horiz",
      tone: "bg-[#eef2ff] text-[#4338ca]",
    },
    {
      label: "Anggota Terdaftar",
      value: String(stats.totalMembers),
      hint: `${stats.activeMembers} NBM berstatus aktif`,
      icon: "group",
      tone: "bg-success-container text-on-success-container",
    },
  ];

  const recentRequests = useMemo(() => {
    const priorityOrder: Record<string, number> = {
      "Menunggu Persetujuan": 0,
      Terlambat: 1,
      Dipinjam: 2,
      Dikembalikan: 3,
      Ditolak: 4,
    };

    return [...loans]
      .sort(
        (a, b) =>
          (priorityOrder[a.status] ?? 9) - (priorityOrder[b.status] ?? 9),
      )
      .slice(0, 6);
  }, [loans]);

  const lowStockBooks = useMemo(
    () =>
      catalog
        .filter((item) => item.kind === "Buku" && item.copiesAvailable <= 2)
        .sort((a, b) => a.copiesAvailable - b.copiesAvailable),
    [catalog],
  );

  return (
    <div className="space-y-6">
      <AdminNotice message={notice} onDismiss={() => setNotice(null)} />

      <section className="islamic-geo-pattern relative overflow-hidden rounded-2xl p-6 text-white sm:p-7">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-20 h-60 w-60 rounded-full bg-primary opacity-45 blur-3xl"
        />
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-on-primary/15 bg-on-primary/10 px-3 py-1 text-label-sm text-tertiary-fixed">
              <span className="h-1.5 w-1.5 rounded-full bg-tertiary-fixed-dim" />
              Pusat Kendali Perpustakaan Majelis PDM
            </span>
            <h2 className="mt-3 text-headline-md text-white lg:text-headline-lg">
              Ringkasan Operasional &amp; Sirkulasi Daerah
            </h2>
            <p className="mt-1.5 max-w-xl text-body-md text-on-primary-container/90">
              Kelola {branches.filter((item) => item.active).length} titik
              layanan perpustakaan daerah, verifikasi Bukti Transaksi fisik,
              ketersediaan stok rak, dan hak akses peran dalam satu portal.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/admin/katalog?tambah=1"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-tertiary-fixed px-4 text-label-lg text-[#3b2d08] shadow-sm transition-colors hover:bg-[#ffe8a6]"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">
                add
              </span>
              Tambah Koleksi
            </Link>
            <Link
              href="/admin/sirkulasi"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/25 px-4 text-label-lg text-white transition-colors hover:bg-white/10"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">
                qr_code_scanner
              </span>
              Verifikasi Bukti
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="admin-stats-heading">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <h2
              id="admin-stats-heading"
              className="text-headline-sm text-on-surface"
            >
              Ringkasan statistik
            </h2>
            <p className="mt-0.5 text-body-sm text-on-surface-variant">
              Tersinkron dengan katalog, jaringan cabang daerah, dan transaksi
              anggota
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => (
            <article
              key={card.label}
              className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1 transition-shadow hover:shadow-level-2"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-label-md uppercase tracking-[0.04em] text-on-surface-variant">
                  {card.label}
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${card.tone}`}
                >
                  <span aria-hidden className="material-symbols-outlined text-lg">
                    {card.icon}
                  </span>
                </span>
              </div>
              <p className="mt-2.5 text-headline-md text-on-surface">
                {card.value}
              </p>
              <p className="mt-0.5 text-body-sm text-outline">{card.hint}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <section
          aria-labelledby="permintaan-terbaru-heading"
          className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1"
        >
          <div className="flex items-center justify-between gap-3 border-b border-outline-variant/70 px-4 py-3.5 sm:px-5">
            <div>
              <h2
                id="permintaan-terbaru-heading"
                className="text-label-lg text-on-surface"
              >
                Permintaan peminjaman terbaru
              </h2>
              <p className="text-body-sm text-on-surface-variant">
                Setujui pengajuan, lihat bukti transaksi, atau selesaikan
                pengembalian
              </p>
            </div>
            <Link
              href="/admin/sirkulasi"
              className="inline-flex shrink-0 items-center gap-1 text-label-sm text-primary hover:text-primary-container"
            >
              Lihat semua
              <span aria-hidden className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </Link>
          </div>

          <table className="hidden w-full text-left md:table">
            <thead>
              <tr className="border-b border-outline-variant bg-surface">
                <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                  Koleksi &amp; Lokasi
                </th>
                <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                  Anggota &amp; Bukti
                </th>
                <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                  Status
                </th>
                <th className="px-4 py-2.5 text-right text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/60">
              {recentRequests.map((loan) => (
                <tr key={loan.id} className="transition-colors hover:bg-surface">
                  <td className="px-4 py-3">
                    <p className="line-clamp-1 text-label-md text-on-surface">
                      {loan.itemTitle}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-outline">
                      {loan.branchCode} · {loan.pickupMethod}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-body-sm text-on-surface-variant">
                    <p className="font-medium text-on-surface">
                      {loan.memberName} ({loan.memberNbm})
                    </p>
                    <p className="font-mono text-[11px] text-primary">
                      {loan.receiptCode}
                      {loan.fineAmount > 0 ? (
                        <span className="ml-1.5 font-sans font-semibold text-error">
                          · {formatRupiah(loan.fineAmount)}
                        </span>
                      ) : null}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={loan.status} variant="circulation" />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setReceiptLoan(loan)}
                        title="Lihat Bukti Transaksi"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary"
                        aria-label={`Bukti transaksi ${loan.receiptCode}`}
                      >
                        <span
                          aria-hidden
                          className="material-symbols-outlined text-base"
                        >
                          qr_code_2
                        </span>
                      </button>
                      {loan.status === "Menunggu Persetujuan" ? (
                        <button
                          type="button"
                          onClick={() => setNotice(approveLoan(loan.id))}
                          className="inline-flex h-8 items-center gap-1 rounded-lg bg-primary-container px-3 text-label-sm text-on-primary transition-colors hover:bg-primary"
                        >
                          <span
                            aria-hidden
                            className="material-symbols-outlined text-base"
                          >
                            check
                          </span>
                          Setujui
                        </button>
                      ) : loan.status === "Dipinjam" ||
                        loan.status === "Terlambat" ? (
                        <button
                          type="button"
                          onClick={() => setNotice(completeLoan(loan.id))}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-label-sm text-primary transition-colors hover:border-primary-container hover:bg-primary-subtle"
                        >
                          <span
                            aria-hidden
                            className="material-symbols-outlined text-base"
                          >
                            task_alt
                          </span>
                          Selesaikan
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul className="divide-y divide-outline-variant/60 md:hidden">
            {recentRequests.map((loan) => (
              <li key={loan.id} className="space-y-2.5 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="line-clamp-1 text-label-md text-on-surface">
                      {loan.itemTitle}
                    </p>
                    <p className="text-body-sm text-outline">
                      {loan.memberName} ({loan.memberNbm}) ·{" "}
                      <span className="font-mono text-primary">
                        {loan.receiptCode}
                      </span>
                    </p>
                    <p className="text-[11px] text-outline">
                      {loan.branchName} · {loan.pickupMethod}
                    </p>
                  </div>
                  <StatusBadge status={loan.status} variant="circulation" />
                </div>
                <div className="flex items-center justify-between gap-2 text-body-sm text-on-surface-variant">
                  <span>Jatuh tempo: {loan.dueAt}</span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setReceiptLoan(loan)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant px-2.5 text-label-sm text-on-surface-variant"
                    >
                      Bukti
                    </button>
                    {loan.status === "Menunggu Persetujuan" ? (
                      <button
                        type="button"
                        onClick={() => setNotice(approveLoan(loan.id))}
                        className="inline-flex h-8 items-center gap-1 rounded-lg bg-primary-container px-3 text-label-sm text-on-primary"
                      >
                        Setujui
                      </button>
                    ) : loan.status === "Dipinjam" ||
                      loan.status === "Terlambat" ? (
                      <button
                        type="button"
                        onClick={() => setNotice(completeLoan(loan.id))}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant px-3 text-label-sm text-primary"
                      >
                        Selesaikan
                      </button>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="stok-menipis-heading"
          className="rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1"
        >
          <div className="flex items-center justify-between gap-3 border-b border-outline-variant/70 px-4 py-3.5 sm:px-5">
            <div>
              <h2
                id="stok-menipis-heading"
                className="text-label-lg text-on-surface"
              >
                Buku stok menipis
              </h2>
              <p className="text-body-sm text-on-surface-variant">
                {lowStockBooks.length} judul perlu pengadaan atau tindak lanjut
              </p>
            </div>
            <Link
              href="/admin/katalog"
              className="inline-flex shrink-0 items-center gap-1 text-label-sm text-primary hover:text-primary-container"
            >
              Kelola stok
              <span aria-hidden className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </Link>
          </div>

          <ul className="divide-y divide-outline-variant/60">
            {lowStockBooks.map((item) => {
              const empty = item.copiesAvailable === 0;
              return (
                <li
                  key={item.id}
                  className="flex items-center gap-3 p-4 sm:px-5"
                >
                  <div className="aspect-[2/3] w-10 shrink-0 overflow-hidden rounded">
                    <BookThumb book={toBookPreview(item)} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-label-md text-on-surface">
                      {item.title}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-outline">
                      {item.branchCode} · {item.shelfLocation}
                    </p>
                  </div>
                  <span
                    className={[
                      "shrink-0 rounded-full px-2.5 py-1 text-label-sm font-semibold",
                      empty
                        ? "bg-error-container text-on-error-container"
                        : "bg-warning-container text-on-warning-container",
                    ].join(" ")}
                  >
                    {item.copiesAvailable}/{item.copiesTotal} eks.
                  </span>
                </li>
              );
            })}
            {lowStockBooks.length === 0 ? (
              <li className="px-5 py-8 text-center text-body-sm text-outline">
                Semua koleksi buku memiliki stok aman.
              </li>
            ) : null}
          </ul>
        </section>
      </div>

      <TransactionReceiptModal
        loan={receiptLoan}
        onClose={() => setReceiptLoan(null)}
      />
    </div>
  );
}
