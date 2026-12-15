import type { Metadata } from "next";
import Link from "next/link";
import { BookCard } from "@/components/book-card";
import { BookCover } from "@/components/book-cover";
import { StatusBadge } from "@/components/status-badge";
import {
  books,
  categories,
  countCategory,
  decisions,
  featuredBooks,
  khazanahBooks,
} from "@/lib/library";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Beranda",
  description:
    "Portal literasi resmi Pimpinan Daerah Muhammadiyah. Jelajahi ribuan kitab, putusan Majelis Tarjih, tafsir, jurnal, dan arsip digital dalam satu perpustakaan.",
};

const heroStats = [
  { value: "12.480", label: "Koleksi digital" },
  { value: "3.210", label: "Anggota aktif" },
  { value: "860", label: "Putusan & arsip" },
];

const steps = [
  {
    icon: "badge",
    title: "Siapkan identitas",
    description:
      "Gunakan NBM aktif atau email resmi yang terdaftar pada cabang Muhammadiyah Anda.",
  },
  {
    icon: "verified_user",
    title: "Verifikasi keanggotaan",
    description:
      "Admin PDM mencocokkan data Anda dengan direktori anggota Persyarikatan.",
  },
  {
    icon: "auto_stories",
    title: "Mulai membaca",
    description:
      "Akses katalog, pinjam koleksi, dan simpan progres bacaan dari satu akun.",
  },
];

const categoryIcons: Record<string, string> = Object.fromEntries(
  categories.map((category) => [category.name, category.icon]),
);

export default async function BerandaPage() {
  const session = await getSession();
  const featured = books.find((book) => book.slug === "fiqih-tarjih-kontemporer")!;
  const topCategories = categories.slice(0, 8);
  const homeBooks = featuredBooks.slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden border-b border-outline-variant/50">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-primary-fixed/40 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-52 top-40 h-[26rem] w-[26rem] rounded-full bg-tertiary-fixed/20 blur-3xl"
        />
        <div className="relative mx-auto grid w-full max-w-[1320px] items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="animate-rise lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-fixed bg-primary-subtle px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-primary-container" />
              <span className="text-label-sm uppercase tracking-[0.08em] text-on-secondary-container">
                Portal literasi resmi Persyarikatan
              </span>
            </div>

            <h1 className="mt-5 text-balance text-display-mobile text-on-surface sm:text-display">
              Khazanah literasi Islam
              <br className="hidden sm:block" /> yang{" "}
              <span className="relative text-primary-container">
                berkemajuan
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-1 h-1 rounded-full bg-tertiary-fixed/70"
                />
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-pretty text-body-lg leading-relaxed text-on-surface-variant">
              Ribuan kitab rujukan, putusan Majelis Tarjih, tafsir, jurnal, dan
              arsip resmi Persyarikatan Muhammadiyah tersedia dalam satu portal
              yang tenang, tertata, dan mudah ditelusuri.
            </p>

            <form
              action="/katalog"
              method="get"
              role="search"
              className="mt-7 flex max-w-xl flex-col gap-2 rounded-2xl border border-outline-variant bg-surface-container-lowest p-2 shadow-level-2 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <span
                  aria-hidden
                  className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-outline"
                >
                  search
                </span>
                <label htmlFor="hero-search" className="sr-only">
                  Cari koleksi perpustakaan
                </label>
                <input
                  id="hero-search"
                  name="q"
                  type="search"
                  placeholder="Cari judul, pengarang, atau nomor DDC…"
                  className="h-11 w-full rounded-xl border-0 bg-transparent pl-11 pr-3 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-0"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary-container px-5 text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
              >
                <span className="material-symbols-outlined text-lg">search</span>
                Cari koleksi
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-label-sm text-on-surface-variant">
              <span className="text-outline">Populer:</span>
              {["Tafsir", "Tarjih", "Khazanah", "Jurnal"].map((tag) => (
                <Link
                  key={tag}
                  href={`/katalog?kategori=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-outline-variant bg-surface-container-lowest px-2.5 py-1 transition-colors hover:border-primary-container hover:bg-primary-subtle hover:text-primary"
                >
                  {tag}
                </Link>
              ))}
            </div>

            <dl className="mt-9 grid max-w-xl grid-cols-3 gap-3 border-t border-outline-variant/70 pt-6">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-l border-outline-variant/60 pl-3 first:border-l-0 first:pl-0 sm:pl-5"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-headline-md text-on-surface">
                      {stat.value}
                    </span>
                    <span className="mt-0.5 block text-body-sm text-on-surface-variant">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-rise relative mx-auto w-full max-w-md pb-8 [animation-delay:120ms] lg:col-span-5">
            <div
              aria-hidden
              className="absolute -inset-3 rotate-2 rounded-[2rem] border border-primary-fixed bg-primary-subtle/70"
            />
            <div className="relative rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-3 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-label-sm uppercase tracking-[0.08em] text-primary">
                    Koleksi unggulan
                  </p>
                  <p className="mt-0.5 text-body-sm text-on-surface-variant">
                    Dipilih pustakawan PDM
                  </p>
                </div>
                <StatusBadge status={featured.status} />
              </div>

              <div className="mt-4 grid grid-cols-[minmax(0,7.5rem)_1fr] gap-4 sm:grid-cols-[9rem_1fr]">
                <Link
                  href={`/katalog/${featured.slug}`}
                  className="block aspect-[2/3] rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container"
                  aria-label={`Buka detail ${featured.title}`}
                >
                  <BookCover book={featured} size="sm" />
                </Link>
                <div className="flex min-w-0 flex-col">
                  <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
                    {featured.category} · {featured.year}
                  </span>
                  <h2 className="mt-1 text-headline-sm leading-snug text-on-surface">
                    {featured.title}
                  </h2>
                  <p className="mt-1 text-body-sm text-on-surface-variant">
                    {featured.author}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {featured.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-outline-variant bg-surface-container-low px-2 py-0.5 text-label-sm text-on-surface-variant"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 text-body-sm text-on-surface-variant">
                    <span aria-hidden className="material-symbols-outlined text-base text-tertiary-container">
                      star
                    </span>
                    <span className="font-semibold text-on-surface">{featured.rating}</span>
                    <span className="text-outline">· {featured.reviews} ulasan</span>
                  </p>
                  <Link
                    href={`/katalog/${featured.slug}`}
                    className="mt-auto inline-flex items-center gap-1 pt-3 text-label-lg text-primary transition-colors hover:text-primary-container"
                  >
                    Lihat detail
                    <span aria-hidden className="material-symbols-outlined text-base">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-primary-fixed bg-primary-subtle p-3.5">
                <p
                  className="font-arabic text-right text-xl leading-loose text-on-surface"
                  dir="rtl"
                  lang="ar"
                >
                  وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ
                </p>
                <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                  &ldquo;Dan tolong-menolonglah kamu dalam kebaikan dan
                  takwa.&rdquo;{" "}
                  <span className="text-outline">(QS. Al-Ma&rsquo;idah: 2)</span>
                </p>
              </div>
            </div>

            <div className="absolute -bottom-1 -left-3 flex items-center gap-2.5 rounded-xl border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 shadow-level-2 sm:-left-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-tertiary-fixed/40 text-tertiary">
                <span aria-hidden className="material-symbols-outlined text-xl">
                  workspace_premium
                </span>
              </span>
              <span>
                <span className="block text-label-md text-on-surface">Terverifikasi</span>
                <span className="block text-body-sm text-on-surface-variant">
                  Arsip resmi PDM
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="kategori-heading"
        className="border-b border-outline-variant/50 bg-surface-container-lowest"
      >
        <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
                Telusuri menurut bidang
              </span>
              <h2
                id="kategori-heading"
                className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg"
              >
                Kategori koleksi
              </h2>
            </div>
            <Link
              href="/katalog"
              className="inline-flex items-center gap-1.5 text-label-lg text-primary transition-colors hover:text-primary-container"
            >
              Lihat semua kategori
              <span aria-hidden className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {topCategories.map((category) => (
              <Link
                key={category.name}
                href={`/katalog?kategori=${encodeURIComponent(category.name)}`}
                className="group flex items-center gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-3.5 shadow-level-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-fixed hover:shadow-level-2 sm:p-4"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${category.tint}`}
                >
                  <span aria-hidden className="material-symbols-outlined text-xl">
                    {categoryIcons[category.name] ?? "menu_book"}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-label-lg text-on-surface group-hover:text-primary">
                    {category.name}
                  </span>
                  <span className="mt-0.5 block text-body-sm text-on-surface-variant">
                    {countCategory(category.name)} koleksi
                  </span>
                </span>
                <span
                  aria-hidden
                  className="material-symbols-outlined ml-auto text-lg text-outline transition-all group-hover:translate-x-0.5 group-hover:text-primary"
                >
                  chevron_right
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="pilihan-heading">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
                Pilihan pustakawan
              </span>
              <h2
                id="pilihan-heading"
                className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg"
              >
                Rekomendasi untuk Anda
              </h2>
              <p className="mt-1.5 max-w-xl text-body-md text-on-surface-variant">
                Koleksi yang paling sering dijadikan rujukan anggota pada bulan
                ini.
              </p>
            </div>
            <Link
              href="/katalog"
              className="inline-flex items-center gap-1.5 text-label-lg text-primary transition-colors hover:text-primary-container"
            >
              Telusuri seluruh katalog
              <span aria-hidden className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {homeBooks.map((book) => (
              <BookCard key={book.slug} book={book} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0b2f2b] text-white">
        <div
          aria-hidden
          className="islamic-geo-pattern-dark pointer-events-none absolute inset-0 opacity-40"
        />
        <div className="relative mx-auto grid w-full max-w-[1320px] items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-tertiary-fixed/30 bg-tertiary-fixed/10 px-3 py-1.5">
              <span aria-hidden className="material-symbols-outlined text-base text-tertiary-fixed">
                workspace_premium
              </span>
              <span className="text-label-sm uppercase tracking-[0.08em] text-tertiary-fixed">
                Khazanah utama
              </span>
            </div>
            <h2 className="mt-4 text-balance text-headline-lg-mobile text-white lg:text-headline-lg">
              Warisan intelektual yang dijaga, bukan sekadar disimpan
            </h2>
            <p className="mt-3 max-w-xl text-body-md leading-relaxed text-white/70">
              Naskah, risalah, dan arsip ulama Persyarikatan telah didigitalkan
              dengan standar konservasi. Setiap berkas melewati verifikasi
              pustakawan sebelum dibuka untuk anggota.
            </p>

            <div className="mt-6 grid max-w-lg grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-headline-md text-tertiary-fixed">1.240</p>
                <p className="mt-0.5 text-body-sm text-white/60">Naskah digital</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-headline-md text-tertiary-fixed">98%</p>
                <p className="mt-0.5 text-body-sm text-white/60">Terverifikasi</p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/khazanah"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-tertiary-fixed px-5 text-label-lg text-[#3b2d08] shadow-sm transition-colors hover:bg-[#ffe8a6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary-fixed"
              >
                <span className="material-symbols-outlined text-lg">
                  auto_stories
                </span>
                Jelajahi khazanah
              </Link>
              <Link
                href="/panduan#akses-khusus"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/25 px-5 text-label-lg text-white transition-colors hover:bg-white/10"
              >
                Ketentuan akses
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {khazanahBooks.map((book) => (
                <Link
                  key={book.slug}
                  href={`/katalog/${book.slug}`}
                  className="group flex gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition-colors hover:border-tertiary-fixed/40 hover:bg-white/10"
                >
                  <div className="aspect-[2/3] w-20 shrink-0 sm:w-24">
                    <BookCover book={book} size="xs" />
                  </div>
                  <div className="min-w-0 py-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-tertiary-fixed">
                      {book.category} · {book.year}
                    </p>
                    <h3 className="mt-1 line-clamp-2 text-label-lg leading-snug text-white">
                      {book.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-body-sm text-white/55">
                      {book.author}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-tertiary-fixed">
                      Lihat koleksi
                      <span aria-hidden className="material-symbols-outlined text-sm">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <Link
              href="/khazanah"
              className="mt-3 flex items-center justify-between gap-4 rounded-xl border border-dashed border-white/15 bg-white/[0.03] p-4 transition-colors hover:border-tertiary-fixed/40 hover:bg-white/[0.06]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-tertiary-fixed/15 text-tertiary-fixed">
                  <span aria-hidden className="material-symbols-outlined text-xl">
                    inventory_2
                  </span>
                </span>
                <div>
                  <p className="text-label-lg text-white">Katalog manuskrip lengkap</p>
                  <p className="text-body-sm text-white/55">
                    1.240 naskah · pembaruan Desember 2026
                  </p>
                </div>
              </div>
              <span aria-hidden className="material-symbols-outlined text-xl text-white/50">
                north_east
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="putusan-heading" className="bg-surface-container-low">
        <div className="mx-auto grid w-full max-w-[1320px] gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
              Arsip resmi
            </span>
            <h2
              id="putusan-heading"
              className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg"
            >
              Putusan &amp; fatwa terbaru
            </h2>
            <p className="mt-2 text-body-md leading-relaxed text-on-surface-variant">
              Hasil musyawarah Majelis Tarjih dan Tajdid yang telah
              didokumentasikan dan diverifikasi untuk rujukan warga
              Persyarikatan.
            </p>
            <Link
              href="/putusan"
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg border border-primary-container bg-surface-container-lowest px-4 text-label-lg text-primary transition-colors hover:bg-primary-subtle"
            >
              Buka seluruh arsip
              <span aria-hidden className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
            <div className="mt-6 rounded-xl border border-outline-variant bg-surface-container-lowest p-4">
              <p className="flex items-center gap-2 text-label-md uppercase tracking-[0.05em] text-primary">
                <span aria-hidden className="material-symbols-outlined text-base">
                  verified_user
                </span>
                Terverifikasi
              </p>
              <p className="mt-1.5 text-body-sm leading-relaxed text-on-surface-variant">
                Setiap dokumen mencantumkan nomor, tanggal penetapan, dan
                lembaga yang berwenang.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1">
              {decisions.slice(0, 4).map((decision) => (
                <Link
                  key={decision.id}
                  href={`/putusan#${decision.id}`}
                  className="group flex flex-col gap-3 border-b border-outline-variant/60 p-4 transition-colors last:border-b-0 hover:bg-primary-subtle/40 sm:flex-row sm:items-center sm:gap-5 sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-primary-fixed bg-primary-subtle text-primary-container">
                    <span aria-hidden className="material-symbols-outlined text-xl">
                      {decision.type === "Fatwa" ? "verified" : "gavel"}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-label-sm">
                      <span className="rounded-full bg-surface-container px-2 py-0.5 font-semibold text-on-surface-variant">
                        {decision.type}
                      </span>
                      <span className="text-outline">No. {decision.number}</span>
                      <span aria-hidden className="h-1 w-1 rounded-full bg-outline-variant" />
                      <span className="text-outline">{decision.date}</span>
                    </div>
                    <h3 className="mt-1.5 text-label-lg leading-snug text-on-surface transition-colors group-hover:text-primary">
                      {decision.title}
                    </h3>
                  </div>
                  <span
                    aria-hidden
                    className="material-symbols-outlined hidden text-xl text-outline transition-all group-hover:translate-x-0.5 group-hover:text-primary sm:block"
                  >
                    arrow_forward
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary-container text-on-primary">
        <div
          aria-hidden
          className="islamic-geo-pattern pointer-events-none absolute inset-0 opacity-50"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-primary opacity-50 blur-3xl"
        />
        <div className="relative mx-auto flex w-full max-w-[1320px] flex-col items-center px-4 py-12 text-center sm:px-6 lg:py-16">
          <span
            aria-hidden
            className="material-symbols-outlined text-3xl text-tertiary-fixed-dim"
          >
            format_quote
          </span>
          <p
            className="font-arabic mt-3 max-w-3xl text-2xl leading-loose text-white sm:text-3xl"
            dir="rtl"
            lang="ar"
          >
            اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِيْ خَلَقَ
          </p>
          <p className="mt-3 max-w-xl text-body-lg leading-relaxed text-on-primary-container">
            &ldquo;Bacalah dengan (menyebut) nama Tuhanmu yang
            menciptakan.&rdquo;
          </p>
          <p className="mt-1 text-label-md uppercase tracking-[0.12em] text-tertiary-fixed">
            QS. Al-&lsquo;Alaq: 1
          </p>
        </div>
      </section>

      <section aria-labelledby="langkah-heading" className="bg-surface">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
              Akses keanggotaan
            </span>
            <h2
              id="langkah-heading"
              className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg"
            >
              Tiga langkah menuju rak digital Anda
            </h2>
            <p className="mt-2 text-body-md text-on-surface-variant">
              Layanan perpustakaan terbuka bagi anggota Muhammadiyah yang
              terdaftar pada Pimpinan Daerah.
            </p>
          </div>

          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
                    <span aria-hidden className="material-symbols-outlined text-xl">
                      {step.icon}
                    </span>
                  </span>
                  <span className="text-label-sm uppercase tracking-[0.1em] text-outline">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-label-lg text-on-surface">{step.title}</h3>
                <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={session ? "/dashboard" : "/daftar"}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary-container px-5 text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary sm:w-auto"
            >
              {session ? "Buka ruang anggota" : "Ajukan keanggotaan baru"}
              <span aria-hidden className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
            <Link
              href="/panduan"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-5 text-label-lg text-primary transition-colors hover:border-primary-container hover:bg-primary-subtle sm:w-auto"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">
                help
              </span>
              Baca panduan layanan
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
