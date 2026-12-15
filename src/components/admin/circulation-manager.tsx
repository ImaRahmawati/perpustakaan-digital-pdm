"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { AdminNotice } from "@/components/admin/admin-notice";
import { useAdminStore } from "@/components/admin-store";
import { StatusBadge } from "@/components/status-badge";
import { TransactionReceiptModal } from "@/components/transaction-receipt-modal";
import {
  formatRupiah,
  type AdminLoanRecord,
  type CirculationStatus,
} from "@/lib/admin";

const STATUS_TABS: Array<{
  key: "Semua" | CirculationStatus;
  label: string;
}> = [
  { key: "Semua", label: "Semua" },
  { key: "Menunggu Persetujuan", label: "Menunggu Persetujuan" },
  { key: "Dipinjam", label: "Dipinjam" },
  { key: "Terlambat", label: "Terlambat" },
  { key: "Dikembalikan", label: "Dikembalikan" },
];

export function CirculationManager() {
  const { loans, approveLoan, rejectLoan, completeLoan } = useAdminStore();
  const [activeTab, setActiveTab] =
    useState<(typeof STATUS_TABS)[number]["key"]>("Semua");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [notice, setNotice] = useState<string | null>(null);
  const [receiptLoan, setReceiptLoan] = useState<AdminLoanRecord | null>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = {
      Semua: loans.length,
      "Menunggu Persetujuan": 0,
      Dipinjam: 0,
      Terlambat: 0,
      Dikembalikan: 0,
    };
    for (const loan of loans) {
      if (loan.status in map) {
        map[loan.status] += 1;
      }
    }
    return map;
  }, [loans]);

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();
    return loans.filter((loan) => {
      const matchesTab =
        activeTab === "Semua" ? true : loan.status === activeTab;
      const matchesQuery =
        !needle ||
        [
          loan.id,
          loan.receiptCode,
          loan.receiptPin,
          loan.memberNbm,
          loan.memberName,
          loan.memberBranch,
          loan.branchName,
          loan.branchCode,
          loan.itemTitle,
          loan.pickupMethod,
          loan.returnMethod,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      return matchesTab && matchesQuery;
    });
  }, [loans, activeTab, deferredQuery]);

  const totalFines = useMemo(
    () =>
      loans
        .filter((loan) => loan.status === "Terlambat")
        .reduce((sum, loan) => sum + loan.fineAmount, 0),
    [loans],
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-body-sm text-outline"
          >
            <Link href="/admin" className="hover:text-primary">
              Dashboard Admin
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <span className="text-on-surface-variant">
              Sirkulasi Peminjaman &amp; Pengembalian
            </span>
          </nav>
          <h2 className="mt-2 text-headline-sm text-on-surface">
            Sirkulasi Peminjaman &amp; Pengembalian
          </h2>
          <p className="mt-0.5 text-body-sm text-on-surface-variant">
            Verifikasi Kode Bukti Transaksi (<span className="font-mono">BKT-PDM-...</span>), jalur pengambilan/pengembalian daerah, dan denda keterlambatan (Rp 1.000/hari).
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-outline-variant bg-surface-container-lowest px-3.5 py-2 shadow-level-1">
          <span
            aria-hidden
            className="material-symbols-outlined text-lg text-error"
          >
            receipt_long
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-outline">
              Potensi denda berjalan
            </p>
            <p className="text-label-lg text-on-surface">
              {formatRupiah(totalFines)}
            </p>
          </div>
        </div>
      </div>

      <AdminNotice message={notice} onDismiss={() => setNotice(null)} />

      <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-3 shadow-level-1 sm:p-4">
        <div
          role="tablist"
          aria-label="Filter status sirkulasi"
          className="flex flex-wrap gap-1.5 border-b border-outline-variant/60 pb-3"
        >
          {STATUS_TABS.map((tab) => {
            const active = activeTab === tab.key;
            const count = counts[tab.key] ?? 0;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={[
                  "inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-label-sm transition-colors",
                  active
                    ? "border-primary-container bg-primary-subtle text-primary"
                    : "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary-container/60 hover:text-on-surface",
                ].join(" ")}
              >
                <span>{tab.label}</span>
                <span
                  className={[
                    "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                    active
                      ? "bg-primary-container text-on-primary"
                      : "bg-surface-container text-on-surface-variant",
                  ].join(" ")}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <span
              aria-hidden
              className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-outline"
            >
              qr_code_scanner
            </span>
            <label htmlFor="sirkulasi-search" className="sr-only">
              Cari transaksi atau scan kode bukti transaksi
            </label>
            <input
              id="sirkulasi-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari Kode Bukti (BKT-PDM-...), PIN, NBM anggota, nama, atau lokasi daerah…"
              className="h-10 w-full rounded-lg border border-outline-variant pl-11 pr-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
            />
          </div>
          <p className="text-body-sm text-outline">
            {filtered.length} transaksi ditampilkan
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1">
        <table className="hidden w-full text-left lg:table">
          <thead>
            <tr className="border-b border-outline-variant bg-surface">
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Bukti &amp; Koleksi
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Anggota (NBM)
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Lokasi &amp; Jalur Fisik
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Jatuh Tempo
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Status &amp; Denda
              </th>
              <th className="px-4 py-2.5 text-right text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Verifikasi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/60">
            {filtered.map((loan) => (
              <tr key={loan.id} className="transition-colors hover:bg-surface">
                <td className="px-4 py-3">
                  <p className="line-clamp-1 text-label-md text-on-surface">
                    {loan.itemTitle}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-primary">
                    {loan.receiptCode} · PIN {loan.receiptPin}
                  </p>
                  <p className="text-[11px] text-outline">{loan.id}</p>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-surface-container px-1.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                      {loan.memberNbm}
                    </span>
                    <span className="text-label-md text-on-surface">
                      {loan.memberName}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-outline">
                    {loan.memberBranch}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-body-sm font-medium text-on-surface">
                    {loan.branchName}
                  </p>
                  <p className="mt-0.5 text-[11px] text-outline">
                    Ambil: {loan.pickupMethod}
                  </p>
                  <p className="text-[11px] text-outline">
                    Kembali: {loan.returnMethod}
                  </p>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-body-sm text-on-surface-variant">
                  <p>{loan.dueAt}</p>
                  <p className="text-[11px] text-outline">
                    {loan.returnedAt
                      ? `Kembali ${loan.returnedAt}`
                      : loan.borrowedAt
                        ? `Pinjam ${loan.borrowedAt}`
                        : `Ajuan ${loan.requestedAt}`}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <div className="space-y-1.5">
                    <StatusBadge status={loan.status} variant="circulation" />
                    {loan.overdueDays > 0 && loan.status !== "Dikembalikan" ? (
                      <div className="inline-flex items-center gap-1 rounded-md border border-error/20 bg-error-container px-2 py-0.5 text-on-error-container">
                        <span
                          aria-hidden
                          className="material-symbols-outlined text-xs"
                        >
                          warning
                        </span>
                        <span className="text-[11px] font-semibold">
                          +{loan.overdueDays} hr · {formatRupiah(loan.fineAmount)}
                        </span>
                      </div>
                    ) : (
                      <p className="text-[11px] text-outline">Denda Rp 0</p>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setReceiptLoan(loan)}
                      title="Lihat / cetak bukti transaksi"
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
                      <>
                        <button
                          type="button"
                          onClick={() => setNotice(approveLoan(loan.id))}
                          className="inline-flex h-8 items-center gap-1 rounded-lg bg-primary-container px-2.5 text-label-sm text-on-primary transition-colors hover:bg-primary"
                        >
                          <span
                            aria-hidden
                            className="material-symbols-outlined text-base"
                          >
                            check
                          </span>
                          Setujui
                        </button>
                        <button
                          type="button"
                          onClick={() => setNotice(rejectLoan(loan.id))}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant px-2.5 text-label-sm text-error transition-colors hover:border-error/40 hover:bg-error-container"
                        >
                          Tolak
                        </button>
                      </>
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
                          verified
                        </span>
                        Verifikasi Kembali
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-body-sm text-outline">
                        <span
                          aria-hidden
                          className="material-symbols-outlined text-base text-success"
                        >
                          check_circle
                        </span>
                        Selesai
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <ul className="divide-y divide-outline-variant/60 lg:hidden">
          {filtered.map((loan) => (
            <li key={loan.id} className="space-y-3 p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-surface-container px-1.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                      {loan.memberNbm}
                    </span>
                    <span className="text-label-md text-on-surface">
                      {loan.memberName}
                    </span>
                  </div>
                  <p className="mt-1 text-label-md text-on-surface">
                    {loan.itemTitle}
                  </p>
                  <p className="font-mono text-[11px] text-primary">
                    {loan.receiptCode} · PIN {loan.receiptPin}
                  </p>
                  <p className="mt-0.5 text-[11px] text-outline">
                    {loan.branchName} · Ambil: {loan.pickupMethod}
                  </p>
                </div>
                <StatusBadge status={loan.status} variant="circulation" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-surface p-2.5 text-body-sm">
                <span className="text-on-surface-variant">
                  Jatuh tempo:{" "}
                  <strong className="text-on-surface">{loan.dueAt}</strong>
                </span>
                {loan.overdueDays > 0 && loan.status !== "Dikembalikan" ? (
                  <span className="font-semibold text-error">
                    Denda {loan.overdueDays} hr ({formatRupiah(loan.fineAmount)})
                  </span>
                ) : (
                  <span className="text-outline">Denda Rp 0</span>
                )}
              </div>

              <div className="flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReceiptLoan(loan)}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant px-3 text-label-sm text-on-surface-variant"
                >
                  <span
                    aria-hidden
                    className="material-symbols-outlined text-base"
                  >
                    qr_code_2
                  </span>
                  Bukti
                </button>
                {loan.status === "Menunggu Persetujuan" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setNotice(rejectLoan(loan.id))}
                      className="inline-flex h-8 items-center rounded-lg border border-outline-variant px-3 text-label-sm text-error"
                    >
                      Tolak
                    </button>
                    <button
                      type="button"
                      onClick={() => setNotice(approveLoan(loan.id))}
                      className="inline-flex h-8 items-center gap-1 rounded-lg bg-primary-container px-3 text-label-sm text-on-primary"
                    >
                      <span
                        aria-hidden
                        className="material-symbols-outlined text-base"
                      >
                        check
                      </span>
                      Setujui
                    </button>
                  </>
                ) : loan.status === "Dipinjam" || loan.status === "Terlambat" ? (
                  <button
                    type="button"
                    onClick={() => setNotice(completeLoan(loan.id))}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant px-3 text-label-sm text-primary"
                  >
                    <span
                      aria-hidden
                      className="material-symbols-outlined text-base"
                    >
                      verified
                    </span>
                    Verifikasi Kembali
                  </button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>

        {filtered.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container text-on-surface-variant">
              <span aria-hidden className="material-symbols-outlined text-xl">
                swap_horiz
              </span>
            </span>
            <p className="mt-3 text-label-lg text-on-surface">
              Tidak ada transaksi pada filter ini
            </p>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Pilih tab status lain atau ubah kata kunci pencarian.
            </p>
          </div>
        ) : null}
      </div>

      <TransactionReceiptModal
        loan={receiptLoan}
        onClose={() => setReceiptLoan(null)}
      />
    </div>
  );
}
