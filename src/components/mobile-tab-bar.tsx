"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type MobileTabBarProps = {
  authenticated: boolean;
};

const tabs = [
  { href: "/beranda", label: "Beranda", icon: "home" },
  { href: "/katalog", label: "Katalog", icon: "auto_stories" },
  { href: "/khazanah", label: "Khazanah", icon: "workspace_premium" },
  { href: "/putusan", label: "Putusan", icon: "gavel" },
];

function isActive(pathname: string, href: string) {
  if (href === "/beranda") return pathname === "/beranda";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileTabBar({ authenticated }: MobileTabBarProps) {
  const pathname = usePathname();
  const accountHref = authenticated ? "/dashboard" : "/";

  return (
    <nav
      aria-label="Navigasi cepat"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-outline-variant/80 bg-surface-container-lowest/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5">
        {tabs.map((tab) => {
          const active = isActive(pathname, tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={[
                "flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold transition-colors",
                active ? "text-primary" : "text-on-surface-variant",
              ].join(" ")}
            >
              <span
                aria-hidden
                className={[
                  "material-symbols-outlined text-[22px]",
                  active ? "" : "opacity-80",
                ].join(" ")}
                style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {tab.icon}
              </span>
              {tab.label}
            </Link>
          );
        })}
        <Link
          href={accountHref}
          aria-current={isActive(pathname, accountHref) ? "page" : undefined}
          className={[
            "flex flex-col items-center gap-1 py-2.5 text-[10px] font-semibold transition-colors",
            isActive(pathname, accountHref)
              ? "text-primary"
              : "text-on-surface-variant",
          ].join(" ")}
        >
          <span
            aria-hidden
            className="material-symbols-outlined text-[22px]"
            style={
              isActive(pathname, accountHref)
                ? { fontVariationSettings: "'FILL' 1" }
                : undefined
            }
          >
            {authenticated ? "account_circle" : "person"}
          </span>
          {authenticated ? "Akun" : "Masuk"}
        </Link>
      </div>
    </nav>
  );
}
