"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BookCover } from "@/components/book-cover";
import { StatusBadge } from "@/components/status-badge";
import { TransactionReceiptModal } from "@/components/transaction-receipt-modal";
import {
  formatRupiah,
  initialAdminLoans,
  type AdminLoanRecord,
} from "@/lib/admin";
import { books } from "@/lib/library";
import { LOAN_POLICY, RETURN_METHODS, type ReturnMethod } from "@/lib/library-ops";
import {
  LIBRARY_SYNC_EVENT,
  loadOperationalState,
  renewMemberLoanRecord,
  updateMemberReturnChannel,
} from "@/lib/library-storage";

type LoanManagerProps = {
  userNbm: string;
};

function findBookForRecord(record: AdminLoanRecord) {
  return (
    books.find((item) => item.slug === record.itemSlug) ?? {
      slug: record.itemSlug ?? record.itemId,
      title: record.itemTitle,
      subtitle: "",
      author: record.itemAuthor,
      publisher: "Majelis PDM",
      year: 2025,
      category: record.itemCategory,
      ddc: "297",
      pages: 200,
      language: "Indonesia",
      edition: "Edisi PDM",
      isbn: "-",
      status: "Dipinjam" as const,
      copiesTotal: 1,
      copiesAvailable: 0,
      rating: 4.8,
      reviews: 0,
      description: "",
      summary: [],
      tags: [record.itemCategory],
      cover: record.cover,
    }
  );
}

export function LoanManager({ userNbm }: LoanManagerProps) {
  const [allLoans, setAllLoans] = useState<AdminLoanRecord[]>(initialAdminLoans);
  const [notice, setNotice] = useState<string | null>(null);
  const [receiptLoan, setReceiptLoan] = useState<AdminLoanRecord | null>(null);

  useEffect(() => {
    setAllLoans(loadOperationalState().loans);

    function sync() {
      setAllLoans(loadOperationalState().loans);
    }

    window.addEventListener(LIBRARY_SYNC_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(LIBRARY_SYNC_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const loans = useMemo(
    () =>
      allLoans.filter(
        (loan) => loan.memberNbm.toLowerCase() === userNbm.toLowerCase(),
      ),
    [allLoans, userNbm],
  );

  const active = loans.filter(
    (loan) => loan.status !== "Dikembalikan" && loan.status !== "Ditolak",
  );
  const overdue = active.filter((loan) => loan.status === "Terlambat");
  const totalFine = overdue.reduce((sum, loan) => sum + loan.fineAmount, 0);

  function handleRenew(loan: AdminLoanRecord) {
    const result = renewMemberLoanRecord(loan.id);
    setAllLoans(result.loans);
    setNotice(result.message);
  }

  function handleChangeReturnMethod(
    loan: AdminLoanRecord,
    method: ReturnMethod,
  ) {
    const next = updateMemberReturnChannel(loan.id, method);
    setAllLoans(next);
    setNotice(
      `Jalur pengembalian untuk "${loan.itemTitle}" (${loan.receiptCode}) diubah ke ${method}.`,
    );
  }

  return (
    <div className="space-y-5">
      {notice ? (
        <div
          role="status"
          className="animate-fade flex items-start gap-2.5 rounded-lg border border-primary-fixed bg-primary-subtle px-4 py-3 text-body-sm leading-snug text-on-secondary-container"
        >
          <span aria-hidden className="material-symbols-outlined mt-px text-base">
            info
          </span>
          <span className="flex-1">{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Tutup pemberitahuan"
            className="rounded p-0.5 text-on-secondary-container/70 hover:text-on-secondary-container"
          >
            <span aria-hidden className="material-symbols-outlined text-base">
              close
            </span>
          </button>
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            label: "Peminjaman & ajuan aktif",
            value: String(active.length),
            icon: "menu_book",
            tone: "bg-primary-subtle text-primary-container",
          },
          {
            label: "Terlambat",
            value: String(overdue.length),
            icon: "schedule",
            tone: overdue.length
              ? "bg-error-container text-on-error-container"
              : "bg-success-container text-on-success-container",
          },
          {
            label: "Denda berjalan",
            value: formatRupiah(totalFine),
            icon: "receipt_long",
            tone: "bg-surface-container text-on-surface-variant",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="flex items-center justify-between gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1"
          >
            <div>
              <p className="text-label-md uppercase tracking-[0.04em] text-on-surface-variant">
                {card.label}
              </p>
              <p className="mt-1 text-headline-sm text-on-surface">
                {card.value}
              </p>
            </div>
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-lg ${card.tone}`}
            >
              <span aria-hidden className="material-symbols-outlined text-xl">
                {card.icon}
              </span>
            </span>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_290px]">
        <div className="space-y-3">
          {loans.map((loan) => {
            const book = findBookForRecord(loan);
            const finished =
              loan.status === "Dikembalikan" || loan.status === "Ditolak";
            const canRenew =
              loan.status === "Dipinjam" &&
              loan.renewals < LOAN_POLICY.maxRenewals;

            return (
              <article
                key={loan.id}
                className={[
                  "rounded-xl border bg-surface-container-lowest p-4 shadow-level-1 transition-opacity sm:p-5",
                  finished
                    ? "border-outline-variant/70 opacity-80"
                    : "border-outline-variant",
                ].join(" ")}
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Link
                    href={`/katalog/${book.slug}`}
                    className="aspect-[2/3] w-16 shrink-0 overflow-hidden rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container sm:w-20"
                    aria-label={`Buka ${loan.itemTitle}`}
                  >
                    <BookCover book={book} size="xs" />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-primary">
                          {loan.id} · Bukti {loan.receiptCode}
                        </p>
                        <Link
                          href={`/katalog/${book.slug}`}
                          className="mt-0.5 block text-label-lg leading-snug text-on-surface hover:text-primary"
                        >
                          {loan.itemTitle}
                        </Link>
                        <p className="mt-0.5 text-body-sm text-on-surface-variant">
                          {loan.itemAuthor}
                        </p>
                      </div>
                      <StatusBadge status={loan.status} variant="circulation" />
                    </div>

                    <dl className="mt-3 grid grid-cols-2 gap-2.5 rounded-lg border border-outline-variant/70 bg-surface p-3 text-body-sm sm:grid-cols-3">
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.05em] text-outline">
                          Lokasi Daerah
                        </dt>
                        <dd className="mt-0.5 text-label-md text-on-surface">
                          {loan.branchName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.05em] text-outline">
                          {finished ? "Selesai" : "Jatuh tempo"}
                        </dt>
                        <dd
                          className={[
                            "mt-0.5 text-label-md",
                            loan.status === "Terlambat"
                              ? "text-error"
                              : "text-on-surface",
                          ].join(" ")}
                        >
                          {loan.returnedAt ?? loan.dueAt}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-[0.05em] text-outline">
                          Ambil / Perpanjang
                        </dt>
                        <dd className="mt-0.5 text-label-md text-on-surface">
                          {loan.renewals}/{LOAN_POLICY.maxRenewals} kali
                        </dd>
                      </div>
                    </dl>

                    {!finished ? (
                      <div className="mt-3 flex flex-col gap-2 rounded-lg border border-outline-variant/60 bg-surface-container-low/60 p-2.5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="text-[12px] text-on-surface-variant">
                          <span className="font-medium text-on-surface">
                            Ambil:
                          </span>{" "}
                          {loan.pickupMethod}
                        </div>
                        <div className="flex items-center gap-2">
                          <label
                            htmlFor={`return-${loan.id}`}
                            className="text-[11px] font-medium text-outline"
                          >
                            Kembali via:
                          </label>
                          <select
                            id={`return-${loan.id}`}
                            value={loan.returnMethod}
                            onChange={(event) =>
                              handleChangeReturnMethod(
                                loan,
                                event.target.value as ReturnMethod,
                              )
                            }
                            className="h-8 rounded-md border border-outline-variant bg-surface-container-lowest px-2 text-[11px] font-medium text-on-surface focus:border-primary-container focus:outline-none"
                          >
                            {RETURN_METHODS.map((method) => (
                              <option key={method.value} value={method.value}>
                                {method.value}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ) : null}

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setReceiptLoan(loan)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary-container px-3 text-label-sm text-on-primary transition-colors hover:bg-primary"
                      >
                        <span
                          aria-hidden
                          className="material-symbols-outlined text-base"
                        >
                          qr_code_2
                        </span>
                        Bukti Transaksi
                      </button>

                      {!finished ? (
                        <button
                          type="button"
                          onClick={() => handleRenew(loan)}
                          disabled={!canRenew}
                          title={
                            loan.status === "Terlambat"
                              ? "Koleksi terlambat tidak dapat diperpanjang"
                              : loan.status === "Menunggu Persetujuan"
                                ? "Menunggu persetujuan petugas"
                                : loan.renewals >= LOAN_POLICY.maxRenewals
                                  ? "Batas perpanjangan tercapai"
                                  : "Perpanjang 7 hari"
                          }
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-primary-container px-3 text-label-sm text-primary transition-colors hover:bg-primary-subtle disabled:cursor-not-allowed disabled:border-outline-variant disabled:text-outline"
                        >
                          <span
                            aria-hidden
                            className="material-symbols-outlined text-base"
                          >
                            update
                          </span>
                          Perpanjang
                        </button>
                      ) : null}

                      <Link
                        href={`/baca/${book.slug}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-label-sm text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary"
                      >
                        <span
                          aria-hidden
                          className="material-symbols-outlined text-base"
                        >
                          auto_stories
                        </span>
                        Baca
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {loans.length === 0 ? (
            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-8 text-center shadow-level-1">
              <p className="text-label-lg text-on-surface">
                Belum ada transaksi peminjaman aktif
              </p>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                Telusuri katalog untuk meminjam buku fisik dan memilih lokasi
                pengambilan di perpustakaan daerah.
              </p>
              <Link
                href="/katalog"
                className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary hover:bg-primary"
              >
                Jelajahi Katalog
              </Link>
            </div>
          ) : null}
        </div>

        <aside className="space-y-3">
          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1">
            <h2 className="text-label-lg text-on-surface">Aturan sirkulasi</h2>
            <ul className="mt-3 space-y-2.5 text-body-sm text-on-surface-variant">
              {[
                `Masa pinjam ${LOAN_POLICY.loanDurationDays} hari, maksimal ${LOAN_POLICY.maxActiveLoans} judul.`,
                `Perpanjangan ${LOAN_POLICY.maxRenewals} kali, masing-masing ${LOAN_POLICY.renewalDurationDays} hari.`,
                "Ambil fisik di Meja Sirkulasi PDM, Cabang PCM, atau Kurir Lokal.",
                "Kembali via Meja Sirkulasi, Book Drop 24 Jam, atau Cabang PCM.",
                "Denda Rp1.000 per hari per judul.",
              ].map((rule) => (
                <li key={rule} className="flex gap-2">
                  <span
                    aria-hidden
                    className="material-symbols-outlined mt-0.5 text-base text-primary"
                  >
                    check
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
            <Link
              href="/panduan#lokasi-sirkulasi"
              className="mt-3 inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
            >
              Lokasi &amp; jalur layanan
              <span aria-hidden className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="rounded-xl border border-primary-fixed bg-primary-subtle p-4">
            <p className="flex items-center gap-1.5 text-label-md uppercase tracking-[0.05em] text-primary">
              <span aria-hidden className="material-symbols-outlined text-base">
                qr_code_2
              </span>
              Bukti Transaksi Resmi
            </p>
            <p className="mt-1.5 text-body-sm leading-relaxed text-on-secondary-container">
              Tekan tombol <strong>Bukti Transaksi</strong> untuk menampilkan
              Kode Bukti (<span className="font-mono">BKT-PDM-...</span>), QR,
              dan PIN 6 digit yang wajib ditunjukkan saat pengambilan maupun
              pengembalian buku fisik.
            </p>
          </div>

          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4">
            <h2 className="text-label-lg text-on-surface">Butuh bantuan?</h2>
            <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
              Hubungi meja sirkulasi PDM untuk keterlambatan atau kendala
              pengembalian koleksi fisik.
            </p>
            <Link
              href="/panduan#bantuan"
              className="mt-2 inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
            >
              Kontak pustakawan
              <span aria-hidden className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </Link>
          </div>
        </aside>
      </div>

      <TransactionReceiptModal
        loan={receiptLoan}
        onClose={() => setReceiptLoan(null)}
      />
    </div>
  );
}
