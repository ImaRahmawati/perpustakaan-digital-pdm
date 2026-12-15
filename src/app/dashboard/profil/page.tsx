import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProfileForm } from "@/components/profile-form";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Profil Anggota",
};

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default async function ProfilPage() {
  const session = await getSession();
  if (!session) notFound();

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-sm text-outline">
            <Link href="/dashboard" className="hover:text-primary">
              Ringkasan
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <span className="text-on-surface-variant">Profil</span>
          </nav>
          <h2 className="mt-2 text-headline-sm text-on-surface">Profil anggota</h2>
          <p className="mt-0.5 text-body-sm text-on-surface-variant">
            Kelola data keanggotaan, keamanan akun, dan preferensi notifikasi.
          </p>
        </div>
        <Link
          href="/panduan#privasi"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-4 text-label-lg text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary"
        >
          <span aria-hidden className="material-symbols-outlined text-lg">
            shield
          </span>
          Kebijakan privasi
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <ProfileForm user={session} />

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="islamic-geo-pattern relative overflow-hidden rounded-2xl p-5 text-white shadow-level-2">
            <div className="relative z-10">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-tertiary-fixed">
                    Kartu anggota digital
                  </p>
                  <p className="mt-0.5 text-body-sm text-white/60">
                    Perpustakaan Digital PDM
                  </p>
                </div>
                <span aria-hidden className="material-symbols-outlined text-2xl text-tertiary-fixed">
                  qr_code_2
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-label-lg font-bold text-white">
                  {initials(session.name)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-label-lg text-white">{session.name}</p>
                  <p className="text-[11px] text-white/65">
                    {session.role} · {session.nbm}
                  </p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 text-[10px]">
                <div>
                  <dt className="uppercase tracking-[0.08em] text-white/45">Berlaku s.d.</dt>
                  <dd className="mt-0.5 text-label-md text-white">31 Des 2027</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.08em] text-white/45">Status</dt>
                  <dd className="mt-0.5 inline-flex items-center gap-1 text-label-md text-tertiary-fixed">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Aktif
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-[10px] leading-relaxed text-white/45">
                Tunjukkan kartu ini di meja sirkulasi atau sebutkan NBM saat
                menghubungi pustakawan.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1">
            <h2 className="text-label-lg text-on-surface">Hak keanggotaan</h2>
            <ul className="mt-2.5 space-y-2 text-body-sm text-on-surface-variant">
              {[
                "Pinjam maksimal 3 judul",
                "Akses ruang baca digital",
                "Simpan progres dan kutipan",
                "Ajukan akses khazanah",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden className="material-symbols-outlined mt-0.5 text-base text-success">
                    check_circle
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/panduan#keanggotaan"
              className="mt-3 inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
            >
              Lihat ketentuan
              <span aria-hidden className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="rounded-xl border border-outline-variant bg-surface-container-low p-4">
            <p className="flex items-center gap-1.5 text-label-md uppercase tracking-[0.05em] text-primary">
              <span aria-hidden className="material-symbols-outlined text-base">
                verified_user
              </span>
              Akun terverifikasi
            </p>
            <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
              NBM Anda telah dicocokkan dengan direktori anggota PDM. Hubungi
              admin jika ada perubahan data pokok.
            </p>
            <Link
              href="/panduan#bantuan"
              className="mt-2 inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
            >
              Hubungi admin
              <span aria-hidden className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
