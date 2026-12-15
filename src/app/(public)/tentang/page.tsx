import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/brand";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Tentang Perpustakaan Digital Majelis PDM Muhammadiyah: visi, misi, nilai, sejarah layanan, dan kontak resmi.",
};

const values = [
  {
    icon: "menu_book",
    title: "Ilmu yang terbuka",
    description:
      "Pengetahuan dirawat untuk dibagikan, bukan disimpan. Katalog disusun agar mudah ditelusuri oleh siapa pun.",
  },
  {
    icon: "verified_user",
    title: "Amanah & terverifikasi",
    description:
      "Setiap dokumen dan data bibliografi diperiksa sebelum dipublikasikan. Sumber dan hak akses dicatat dengan jelas.",
  },
  {
    icon: "diversity_3",
    title: "Berkemajuan",
    description:
      "Mengikuti perkembangan zaman tanpa kehilangan akar. Teknologi dipakai untuk memperluas manfaat, bukan menggantikan adab.",
  },
  {
    icon: "health_and_safety",
    title: "Ramah & tenang",
    description:
      "Antarmuka dirancang untuk membaca dalam waktu lama: kontras yang nyaman, ruang lega, dan navigasi yang tidak mengganggu.",
  },
];

const timeline = [
  {
    year: "1912",
    title: "Ruang belajar pertama",
    description:
      "Muhammadiyah berdiri dengan semangat pembaruan pendidikan. Koleksi awal berupa kitab dan risalah yang dibaca di ruang pengajian.",
  },
  {
    year: "1965",
    title: "Perpustakaan PDM",
    description:
      "Layanan perpustakaan ditata secara organisatoris untuk mendukung majelis, amal usaha, dan kader Persyarikatan.",
  },
  {
    year: "2018",
    title: "Katalogisasi digital",
    description:
      "Data koleksi mulai dialihkan ke sistem digital. Penelusuran dapat dilakukan melalui katalog daring terbatas.",
  },
  {
    year: "2026",
    title: "Portal literasi terpadu",
    description:
      "Perpustakaan Digital Majelis PDM diluncurkan sebagai portal resmi yang menyatukan katalog, putusan, dan khazanah.",
  },
];

const teams = [
  {
    icon: "local_library",
    title: "Layanan pembaca",
    description:
      "Pendampingan penelusuran, keanggotaan, sirkulasi, dan layanan referensi.",
  },
  {
    icon: "inventory_2",
    title: "Pengolahan koleksi",
    description:
      "Katalogisasi, klasifikasi DDC, validasi metadata, dan pengadaan koleksi.",
  },
  {
    icon: "history_edu",
    title: "Arsip & khazanah",
    description:
      "Konservasi naskah, alih media, verifikasi provenans, dan pengelolaan akses khusus.",
  },
];

export default function TentangPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-outline-variant/60 bg-surface-container-lowest">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-24 h-96 w-96 rounded-full bg-primary-fixed/30 blur-3xl"
        />
        <div className="relative mx-auto w-full max-w-[1320px] px-4 pb-10 pt-6 sm:px-6 lg:pb-14 lg:pt-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-sm text-outline">
            <Link href="/beranda" className="transition-colors hover:text-primary">
              Beranda
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <span className="text-on-surface-variant">Tentang</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
                Tentang perpustakaan
              </span>
              <h1 className="mt-3 text-balance text-display-mobile text-on-surface sm:text-display">
                Merawat ilmu,
                <br />
                <span className="text-primary-container">melayani umat</span>
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-body-lg leading-relaxed text-on-surface-variant">
                Perpustakaan Digital Majelis PDM adalah ruang belajar bersama
                warga Persyarikatan. Kami menghimpun kitab, putusan, jurnal, dan
                arsip agar dapat diakses dengan mudah, aman, dan bertanggung
                jawab.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/katalog"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary-container px-5 text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary"
                >
                  <span aria-hidden className="material-symbols-outlined text-lg">
                    auto_stories
                  </span>
                  Mulai telusuri katalog
                </Link>
                <Link
                  href="/panduan"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-5 text-label-lg text-primary transition-colors hover:border-primary-container hover:bg-primary-subtle"
                >
                  Baca panduan layanan
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="islamic-geo-pattern relative overflow-hidden rounded-2xl p-6 text-on-primary shadow-level-3 sm:p-8">
                <div className="relative z-10">
                  <BrandMark variant="light" compact />
                  <p className="mt-5 text-label-sm uppercase tracking-[0.08em] text-tertiary-fixed">
                    Portal literasi resmi
                  </p>
                  <p className="mt-1 text-headline-sm leading-snug text-white">
                    Pimpinan Daerah Muhammadiyah
                  </p>
                  <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-white/15 pt-4">
                    {[
                      { value: "12.480", label: "Koleksi" },
                      { value: "3.210", label: "Anggota" },
                      { value: "18", label: "Cabang" },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <dt className="sr-only">{stat.label}</dt>
                        <dd>
                          <span className="block text-headline-sm text-tertiary-fixed">
                            {stat.value}
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.06em] text-white/60">
                            {stat.label}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p
                    className="font-arabic mt-5 text-right text-xl leading-loose text-white"
                    dir="rtl"
                    lang="ar"
                  >
                    وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/60">
                    &ldquo;Dan tolong-menolonglah kamu dalam kebaikan dan
                    takwa.&rdquo; — QS. Al-Ma&rsquo;idah: 2
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1 sm:p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
                <span aria-hidden className="material-symbols-outlined text-xl">
                  visibility
                </span>
              </span>
              <h2 className="mt-3 text-headline-sm text-on-surface">Visi</h2>
              <p className="mt-2 text-body-md leading-relaxed text-on-surface-variant">
                Menjadi pusat literasi Islam berkemajuan yang mudah diakses,
                terpercaya, dan memberi dampak nyata bagi warga Persyarikatan
                serta masyarakat luas.
              </p>
            </div>
            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1 sm:p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
                <span aria-hidden className="material-symbols-outlined text-xl">
                  flag
                </span>
              </span>
              <h2 className="mt-3 text-headline-sm text-on-surface">Misi</h2>
              <ul className="mt-2 space-y-2 text-body-md leading-relaxed text-on-surface-variant">
                {[
                  "Menghimpun dan merawat koleksi keislaman yang relevan.",
                  "Menyediakan akses digital yang inklusif dan aman.",
                  "Mendukung pendidikan, dakwah, dan penelitian kader.",
                  "Menjaga khazanah intelektual Persyarikatan.",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden className="material-symbols-outlined mt-0.5 text-base text-primary">
                      check_circle
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <div className="max-w-2xl">
              <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
                Prinsip kerja
              </span>
              <h2 className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                Nilai yang kami jaga
              </h2>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-container text-primary">
                    <span aria-hidden className="material-symbols-outlined text-lg">
                      {value.icon}
                    </span>
                  </span>
                  <h3 className="mt-3 text-label-lg text-on-surface">{value.title}</h3>
                  <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-outline-variant/60 bg-surface-container-low">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
                Jejak layanan
              </span>
              <h2 className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                Tumbuh bersama Persyarikatan
              </h2>
              <p className="mt-2 text-body-md leading-relaxed text-on-surface-variant">
                Perpustakaan ini bukan institusi yang berdiri sendiri. Ia
                tumbuh dari kebiasaan membaca, berdiskusi, dan menulis yang
                hidup di lingkungan Muhammadiyah.
              </p>
            </div>

            <ol className="relative space-y-4 border-l border-outline-variant pl-5 lg:col-span-8 lg:space-y-0 lg:border-l-0 lg:pl-0">
              {timeline.map((item, index) => (
                <li key={item.year} className="lg:grid lg:grid-cols-[110px_1fr] lg:gap-6">
                  <div className="relative flex items-center gap-2 lg:block">
                    <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-surface-container-low bg-primary-container lg:static lg:mb-3 lg:block" />
                    <span className="text-label-md uppercase tracking-[0.08em] text-primary">
                      {item.year}
                    </span>
                  </div>
                  <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 lg:mb-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-label-lg text-on-surface">{item.title}</h3>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-outline">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-surface-container-lowest">
        <div className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16">
          <div className="max-w-2xl">
            <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
              Tim layanan
            </span>
            <h2 className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg">
              Tiga unit yang bekerja bersama
            </h2>
            <p className="mt-2 text-body-md text-on-surface-variant">
              Setiap unit memiliki fokus, tetapi semuanya bermuara pada satu
              hal: memudahkan Anda menemukan dan memahami koleksi.
            </p>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {teams.map((team) => (
              <div
                key={team.title}
                className="rounded-xl border border-outline-variant bg-surface p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
                  <span aria-hidden className="material-symbols-outlined text-xl">
                    {team.icon}
                  </span>
                </span>
                <h3 className="mt-3 text-label-lg text-on-surface">{team.title}</h3>
                <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                  {team.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-outline-variant bg-surface p-5 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-5">
                <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
                  Hubungi kami
                </span>
                <h2 className="mt-2 text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                  Bicara langsung dengan pustakawan
                </h2>
                <p className="mt-2 text-body-md leading-relaxed text-on-surface-variant">
                  Untuk pertanyaan koleksi, keanggotaan, atau permohonan akses
                  khazanah, silakan hubungi kanal resmi berikut.
                </p>
                <a
                  href="mailto:perpustakaan@pdm.or.id"
                  className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-primary-container px-5 text-label-lg text-on-primary transition-colors hover:bg-primary"
                >
                  <span aria-hidden className="material-symbols-outlined text-lg">
                    mail
                  </span>
                  Kirim email
                </a>
              </div>

              <div id="kontak" className="scroll-mt-28 lg:col-span-7">
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      icon: "location_on",
                      label: "Alamat",
                      value:
                        "Kompleks Pimpinan Daerah Muhammadiyah, Jl. K.H. Ahmad Dahlan No. 1, Yogyakarta",
                    },
                    {
                      icon: "schedule",
                      label: "Jam layanan",
                      value: "Senin–Jumat, 08.00–16.00 WIB",
                    },
                    {
                      icon: "mail",
                      label: "Email",
                      value: "perpustakaan@pdm.or.id",
                    },
                    {
                      icon: "call",
                      label: "Telepon",
                      value: "(0274) 512 345",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex gap-3 rounded-xl border border-outline-variant bg-surface-container-lowest p-4"
                    >
                      <span aria-hidden className="material-symbols-outlined text-xl text-primary">
                        {item.icon}
                      </span>
                      <div>
                        <p className="text-label-sm text-outline">{item.label}</p>
                        <p className="mt-0.5 text-body-sm leading-relaxed text-on-surface">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 flex items-start gap-2 rounded-lg border border-primary-fixed bg-primary-subtle px-3.5 py-2.5 text-body-sm leading-relaxed text-on-secondary-container">
                  <span aria-hidden className="material-symbols-outlined mt-px text-base">
                    info
                  </span>
                  Kunjungan ke ruang baca khusus khazanah perlu membuat janji
                  temu terlebih dahulu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-primary-container text-on-primary">
        <div
          aria-hidden
          className="islamic-geo-pattern pointer-events-none absolute inset-0 opacity-50"
        />
        <div className="relative mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 lg:py-16">
          <p
            className="font-arabic text-2xl leading-loose text-white sm:text-3xl"
            dir="rtl"
            lang="ar"
          >
            وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ
          </p>
          <p className="mt-2 text-body-lg text-on-primary-container">
            &ldquo;Dan katakanlah, &lsquo;Bekerjalah kamu, maka Allah akan
            melihat pekerjaanmu.&rsquo;&rdquo;
          </p>
          <p className="mt-1 text-label-md uppercase tracking-[0.12em] text-tertiary-fixed">
            QS. At-Taubah: 105
          </p>
        </div>
      </section>
    </>
  );
}
