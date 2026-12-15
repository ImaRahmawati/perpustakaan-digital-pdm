# Perpustakaan Digital Majelis PDM

Aplikasi web **Perpustakaan Digital Majelis PDM Muhammadiyah**: katalog koleksi,
ruang baca digital, arsip putusan Tarjih, dan ruang anggota lengkap dengan
peminjaman, koleksi tersimpan, riwayat bacaan, serta profil keanggotaan.

Desain mengacu pada prototipe Google Stitch di folder
`stitch_perpustakaan_digital_pdm_system/`:

- `code.html` — desain acuan login
- `DESIGN.md` — design system (warna, tipografi, elevasi)
- `screen.png` — render referensi

Halaman katalog, detail koleksi, ruang baca, arsip putusan, area anggota, dan
navigasi mobile dikembangkan konsisten dengan token desain tersebut.

## Teknologi

- **Next.js 16** (App Router, React Server Components, TypeScript)
- **React 19**
- **Tailwind CSS v4** dengan token warna, tipografi, dan elevasi dari `DESIGN.md`
- **Cookie session** bertanda tangan HMAC-SHA256 (`httpOnly`, `sameSite=lax`)
- **Google Fonts**: Plus Jakarta Sans, Amiri, Material Symbols Outlined
- Sampul buku dibuat murni dengan CSS (gradien + pola), tanpa aset gambar eksternal

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Buka <http://localhost:3000>.

Perintah lain:

```bash
npm run build      # build produksi
npm run start      # menjalankan hasil build
npm run typecheck  # pemeriksaan TypeScript
```

### Variabel lingkungan

Salin `.env.example` menjadi `.env.local`, lalu isi `AUTH_SECRET` dengan string
acak yang panjang:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"
```

Tanpa `AUTH_SECRET`, aplikasi memakai secret pengembangan bawaan. **Jangan
gunakan secret bawaan tersebut di produksi.**

## Akun demo

| Field | Nilai |
| --- | --- |
| Email / NBM | `M-89240` atau `nama@muhammadiyah.or.id` |
| Kata sandi | `Muhammadiyah123` |

Centang **Ingat saya** untuk menyimpan sesi 30 hari; tanpa centang, cookie
berlaku selama sesi browser (token tetap kedaluwarsa dalam 8 jam).

## Rute

### Publik

| Rute | Keterangan |
| --- | --- |
| `/` | Halaman masuk (login) dengan panel branding |
| `/beranda` | Beranda: hero, statistik, koleksi unggulan, kategori, Putusan pilihan, ajakan bergabung |
| `/katalog` | Katalog lengkap: pencarian, filter kategori/ketersediaan/bahasa, urutan, muat lebih banyak, drawer filter mobile |
| `/katalog/[slug]` | Detail koleksi: ringkasan, tab detail/daftar isi/ulasan, aksi simpan & pinjam, koleksi terkait |
| `/khazanah` | Koleksi langka dan manuskrip digital |
| `/putusan` | Arsip Putusan, Fatwa, dan Maklumat Tarjih dengan pencarian & filter |
| `/panduan` | Panduan anggota: alur peminjaman, aturan, jam layanan, FAQ |
| `/tentang` | Profil perpustakaan, visi, koleksi, dan kontak |
| `/baca/[slug]` | Ruang baca digital: navigasi bab, pengaturan tipografi, mode fokus, progres bacaan |
| `/daftar` | Pendaftaran keanggotaan 3 langkah dengan validasi |
| `/lupa-kata-sandi` | Pemulihan akses kata sandi |

### Area anggota (terautentikasi)

| Rute | Keterangan |
| --- | --- |
| `/dashboard` | Ringkasan: sapaan, statistik, pinjaman aktif, rekomendasi, aktivitas, denda |
| `/dashboard/peminjaman` | Kelola pinjaman: perpanjang, kembalikan, status & jatuh tempo |
| `/dashboard/tersimpan` | Koleksi tersimpan dengan pembatalan simpan (undo) |
| `/dashboard/riwayat` | Riwayat bacaan: pencarian, unduh CSV, rating |
| `/dashboard/profil` | Profil keanggotaan: data diri, kontak, preferensi, keamanan |

Tanpa sesi valid, seluruh rute `/dashboard/**` dialihkan ke `/?next=/dashboard`.

### API

| Rute | Keterangan |
| --- | --- |
| `POST /api/auth/login` | Validasi kredensial demo, set cookie sesi |
| `POST /api/auth/logout` | Hapus cookie sesi |

## Fitur utama

- **Katalog interaktif** — pencarian judul/penulis/tag, filter kategori,
  ketersediaan, dan bahasa, pengurutan, serta pagination "muat lebih banyak".
  Panel filter berubah menjadi drawer di layar kecil.
- **Detail koleksi** — metadata bibliografi (DDC, ISBN, edisi), status salinan,
  tab ringkasan/daftar isi/ulasan, aksi simpan dan pinjam, rekomendasi terkait.
- **Ruang baca digital** — enam bab bilingual (Indonesia–Arab), daftar isi
  desktop & drawer mobile, pengatur ukuran huruf, lebar baris, tema terang/gelap,
  mode fokus, dan penanda progres.
- **Arsip putusan** — pencarian nomor/judul, filter jenis (Fatwa, Putusan,
  Maklumat) dan tahun, ringkasan, serta unduhan demo.
- **Area anggota** — shell dengan sidebar desktop, drawer mobile, dan bottom tab
  bar; statistik 2×2 di mobile; aksi perpanjang/kembalikan pinjaman, simpan koleksi,
  unduh riwayat, dan simpan profil (state demo di sisi klien).
- **Autentikasi** — validasi klien + server, cookie `httpOnly` bertanda tangan,
  opsi "Ingat saya", redirect `next`, dan logout.
- **Aksesibilitas & responsif** — skip link, label ARIA pada drawer/tab/daftar isi,
  fokus terlihat, target sentuh memadai, dan tata letak diuji pada 320–1440 px.

## Struktur utama

```
src/
├─ app/
│  ├─ page.tsx                     # Login
│  ├─ (public)/
│  │  ├─ layout.tsx                # Header, footer, tab bar mobile
│  │  ├─ beranda/page.tsx
│  │  ├─ katalog/page.tsx
│  │  ├─ katalog/[slug]/page.tsx
│  │  ├─ khazanah/page.tsx
│  │  ├─ putusan/page.tsx
│  │  ├─ panduan/page.tsx
│  │  └─ tentang/page.tsx
│  ├─ baca/[slug]/page.tsx         # Ruang baca (layout fokus)
│  ├─ dashboard/
│  │  ├─ layout.tsx                # Penjaga sesi + MemberShell
│  │  ├─ page.tsx
│  │  ├─ peminjaman/page.tsx
│  │  ├─ tersimpan/page.tsx
│  │  ├─ riwayat/page.tsx
│  │  └─ profil/page.tsx
│  ├─ daftar/page.tsx
│  ├─ lupa-kata-sandi/page.tsx
│  ├─ api/auth/login/route.ts
│  ├─ api/auth/logout/route.ts
│  ├─ globals.css                  # Token desain + utilitas (Tailwind v4)
│  ├─ layout.tsx
│  └─ not-found.tsx
├─ components/
│  ├─ site-header.tsx / site-footer.tsx / mobile-tab-bar.tsx
│  ├─ member-shell.tsx             # Sidebar, drawer, bottom nav anggota
│  ├─ catalog-browser.tsx          # Pencarian, filter, urutan, drawer
│  ├─ book-card.tsx / book-cover.tsx / book-actions.tsx / book-tabs.tsx
│  ├─ reader-view.tsx              # Kontrol baca, TOC, progres
│  ├─ decision-archive.tsx
│  ├─ loan-manager.tsx / saved-collection.tsx / history-table.tsx
│  ├─ profile-form.tsx / register-form.tsx / forgot-password-form.tsx
│  ├─ login-form.tsx / auth-shell.tsx / brand.tsx / logout-button.tsx
│  └─ status-badge.tsx
└─ lib/
   ├─ session.ts                   # Tanda tangan & verifikasi sesi
   ├─ library.ts                   # 12 buku, 10 kategori, 6 putusan
   ├─ reader.ts                    # 6 bab ruang baca
   └─ member.ts                    # Pinjaman, riwayat, tersimpan, aktivitas
```

## Perilaku autentikasi

1. Form memvalidasi Email/NBM dan kata sandi di klien.
2. `POST /api/auth/login` memeriksa kredensial demo di server.
3. Bila valid, server membuat token `payload.signature` (HMAC-SHA256) dan
   menyimpannya pada cookie `pdm_session` yang tidak dapat dibaca JavaScript.
4. Layout `/dashboard` memverifikasi token di server; tanpa sesi valid pengguna
   dialihkan ke `/?next=/dashboard`.
5. Logout menghapus cookie dan kembali ke halaman login.

Ini adalah **autentikasi demo**, bukan sistem produksi. Data katalog, putusan,
pinjaman, dan profil adalah data contoh di memori; aksi anggota (perpanjang,
kembalikan, simpan, ubah profil) hanya mengubah state demo di sisi klien dan tidak
disimpan ke basis data.

## Sebelum dipakai produksi

- Hubungkan kredensial ke basis data keanggotaan PDM atau SSO KTAM/NBM.
- Tambahkan rate limiting, audit log, dan kebijakan rotasi secret.
- Ganti lapisan data demo (`src/lib/*.ts`) dengan API/CMS dan basis data nyata.
- Tambahkan autentikasi untuk unduhan PDF putusan dan peminjaman.
- Tambahkan pengujian otomatis (unit untuk validasi/sesi, e2e untuk alur utama).
