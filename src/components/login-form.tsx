"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";

type LoginFormProps = {
  redirectTo?: string;
};

type FieldErrors = {
  identity?: string;
  password?: string;
};

type FormMessage = {
  type: "error" | "info";
  text: string;
};

const inputBase =
  "h-11 w-full rounded-lg border bg-surface-container-lowest pl-11 text-body-md text-on-surface placeholder:text-outline transition-colors focus:outline-none focus:ring-1";

function inputState(hasError: boolean) {
  return hasError
    ? "border-error focus:border-error focus:ring-error"
    : "border-outline-variant focus:border-primary-container focus:ring-primary-container";
}

function validate(identity: string, password: string): FieldErrors {
  const errors: FieldErrors = {};
  const trimmedIdentity = identity.trim();

  if (!trimmedIdentity) {
    errors.identity = "Email atau NBM wajib diisi.";
  } else if (trimmedIdentity.includes("@")) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedIdentity)) {
      errors.identity = "Format email belum sesuai. Contoh: nama@muhammadiyah.or.id";
    }
  } else if (!/^[A-Za-z0-9.-]{4,}$/.test(trimmedIdentity)) {
    errors.identity = "NBM minimal 4 karakter sesuai kartu keanggotaan Anda.";
  }

  if (!password) {
    errors.password = "Kata sandi wajib diisi.";
  } else if (password.length < 8) {
    errors.password = "Kata sandi minimal 8 karakter.";
  }

  return errors;
}

export function LoginForm({ redirectTo = "/dashboard" }: LoginFormProps) {
  const router = useRouter();
  const identityId = useId();
  const passwordId = useId();
  const rememberId = useId();
  const identityErrorId = `${identityId}-error`;
  const passwordErrorId = `${passwordId}-error`;
  const formMessageId = `${identityId}-form-message`;

  const identityRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formMessage, setFormMessage] = useState<FormMessage | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateIdentity(value: string) {
    setIdentity(value);
    if (errors.identity) {
      setErrors((current) => ({ ...current, identity: undefined }));
    }
  }

  function updatePassword(value: string) {
    setPassword(value);
    if (errors.password) {
      setErrors((current) => ({ ...current, password: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate(identity, password);
    setErrors(nextErrors);
    setFormMessage(null);

    if (nextErrors.identity) {
      identityRef.current?.focus();
      return;
    }
    if (nextErrors.password) {
      passwordRef.current?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identity: identity.trim(),
          password,
          remember,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { message?: string; redirectTo?: string }
        | null;

      if (!response.ok) {
        setFormMessage({
          type: "error",
          text:
            data?.message ??
            "Autentikasi gagal. Silakan periksa kembali data Anda.",
        });
        setIsSubmitting(false);
        return;
      }

      const targetRoute =
        redirectTo === "/dashboard" && data?.redirectTo
          ? data.redirectTo
          : redirectTo;
      router.replace(targetRoute);
      router.refresh();
    } catch {
      setFormMessage({
        type: "error",
        text: "Tidak dapat terhubung ke server. Periksa koneksi Anda lalu coba lagi.",
      });
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-5"
        aria-describedby={
          formMessage?.type === "error" ? formMessageId : undefined
        }
      >
        {formMessage?.type === "error" ? (
          <div
            id={formMessageId}
            role="alert"
            className="animate-fade flex items-start gap-2.5 rounded-lg border border-error/20 bg-error-container px-3.5 py-3 text-on-error-container"
          >
            <span
              aria-hidden
              className="material-symbols-outlined mt-px text-lg"
            >
              error
            </span>
            <p className="text-body-sm leading-snug">{formMessage.text}</p>
          </div>
        ) : null}

        <div>
          <label
            className="mb-2 block text-label-lg text-on-surface"
            htmlFor={identityId}
          >
            Email atau NBM (Nomor Baku Muhammadiyah)
          </label>
          <div className="relative">
            <span
              aria-hidden
              className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-outline"
            >
              badge
            </span>
            <input
              ref={identityRef}
              id={identityId}
              name="identity"
              type="text"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="Masukkan email resmi atau NBM Anda"
              value={identity}
              onChange={(event) => updateIdentity(event.target.value)}
              className={`${inputBase} pr-4 ${inputState(Boolean(errors.identity))}`}
              aria-invalid={Boolean(errors.identity)}
              aria-describedby={
                errors.identity ? identityErrorId : undefined
              }
              required
            />
          </div>
          {errors.identity ? (
            <p
              id={identityErrorId}
              className="mt-1.5 flex items-center gap-1 text-body-sm text-error"
            >
              <span aria-hidden className="material-symbols-outlined text-sm">
                error
              </span>
              {errors.identity}
            </p>
          ) : null}
        </div>

        <div>
          <label
            className="mb-2 block text-label-lg text-on-surface"
            htmlFor={passwordId}
          >
            Kata Sandi
          </label>
          <div className="relative">
            <span
              aria-hidden
              className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-outline"
            >
              lock
            </span>
            <input
              ref={passwordRef}
              id={passwordId}
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Masukkan kata sandi Anda"
              value={password}
              onChange={(event) => updatePassword(event.target.value)}
              className={`${inputBase} pr-11 ${inputState(Boolean(errors.password))}`}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? passwordErrorId : undefined
              }
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-outline transition-colors hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary-container"
              aria-label={
                showPassword
                  ? "Sembunyikan kata sandi"
                  : "Tampilkan kata sandi"
              }
              aria-pressed={showPassword}
            >
              <span
                aria-hidden
                className="material-symbols-outlined block text-xl"
              >
                {showPassword ? "visibility_off" : "visibility"}
              </span>
            </button>
          </div>
          {errors.password ? (
            <p
              id={passwordErrorId}
              className="mt-1.5 flex items-center gap-1 text-body-sm text-error"
            >
              <span aria-hidden className="material-symbols-outlined text-sm">
                error
              </span>
              {errors.password}
            </p>
          ) : null}
        </div>

        <div className="flex items-center justify-between pt-1">
          <label
            htmlFor={rememberId}
            className="inline-flex cursor-pointer select-none items-center gap-2.5"
          >
            <input
              id={rememberId}
              name="remember"
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="h-4 w-4 rounded border-outline-variant accent-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
            />
            <span className="text-body-sm text-on-surface-variant">
              Ingat saya
            </span>
          </label>
          <Link
            href="/lupa-kata-sandi"
            className="text-label-lg text-primary transition-colors hover:text-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
          >
            Lupa kata sandi?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary-container text-label-lg text-on-primary shadow-sm transition-colors duration-200 hover:bg-primary active:bg-primary-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-80"
        >
          {isSubmitting ? (
            <>
              <span
                aria-hidden
                className="h-4 w-4 animate-spin rounded-full border-2 border-on-primary/30 border-t-on-primary"
              />
              <span>Memverifikasi...</span>
            </>
          ) : (
            <>
              <span>Masuk ke Perpustakaan</span>
              <span
                aria-hidden
                className="material-symbols-outlined text-lg"
              >
                login
              </span>
            </>
          )}
        </button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center" aria-hidden>
          <div className="w-full border-t border-outline-variant/70" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-surface-container-lowest px-3 text-body-sm text-outline">
            atau
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() =>
          setFormMessage({
            type: "info",
            text: "Integrasi SSO KTAM/NBM akan tersedia pada tahap berikutnya. Untuk saat ini, silakan masuk menggunakan Email atau NBM.",
          })
        }
        className="flex h-11 w-full items-center justify-center gap-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-label-lg text-primary transition-colors duration-200 hover:border-primary-container hover:bg-primary-fixed/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
      >
        <span aria-hidden className="material-symbols-outlined text-xl">
          verified_user
        </span>
        <span>Masuk dengan SSO KTAM / NBM</span>
      </button>

      {formMessage?.type === "info" ? (
        <p
          role="status"
          className="animate-fade mt-3 rounded-lg border border-primary-fixed bg-primary-subtle px-3.5 py-2.5 text-body-sm leading-snug text-on-secondary-container"
        >
          {formMessage.text}
        </p>
      ) : null}

      <p className="mt-7 text-center text-body-sm text-on-surface-variant">
        Belum memiliki akses anggota?
        <Link
          href="/daftar"
          className="ml-1 text-label-lg text-primary transition-colors hover:text-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
        >
          Daftar Keanggotaan Baru
        </Link>
      </p>
    </>
  );
}
