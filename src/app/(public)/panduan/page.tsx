import type { Metadata } from "next";
import Link from "next/link";
import {
  initialLibraryBranches,
  PICKUP_METHODS,
  RETURN_METHODS,
} from "@/lib/library-ops";

export const metadata: Metadata = {
  title: "Panduan Layanan",
  description:
    "Panduan keanggotaan, lokasi perpustakaan daerah, jalur ambil/kembali, bukti transaksi, ruang baca digital, dan pertanyaan umum Perpustakaan Digital Majelis PDM.",
};

const toc = [
  { href: "#keanggotaan", label: "Keanggotaan" },
  { href: "#lokasi-sirkulasi", label: "Lokasi & Jalur Fisik" },
  { href: "#peminjaman", label: "Aturan Peminjaman" },
  { href: "#ruang-baca", label: "Ruang baca digital" },
  { href: "#akses-khusus", label: "Akses khazanah" },
  { href: "#faq", label: "Pertanyaan umum" },
  { href: "#bantuan", label: "Bantuan pustakawan" },
  { href: "#privasi", label: "Privasi & data" },
];

const membershipSteps = [
  {
    icon: "person_add",
    title: "Ajukan keanggotaan",
    description:
      "Isi formulir daring dengan nama, NBM, cabang, dan kontak aktif. Pastikan data sesuai direktori anggota.",
  },
  {
    icon: "fact_check",
    title: "Verifikasi data",
    description:
      "Admin PDM memeriksa NBM atau email resmi. Proses verifikasi memerlukan 2–3 hari kerja.",
  },
  {
    icon: "mark_email_read",
    title: "Aktivasi akun",
    description:
      "Anda menerima pemberitahuan aktivasi melalui email atau WhatsApp yang terdaftar.",
  },
  {
    icon: "auto_stories",
    title: "Mulai meminjam",
    description:
      "Masuk ke ruang anggota, telusuri katalog, lalu pinjam koleksi cetak atau buka ruang baca digital.",
  },
];

const loanRules = [
  { label: "Masa pinjam", value: "14 hari kalender" },
  { label: "Jumlah koleksi", value: "Maksimal 3 judul" },
  { label: "Perpanjangan", value: "2 kali, masing-masing 7 hari" },
  { label: "Denda keterlambatan", value: "Rp1.000 per hari per judul" },
  { label: "Reservasi", value: "Maksimal 2 judul aktif" },
  { label: "Pengambilan", value: "2 × 24 jam setelah konfirmasi" },
];

const faqs = [
  {
    question: "Apakah saya harus anggota Muhammadiyah untuk masuk?",
    answer:
      "Ya. Layanan penuh diperuntukkan bagi anggota yang terdaftar pada Pimpinan Daerah melalui NBM atau email resmi. Pengunjung dapat melihat katalog dan pratinjau tanpa masuk, tetapi peminjaman memerlukan akun terverifikasi.",
  },
  {
    question: "Bagaimana jika saya lupa kata sandi?",
    answer:
      "Gunakan halaman pemulihan kata sandi, lalu hubungi admin perpustakaan melalui kanal resmi. Admin akan memverifikasi NBM dan mengirimkan tautan pemulihan ke email terdaftar.",
  },
  {
    question: "Apakah koleksi digital bisa diunduh?",
    answer:
      "Sebagian pratinjau dapat dibaca langsung. Untuk koleksi berhak cipta dan naskah khazanah, unduhan penuh dibatasi dan memerlukan persetujuan penggunaan. Koleksi cetak tetap dapat dipinjam di meja sirkulasi.",
  },
  {
    question: "Bisakah saya memperpanjang peminjaman dari rumah?",
    answer:
      "Bisa. Buka menu Peminjaman di ruang anggota, pilih koleksi yang masih aktif, lalu tekan Perpanjang. Perpanjangan tidak berlaku jika koleksi telah dipesan anggota lain atau sudah melewati jatuh tempo.",
  },
  {
    question: "Apa yang terjadi jika saya terlambat mengembalikan?",
    answer:
      "Denda akan tercatat otomatis pada akun Anda. Peminjaman baru tidak dapat dilakukan sampai denda diselesaikan. Jika ada kendala, hubungi pustakawan untuk merundingkan solusi.",
  },
  {
    question: "Apakah data anggota saya aman?",
    answer:
      "Data hanya digunakan untuk verifikasi keanggotaan dan layanan perpustakaan. Kami tidak membagikannya kepada pihak ketiga tanpa persetujuan, kecuali diwajibkan oleh hukum atau kebijakan Persyarikatan.",
  },
];

export default function PanduanPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-outline-variant/60 bg-surface-container-lowest">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-32 h-80 w-80 rounded-full bg-primary-fixed/30 blur-3xl"
        />
        <div className="relative mx-auto w-full max-w-[1320px] px-4 pb-8 pt-6 sm:px-6 lg:pb-10 lg:pt-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-body-sm text-outline">
            <Link href="/beranda" className="transition-colors hover:text-primary">
              Beranda
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <span className="text-on-surface-variant">Panduan</span>
          </nav>

          <div className="mt-4 max-w-3xl">
            <span className="text-label-sm uppercase tracking-[0.08em] text-primary">
              Pusat layanan
            </span>
            <h1 className="mt-2 text-balance text-headline-lg-mobile text-on-surface sm:text-headline-lg">
              Panduan menggunakan perpustakaan
            </h1>
            <p className="mt-2 text-pretty text-body-md leading-relaxed text-on-surface-variant">
              Dari pengajuan keanggotaan hingga peminjaman dan akses naskah
              khazanah, semua ketentuan layanan dirangkum di sini agar mudah
              dipahami.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { icon: "badge", label: "NBM / SSO KTAM" },
              { icon: "schedule", label: "Layanan 08.00–16.00 WIB" },
              { icon: "support_agent", label: "Pendampingan pustakawan" },
              { icon: "devices", label: "Akses desktop & seluler" },
            ].map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface px-3 py-1.5 text-label-sm text-on-surface-variant"
              >
                <span aria-hidden className="material-symbols-outlined text-[15px]">
                  {item.icon}
                </span>
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-[1320px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:py-10">
        <aside className="hidden lg:block">
          <div className="sticky top-28 rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-level-1">
            <p className="text-label-md uppercase tracking-[0.06em] text-on-surface-variant">
              Di halaman ini
            </p>
            <nav aria-label="Daftar bagian panduan" className="mt-3 space-y-0.5">
              {toc.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-2.5 py-2 text-body-sm text-on-surface-variant transition-colors hover:bg-primary-subtle hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 rounded-lg border border-outline-variant bg-surface-container-low p-3">
              <p className="text-label-sm text-on-surface">Butuh bantuan cepat?</p>
              <a
                href="mailto:perpustakaan@pdm.or.id"
                className="mt-1 inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
              >
                Kirim email
                <span aria-hidden className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </aside>

        <div className="min-w-0 space-y-6">
          <section
            id="keanggotaan"
            aria-labelledby="keanggotaan-heading"
            className="scroll-mt-28 rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
                <span aria-hidden className="material-symbols-outlined text-xl">
                  person_add
                </span>
              </span>
              <div>
                <h2 id="keanggotaan-heading" className="text-headline-sm text-on-surface">
                  Keanggotaan
                </h2>
                <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                  Keanggotaan terhubung dengan NBM dan direktori Persyarikatan.
                  Pastikan data Anda aktif sebelum mengajukan.
                </p>
              </div>
            </div>

            <ol className="mt-5 grid gap-3 sm:grid-cols-2">
              {membershipSteps.map((step, index) => (
                <li key={step.title} className="rounded-lg border border-outline-variant/70 bg-surface p-4">
                  <div className="flex items-center justify-between">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container text-primary">
                      <span aria-hidden className="material-symbols-outlined text-lg">
                        {step.icon}
                      </span>
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-outline">
                      Langkah 0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-label-lg text-on-surface">{step.title}</h3>
                  <p className="mt-0.5 text-body-sm leading-relaxed text-on-surface-variant">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>

            <Link
              href="/daftar"
              className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary transition-colors hover:bg-primary"
            >
              Ajukan keanggotaan
              <span aria-hidden className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </Link>
          </section>

          <section
            id="lokasi-sirkulasi"
            aria-labelledby="lokasi-sirkulasi-heading"
            className="scroll-mt-28 rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
                <span aria-hidden className="material-symbols-outlined text-xl">
                  location_on
                </span>
              </span>
              <div>
                <h2
                  id="lokasi-sirkulasi-heading"
                  className="text-headline-sm text-on-surface"
                >
                  Lokasi Perpustakaan Daerah, Jalur Fisik &amp; Bukti Transaksi
                </h2>
                <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                  Buku fisik dikelola di Perpustakaan Pusat PDM dan jaringan
                  Taman Baca Cabang (PCM). Anggota dapat mengambil dan
                  mengembalikan koleksi menggunakan Bukti Transaksi resmi.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {initialLibraryBranches.map((branch) => (
                <div
                  key={branch.id}
                  className="rounded-xl border border-outline-variant/80 bg-surface p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-primary-subtle px-2 py-0.5 font-mono text-[11px] font-semibold text-primary">
                      {branch.code}
                    </span>
                    <span className="text-[11px] font-medium text-on-surface-variant">
                      {branch.type}
                    </span>
                  </div>
                  <h3 className="mt-2 text-label-lg text-on-surface">
                    {branch.name}
                  </h3>
                  <p className="mt-1 text-body-sm text-on-surface-variant">
                    {branch.address}
                  </p>
                  <p className="mt-2 text-[11px] text-outline">
                    {branch.serviceHours}
                    {branch.hasBookDrop ? " · Tersedia Book Drop 24 Jam" : ""}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-outline-variant bg-surface p-4">
                <h3 className="text-label-lg text-on-surface">
                  Jalur Pengambilan Buku Fisik
                </h3>
                <ul className="mt-3 space-y-2.5 text-body-sm text-on-surface-variant">
                  {PICKUP_METHODS.map((method) => (
                    <li key={method.value} className="flex gap-2.5">
                      <span
                        aria-hidden
                        className="material-symbols-outlined mt-0.5 text-base text-primary"
                      >
                        {method.icon}
                      </span>
                      <div>
                        <p className="font-semibold text-on-surface">
                          {method.label}
                        </p>
                        <p className="text-[12px]">{method.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-outline-variant bg-surface p-4">
                <h3 className="text-label-lg text-on-surface">
                  Jalur Pengembalian Buku Fisik
                </h3>
                <ul className="mt-3 space-y-2.5 text-body-sm text-on-surface-variant">
                  {RETURN_METHODS.map((method) => (
                    <li key={method.value} className="flex gap-2.5">
                      <span
                        aria-hidden
                        className="material-symbols-outlined mt-0.5 text-base text-primary"
                      >
                        {method.icon}
                      </span>
                      <div>
                        <p className="font-semibold text-on-surface">
                          {method.label}
                        </p>
                        <p className="text-[12px]">{method.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-primary-fixed bg-primary-subtle p-4 text-body-sm text-on-secondary-container">
              <p className="font-semibold text-primary">
                Bukti Transaksi Resmi (Kode BKT-PDM-... + QR + PIN 6 Digit)
              </p>
              <p className="mt-1 leading-relaxed">
                Setiap pengajuan peminjaman menerbitkan Kartu Bukti Transaksi di
                menu <strong>Peminjaman</strong>. Tunjukkan bukti ini (cetak
                atau dari ponsel) beserta KTAM/NBM saat pengambilan buku di
                lokasi tujuan dan saat mengembalikan buku agar petugas dapat
                memverifikasi transaksi secara akurat.
              </p>
            </div>
          </section>

          <section
            id="peminjaman"
            aria-labelledby="peminjaman-heading"
            className="scroll-mt-28 rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
                <span aria-hidden className="material-symbols-outlined text-xl">
                  swap_horiz
                </span>
              </span>
              <div>
                <h2 id="peminjaman-heading" className="text-headline-sm text-on-surface">
                  Aturan peminjaman
                </h2>
                <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                  Ketentuan berlaku untuk koleksi cetak dan salinan digital
                  terbatas. Sirkulasi dilakukan di meja layanan lantai 1.
                </p>
              </div>
            </div>

            <dl className="mt-5 divide-y divide-outline-variant/60 overflow-hidden rounded-lg border border-outline-variant">
              {loanRules.map((rule) => (
                <div key={rule.label} className="grid grid-cols-[1fr_1.2fr] gap-3 bg-surface px-4 py-3">
                  <dt className="text-body-sm text-on-surface-variant">{rule.label}</dt>
                  <dd className="text-right text-label-md text-on-surface">{rule.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-success/20 bg-success-container p-3.5">
                <p className="flex items-center gap-1.5 text-label-md text-on-success-container">
                  <span aria-hidden className="material-symbols-outlined text-base">
                    check_circle
                  </span>
                  Dapat diperpanjang
                </p>
                <p className="mt-1 text-body-sm leading-relaxed text-on-success-container/80">
                  Koleksi tanpa reservasi dan belum melewati jatuh tempo.
                </p>
              </div>
              <div className="rounded-lg border border-error/20 bg-error-container p-3.5">
                <p className="flex items-center gap-1.5 text-label-md text-on-error-container">
                  <span aria-hidden className="material-symbols-outlined text-base">
                    block
                  </span>
                  Tidak dapat diperpanjang
                </p>
                <p className="mt-1 text-body-sm leading-relaxed text-on-error-container/80">
                  Koleksi telah dipesan anggota lain atau sudah terlambat.
                </p>
              </div>
            </div>
          </section>

          <section
            id="ruang-baca"
            aria-labelledby="ruang-baca-heading"
            className="scroll-mt-28 rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
                <span aria-hidden className="material-symbols-outlined text-xl">
                  auto_stories
                </span>
              </span>
              <div>
                <h2 id="ruang-baca-heading" className="text-headline-sm text-on-surface">
                  Ruang baca digital
                </h2>
                <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                  Baca teks Arab dan terjemahan berdampingan, atur ukuran huruf,
                  dan simpan progres bacaan.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                { icon: "format_size", title: "Ukuran teks", text: "Atur antara 15–23 px tanpa kehilangan harakat." },
                { icon: "bookmark", title: "Penanda", text: "Simpan halaman dan lanjutkan kapan saja." },
                { icon: "content_copy", title: "Kutipan", text: "Salin sitasi lengkap dengan satu klik." },
              ].map((item) => (
                <div key={item.title} className="rounded-lg border border-outline-variant/70 bg-surface p-3.5">
                  <span aria-hidden className="material-symbols-outlined text-xl text-primary">
                    {item.icon}
                  </span>
                  <h3 className="mt-2 text-label-lg text-on-surface">{item.title}</h3>
                  <p className="mt-0.5 text-body-sm leading-relaxed text-on-surface-variant">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-lg border-l-4 border-primary-container bg-primary-subtle p-4">
              <p className="text-label-sm uppercase tracking-[0.06em] text-primary">
                Pratinjau bilingual
              </p>
              <p
                className="font-arabic mt-1 text-right text-xl leading-loose text-on-surface"
                dir="rtl"
                lang="ar"
              >
                اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِيْ خَلَقَ
              </p>
              <p className="mt-1 text-body-sm text-on-surface-variant">
                &ldquo;Bacalah dengan (menyebut) nama Tuhanmu yang menciptakan.&rdquo;
                — QS. Al-&lsquo;Alaq: 1
              </p>
            </div>
          </section>

          <section
            id="akses-khusus"
            aria-labelledby="akses-khusus-heading"
            className="scroll-mt-28 rounded-xl border border-tertiary-fixed/60 bg-[#fffbea] p-5 shadow-level-1 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#fef9c3] text-[#854d0e]">
                <span aria-hidden className="material-symbols-outlined text-xl">
                  workspace_premium
                </span>
              </span>
              <div>
                <h2 id="akses-khusus-heading" className="text-headline-sm text-[#3b2d08]">
                  Akses khazanah &amp; naskah langka
                </h2>
                <p className="mt-1 text-body-sm leading-relaxed text-[#6b5410]">
                  Naskah rapuh tidak dibuka untuk umum. Ajukan permohonan dengan
                  tujuan penggunaan yang jelas.
                </p>
              </div>
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                "Anggota terverifikasi dengan NBM aktif",
                "Surat permohonan atau proposal riset",
                "Persetujuan perjanjian penggunaan",
                "Pendampingan pustakawan di ruang baca",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-body-sm text-[#584400]">
                  <span aria-hidden className="material-symbols-outlined mt-0.5 text-base text-[#a17c00]">
                    check_circle
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Link
                href="/khazanah"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#3b2d08] px-4 text-label-lg text-white transition-colors hover:bg-[#584400]"
              >
                Jelajahi khazanah
              </Link>
              <Link
                href="/tentang#kontak"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#d4af37]/50 bg-white/60 px-4 text-label-lg text-[#3b2d08] transition-colors hover:bg-white"
              >
                Hubungi Bidang Arsip
              </Link>
            </div>
          </section>

          <section
            id="faq"
            aria-labelledby="faq-heading"
            className="scroll-mt-28 rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
                <span aria-hidden className="material-symbols-outlined text-xl">
                  help
                </span>
              </span>
              <div>
                <h2 id="faq-heading" className="text-headline-sm text-on-surface">
                  Pertanyaan umum
                </h2>
                <p className="mt-1 text-body-sm text-on-surface-variant">
                  Jawaban singkat untuk pertanyaan yang paling sering diajukan.
                </p>
              </div>
            </div>

            <div className="mt-5 divide-y divide-outline-variant/60">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-label-lg text-on-surface transition-colors hover:text-primary">
                    {faq.question}
                    <span
                      aria-hidden
                      className="material-symbols-outlined text-xl text-outline transition-transform group-open:rotate-45"
                    >
                      add
                    </span>
                  </summary>
                  <p className="mt-2 pr-8 text-body-sm leading-relaxed text-on-surface-variant">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <section
            id="bantuan"
            aria-labelledby="bantuan-heading"
            className="scroll-mt-28 overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1"
          >
            <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
                    <span aria-hidden className="material-symbols-outlined text-xl">
                      support_agent
                    </span>
                  </span>
                  <div>
                    <h2 id="bantuan-heading" className="text-headline-sm text-on-surface">
                      Bantuan pustakawan
                    </h2>
                    <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                      Tim layanan siap membantu penelusuran, permintaan koleksi,
                      dan kendala akun pada jam kerja.
                    </p>
                  </div>
                </div>

                <dl className="mt-4 space-y-2.5 text-body-sm">
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden className="material-symbols-outlined text-lg text-primary">
                      schedule
                    </span>
                    <dt className="sr-only">Jam layanan</dt>
                    <dd className="text-on-surface-variant">Senin–Jumat, 08.00–16.00 WIB</dd>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden className="material-symbols-outlined text-lg text-primary">
                      mail
                    </span>
                    <dt className="sr-only">Email</dt>
                    <dd>
                      <a
                        href="mailto:perpustakaan@pdm.or.id"
                        className="text-on-surface-variant hover:text-primary"
                      >
                        perpustakaan@pdm.or.id
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden className="material-symbols-outlined text-lg text-primary">
                      call
                    </span>
                    <dt className="sr-only">Telepon</dt>
                    <dd>
                      <a href="tel:+62274512345" className="text-on-surface-variant hover:text-primary">
                        (0274) 512 345
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-lg border border-outline-variant bg-surface-container-low p-4">
                <p className="text-label-md uppercase tracking-[0.05em] text-primary">
                  Waktu respons
                </p>
                <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                  Email dibalas dalam 1 hari kerja. Untuk urusan mendesak,
                  hubungi nomor telepon layanan.
                </p>
                <Link
                  href="/tentang#kontak"
                  className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary-container px-3 text-label-sm text-on-primary transition-colors hover:bg-primary"
                >
                  Lihat kontak lengkap
                  <span aria-hidden className="material-symbols-outlined text-base">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </section>

          <section
            id="privasi"
            aria-labelledby="privasi-heading"
            className="scroll-mt-28 rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary-container">
                <span aria-hidden className="material-symbols-outlined text-xl">
                  shield
                </span>
              </span>
              <div>
                <h2 id="privasi-heading" className="text-headline-sm text-on-surface">
                  Privasi &amp; data anggota
                </h2>
                <p className="mt-1 text-body-sm leading-relaxed text-on-surface-variant">
                  Kami hanya mengumpulkan data yang diperlukan untuk layanan
                  perpustakaan dan verifikasi keanggotaan.
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 text-body-sm leading-relaxed text-on-surface-variant">
              <p>
                Data yang disimpan meliputi identitas anggota, kontak, riwayat
                peminjaman, dan aktivitas bacaan. Data tidak dijual atau
                dibagikan untuk kepentingan komersial.
              </p>
              <p>
                Anda dapat meminta pembaruan atau penghapusan data dengan
                menghubungi admin perpustakaan. Beberapa catatan sirkulasi tetap
                disimpan sesuai kewajiban administrasi Persyarikatan.
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
