import type { Metadata } from "next";
import Link from "next/link";
import { BookCard } from "@/components/book-card";
import { BookCover } from "@/components/book-cover";
import { khazanahBooks } from "@/lib/library";

export const metadata: Metadata = {
  title: "Khazanah Utama",
  description:
    "Koleksi kurasi naskah, risalah, dan arsip ulama Persyarikatan Muhammadiyah yang telah didigitalkan dan diverifikasi.",
};

const manuscriptGroups = [
  {
    icon: "history_edu",
    title: "Naskah keulamaan",
    description:
      "Teks tulisan tangan ulama, catatan pengajian, dan risalah yang menjadi rujukan awal gerakan pembaruan.",
    count: "412 naskah",
    access: "Anggota & peneliti",
  },
  {
    icon: "description",
    title: "Arsip persyarikatan",
    description:
      "Surat keputusan, notulen musyawarah, dan dokumen organisasi dari tingkat pusat hingga daerah.",
    count: "586 berkas",
    access: "Anggota terverifikasi",
  },
  {
    icon: "photo_library",
    title: "Reprografi & foto",
    description:
      "Hasil alih media naskah, foto kegiatan, dan dokumen visual yang telah melalui pemeriksaan kualitas.",
    count: "242 item",
    access: "Terbatas",
  },
];

const conservationSteps = [
  {
    title: "Inventarisasi",
    description:
      "Pendataan fisik, kondisi, dan provenans setiap naskah bersama Bidang Arsip PDM.",
  },
  {
    title: "Konservasi",
    description:
      "Pembersihan, perbaikan, dan penyimpanan pada suhu serta kelembapan yang terkendali.",
  },
  {
    title: "Alih media",
    description:
      "Pemindaian resolusi tinggi dengan standar warna dan penamaan berkas yang konsisten.",
  },
  {
    title: "Verifikasi",
    description:
      "Pemeriksaan deskripsi, transliterasi, dan hak akses oleh pustakawan serta ahli naskah.",
  },
];

export default function KhazanahPage() {
  const primary = khazanahBooks[0];

  return (
    <>
      <section className="relative overflow-hidden bg-[#0b2f2b] text-white">
        <div
          aria-hidden
          className="islamic-geo-pattern-dark pointer-events-none absolute inset-0 opacity-50"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-tertiary-container opacity-20 blur-3xl"
        />
        <div className="relative mx-auto w-full max-w-[1320px] px-4 pb-12 pt-6 sm:px-6 lg:pb-16 lg:pt-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-sm text-white/50">
            <Link href="/beranda" className="transition-colors hover:text-white">
              Beranda
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <span className="text-white/80">Khazanah</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-tertiary-fixed/30 bg-tertiary-fixed/10 px-3 py-1.5">
                <span
                  aria-hidden
                  className="material-symbols-outlined text-base text-tertiary-fixed"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  workspace_premium
                </span>
                <span className="text-label-sm uppercase tracking-[0.08em] text-tertiary-fixed">
                  Koleksi kurasi PDM
                </span>
              </div>
              <h1 className="mt-5 text-balance text-display-mobile text-white sm:text-display">
                Khazanah yang
                <br />
                <span className="text-tertiary-fixed">menjaga ingatan</span> umat
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-body-lg leading-relaxed text-white/70">
                Naskah, risalah, dan arsip ulama Persyarikatan dirawat sebagai
                sumber belajar yang hidup. Setiap koleksi melewati proses
                konservasi dan verifikasi sebelum dibuka untuk publik.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/katalog?kategori=Khazanah"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-tertiary-fixed px-5 text-label-lg text-[#3b2d08] shadow-sm transition-colors hover:bg-[#ffe8a6]"
                >
                  <span aria-hidden className="material-symbols-outlined text-lg">
                    auto_stories
                  </span>
                  Telusuri katalog khazanah
                </Link>
                <Link
                  href="#akses"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/25 px-5 text-label-lg text-white transition-colors hover:bg-white/10"
                >
                  Ketentuan akses
                </Link>
              </div>

              <dl className="mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-white/10 pt-6">
                {[
                  { value: "1.240", label: "Naskah digital" },
                  { value: "98%", label: "Terverifikasi" },
                  { value: "1912", label: "Arsip tertua" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="block text-headline-md text-tertiary-fixed">
                        {stat.value}
                      </span>
                      <span className="mt-0.5 block text-body-sm text-white/55">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm">
                <div
                  aria-hidden
                  className="absolute -inset-3 rotate-2 rounded-2xl border border-tertiary-fixed/25 bg-white/[0.03]"
                />
                <div className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-label-sm uppercase tracking-[0.08em] text-tertiary-fixed">
                        Sorotan arsip
                      </p>
                      <h2 className="mt-1 text-headline-sm text-white">
                        {primary.title}
                      </h2>
                    </div>
                    <span className="rounded-full border border-tertiary-fixed/30 bg-tertiary-fixed/10 px-2.5 py-1 text-[10px] font-semibold text-tertiary-fixed">
                      Terbatas
                    </span>
                  </div>

                  <div className="mt-5 flex gap-4">
                    <div className="aspect-[2/3] w-28 shrink-0">
                      <BookCover book={primary} size="sm" />
                    </div>
                    <div className="min-w-0">
                      <p
                        className="font-arabic text-right text-xl leading-loose text-tertiary-fixed"
                        dir="rtl"
                        lang="ar"
                      >
                        الْمَخْطُوطَاتُ ذَاكِرَةُ الْأُمَّةِ
                      </p>
                      <p className="mt-2 text-body-sm leading-relaxed text-white/60">
                        Katalog naskah dan arsip keulamaan yang telah
                        didigitalkan oleh Bidang Arsip PDM.
                      </p>
                      <Link
                        href={`/katalog/${primary.slug}`}
                        className="mt-3 inline-flex items-center gap-1 text-label-sm text-tertiary-fixed hover:text-white"
                      >
                        Lihat koleksi
                        <span aria-hidden className="material-symbols-outlined text-sm">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
                      <p className="text-[10px] uppercase tracking-[0.08em] text-white/45">
                        Kondisi
                      </p>
                      <p className="mt-0.5 text-label-md text-white">
                        Terkonservasi
                      </p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
                      <p className="text-[10px] uppercase tracking-[0.08em] text-white/45">
                        Akses
                      </p>
                      <p className="mt-0.5 text-label-md text-white">
                        Ruang baca khusus
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-outline-variant/60 bg-surface-container-lowest">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
                Koleksi pilihan
              </span>
              <h2 className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                Kurasi pustakawan
              </h2>
              <p className="mt-1.5 max-w-xl text-body-md text-on-surface-variant">
                Koleksi yang dipilih karena nilai historis, kelangkaan, dan
                relevansinya bagi pembelajaran warga Persyarikatan.
              </p>
            </div>
            <Link
              href="/katalog?kategori=Khazanah"
              className="inline-flex items-center gap-1.5 text-label-lg text-primary transition-colors hover:text-primary-container"
            >
              Semua koleksi khazanah
              <span aria-hidden className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="grid gap-3 sm:grid-cols-2">
                {khazanahBooks.map((book) => (
                  <BookCard key={book.slug} book={book} />
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-tertiary-fixed/60 bg-[#fffbea] p-5 lg:col-span-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fde047] bg-[#fef9c3] px-2.5 py-1 text-label-sm text-[#854d0e]">
                <span
                  aria-hidden
                  className="material-symbols-outlined text-[14px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                Standar kurasi
              </span>
              <h3 className="mt-3 text-headline-sm text-[#3b2d08]">
                Mengapa koleksi ini berbeda
              </h3>
              <ul className="mt-3 space-y-3">
                {[
                  "Provenans dan kepemilikan naskah tercatat jelas.",
                  "Kondisi fisik telah dinilai oleh konservator.",
                  "Deskripsi dan transliterasi diperiksa dua pustakawan.",
                  "Hak akses disesuaikan dengan tingkat kerapuhan naskah.",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-body-sm leading-relaxed text-[#584400]">
                    <span
                      aria-hidden
                      className="material-symbols-outlined mt-0.5 text-base text-[#a17c00]"
                    >
                      check_circle
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/panduan#akses-khusus"
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#3b2d08] px-4 text-label-lg text-white transition-colors hover:bg-[#584400]"
              >
                Baca ketentuan akses
                <span aria-hidden className="material-symbols-outlined text-lg">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
                Peta koleksi
              </span>
              <h2 className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                Tiga kelompok arsip
              </h2>
              <p className="mt-2 text-body-md leading-relaxed text-on-surface-variant">
                Setiap kelompok memiliki tingkat akses dan kebutuhan perawatan
                yang berbeda. Pustakawan akan mendampingi peneliti yang
                memerlukan akses khusus.
              </p>
              <div className="mt-5 rounded-xl border border-outline-variant bg-surface-container-lowest p-4">
                <p className="flex items-center gap-2 text-label-md uppercase tracking-[0.05em] text-primary">
                  <span aria-hidden className="material-symbols-outlined text-base">
                    support_agent
                  </span>
                  Pendampingan peneliti
                </p>
                <p className="mt-1.5 text-body-sm leading-relaxed text-on-surface-variant">
                  Ajukan janji temu untuk melihat naskah asli di ruang baca
                  khusus dengan pengawasan pustakawan.
                </p>
                <Link
                  href="/tentang#kontak"
                  className="mt-2.5 inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
                >
                  Hubungi Bidang Arsip
                  <span aria-hidden className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {manuscriptGroups.map((group) => (
                <div
                  key={group.title}
                  className="flex flex-col gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1 transition-colors hover:border-primary-fixed sm:flex-row sm:items-center sm:gap-5 sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#fef9c3] text-[#854d0e]">
                    <span aria-hidden className="material-symbols-outlined text-xl">
                      {group.icon}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-label-lg text-on-surface">{group.title}</h3>
                      <span className="rounded-full bg-surface-container px-2 py-0.5 text-label-sm text-on-surface-variant">
                        {group.count}
                      </span>
                    </div>
                    <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                      {group.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <span className="text-label-sm text-outline">{group.access}</span>
                    <Link
                      href="/katalog?kategori=Khazanah"
                      className="inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
                    >
                      Lihat
                      <span aria-hidden className="material-symbols-outlined text-sm">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-outline-variant/60 bg-surface-container-lowest">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
              Di balik layar
            </span>
            <h2 className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg">
              Empat tahap menjaga naskah
            </h2>
            <p className="mt-2 text-body-md text-on-surface-variant">
              Digitalisasi bukan sekadar memotret halaman. Ada proses panjang
              agar teks tetap akurat dan benda aslinya tetap terjaga.
            </p>
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {conservationSteps.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-xl border border-outline-variant bg-surface p-5"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-tertiary">
                  0{index + 1}
                </span>
                <h3 className="mt-2 text-label-lg text-on-surface">{step.title}</h3>
                <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="akses" className="scroll-mt-24 bg-surface">
        <div className="mx-auto grid w-full max-w-[1320px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
              Ketentuan akses
            </span>
            <h2 className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg">
              Untuk menjaga koleksi, akses dilakukan bertahap
            </h2>
            <p className="mt-2 max-w-2xl text-body-md leading-relaxed text-on-surface-variant">
              Sebagian naskah dapat dibuka langsung dalam bentuk digital.
              Koleksi yang rapuh hanya dapat diakses di ruang baca khusus dengan
              pendampingan pustakawan.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: "badge",
                  title: "Anggota terverifikasi",
                  text: "Dapat membuka katalog digital dan mengajukan permintaan reproduksi.",
                },
                {
                  icon: "science",
                  title: "Peneliti terdaftar",
                  text: "Dapat mengajukan akses naskah lengkap untuk kepentingan riset.",
                },
                {
                  icon: "visibility",
                  title: "Pratinjau publik",
                  text: "Deskripsi dan sampul tersedia untuk umum tanpa membuka berkas penuh.",
                },
                {
                  icon: "handshake",
                  title: "Perjanjian penggunaan",
                  text: "Pengguna menandatangani komitmen menjaga hak cipta dan sitasi.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
                    <span aria-hidden className="material-symbols-outlined text-lg">
                      {item.icon}
                    </span>
                  </span>
                  <div>
                    <h3 className="text-label-lg text-on-surface">{item.title}</h3>
                    <p className="mt-0.5 text-body-sm leading-relaxed text-on-surface-variant">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="islamic-geo-pattern relative overflow-hidden rounded-2xl p-6 text-on-primary shadow-level-3 sm:p-8">
              <div className="relative z-10">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-tertiary-fixed">
                  <span aria-hidden className="material-symbols-outlined text-2xl">
                    key
                  </span>
                </span>
                <h3 className="mt-4 text-headline-sm text-white">
                  Ajukan akses khazanah
                </h3>
                <p className="mt-2 text-body-sm leading-relaxed text-on-primary-container">
                  Isi formulir keanggotaan, lalu ajukan permintaan akses khusus
                  melalui pustakawan. Verifikasi memerlukan 2–3 hari kerja.
                </p>
                <ul className="mt-4 space-y-2 text-body-sm text-on-primary-container">
                  {[
                    "NBM atau email resmi yang aktif",
                    "Tujuan penggunaan koleksi",
                    "Persetujuan perjanjian penggunaan",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span aria-hidden className="material-symbols-outlined text-base text-tertiary-fixed">
                        check
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/daftar"
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-tertiary-fixed text-label-lg text-[#3b2d08] transition-colors hover:bg-[#ffe8a6]"
                >
                  Daftar keanggotaan
                  <span aria-hidden className="material-symbols-outlined text-lg">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
