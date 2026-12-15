"use client";

import { useEffect } from "react";
import { StatusBadge } from "@/components/status-badge";
import { formatRupiah, type AdminLoanRecord } from "@/lib/admin";
import { initialLibraryBranches } from "@/lib/library-ops";

type TransactionReceiptModalProps = {
  loan: AdminLoanRecord | null;
  onClose: () => void;
};

function buildQrMatrix(seed: string): boolean[] {
  const cells = Array.from({ length: 49 }, () => false);
  let hash = 7;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 33 + seed.charCodeAt(i)) >>> 0;
  }
  for (let row = 0; row < 7; row += 1) {
    for (let col = 0; col < 7; col += 1) {
      const idx = row * 7 + col;
      const border = row === 0 || row === 6 || col === 0 || col === 6;
      const center = row >= 2 && row <= 4 && col >= 2 && col <= 4;
      if (
        (row < 3 && col < 3) ||
        (row < 3 && col > 3) ||
        (row > 3 && col < 3)
      ) {
        cells[idx] = border || center || (row + col) % 2 === 0;
      } else {
        hash = (hash * 1664525 + 1013904223) >>> 0;
        cells[idx] = (hash & 1) === 1;
      }
    }
  }
  return cells;
}

export function TransactionReceiptModal({
  loan,
  onClose,
}: TransactionReceiptModalProps) {
  useEffect(() => {
    if (!loan) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [loan, onClose]);

  if (!loan) return null;

  const branch =
    initialLibraryBranches.find((item) => item.code === loan.branchCode) ??
    initialLibraryBranches[0];
  const matrix = buildQrMatrix(`${loan.receiptCode}:${loan.receiptPin}`);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-modal-title"
    >
      <button
        type="button"
        aria-label="Tutup bukti transaksi"
        onClick={onClose}
        className="absolute inset-0 bg-on-surface/45 backdrop-blur-sm"
      />

      <div className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-outline-variant bg-surface-container-lowest shadow-level-3">
        <div className="islamic-geo-pattern relative overflow-hidden px-5 py-4 text-white sm:px-6">
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-tertiary-fixed">
                Bukti Transaksi Sirkulasi Resmi
              </p>
              <h3
                id="receipt-modal-title"
                className="mt-1 text-headline-sm text-white"
              >
                Perpustakaan Digital Majelis PDM
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
            >
              <span aria-hidden className="material-symbols-outlined text-xl">
                close
              </span>
            </button>
          </div>
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-outline-variant bg-surface p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <svg
                viewBox="0 0 70 70"
                className="h-16 w-16 shrink-0 rounded-lg border border-outline-variant bg-white p-1.5"
                aria-label={`Kode QR ${loan.receiptCode}`}
              >
                {matrix.map((filled, idx) =>
                  filled ? (
                    <rect
                      key={idx}
                      x={(idx % 7) * 10}
                      y={Math.floor(idx / 7) * 10}
                      width="9"
                      height="9"
                      rx="1.5"
                      fill="#005c55"
                    />
                  ) : null,
                )}
              </svg>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-outline">
                  Kode Bukti Transaksi
                </p>
                <p className="mt-0.5 font-mono text-label-lg text-primary">
                  {loan.receiptCode}
                </p>
                <p className="mt-1 text-body-sm text-on-surface-variant">
                  PIN Verifikasi:{" "}
                  <span className="font-mono font-bold text-on-surface">
                    {loan.receiptPin}
                  </span>
                </p>
              </div>
            </div>
            <StatusBadge status={loan.status} variant="circulation" />
          </div>

          <dl className="divide-y divide-outline-variant/60 rounded-xl border border-outline-variant bg-surface-container-lowest text-body-sm">
            <div className="flex justify-between gap-3 px-4 py-2.5">
              <dt className="text-outline">ID Transaksi</dt>
              <dd className="font-mono font-medium text-on-surface">
                {loan.id}
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-4 py-2.5">
              <dt className="text-outline">Peminjam (NBM)</dt>
              <dd className="text-right font-medium text-on-surface">
                {loan.memberName} ({loan.memberNbm})
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-4 py-2.5">
              <dt className="text-outline">Koleksi</dt>
              <dd className="text-right font-medium text-on-surface">
                {loan.itemTitle}
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-4 py-2.5">
              <dt className="text-outline">Lokasi Daerah</dt>
              <dd className="text-right">
                <span className="block font-medium text-on-surface">
                  {loan.branchName}
                </span>
                <span className="block text-[11px] text-outline">
                  {branch.address}
                </span>
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-4 py-2.5">
              <dt className="text-outline">Jalur Pengambilan</dt>
              <dd className="text-right font-medium text-on-surface">
                {loan.pickupMethod}
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-4 py-2.5">
              <dt className="text-outline">Jalur Pengembalian</dt>
              <dd className="text-right font-medium text-on-surface">
                {loan.returnMethod}
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-4 py-2.5">
              <dt className="text-outline">Jatuh Tempo</dt>
              <dd className="text-right font-semibold text-on-surface">
                {loan.dueAt}
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-4 py-2.5">
              <dt className="text-outline">Denda Keterlambatan</dt>
              <dd
                className={[
                  "text-right font-semibold",
                  loan.fineAmount > 0 ? "text-error" : "text-on-surface",
                ].join(" ")}
              >
                {loan.fineAmount > 0
                  ? `${formatRupiah(loan.fineAmount)} (${loan.overdueDays} hari)`
                  : "Rp 0 (Rp 1.000/hari jika lewat tempo)"}
              </dd>
            </div>
          </dl>

          <div className="rounded-xl border border-primary-fixed bg-primary-subtle p-3.5 text-body-sm text-on-secondary-container">
            <p className="font-semibold">Cara Pakai Bukti Transaksi:</p>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-[12px] leading-relaxed">
              <li>
                <strong>Saat Pengambilan:</strong> Tunjukkan kode bukti{" "}
                <span className="font-mono font-semibold">
                  {loan.receiptCode}
                </span>{" "}
                dan PIN kepada petugas di{" "}
                <strong>{loan.branchName}</strong> beserta KTAM/NBM.
              </li>
              <li>
                <strong>Saat Pengembalian:</strong> Sertakan kode bukti ini saat
                menyerahkan buku fisik via{" "}
                <strong>{loan.returnMethod}</strong> agar status transaksi
                segera ditandai selesai.
              </li>
            </ul>
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-outline-variant px-4 text-label-lg text-on-surface-variant hover:bg-surface-container-low"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary transition-colors hover:bg-primary"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">
                print
              </span>
              Cetak / Simpan Bukti
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
