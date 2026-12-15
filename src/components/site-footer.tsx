import Link from "next/link";
import { BrandMark } from "@/components/brand";

const exploreLinks = [
  { href: "/katalog", label: "Katalog lengkap" },
  { href: "/khazanah", label: "Khazanah & manuskrip" },
  { href: "/putusan", label: "Putusan Majelis Tarjih" },
  { href: "/katalog?kategori=Tafsir", label: "Tafsir Al-Qur'an" },
  { href: "/katalog?kategori=Jurnal", label: "Jurnal & riset" },
];

const serviceLinks = [
  { href: "/panduan", label: "Panduan keanggotaan" },
  { href: "/panduan#peminjaman", label: "Aturan peminjaman" },
  { href: "/panduan#faq", label: "Pertanyaan umum" },
  { href: "/daftar", label: "Daftar anggota baru" },
  { href: "/lupa-kata-sandi", label: "Pemulihan kata sandi" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-outline-variant/70 bg-[#0b2f2b] text-white">
      <div
        aria-hidden
        className="islamic-geo-pattern-dark pointer-events-none absolute inset-0 opacity-[0.35]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-primary-container opacity-30 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <BrandMark variant="light" compact />
            <p className="mt-4 max-w-sm text-body-sm leading-relaxed text-white/70">
              Portal literasi resmi Pimpinan Daerah Muhammadiyah. Menghimpun
              kitab, putusan, tafsir, dan arsip untuk pembelajaran yang
              berkelanjutan.
            </p>
            <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4">
              <p
                className="font-arabic text-right text-xl leading-loose text-white"
                dir="rtl"
                lang="ar"
              >
                طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-white/60">
                &ldquo;Menuntut ilmu itu wajib atas setiap Muslim.&rdquo; —
                HR. Ibnu Majah
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-label-md uppercase tracking-[0.12em] text-tertiary-fixed">
              Jelajahi
            </h2>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-label-md uppercase tracking-[0.12em] text-tertiary-fixed">
              Layanan
            </h2>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-label-md uppercase tracking-[0.12em] text-tertiary-fixed">
              Hubungi Kami
            </h2>
            <address className="mt-4 space-y-3 text-body-sm not-italic text-white/70">
              <p className="flex gap-2.5">
                <span aria-hidden className="material-symbols-outlined text-base text-tertiary-fixed-dim">
                  location_on
                </span>
                <span>
                  Kompleks Pimpinan Daerah Muhammadiyah
                  <br />
                  Jl. K.H. Ahmad Dahlan No. 1, Yogyakarta
                </span>
              </p>
              <a
                href="mailto:perpustakaan@pdm.or.id"
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <span aria-hidden className="material-symbols-outlined text-base text-tertiary-fixed-dim">
                  mail
                </span>
                perpustakaan@pdm.or.id
              </a>
              <a
                href="tel:+62274512345"
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <span aria-hidden className="material-symbols-outlined text-base text-tertiary-fixed-dim">
                  call
                </span>
                (0274) 512 345
              </a>
            </address>

            <div className="mt-5 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Layanan daring aktif
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-white/75">
                <span aria-hidden className="material-symbols-outlined text-[12px]">
                  verified_user
                </span>
                Akses resmi
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Perpustakaan Digital Majelis PDM
            Muhammadiyah. Hak cipta dilindungi.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/tentang#kontak" className="transition-colors hover:text-white">
              Kontak
            </Link>
            <Link href="/panduan#privasi" className="transition-colors hover:text-white">
              Kebijakan privasi
            </Link>
            <Link href="/panduan#faq" className="transition-colors hover:text-white">
              Bantuan
            </Link>
            <span className="text-white/35">NBM · SSO KTAM</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
