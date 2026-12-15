"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export function ForgotPasswordForm() {
  const [identity, setIdentity] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = identity.trim();
    if (!value) {
      setError("Masukkan email atau NBM terlebih dahulu.");
      return;
    }
    if (value.includes("@") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Format email belum sesuai.");
      return;
    }
    if (!value.includes("@") && !/^[A-Za-z0-9.-]{4,}$/.test(value)) {
      setError("NBM minimal 4 karakter sesuai kartu keanggotaan.");
      return;
    }
    setError(null);
    setSent(true);
  }

  if (sent) {
    return (
      <div className="animate-rise">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary-fixed bg-primary-subtle text-primary-container">
          <span aria-hidden className="material-symbols-outlined text-2xl">
            mark_email_read
          </span>
        </span>
        <h1 className="mt-5 text-headline-lg-mobile text-on-surface lg:text-headline-lg">
          Periksa kotak masuk Anda
        </h1>
        <p className="mt-2 text-body-md leading-relaxed text-on-surface-variant">
          Jika <span className="font-semibold text-on-surface">{identity}</span>{" "}
          terdaftar, kami telah mengirim petunjuk pemulihan. Tautan berlaku
          selama 30 menit.
        </p>

        <div className="mt-5 rounded-lg border border-outline-variant bg-surface-container-low p-4">
          <p className="text-label-md uppercase tracking-[0.05em] text-primary">
            Tidak menerima email?
          </p>
          <ul className="mt-2 space-y-2 text-body-sm text-on-surface-variant">
            <li className="flex gap-2">
              <span aria-hidden className="material-symbols-outlined mt-0.5 text-base text-outline">
                schedule
              </span>
              Tunggu 1–2 menit, lalu periksa folder spam atau promosi.
            </li>
            <li className="flex gap-2">
              <span aria-hidden className="material-symbols-outlined mt-0.5 text-base text-outline">
                verified_user
              </span>
              Pastikan email atau NBM sesuai data keanggotaan.
            </li>
            <li className="flex gap-2">
              <span aria-hidden className="material-symbols-outlined mt-0.5 text-base text-outline">
                support_agent
              </span>
              Hubungi admin perpustakaan jika masih terkendala.
            </li>
          </ul>
        </div>

        <div className="mt-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setIdentity("");
            }}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-outline-variant text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low"
          >
            <span aria-hidden className="material-symbols-outlined text-lg">
              refresh
            </span>
            Coba identitas lain
          </button>
          <Link
            href="/"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary-container text-label-lg text-on-primary transition-colors hover:bg-primary"
          >
            <span aria-hidden className="material-symbols-outlined text-lg">
              login
            </span>
            Kembali ke halaman masuk
          </Link>
        </div>

        <p className="mt-5 text-center text-body-sm text-on-surface-variant">
          Belum memiliki akun?{" "}
          <Link href="/daftar" className="text-label-lg text-primary hover:text-primary-container">
            Daftar keanggotaan
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="animate-rise">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary-fixed bg-primary-subtle text-primary-container">
        <span aria-hidden className="material-symbols-outlined text-2xl">
          lock_reset
        </span>
      </span>

      <h1 className="mt-5 text-headline-lg-mobile text-on-surface lg:text-headline-lg">
        Pulihkan akses akun
      </h1>
      <p className="mt-2 text-body-md leading-relaxed text-on-surface-variant">
        Masukkan email atau NBM yang terdaftar. Kami akan mengirimkan petunjuk
        pemulihan kata sandi.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="forgot-identity" className="mb-1.5 block text-label-lg text-on-surface">
            Email atau NBM
          </label>
          <div className="relative">
            <span
              aria-hidden
              className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-outline"
            >
              badge
            </span>
            <input
              id="forgot-identity"
              value={identity}
              onChange={(event) => {
                setIdentity(event.target.value);
                setError(null);
              }}
              placeholder="Masukkan email atau NBM Anda"
              aria-invalid={Boolean(error)}
              className={[
                "h-11 w-full rounded-lg border bg-surface-container-lowest pl-11 pr-3 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-1",
                error
                  ? "border-error focus:border-error focus:ring-error"
                  : "border-outline-variant focus:border-primary-container focus:ring-primary-container",
              ].join(" ")}
            />
          </div>
          {error ? (
            <p className="mt-1.5 flex items-center gap-1 text-body-sm text-error">
              <span aria-hidden className="material-symbols-outlined text-sm">
                error
              </span>
              {error}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary-container text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary"
        >
          <span aria-hidden className="material-symbols-outlined text-lg">
            send
          </span>
          Kirim petunjuk pemulihan
        </button>
      </form>

      <div className="mt-5 rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3">
        <p className="text-body-sm leading-relaxed text-on-surface-variant">
          <span className="font-semibold text-on-surface">Catatan keamanan:</span>{" "}
          pemulihan mandiri melalui email akan aktif setelah modul keanggotaan
          terhubung ke basis data PDM. Untuk saat ini, admin dapat membantu
          melalui kanal resmi.
        </p>
      </div>

      <p className="mt-5 text-center text-body-sm text-on-surface-variant">
        Ingat kata sandi?{" "}
        <Link href="/" className="text-label-lg text-primary hover:text-primary-container">
          Kembali masuk
        </Link>
      </p>
      <p className="mt-2 text-center text-body-sm text-on-surface-variant">
        Belum memiliki akun?{" "}
        <Link href="/daftar" className="text-label-lg text-primary hover:text-primary-container">
          Daftar keanggotaan
        </Link>
      </p>
    </div>
  );
}
