"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand";
import { LogoutButton } from "@/components/logout-button";
import { hasPermissionTo, type RoleSlug } from "@/lib/rbac";

type MemberShellProps = {
  user: {
    name: string;
    nbm: string;
    email: string;
    role: string;
    roleSlug?: RoleSlug;
  };
  children: React.ReactNode;
};

const navigation = [
  { href: "/dashboard", label: "Ringkasan", icon: "dashboard" },
  { href: "/dashboard/peminjaman", label: "Peminjaman", icon: "swap_horiz" },
  { href: "/dashboard/tersimpan", label: "Tersimpan", icon: "bookmark" },
  { href: "/dashboard/riwayat", label: "Riwayat", icon: "history" },
  { href: "/dashboard/profil", label: "Profil", icon: "manage_accounts" },
];

const pageTitles: Record<string, string> = {
  "/dashboard": "Ringkasan",
  "/dashboard/peminjaman": "Peminjaman",
  "/dashboard/tersimpan": "Koleksi tersimpan",
  "/dashboard/riwayat": "Riwayat bacaan",
  "/dashboard/profil": "Profil anggota",
};

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function isActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MemberShell({ user, children }: MemberShellProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const title = pageTitles[pathname] ?? "Ruang Anggota";
  const canAccessAdmin = hasPermissionTo(user, "dashboard.view");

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

  const nav = (
    <nav aria-label="Navigasi ruang anggota" className="space-y-0.5">
      {navigation.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={[
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-label-lg transition-colors",
              active
                ? "bg-primary-subtle text-primary"
                : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface",
            ].join(" ")}
          >
            <span
              aria-hidden
              className="material-symbols-outlined text-xl"
              style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {item.icon}
            </span>
            <span className="flex-1">{item.label}</span>
            {item.href === "/dashboard/tersimpan" ? (
              <span className="rounded-full bg-surface-container px-1.5 py-0.5 text-[10px] font-semibold text-on-surface-variant">
                5
              </span>
            ) : null}
            {active ? (
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary-container" />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );

  const membershipCard = (
    <div className="islamic-geo-pattern relative overflow-hidden rounded-xl p-4 text-white">
      <div className="relative z-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-tertiary-fixed">
          Anggota aktif
        </p>
        <p className="mt-1 line-clamp-1 text-label-lg text-white">{user.name}</p>
        <p className="text-[11px] text-white/65">
          {user.role} · {user.nbm}
        </p>
        <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5">
          <span className="text-[10px] text-white/60">Berlaku s.d. Des 2027</span>
          <span aria-hidden className="material-symbols-outlined text-base text-tertiary-fixed">
            verified_user
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] flex-col border-r border-outline-variant/70 bg-surface-container-lowest lg:flex">
        <div className="flex h-16 shrink-0 items-center border-b border-outline-variant/60 px-4">
          <Link
            href="/beranda"
            aria-label="Beranda Perpustakaan Digital Majelis PDM"
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container"
          >
            <BrandMark variant="dark" compact />
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-outline">
            Ruang anggota
          </p>
          {nav}

          <div className="my-4 border-t border-outline-variant/60" />
          <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-outline">
            Layanan
          </p>
          <Link
            href="/katalog"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface"
          >
            <span aria-hidden className="material-symbols-outlined text-xl">
              search
            </span>
            Cari koleksi
          </Link>
          <Link
            href="/panduan"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface"
          >
            <span aria-hidden className="material-symbols-outlined text-xl">
              help
            </span>
            Panduan layanan
          </Link>
          <Link
            href="/putusan"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface"
          >
            <span aria-hidden className="material-symbols-outlined text-xl">
              gavel
            </span>
            Putusan Tarjih
          </Link>
          {canAccessAdmin ? (
            <Link
              href="/admin"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-label-lg text-primary transition-colors hover:bg-primary-subtle"
            >
              <span aria-hidden className="material-symbols-outlined text-xl">
                admin_panel_settings
              </span>
              Panel Admin
            </Link>
          ) : null}
        </div>

        <div className="shrink-0 border-t border-outline-variant/60 p-3">
          {membershipCard}
          <div className="mt-2 flex items-center justify-between gap-2">
            <LogoutButton />
            <Link
              href="/beranda"
              className="inline-flex h-9 items-center gap-1 rounded-lg px-2 text-label-sm text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">
                open_in_new
              </span>
              Beranda
            </Link>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-30 border-b border-outline-variant/70 bg-surface/95 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <Link
                href="/beranda"
                aria-label="Beranda Perpustakaan Digital Majelis PDM"
                className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container lg:hidden"
              >
                <BrandMark variant="dark" compact showText={false} />
              </Link>
              <p className="hidden min-w-0 truncate text-label-lg text-on-surface min-[360px]:block lg:hidden">
                {title}
              </p>
              <div className="hidden min-w-0 lg:block">
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-outline">
                  Ruang anggota / {title}
                </p>
                <h1 className="truncate text-label-lg text-on-surface">{title}</h1>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <Link
                href="/katalog"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest px-2.5 text-label-sm text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary sm:px-3"
              >
                <span aria-hidden className="material-symbols-outlined text-lg">
                  search
                </span>
                <span className="hidden sm:inline">Cari koleksi</span>
              </Link>
              <Link
                href="/dashboard#aktivitas"
                aria-label="Aktivitas terbaru"
                className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary"
              >
                <span aria-hidden className="material-symbols-outlined text-xl">
                  notifications
                </span>
                <span
                  aria-hidden
                  className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-error"
                />
              </Link>
              <Link
                href="/dashboard/profil"
                className="flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest p-1 pr-2 text-left transition-colors hover:border-primary-container"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary-fixed text-[10px] font-bold text-primary">
                  {initials(user.name)}
                </span>
                <span className="hidden leading-tight xl:block">
                  <span className="block max-w-[9rem] truncate text-[11px] font-semibold text-on-surface">
                    {user.name}
                  </span>
                  <span className="block text-[9px] text-outline">{user.nbm}</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Buka menu ruang anggota"
                aria-expanded={open}
                aria-controls="member-menu-mobile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant lg:hidden"
              >
                <span aria-hidden className="material-symbols-outlined text-xl">
                  menu
                </span>
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1120px] px-4 py-6 pb-24 sm:px-6 sm:py-8 lg:pb-10">
          {children}
        </main>
      </div>

      <div
        className={[
          "fixed inset-0 z-50 lg:hidden",
          open ? "visible" : "invisible",
        ].join(" ")}
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          aria-label="Tutup menu"
          className={[
            "absolute inset-0 bg-on-surface/45 backdrop-blur-sm transition-opacity",
            open ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
        <div
          id="member-menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu ruang anggota"
          className={[
            "absolute inset-y-0 left-0 flex w-[86%] max-w-xs flex-col bg-surface-container-lowest shadow-level-3 transition-transform duration-200",
            open ? "translate-x-0" : "-translate-x-full",
          ].join(" ")}
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-outline-variant/60 px-4">
            <BrandMark variant="dark" compact />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup menu"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container-low"
            >
              <span aria-hidden className="material-symbols-outlined text-xl">
                close
              </span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-3">
            {nav}
            <div className="my-3 border-t border-outline-variant/60" />
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-outline">
              Layanan
            </p>
            <Link
              href="/katalog"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface"
            >
              <span aria-hidden className="material-symbols-outlined text-xl">
                search
              </span>
              Cari koleksi
            </Link>
            <Link
              href="/panduan"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface"
            >
              <span aria-hidden className="material-symbols-outlined text-xl">
                help
              </span>
              Panduan layanan
            </Link>
            <Link
              href="/putusan"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface"
            >
              <span aria-hidden className="material-symbols-outlined text-xl">
                gavel
              </span>
              Putusan Tarjih
            </Link>
            {canAccessAdmin ? (
              <Link
                href="/admin"
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-label-lg text-primary transition-colors hover:bg-primary-subtle"
              >
                <span aria-hidden className="material-symbols-outlined text-xl">
                  admin_panel_settings
                </span>
                Panel Admin
              </Link>
            ) : null}
            <div className="my-3 border-t border-outline-variant/60" />
            {membershipCard}
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-outline-variant/60 p-3">
            <LogoutButton />
            <Link
              href="/beranda"
              className="inline-flex h-9 items-center gap-1 rounded-lg px-2 text-label-sm text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">
                open_in_new
              </span>
              Beranda
            </Link>
          </div>
        </div>
      </div>

      <nav
        aria-label="Navigasi ruang anggota seluler"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-outline-variant/80 bg-surface-container-lowest/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5">
          {navigation.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold transition-colors",
                  active ? "text-primary" : "text-on-surface-variant",
                ].join(" ")}
              >
                <span
                  aria-hidden
                  className="material-symbols-outlined text-[21px]"
                  style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {item.icon}
                </span>
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
