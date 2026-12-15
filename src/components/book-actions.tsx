"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { TransactionReceiptModal } from "@/components/transaction-receipt-modal";
import type { AdminLoanRecord } from "@/lib/admin";
import type { Book } from "@/lib/library";
import {
  initialLibraryBranches,
  LOAN_POLICY,
  PICKUP_METHODS,
  RETURN_METHODS,
  type LibraryBranch,
  type PickupMethod,
  type ReturnMethod,
} from "@/lib/library-ops";
import {
  loadOperationalState,
  submitMemberBorrowRequest,
} from "@/lib/library-storage";

type BookActionsProps = {
  book: Book;
  session?: {
    name: string;
    nbm: string;
    email: string;
    role: string;
  } | null;
};

export function BookActions({ book, session = null }: BookActionsProps) {
  const [saved, setSaved] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [branches, setBranches] = useState<LibraryBranch[]>(
    initialLibraryBranches,
  );
  const [branchCode, setBranchCode] = useState(initialLibraryBranches[0].code);
  const [pickupMethod, setPickupMethod] = useState<PickupMethod>(
    PICKUP_METHODS[0].value,
  );
  const [returnMethod, setReturnMethod] = useState<ReturnMethod>(
    RETURN_METHODS[0].value,
  );
  const [createdLoan, setCreatedLoan] = useState<AdminLoanRecord | null>(null);
  const [receiptOpen, setReceiptOpen] = useState(false);

  useEffect(() => {
    const state = loadOperationalState();
    const activeBranches = state.branches.filter((item) => item.active);
    if (activeBranches.length > 0) {
      setBranches(activeBranches);
      setBranchCode(activeBranches[0].code);
    }
  }, []);

  useEffect(() => {
    if (!dialogOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setDialogOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [dialogOpen]);

  const canBorrow = book.status === "Tersedia" || book.status === "Terbatas";
  const actionLabel = canBorrow ? "Pinjam koleksi" : "Ajukan reservasi";
  const selectedBranch =
    branches.find((item) => item.code === branchCode) ?? branches[0];

  function confirmLoan() {
    if (!session) return;
    const record = submitMemberBorrowRequest({
      book,
      memberNbm: session.nbm,
      memberName: session.name,
      memberBranch: selectedBranch.daerah,
      branchCode: selectedBranch.code,
      branchName: selectedBranch.name,
      pickupMethod,
      returnMethod,
    });
    setCreatedLoan(record);
    setDialogOpen(false);
  }

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Link
          href={`/baca/${book.slug}`}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-primary-container px-5 text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
        >
          <span aria-hidden className="material-symbols-outlined text-lg">
            auto_stories
          </span>
          Baca pratinjau
        </Link>
        <button
          type="button"
          onClick={() => setDialogOpen(true)}
          disabled={Boolean(createdLoan)}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-primary-container bg-surface-container-lowest px-5 text-label-lg text-primary transition-colors hover:bg-primary-subtle disabled:cursor-default disabled:border-outline-variant disabled:text-on-surface-variant"
        >
          <span aria-hidden className="material-symbols-outlined text-lg">
            {createdLoan
              ? "check_circle"
              : canBorrow
                ? "bookmark_added"
                : "event_available"}
          </span>
          {createdLoan ? "Pengajuan tercatat" : actionLabel}
        </button>
        <button
          type="button"
          onClick={() => setSaved((value) => !value)}
          aria-pressed={saved}
          className={[
            "inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-label-lg transition-colors",
            saved
              ? "border-tertiary-container bg-tertiary-fixed/40 text-tertiary"
              : "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary-container hover:text-primary",
          ].join(" ")}
        >
          <span
            aria-hidden
            className="material-symbols-outlined text-lg"
            style={saved ? { fontVariationSettings: "'FILL' 1" } : undefined}
          >
            bookmark
          </span>
          <span>{saved ? "Tersimpan" : "Simpan"}</span>
        </button>
      </div>

      {createdLoan ? (
        <div
          role="status"
          className="mt-3 rounded-xl border border-primary-fixed bg-primary-subtle p-4 text-body-sm text-on-secondary-container"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-primary">
                Pengajuan tercatat · Kode Bukti {createdLoan.receiptCode}
              </p>
              <p className="mt-0.5 leading-relaxed">
                Lokasi: <strong>{createdLoan.branchName}</strong> · Ambil via{" "}
                <strong>{createdLoan.pickupMethod}</strong>. Tunjukkan Bukti
                Transaksi &amp; PIN ({createdLoan.receiptPin}) saat pengambilan
                atau pengembalian.
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => setReceiptOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary-container px-3 text-label-sm text-on-primary transition-colors hover:bg-primary"
              >
                <span aria-hidden className="material-symbols-outlined text-base">
                  qr_code_2
                </span>
                Lihat Bukti
              </button>
              <Link
                href="/dashboard/peminjaman"
                className="inline-flex h-9 items-center rounded-lg border border-primary-container bg-white px-3 text-label-sm text-primary hover:bg-primary-subtle"
              >
                Kelola
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      {dialogOpen ? (
        <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6">
          <button
            type="button"
            aria-label="Tutup dialog"
            onClick={() => setDialogOpen(false)}
            className="absolute inset-0 bg-on-surface/45 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="loan-dialog-title"
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-3 sm:rounded-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-label-sm uppercase tracking-[0.08em] text-primary">
                  Sirkulasi &amp; lokasi perpustakaan
                </p>
                <h2
                  id="loan-dialog-title"
                  className="mt-1 text-headline-sm text-on-surface"
                >
                  {actionLabel}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                aria-label="Tutup dialog"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container-low"
              >
                <span aria-hidden className="material-symbols-outlined text-xl">
                  close
                </span>
              </button>
            </div>

            <div className="mt-4 rounded-lg border border-outline-variant bg-surface-container-low p-4">
              <p className="text-label-md uppercase tracking-[0.05em] text-outline">
                Koleksi
              </p>
              <p className="mt-0.5 text-label-lg text-on-surface">
                {book.title}
              </p>
              <p className="text-body-sm text-on-surface-variant">
                {book.author}
              </p>
              <div className="mt-3 grid grid-cols-3 gap-3 border-t border-outline-variant/70 pt-3 text-body-sm">
                <div>
                  <p className="text-outline">Masa pinjam</p>
                  <p className="font-semibold text-on-surface">
                    {LOAN_POLICY.loanDurationDays} hari
                  </p>
                </div>
                <div>
                  <p className="text-outline">Salinan</p>
                  <p className="font-semibold text-on-surface">
                    {book.copiesAvailable}/{book.copiesTotal}
                  </p>
                </div>
                <div>
                  <p className="text-outline">Denda telat</p>
                  <p className="font-semibold text-on-surface">Rp 1.000/hr</p>
                </div>
              </div>
            </div>

            {!session ? (
              <div className="mt-4 space-y-3 rounded-xl border border-warning/30 bg-warning-container p-4 text-on-warning-container">
                <p className="text-label-md">
                  Masuk dengan NBM untuk menerbitkan Bukti Transaksi
                </p>
                <p className="text-body-sm leading-relaxed">
                  Peminjaman buku fisik dan pemilihan lokasi perpustakaan daerah
                  memerlukan akun anggota terverifikasi agar petugas dapat
                  memvalidasi NBM dan Bukti Transaksi Anda.
                </p>
                <div className="flex gap-2">
                  <Link
                    href={`/?next=${encodeURIComponent(`/katalog/${book.slug}`)}`}
                    className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary hover:bg-primary"
                  >
                    <span
                      aria-hidden
                      className="material-symbols-outlined text-lg"
                    >
                      login
                    </span>
                    Masuk Sekarang
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDialogOpen(false)}
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-outline-variant bg-white px-4 text-label-lg text-on-surface-variant"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-3.5">
                <div>
                  <label
                    htmlFor="borrow-branch"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Lokasi Perpustakaan Daerah (Tujuan Ambil/Kembali)
                  </label>
                  <select
                    id="borrow-branch"
                    value={branchCode}
                    onChange={(event) => setBranchCode(event.target.value)}
                    className="h-10 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  >
                    {branches.map((branch) => (
                      <option key={branch.code} value={branch.code}>
                        {branch.name} ({branch.code})
                      </option>
                    ))}
                  </select>
                  <p className="mt-1 text-[11px] text-outline">
                    {selectedBranch.address} · {selectedBranch.serviceHours}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="borrow-pickup"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Metode Pengambilan Buku Fisik
                  </label>
                  <select
                    id="borrow-pickup"
                    value={pickupMethod}
                    onChange={(event) =>
                      setPickupMethod(event.target.value as PickupMethod)
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  >
                    {PICKUP_METHODS.map((method) => (
                      <option key={method.value} value={method.value}>
                        {method.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="borrow-return"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Rencana Jalur Pengembalian
                  </label>
                  <select
                    id="borrow-return"
                    value={returnMethod}
                    onChange={(event) =>
                      setReturnMethod(event.target.value as ReturnMethod)
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  >
                    {RETURN_METHODS.map((method) => (
                      <option key={method.value} value={method.value}>
                        {method.label}
                      </option>
                    ))}
                  </select>
                </div>

                <p className="text-body-sm leading-relaxed text-on-surface-variant">
                  Sistem akan menerbitkan{" "}
                  <strong className="text-on-surface">
                    Bukti Transaksi (Kode &amp; PIN)
                  </strong>{" "}
                  untuk ditunjukkan saat serah terima buku di lokasi tujuan.
                </p>

                <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                  <button
                    type="button"
                    onClick={confirmLoan}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-primary-container text-label-lg text-on-primary transition-colors hover:bg-primary"
                  >
                    <span
                      aria-hidden
                      className="material-symbols-outlined text-lg"
                    >
                      check
                    </span>
                    Ajukan &amp; Terbitkan Bukti
                  </button>
                  <button
                    type="button"
                    onClick={() => setDialogOpen(false)}
                    className="inline-flex h-11 flex-1 items-center justify-center rounded-lg border border-outline-variant text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low"
                  >
                    Batal
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}

      <TransactionReceiptModal
        loan={receiptOpen ? createdLoan : null}
        onClose={() => setReceiptOpen(false)}
      />
    </div>
  );
}
