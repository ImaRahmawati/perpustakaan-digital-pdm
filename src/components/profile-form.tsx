"use client";

import { useState, type FormEvent } from "react";

type ProfileFormProps = {
  user: {
    name: string;
    nbm: string;
    email: string;
    role: string;
  };
};

const cabangOptions = [
  "Pimpinan Cabang Kota Yogyakarta",
  "Pimpinan Cabang Sleman",
  "Pimpinan Cabang Bantul",
  "Pimpinan Cabang Kulon Progo",
  "Pimpinan Cabang Gunungkidul",
  "Amal Usaha Muhammadiyah",
];

export function ProfileForm({ user }: ProfileFormProps) {
  const [profile, setProfile] = useState({
    name: user.name,
    nbm: user.nbm,
    email: user.email,
    whatsapp: "0812 3456 7890",
    cabang: cabangOptions[0],
    address: "Jl. K.H. Ahmad Dahlan No. 12, Yogyakarta",
    bio: "",
  });
  const [profileNotice, setProfileNotice] = useState<string | null>(null);
  const [password, setPassword] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [passwordNotice, setPasswordNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [notifications, setNotifications] = useState({
    dueDate: true,
    newArrival: true,
    newsletter: false,
  });
  const [notificationNotice, setNotificationNotice] = useState<string | null>(null);

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfileNotice(
      "Data profil tersimpan pada tampilan demo. Integrasi basis data anggota akan menggantikan penyimpanan sementara ini.",
    );
  }

  function savePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.next.length < 8) {
      setPasswordNotice({
        type: "error",
        text: "Kata sandi baru minimal 8 karakter.",
      });
      return;
    }
    if (password.next !== password.confirm) {
      setPasswordNotice({
        type: "error",
        text: "Konfirmasi kata sandi belum cocok.",
      });
      return;
    }
    setPasswordNotice({
      type: "success",
      text: "Kata sandi demo diperbarui. Pada implementasi produksi, perubahan akan diverifikasi melalui email.",
    });
    setPassword({ current: "", next: "", confirm: "" });
  }

  function toggleNotification(key: keyof typeof notifications) {
    setNotifications((current) => ({ ...current, [key]: !current[key] }));
    setNotificationNotice("Preferensi notifikasi diperbarui (demo).");
  }

  return (
    <div className="space-y-5">
      <form
        onSubmit={saveProfile}
        className="rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1"
      >
        <div className="border-b border-outline-variant/70 px-4 py-3.5 sm:px-5">
          <h2 className="text-label-lg text-on-surface">Data anggota</h2>
          <p className="text-body-sm text-on-surface-variant">
            Digunakan untuk verifikasi dan layanan perpustakaan.
          </p>
        </div>

        {profileNotice ? (
          <div
            role="status"
            className="animate-fade mx-4 mt-4 flex items-start gap-2.5 rounded-lg border border-primary-fixed bg-primary-subtle px-3.5 py-2.5 text-body-sm text-on-secondary-container sm:mx-5"
          >
            <span aria-hidden className="material-symbols-outlined mt-px text-base">
              check_circle
            </span>
            {profileNotice}
          </div>
        ) : null}

        <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
          <div>
            <label htmlFor="profile-name" className="mb-1.5 block text-label-sm text-on-surface">
              Nama lengkap
            </label>
            <input
              id="profile-name"
              value={profile.name}
              onChange={(event) =>
                setProfile((current) => ({ ...current, name: event.target.value }))
              }
              className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              required
            />
          </div>
          <div>
            <label htmlFor="profile-nbm" className="mb-1.5 block text-label-sm text-on-surface">
              NBM
            </label>
            <div className="relative">
              <input
                id="profile-nbm"
                value={profile.nbm}
                readOnly
                className="h-10 w-full rounded-lg border border-outline-variant bg-surface-container-low px-3 pr-9 text-body-sm text-on-surface-variant"
              />
              <span
                aria-hidden
                className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-lg text-success"
              >
                verified
              </span>
            </div>
          </div>
          <div>
            <label htmlFor="profile-email" className="mb-1.5 block text-label-sm text-on-surface">
              Email
            </label>
            <input
              id="profile-email"
              type="email"
              value={profile.email}
              onChange={(event) =>
                setProfile((current) => ({ ...current, email: event.target.value }))
              }
              className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              required
            />
          </div>
          <div>
            <label htmlFor="profile-wa" className="mb-1.5 block text-label-sm text-on-surface">
              WhatsApp
            </label>
            <input
              id="profile-wa"
              type="tel"
              value={profile.whatsapp}
              onChange={(event) =>
                setProfile((current) => ({ ...current, whatsapp: event.target.value }))
              }
              className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="profile-cabang" className="mb-1.5 block text-label-sm text-on-surface">
              Pimpinan cabang / amal usaha
            </label>
            <select
              id="profile-cabang"
              value={profile.cabang}
              onChange={(event) =>
                setProfile((current) => ({ ...current, cabang: event.target.value }))
              }
              className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
            >
              {cabangOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="profile-address" className="mb-1.5 block text-label-sm text-on-surface">
              Alamat
            </label>
            <input
              id="profile-address"
              value={profile.address}
              onChange={(event) =>
                setProfile((current) => ({ ...current, address: event.target.value }))
              }
              className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="profile-bio" className="mb-1.5 block text-label-sm text-on-surface">
              Minat bacaan <span className="font-normal text-outline">(opsional)</span>
            </label>
            <textarea
              id="profile-bio"
              rows={3}
              value={profile.bio}
              onChange={(event) =>
                setProfile((current) => ({ ...current, bio: event.target.value }))
              }
              placeholder="Contoh: tafsir, sejarah Muhammadiyah, fikih muamalah…"
              className="w-full resize-y rounded-lg border border-outline-variant px-3 py-2 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-outline-variant/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-[11px] text-outline">
            Terakhir diperbarui: 8 November 2026
          </p>
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary transition-colors hover:bg-primary"
          >
            <span aria-hidden className="material-symbols-outlined text-lg">
              save
            </span>
            Simpan perubahan
          </button>
        </div>
      </form>

      <div className="grid gap-5 lg:grid-cols-2">
        <form
          onSubmit={savePassword}
          className="rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1"
        >
          <div className="border-b border-outline-variant/70 px-4 py-3.5">
            <h2 className="text-label-lg text-on-surface">Keamanan akun</h2>
            <p className="text-body-sm text-on-surface-variant">
              Gunakan kata sandi yang kuat dan unik.
            </p>
          </div>

          {passwordNotice ? (
            <p
              role={passwordNotice.type === "error" ? "alert" : "status"}
              className={[
                "mx-4 mt-4 rounded-lg border px-3.5 py-2.5 text-body-sm leading-snug",
                passwordNotice.type === "error"
                  ? "border-error/20 bg-error-container text-on-error-container"
                  : "border-primary-fixed bg-primary-subtle text-on-secondary-container",
              ].join(" ")}
            >
              {passwordNotice.text}
            </p>
          ) : null}

          <div className="space-y-3 p-4">
            <div>
              <label htmlFor="current-password" className="mb-1.5 block text-label-sm text-on-surface">
                Kata sandi saat ini
              </label>
              <input
                id="current-password"
                type={showPassword ? "text" : "password"}
                value={password.current}
                onChange={(event) =>
                  setPassword((current) => ({ ...current, current: event.target.value }))
                }
                className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              />
            </div>
            <div>
              <label htmlFor="new-password" className="mb-1.5 block text-label-sm text-on-surface">
                Kata sandi baru
              </label>
              <input
                id="new-password"
                type={showPassword ? "text" : "password"}
                value={password.next}
                onChange={(event) =>
                  setPassword((current) => ({ ...current, next: event.target.value }))
                }
                className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              />
            </div>
            <div>
              <label htmlFor="confirm-password" className="mb-1.5 block text-label-sm text-on-surface">
                Ulangi kata sandi baru
              </label>
              <input
                id="confirm-password"
                type={showPassword ? "text" : "password"}
                value={password.confirm}
                onChange={(event) =>
                  setPassword((current) => ({ ...current, confirm: event.target.value }))
                }
                className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
              />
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
            <button
              type="submit"
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-primary-container text-label-lg text-primary transition-colors hover:bg-primary-subtle"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">
                lock_reset
              </span>
              Perbarui kata sandi
            </button>
          </div>
        </form>

        <div className="rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1">
          <div className="border-b border-outline-variant/70 px-4 py-3.5">
            <h2 className="text-label-lg text-on-surface">Notifikasi</h2>
            <p className="text-body-sm text-on-surface-variant">
              Pilih pemberitahuan yang ingin Anda terima.
            </p>
          </div>

          {notificationNotice ? (
            <p
              role="status"
              className="mx-4 mt-4 rounded-lg border border-primary-fixed bg-primary-subtle px-3.5 py-2.5 text-body-sm text-on-secondary-container"
            >
              {notificationNotice}
            </p>
          ) : null}

          <div className="divide-y divide-outline-variant/60">
            {[
              {
                key: "dueDate" as const,
                title: "Pengingat jatuh tempo",
                description: "Email dan WhatsApp 3 hari sebelum tenggat.",
                icon: "schedule",
              },
              {
                key: "newArrival" as const,
                title: "Koleksi baru",
                description: "Pemberitahuan bulanan koleksi terbaru.",
                icon: "new_releases",
              },
              {
                key: "newsletter" as const,
                title: "Buletin literasi",
                description: "Ringkasan kajian dan agenda perpustakaan.",
                icon: "mark_email_unread",
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex cursor-pointer items-start gap-3 px-4 py-3.5 transition-colors hover:bg-surface"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-container text-primary">
                  <span aria-hidden className="material-symbols-outlined text-lg">
                    {item.icon}
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-label-md text-on-surface">{item.title}</span>
                  <span className="mt-0.5 block text-body-sm text-on-surface-variant">
                    {item.description}
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={() => toggleNotification(item.key)}
                  className="mt-1 h-4 w-4 rounded border-outline-variant accent-primary-container"
                />
              </label>
            ))}
          </div>
          <div className="border-t border-outline-variant/70 px-4 py-3">
            <p className="text-[11px] leading-relaxed text-outline">
              Preferensi ini tersimpan pada tampilan demo dan akan terhubung ke
              layanan notifikasi pada tahap produksi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
