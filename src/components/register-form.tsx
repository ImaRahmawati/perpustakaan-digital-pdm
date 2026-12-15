"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

type Errors = Partial<
  Record<"name" | "nbm" | "cabang" | "email" | "whatsapp" | "address" | "password" | "confirm" | "agree", string>
>;

const cabangOptions = [
  "Pimpinan Cabang Kota Yogyakarta",
  "Pimpinan Cabang Sleman",
  "Pimpinan Cabang Bantul",
  "Pimpinan Cabang Kulon Progo",
  "Pimpinan Cabang Gunungkidul",
  "Amal Usaha Muhammadiyah",
];

const steps = [
  { id: 1, label: "Identitas", icon: "badge" },
  { id: 2, label: "Kontak", icon: "contact_mail" },
  { id: 3, label: "Akun", icon: "lock" },
];

export function RegisterForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [form, setForm] = useState({
    name: "",
    nbm: "",
    cabang: cabangOptions[0],
    email: "",
    whatsapp: "",
    address: "",
    password: "",
    confirm: "",
    agree: false,
  });

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validateStep(current: number): boolean {
    const next: Errors = {};
    if (current === 1) {
      if (form.name.trim().length < 3) next.name = "Nama lengkap minimal 3 karakter.";
      if (!/^[A-Za-z0-9.-]{4,}$/.test(form.nbm.trim()))
        next.nbm = "NBM minimal 4 karakter sesuai KTAM Anda.";
    }
    if (current === 2) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
        next.email = "Format email belum sesuai.";
      if (form.whatsapp.replace(/\D/g, "").length < 9)
        next.whatsapp = "Nomor WhatsApp minimal 9 digit.";
      if (form.address.trim().length < 8)
        next.address = "Alamat minimal 8 karakter.";
    }
    if (current === 3) {
      if (form.password.length < 8)
        next.password = "Kata sandi minimal 8 karakter.";
      if (form.confirm !== form.password)
        next.confirm = "Konfirmasi kata sandi belum cocok.";
      if (!form.agree)
        next.agree = "Anda perlu menyetujui ketentuan layanan.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateStep(step)) return;
    if (step < 3) {
      setStep((value) => value + 1);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="animate-rise text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-primary-fixed bg-primary-subtle text-primary-container">
          <span aria-hidden className="material-symbols-outlined text-3xl">
            mark_email_read
          </span>
        </span>
        <h1 className="mt-5 text-headline-lg-mobile text-on-surface">Pengajuan diterima</h1>
        <p className="mt-2 text-body-md leading-relaxed text-on-surface-variant">
          Terima kasih, <span className="font-semibold text-on-surface">{form.name}</span>.
          Pengajuan keanggotaan Anda telah tercatat dengan nomor referensi{" "}
          <span className="font-semibold text-on-surface">REG-2026-0148</span>.
        </p>
        <div className="mt-5 rounded-xl border border-outline-variant bg-surface-container-low p-4 text-left">
          <p className="text-label-md uppercase tracking-[0.05em] text-primary">
            Langkah berikutnya
          </p>
          <ul className="mt-2 space-y-2 text-body-sm text-on-surface-variant">
            {[
              "Admin PDM memverifikasi NBM dan data cabang (2–3 hari kerja).",
              "Pemberitahuan aktivasi dikirim ke email dan WhatsApp terdaftar.",
              "Anda dapat masuk dan mulai meminjam setelah akun aktif.",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden className="material-symbols-outlined mt-0.5 text-base text-primary">
                  check
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <Link
          href="/"
          className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary-container text-label-lg text-on-primary transition-colors hover:bg-primary"
        >
          <span aria-hidden className="material-symbols-outlined text-lg">
            login
          </span>
          Kembali ke halaman masuk
        </Link>
        <Link
          href="/beranda"
          className="mt-3 inline-flex items-center gap-1 text-label-sm text-primary hover:text-primary-container"
        >
          Jelajahi beranda perpustakaan
          <span aria-hidden className="material-symbols-outlined text-sm">
            arrow_forward
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-rise">
      <div className="mb-6">
        <h1 className="text-headline-lg-mobile text-on-surface lg:text-headline-lg">
          Daftar keanggotaan
        </h1>
        <p className="mt-2 text-body-md text-on-surface-variant">
          Lengkapi tiga langkah berikut untuk mengajukan akses perpustakaan.
        </p>
      </div>

      <ol className="mb-5 grid grid-cols-3 gap-2">
        {steps.map((item) => {
          const active = step === item.id;
          const done = step > item.id;
          return (
            <li key={item.id}>
              <div
                className={[
                  "flex items-center gap-2 rounded-lg border px-2.5 py-2",
                  active
                    ? "border-primary-container bg-primary-subtle"
                    : done
                      ? "border-success/30 bg-success-container"
                      : "border-outline-variant bg-surface",
                ].join(" ")}
              >
                <span
                  className={[
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                    active
                      ? "bg-primary-container text-on-primary"
                      : done
                        ? "bg-success text-on-primary"
                        : "bg-surface-container text-on-surface-variant",
                  ].join(" ")}
                >
                  {done ? "✓" : item.id}
                </span>
                <span
                  className={[
                    "hidden truncate text-[11px] font-semibold sm:block",
                    active
                      ? "text-primary"
                      : done
                        ? "text-on-success-container"
                        : "text-on-surface-variant",
                  ].join(" ")}
                >
                  {item.label}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {step === 1 ? (
          <>
            <div>
              <label htmlFor="reg-name" className="mb-1.5 block text-label-lg text-on-surface">
                Nama lengkap
              </label>
              <input
                id="reg-name"
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="Sesuai kartu identitas"
                aria-invalid={Boolean(errors.name)}
                className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              />
              {errors.name ? <p className="mt-1 text-body-sm text-error">{errors.name}</p> : null}
            </div>
            <div>
              <label htmlFor="reg-nbm" className="mb-1.5 block text-label-lg text-on-surface">
                NBM (Nomor Baku Muhammadiyah)
              </label>
              <input
                id="reg-nbm"
                value={form.nbm}
                onChange={(event) => update("nbm", event.target.value)}
                placeholder="Masukkan NBM pada KTAM Anda"
                className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              />
              {errors.nbm ? <p className="mt-1 text-body-sm text-error">{errors.nbm}</p> : null}
            </div>
            <div>
              <label htmlFor="reg-cabang" className="mb-1.5 block text-label-lg text-on-surface">
                Pimpinan cabang / amal usaha
              </label>
              <select
                id="reg-cabang"
                value={form.cabang}
                onChange={(event) => update("cabang", event.target.value)}
                className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              >
                {cabangOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : null}

        {step === 2 ? (
          <>
            <div>
              <label htmlFor="reg-email" className="mb-1.5 block text-label-lg text-on-surface">
                Email
              </label>
              <input
                id="reg-email"
                type="email"
                value={form.email}
                onChange={(event) => update("email", event.target.value)}
                placeholder="nama@muhammadiyah.or.id"
                className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              />
              {errors.email ? <p className="mt-1 text-body-sm text-error">{errors.email}</p> : null}
            </div>
            <div>
              <label htmlFor="reg-wa" className="mb-1.5 block text-label-lg text-on-surface">
                Nomor WhatsApp
              </label>
              <input
                id="reg-wa"
                type="tel"
                value={form.whatsapp}
                onChange={(event) => update("whatsapp", event.target.value)}
                placeholder="0812 3456 7890"
                className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              />
              {errors.whatsapp ? (
                <p className="mt-1 text-body-sm text-error">{errors.whatsapp}</p>
              ) : null}
            </div>
            <div>
              <label htmlFor="reg-address" className="mb-1.5 block text-label-lg text-on-surface">
                Alamat domisili
              </label>
              <textarea
                id="reg-address"
                rows={2}
                value={form.address}
                onChange={(event) => update("address", event.target.value)}
                placeholder="Kota/kabupaten, kecamatan"
                className="w-full resize-y rounded-lg border border-outline-variant px-3 py-2 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              />
              {errors.address ? (
                <p className="mt-1 text-body-sm text-error">{errors.address}</p>
              ) : null}
            </div>
          </>
        ) : null}

        {step === 3 ? (
          <>
            <div>
              <label htmlFor="reg-password" className="mb-1.5 block text-label-lg text-on-surface">
                Kata sandi
              </label>
              <input
                id="reg-password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(event) => update("password", event.target.value)}
                placeholder="Minimal 8 karakter"
                className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              />
              {errors.password ? (
                <p className="mt-1 text-body-sm text-error">{errors.password}</p>
              ) : null}
            </div>
            <div>
              <label htmlFor="reg-confirm" className="mb-1.5 block text-label-lg text-on-surface">
                Ulangi kata sandi
              </label>
              <input
                id="reg-confirm"
                type={showPassword ? "text" : "password"}
                value={form.confirm}
                onChange={(event) => update("confirm", event.target.value)}
                placeholder="Masukkan kembali kata sandi"
                className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              />
              {errors.confirm ? (
                <p className="mt-1 text-body-sm text-error">{errors.confirm}</p>
              ) : null}
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-body-sm text-on-surface-variant">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(event) => setShowPassword(event.target.checked)}
                className="h-4 w-4 rounded border-outline-variant accent-primary-container"
              />
              Tampilkan kata sandi
            </label>
            <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-outline-variant bg-surface-container-low p-3">
              <input
                type="checkbox"
                checked={form.agree}
                onChange={(event) => update("agree", event.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-outline-variant accent-primary-container"
              />
              <span className="text-body-sm leading-relaxed text-on-surface-variant">
                Saya menyetujui{" "}
                <Link href="/panduan#keanggotaan" className="text-primary hover:text-primary-container">
                  ketentuan layanan
                </Link>{" "}
                dan{" "}
                <Link href="/panduan#privasi" className="text-primary hover:text-primary-container">
                  kebijakan privasi
                </Link>{" "}
                Perpustakaan Digital PDM.
              </span>
            </label>
            {errors.agree ? <p className="text-body-sm text-error">{errors.agree}</p> : null}
          </>
        ) : null}

        <div className="flex gap-2 pt-1">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((value) => value - 1)}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-outline-variant text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">
                arrow_back
              </span>
              Kembali
            </button>
          ) : null}
          <button
            type="submit"
            className="inline-flex h-11 flex-[1.4] items-center justify-center gap-2 rounded-lg bg-primary-container text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary"
          >
            {step < 3 ? "Lanjutkan" : "Kirim pengajuan"}
            <span aria-hidden className="material-symbols-outlined text-lg">
              {step < 3 ? "arrow_forward" : "send"}
            </span>
          </button>
        </div>
      </form>

      <p className="mt-5 text-center text-body-sm text-on-surface-variant">
        Sudah memiliki akun?{" "}
        <Link href="/" className="text-label-lg text-primary hover:text-primary-container">
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}
