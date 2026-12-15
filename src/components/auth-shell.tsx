import Link from "next/link";
import { BrandMark, BrandPanel } from "@/components/brand";

type AuthShellProps = {
  children: React.ReactNode;
  backHref?: string;
  backLabel?: string;
};

export function AuthShell({
  children,
  backHref = "/beranda",
  backLabel = "Kembali ke Beranda",
}: AuthShellProps) {
  return (
    <main className="grid min-h-screen w-full grid-cols-1 bg-surface lg:grid-cols-12">
      <BrandPanel />

      <section className="flex min-h-screen min-w-0 flex-col justify-between bg-surface-container-lowest p-6 sm:p-10 lg:col-span-7 lg:p-12 xl:col-span-6 xl:p-16">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/beranda"
            className="min-w-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container lg:hidden"
            aria-label="Beranda Perpustakaan Digital Majelis PDM"
          >
            <BrandMark variant="dark" compact />
          </Link>
          <Link
            href={backHref}
            className="ml-auto inline-flex shrink-0 items-center gap-1.5 text-label-lg text-on-surface-variant transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-container"
          >
            <span
              aria-hidden
              className="material-symbols-outlined text-lg"
            >
              arrow_back
            </span>
            <span className="hidden min-[380px]:inline sm:hidden">Kembali</span>
            <span className="hidden sm:inline">{backLabel}</span>
          </Link>
        </div>

        <div className="mx-auto my-auto w-full min-w-0 max-w-md py-10">
          {children}
        </div>

        <footer className="pt-4 text-center">
          <p className="text-body-sm text-outline">
            &copy; {new Date().getFullYear()} Perpustakaan Digital Majelis PDM.
            Hak Cipta Dilindungi.
          </p>
        </footer>
      </section>
    </main>
  );
}
