"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand";

type SiteHeaderProps = {
  session: { name: string; role: string } | null;
};

const navigation = [
  { href: "/beranda", label: "Beranda" },
  { href: "/katalog", label: "Katalog" },
  { href: "/khazanah", label: "Khazanah" },
  { href: "/putusan", label: "Putusan" },
  { href: "/panduan", label: "Panduan" },
  { href: "/tentang", label: "Tentang" },
];

function isActive(pathname: string, href: string) {
  if (href === "/beranda") return pathname === "/beranda";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function SiteHeader({ session }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden border-b border-white/10 bg-[#083f3b] text-white/80 md:block">
        <div className="mx-auto flex h-8 w-full max-w-[1320px] items-center justify-between gap-4 px-6">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]">
            <span aria-hidden className="text-tertiary-fixed-dim">
              ✦
            </span>
            Portal Literasi Resmi Persyarikatan
          </p>
          <div className="flex items-center gap-5 text-[11px]">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="material-symbols-outlined text-[14px]">
                schedule
              </span>
              Layanan 08.00–16.00 WIB
            </span>
            <a
              href="mailto:perpustakaan@pdm.or.id"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-tertiary-fixed"
            >
              <span aria-hidden className="material-symbols-outlined text-[14px]">
                mail
              </span>
              perpustakaan@pdm.or.id
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-outline-variant/70 bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/beranda"
            aria-label="Beranda Perpustakaan Digital Majelis PDM"
            className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container"
          >
            <BrandMark variant="dark" compact />
          </Link>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 lg:flex">
            {navigation.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "relative rounded-lg px-3 py-2 text-label-lg transition-colors",
                    active
                      ? "bg-primary-subtle text-primary"
                      : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface",
                  ].join(" ")}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden
                      className="absolute inset-x-3 -bottom-[9px] h-0.5 rounded-full bg-primary-container"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/katalog"
              aria-label="Cari koleksi"
              className="hidden h-9 w-9 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary sm:inline-flex"
            >
              <span aria-hidden className="material-symbols-outlined text-xl">
                search
              </span>
            </Link>

            {session ? (
              <Link
                href="/dashboard"
                aria-label={`Ruang anggota ${session.name}`}
                className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary-container px-3 text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container sm:px-4"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-on-primary/15 text-[10px] font-bold">
                  {initials(session.name)}
                </span>
                <span className="hidden md:inline">Ruang Anggota</span>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/daftar"
                  className="hidden h-9 items-center rounded-lg px-3 text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary sm:inline-flex"
                >
                  Daftar
                </Link>
                <Link
                  href="/"
                  aria-label="Masuk ke akun perpustakaan"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary-container px-2.5 text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container min-[360px]:px-4"
                >
                  <span aria-hidden className="material-symbols-outlined text-lg">
                    login
                  </span>
                  <span className="hidden min-[360px]:inline">Masuk</span>
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary lg:hidden"
            >
              <span aria-hidden className="material-symbols-outlined text-xl">
                {open ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        id="menu-mobile"
        className={[
          "fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-surface px-4 pb-24 pt-4 transition-all duration-200 lg:hidden",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0",
        ].join(" ")}
      >
        <form action="/katalog" method="get" role="search" className="relative">
          <span
            aria-hidden
            className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-outline"
          >
            search
          </span>
          <input
            type="search"
            name="q"
            placeholder="Cari kitab, putusan, atau pengarang…"
            className="h-12 w-full rounded-xl border border-outline-variant bg-surface-container-lowest pl-11 pr-4 text-body-md text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
          />
        </form>

        <nav aria-label="Navigasi seluler" className="mt-5 grid gap-1.5">
          {navigation.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "flex items-center justify-between rounded-xl border px-4 py-3 text-label-lg transition-colors",
                  active
                    ? "border-primary-fixed bg-primary-subtle text-primary"
                    : "border-transparent text-on-surface-variant hover:bg-surface-container-low",
                ].join(" ")}
              >
                <span>{item.label}</span>
                <span aria-hidden className="material-symbols-outlined text-lg text-outline">
                  chevron_right
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-5 rounded-xl border border-outline-variant bg-surface-container-low p-4">
          <p className="text-label-md uppercase tracking-[0.08em] text-primary">
            Akses anggota
          </p>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Masuk dengan Email atau NBM untuk meminjam koleksi dan menyimpan
            progres bacaan.
          </p>
          <div className="mt-3 flex gap-2">
            <Link
              href={session ? "/dashboard" : "/"}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary-container text-label-lg text-on-primary"
            >
              <span className="material-symbols-outlined text-lg">
                {session ? "space_dashboard" : "login"}
              </span>
              {session ? "Ruang Anggota" : "Masuk"}
            </Link>
            {!session ? (
              <Link
                href="/daftar"
                className="inline-flex h-10 flex-1 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest text-label-lg text-primary"
              >
                Daftar
              </Link>
            ) : null}
          </div>
        </div>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-body-sm text-outline">
          <span aria-hidden className="material-symbols-outlined text-base">
            verified_user
          </span>
          Portal resmi Pimpinan Daerah Muhammadiyah
        </p>
      </div>
    </header>
  );
}
