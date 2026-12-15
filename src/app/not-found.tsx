import Link from "next/link";
import { BrandMark } from "@/components/brand";

export default function NotFound() {
  return (
    <main className="islamic-geo-pattern flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-outline-variant bg-surface-container-lowest p-8 shadow-level-3">
        <BrandMark variant="dark" compact />
        <p className="mt-8 text-label-sm uppercase tracking-[0.1em] text-primary">
          Galat 404
        </p>
        <h1 className="mt-2 text-headline-lg-mobile text-on-surface">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-2 text-body-md text-on-surface-variant">
          Tautan yang Anda buka mungkin sudah dipindahkan atau tidak pernah ada.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/beranda"
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-primary-container text-label-lg text-on-primary transition-colors hover:bg-primary"
          >
            <span aria-hidden className="material-symbols-outlined text-lg">
              home
            </span>
            <span>Ke Beranda</span>
          </Link>
          <Link
            href="/"
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-outline-variant text-label-lg text-primary transition-colors hover:border-primary-container hover:bg-primary-subtle"
          >
            <span aria-hidden className="material-symbols-outlined text-lg">
              login
            </span>
            <span>Masuk</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
