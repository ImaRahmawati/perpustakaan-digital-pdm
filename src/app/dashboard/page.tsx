import type { Metadata } from "next";
import Link from "next/link";
import { BookCard } from "@/components/book-card";
import { BookCover } from "@/components/book-cover";
import { StatusBadge } from "@/components/status-badge";
import {
  activities,
  getMemberStats,
  initialLoans,
  readingProgress,
  recommendedBooks,
  savedBooks,
} from "@/lib/member";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Ringkasan",
};

export default async function DashboardPage() {
  const session = await getSession();
  const firstName = session?.name.split(" ")[0] ?? "Anggota";
  const stats = getMemberStats();
  const activeLoans = initialLoans.filter((loan) => loan.status !== "Selesai");
  const overdue = initialLoans.filter((loan) => loan.status === "Terlambat").length;
  const fines = overdue * 2000;

  const summary = [
    {
      label: "Peminjaman aktif",
      value: String(stats.activeLoans),
      hint: "Maksimal 3 judul",
      icon: "menu_book",
      tone: "bg-primary-subtle text-primary-container",
    },
    {
      label: "Jatuh tempo dekat",
      value: String(overdue),
      hint: overdue ? "Perlu segera dikembalikan" : "Tidak ada keterlambatan",
      icon: "schedule",
      tone: overdue ? "bg-error-container text-on-error-container" : "bg-success-container text-on-success-container",
    },
    {
      label: "Koleksi tersimpan",
      value: String(savedBooks.length),
      hint: "Siap dibaca kapan saja",
      icon: "bookmark",
      tone: "bg-[#fef9c3] text-[#854d0e]",
    },
    {
      label: "Tagihan denda",
      value: `Rp ${fines.toLocaleString("id-ID")}`,
      hint: overdue
        ? `${overdue} keterlambatan · Rp1.000/hari`
        : "Tidak ada tunggakan",
      icon: "receipt_long",
      tone: overdue
        ? "bg-warning-container text-on-warning-container"
        : "bg-surface-container text-on-surface-variant",
    },
  ];

  return (
    <div className="space-y-6">
      <section className="islamic-geo-pattern relative overflow-hidden rounded-2xl p-5 text-on-primary shadow-level-2 sm:p-7 lg:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary opacity-40 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-tertiary-container opacity-10 blur-3xl"
        />
        <div className="relative z-10 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-on-primary/15 bg-on-primary/10 px-3 py-1 text-label-sm text-tertiary-fixed">
              <span className="h-1.5 w-1.5 rounded-full bg-tertiary-fixed-dim" />
              Akun {session?.role ?? "Anggota"} Aktif
            </span>
            <h2 className="mt-3 text-headline-lg-mobile text-primary-fixed lg:text-headline-lg">
              Assalamu&rsquo;alaikum, {firstName}
            </h2>
            <p className="mt-2 max-w-xl text-body-md leading-relaxed text-on-primary-container/90">
              Selamat datang kembali di ruang anggota. Ada {activeLoans.length}{" "}
              koleksi yang sedang dipinjam dan {stats.saved} koleksi tersimpan
              untuk dibaca nanti.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <Link
                href="/katalog"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-tertiary-fixed px-4 text-label-lg text-[#3b2d08] shadow-sm transition-colors hover:bg-[#ffe8a6]"
              >
                <span aria-hidden className="material-symbols-outlined text-lg">
                  search
                </span>
                Cari koleksi baru
              </Link>
              <Link
                href="#lanjut"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/25 px-4 text-label-lg text-white transition-colors hover:bg-white/10"
              >
                <span aria-hidden className="material-symbols-outlined text-lg">
                  auto_stories
                </span>
                Lanjutkan membaca
              </Link>
            </div>
          </div>

          <div className="w-full max-w-sm rounded-xl border border-on-primary/15 bg-primary/60 p-4 backdrop-blur-sm">
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-tertiary-fixed">
              Pengingat hari ini
            </p>
            <p className="mt-1.5 text-label-lg text-white">
              Sirah Nabi: Teladan Kepemimpinan
            </p>
            <p className="text-body-sm text-on-primary-container">
              Sudah melewati jatuh tempo 2 hari. Kembalikan atau perpanjang
              melalui menu peminjaman.
            </p>
            <Link
              href="/dashboard/peminjaman"
              className="mt-3 inline-flex items-center gap-1 text-label-sm text-tertiary-fixed hover:text-white"
            >
              Kelola peminjaman
              <span aria-hidden className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="ringkasan-heading">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <h2 id="ringkasan-heading" className="text-headline-sm text-on-surface">
              Ringkasan keanggotaan
            </h2>
            <p className="mt-0.5 text-body-sm text-on-surface-variant">
              Data per 14 Desember 2026
            </p>
          </div>
          <Link
            href="/dashboard/riwayat"
            className="hidden items-center gap-1 text-label-sm text-primary hover:text-primary-container sm:inline-flex"
          >
            Lihat riwayat
            <span aria-hidden className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {summary.map((card) => (
            <article
              key={card.label}
              className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1 transition-shadow hover:shadow-level-2"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-label-md uppercase tracking-[0.04em] text-on-surface-variant">
                  {card.label}
                </span>
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.tone}`}>
                  <span aria-hidden className="material-symbols-outlined text-lg">
                    {card.icon}
                  </span>
                </span>
              </div>
              <p className="mt-2 text-headline-md text-on-surface">{card.value}</p>
              <p className="mt-0.5 text-body-sm text-outline">{card.hint}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <section
          aria-labelledby="peminjaman-aktif-heading"
          className="rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1"
        >
          <div className="flex items-center justify-between gap-3 border-b border-outline-variant/70 px-4 py-3.5 sm:px-5">
            <div>
              <h2 id="peminjaman-aktif-heading" className="text-label-lg text-on-surface">
                Peminjaman aktif
              </h2>
              <p className="text-body-sm text-on-surface-variant">
                {activeLoans.length} koleksi sedang dipinjam
              </p>
            </div>
            <Link
              href="/dashboard/peminjaman"
              className="inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
            >
              Kelola
              <span aria-hidden className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </Link>
          </div>

          <ul className="divide-y divide-outline-variant/60">
            {activeLoans.map((loan) => (
              <li key={loan.id} className="flex gap-3 p-4 sm:gap-4 sm:px-5">
                <Link
                  href={`/katalog/${loan.book.slug}`}
                  className="aspect-[2/3] w-12 shrink-0 overflow-hidden rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container sm:w-14"
                  aria-label={`Buka ${loan.book.title}`}
                >
                  <BookCover book={loan.book} size="xs" />
                </Link>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-1.5">
                    <Link
                      href={`/katalog/${loan.book.slug}`}
                      className="line-clamp-1 text-label-md text-on-surface hover:text-primary"
                    >
                      {loan.book.title}
                    </Link>
                    <StatusBadge status={loan.status} />
                  </div>
                  <p className="mt-0.5 text-body-sm text-outline">
                    {loan.book.author}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-on-surface-variant">
                    <span className="flex items-center gap-1">
                      <span aria-hidden className="material-symbols-outlined text-sm text-outline">
                        calendar_today
                      </span>
                      Jatuh tempo {loan.dueAt}
                    </span>
                    <span className="text-outline">·</span>
                    <span>ID {loan.id}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-outline-variant/70 px-4 py-3 sm:px-5">
            <Link
              href="/dashboard/peminjaman"
              className="text-label-sm text-primary hover:text-primary-container"
            >
              Lihat semua peminjaman &amp; perpanjangan
            </Link>
          </div>
        </section>

        <section
          id="lanjut"
          aria-labelledby="lanjut-heading"
          className="scroll-mt-24 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1 sm:p-5"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 id="lanjut-heading" className="text-label-lg text-on-surface">
                Lanjutkan membaca
              </h2>
              <p className="text-body-sm text-on-surface-variant">
                Progres tersimpan otomatis
              </p>
            </div>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-subtle text-primary">
              <span aria-hidden className="material-symbols-outlined text-lg">
                auto_stories
              </span>
            </span>
          </div>

          <ul className="mt-3 space-y-3">
            {readingProgress.map((item) => (
              <li key={item.book.slug} className="rounded-lg border border-outline-variant/70 bg-surface p-3">
                <div className="flex gap-3">
                  <div className="aspect-[2/3] w-10 shrink-0 overflow-hidden rounded">
                    <BookCover book={item.book} size="xs" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-label-md text-on-surface">
                      {item.book.title}
                    </p>
                    <p className="line-clamp-1 text-[11px] text-outline">
                      {item.chapter}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface-container">
                        <div
                          className="h-full rounded-full bg-primary-container"
                          style={{ width: `${item.percent}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-semibold tabular-nums text-primary">
                        {item.percent}%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-outline">{item.lastRead}</span>
                  <Link
                    href={`/baca/${item.book.slug}`}
                    className="inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
                  >
                    Lanjut
                    <span aria-hidden className="material-symbols-outlined text-sm">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
        <section
          id="aktivitas"
          aria-labelledby="aktivitas-heading"
          className="scroll-mt-24 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1 sm:p-5"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 id="aktivitas-heading" className="text-label-lg text-on-surface">
                Aktivitas terbaru
              </h2>
              <p className="text-body-sm text-on-surface-variant">
                Rekam jejak layanan Anda
              </p>
            </div>
            <span className="rounded-full bg-surface-container px-2 py-0.5 text-[10px] font-semibold text-on-surface-variant">
              7 hari
            </span>
          </div>

          <ol className="mt-4 space-y-0">
            {activities.map((activity, index) => (
              <li key={activity.id} className="relative flex gap-3 pb-4 last:pb-0">
                {index < activities.length - 1 ? (
                  <span
                    aria-hidden
                    className="absolute left-[15px] top-8 h-[calc(100%-1.5rem)] w-px bg-outline-variant/70"
                  />
                ) : null}
                <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary-fixed bg-primary-subtle text-primary-container">
                  <span aria-hidden className="material-symbols-outlined text-base">
                    {activity.icon}
                  </span>
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className="text-label-md text-on-surface">{activity.title}</p>
                  <p className="mt-0.5 text-body-sm leading-relaxed text-on-surface-variant">
                    {activity.description}
                  </p>
                  <p className="mt-0.5 text-[10px] text-outline">{activity.time}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="rekomendasi-heading">
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <h2 id="rekomendasi-heading" className="text-label-lg text-on-surface">
                Rekomendasi untuk Anda
              </h2>
              <p className="text-body-sm text-on-surface-variant">
                Berdasarkan riwayat bacaan
              </p>
            </div>
            <Link
              href="/katalog"
              className="inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
            >
              Semua
              <span aria-hidden className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
            {recommendedBooks.map((book) => (
              <BookCard key={book.slug} book={book} />
            ))}
            <Link
              href="/katalog"
              className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-outline-variant bg-surface-container-low px-3 text-center transition-colors hover:border-primary-container hover:bg-primary-subtle sm:hidden"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-container-lowest text-primary">
                <span aria-hidden className="material-symbols-outlined text-xl">
                  travel_explore
                </span>
              </span>
              <span className="text-label-md text-primary">
                Telusuri katalog lengkap
              </span>
              <span className="text-[11px] leading-snug text-on-surface-variant">
                12 judul pilihan pustakawan
              </span>
            </Link>
          </div>
        </section>
      </div>

      <section className="relative overflow-hidden rounded-2xl border border-primary-fixed bg-primary-subtle p-5 sm:p-6">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/40 blur-2xl"
        />
        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="text-label-sm uppercase tracking-[0.08em] text-primary">
              Target membaca bulan ini
            </p>
            <p className="mt-1 text-headline-sm text-on-surface">
              1.248 halaman · 82% dari target
            </p>
            <div className="mt-3 h-2 max-w-md overflow-hidden rounded-full bg-white/70">
              <div className="h-full w-[82%] rounded-full bg-primary-container" />
            </div>
          </div>
          <Link
            href="/dashboard/riwayat"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary transition-colors hover:bg-primary"
          >
            Lihat rekap
            <span aria-hidden className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>

      <div className="flex items-start gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-4">
        <span
          aria-hidden
          className="material-symbols-outlined text-2xl text-tertiary-container"
        >
          format_quote
        </span>
        <div>
          <p
            className="font-arabic text-right text-xl leading-loose text-on-surface"
            dir="rtl"
            lang="ar"
          >
            طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ
          </p>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            &ldquo;Menuntut ilmu itu wajib atas setiap Muslim.&rdquo; —{" "}
            <span className="font-medium text-on-surface">HR. Ibnu Majah</span>
          </p>
        </div>
      </div>
    </div>
  );
}
