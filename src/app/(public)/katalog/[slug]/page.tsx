import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookActions } from "@/components/book-actions";
import { BookCard } from "@/components/book-card";
import { BookCover } from "@/components/book-cover";
import { BookTabs } from "@/components/book-tabs";
import { StatusBadge } from "@/components/status-badge";
import { books, findBook } from "@/lib/library";
import { getSession } from "@/lib/session";

type BookDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: BookDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = findBook(slug);

  if (!book) {
    return { title: "Koleksi tidak ditemukan" };
  }

  return {
    title: book.title,
    description: book.description,
  };
}

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { slug } = await params;
  const book = findBook(slug);
  if (!book) notFound();
  const session = await getSession();

  const related = books
    .filter((item) => item.slug !== book.slug && item.category === book.category)
    .concat(books.filter((item) => item.slug !== book.slug && item.category !== book.category))
    .slice(0, 3);

  return (
    <>
      <div className="border-b border-outline-variant/60 bg-surface-container-lowest">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-body-sm text-outline">
            <Link href="/beranda" className="transition-colors hover:text-primary">
              Beranda
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <Link href="/katalog" className="transition-colors hover:text-primary">
              Katalog
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <Link
              href={`/katalog?kategori=${encodeURIComponent(book.category)}`}
              className="transition-colors hover:text-primary"
            >
              {book.category}
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <span className="line-clamp-1 text-on-surface-variant">{book.title}</span>
          </nav>
        </div>
      </div>

      <section className="relative overflow-hidden bg-surface-container-lowest">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-primary-fixed/25 blur-3xl"
        />
        <div className="relative mx-auto grid w-full max-w-[1320px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:py-12">
          <div className="lg:col-span-4">
            <div className="mx-auto max-w-xs lg:sticky lg:top-28">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-3 rotate-2 rounded-2xl border border-primary-fixed bg-primary-subtle/70"
                />
                <div className="relative aspect-[2/3] w-full">
                  <BookCover book={book} size="lg" />
                </div>
                {book.khazanah ? (
                  <span className="absolute -right-3 top-4 inline-flex items-center gap-1 rounded-full border border-[#fde047] bg-[#fef9c3] px-2.5 py-1 text-[10px] font-semibold text-[#854d0e] shadow-level-2">
                    <span aria-hidden className="material-symbols-outlined text-[13px]">
                      workspace_premium
                    </span>
                    Khazanah utama
                  </span>
                ) : null}
              </div>

              <div className="mt-6 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-label-md uppercase tracking-[0.06em] text-outline">
                      Nomor panggil
                    </p>
                    <p className="mt-1 text-headline-sm text-on-surface">
                      {book.ddc}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-container text-on-surface-variant">
                    <span aria-hidden className="material-symbols-outlined text-xl">
                      shelves
                    </span>
                  </span>
                </div>
                <dl className="mt-3 space-y-2 border-t border-outline-variant/70 pt-3 text-body-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-on-surface-variant">Lokasi</dt>
                    <dd className="text-right font-medium text-on-surface">
                      Lantai 2 · Rak {book.category}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-on-surface-variant">Salinan</dt>
                    <dd className="text-right font-medium text-on-surface">
                      {book.copiesAvailable}/{book.copiesTotal} tersedia
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-on-surface-variant">Status</dt>
                    <dd>
                      <StatusBadge status={book.status} />
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="mt-4 flex items-start gap-2 text-body-sm leading-relaxed text-outline">
                <span aria-hidden className="material-symbols-outlined mt-px text-base">
                  info
                </span>
                Data bibliografi diverifikasi oleh pustakawan PDM. Hubungi meja
                sirkulasi untuk informasi salinan tambahan.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/katalog?kategori=${encodeURIComponent(book.category)}`}
                className="rounded-full border border-primary-fixed bg-primary-subtle px-2.5 py-1 text-label-sm text-primary transition-colors hover:border-primary-container"
              >
                {book.category}
              </Link>
              <span className="rounded-full border border-outline-variant bg-surface-container-low px-2.5 py-1 text-label-sm text-on-surface-variant">
                {book.year}
              </span>
              <span className="rounded-full border border-outline-variant bg-surface-container-low px-2.5 py-1 text-label-sm text-on-surface-variant">
                {book.language}
              </span>
              {book.khazanah ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#fde047] bg-[#fef9c3] px-2.5 py-1 text-label-sm text-[#854d0e]">
                  <span aria-hidden className="material-symbols-outlined text-[13px]">
                    star
                  </span>
                  Koleksi kurasi
                </span>
              ) : null}
            </div>

            <h1 className="mt-4 text-balance text-headline-lg-mobile text-on-surface lg:text-headline-lg">
              {book.title}
            </h1>
            <p className="mt-2 text-body-lg leading-relaxed text-on-surface-variant">
              {book.subtitle}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-body-md">
              <span className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-fixed text-label-sm text-primary">
                  {book.author
                    .split(" ")
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")}
                </span>
                <span>
                  <span className="block text-label-sm text-outline">Pengarang</span>
                  <span className="text-on-surface">{book.author}</span>
                </span>
              </span>
              <span className="hidden h-8 w-px bg-outline-variant sm:block" />
              <span>
                <span className="block text-label-sm text-outline">Penerbit</span>
                <span className="text-on-surface">{book.publisher}</span>
              </span>
              <span className="hidden h-8 w-px bg-outline-variant sm:block" />
              <span className="flex items-center gap-1.5">
                <span
                  aria-hidden
                  className="material-symbols-outlined text-lg text-tertiary-container"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span className="font-semibold text-on-surface">{book.rating}</span>
                <span className="text-outline">({book.reviews} ulasan)</span>
              </span>
            </div>

            <p className="mt-5 max-w-3xl text-pretty text-body-md leading-relaxed text-on-surface-variant">
              {book.description}
            </p>

            <div className="mt-6 rounded-xl border border-outline-variant bg-surface-container-low p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className={[
                      "flex h-10 w-10 items-center justify-center rounded-lg",
                      book.status === "Tersedia"
                        ? "bg-success-container text-on-success-container"
                        : "bg-warning-container text-on-warning-container",
                    ].join(" ")}
                  >
                    <span aria-hidden className="material-symbols-outlined text-xl">
                      {book.status === "Tersedia" ? "check_circle" : "schedule"}
                    </span>
                  </span>
                  <div>
                    <p className="text-label-lg text-on-surface">
                      {book.status === "Tersedia"
                        ? "Tersedia untuk dipinjam"
                        : book.status === "Terbatas"
                          ? "Salinan terbatas — ajukan reservasi"
                          : "Sedang dipinjam — reservasi tersedia"}
                    </p>
                    <p className="text-body-sm text-on-surface-variant">
                      {book.copiesAvailable} dari {book.copiesTotal} salinan tersedia
                      di rak
                    </p>
                  </div>
                </div>
                <StatusBadge status={book.status} />
              </div>
            </div>

            <div className="mt-4">
              <BookActions book={book} session={session} />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { icon: "menu_book", label: "Halaman", value: `${book.pages} hlm.` },
                { icon: "translate", label: "Bahasa", value: book.language },
                { icon: "category", label: "Klasifikasi", value: book.ddc },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2.5"
                >
                  <span aria-hidden className="material-symbols-outlined text-lg text-primary">
                    {item.icon}
                  </span>
                  <span>
                    <span className="block text-label-sm text-outline">{item.label}</span>
                    <span className="text-label-md text-on-surface">{item.value}</span>
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <BookTabs book={book} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant/60 bg-surface-container-low">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-10 sm:px-6 lg:py-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
                Lanjutkan penelusuran
              </span>
              <h2 className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                Koleksi terkait
              </h2>
            </div>
            <Link
              href={`/katalog?kategori=${encodeURIComponent(book.category)}`}
              className="inline-flex items-center gap-1.5 text-label-lg text-primary transition-colors hover:text-primary-container"
            >
              Lihat semua {book.category}
              <span aria-hidden className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {related.map((item) => (
              <BookCard key={item.slug} book={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
