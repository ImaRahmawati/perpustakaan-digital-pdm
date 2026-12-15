"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { AdminNotice } from "@/components/admin/admin-notice";
import {
  useAdminStore,
  type BranchFormValues,
} from "@/components/admin-store";
import {
  PICKUP_METHODS,
  RETURN_METHODS,
  type LibraryBranch,
} from "@/lib/library-ops";

function emptyBranchForm(): BranchFormValues {
  return {
    code: "",
    name: "",
    daerah: "",
    type: "Taman Baca Cabang (PCM)",
    address: "",
    serviceHours: "Senin–Jumat, 08.30–15.30 WIB",
    picName: "",
    phone: "",
    hasBookDrop: false,
    active: true,
  };
}

function branchToForm(branch: LibraryBranch): BranchFormValues {
  return {
    code: branch.code,
    name: branch.name,
    daerah: branch.daerah,
    type: branch.type,
    address: branch.address,
    serviceHours: branch.serviceHours,
    picName: branch.picName,
    phone: branch.phone,
    hasBookDrop: branch.hasBookDrop,
    active: branch.active,
  };
}

export function LocationManager() {
  const { branches, catalog, loans, addBranch, updateBranch } = useAdminStore();
  const [notice, setNotice] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<LibraryBranch | null>(
    null,
  );
  const [form, setForm] = useState<BranchFormValues>(emptyBranchForm);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!modalOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setModalOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  function openAdd() {
    setEditingBranch(null);
    setForm(emptyBranchForm());
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(branch: LibraryBranch) {
    setEditingBranch(branch);
    setForm(branchToForm(branch));
    setFormError(null);
    setModalOpen(true);
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanCode = form.code.trim().toUpperCase();
    const cleanName = form.name.trim();
    const cleanAddress = form.address.trim();

    if (!cleanCode || !cleanName || !cleanAddress) {
      setFormError("Kode lokasi, nama perpustakaan, dan alamat wajib diisi.");
      return;
    }

    const payload: BranchFormValues = {
      ...form,
      code: cleanCode,
      name: cleanName,
      daerah: form.daerah.trim() || cleanName,
      address: cleanAddress,
      picName: form.picName.trim() || "Petugas PDM",
      phone: form.phone.trim() || "-",
    };

    if (editingBranch) {
      updateBranch(editingBranch.id, payload);
      setNotice(`Lokasi "${payload.name}" (${payload.code}) diperbarui.`);
    } else {
      addBranch(payload);
      setNotice(`Lokasi layanan baru "${payload.name}" ditambahkan.`);
    }
    setModalOpen(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-body-sm text-outline"
          >
            <Link href="/admin" className="hover:text-primary">
              Dashboard Admin
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <span className="text-on-surface-variant">
              Lokasi &amp; Layanan Daerah
            </span>
          </nav>
          <h2 className="mt-2 text-headline-sm text-on-surface">
            Master Lokasi Perpustakaan Daerah &amp; Jalur Sirkulasi
          </h2>
          <p className="mt-0.5 text-body-sm text-on-surface-variant">
            Atur titik penempatan buku fisik di lingkungan PDM/PCM serta standar
            pengambilan, pengembalian, dan bukti transaksi.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary"
        >
          <span aria-hidden className="material-symbols-outlined text-lg">
            add_location_alt
          </span>
          Tambah Lokasi Layanan
        </button>
      </div>

      <AdminNotice message={notice} onDismiss={() => setNotice(null)} />

      <div className="grid gap-4 md:grid-cols-2">
        {branches.map((branch) => {
          const itemCount = catalog.filter(
            (item) => item.branchCode === branch.code,
          ).length;
          const activeLoans = loans.filter(
            (loan) =>
              loan.branchCode === branch.code &&
              (loan.status === "Menunggu Persetujuan" ||
                loan.status === "Dipinjam" ||
                loan.status === "Terlambat"),
          ).length;

          return (
            <article
              key={branch.id}
              className="flex flex-col justify-between rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-primary-subtle px-2 py-0.5 font-mono text-label-sm font-semibold text-primary">
                      {branch.code}
                    </span>
                    <span className="rounded-full bg-surface-container px-2.5 py-0.5 text-[11px] font-semibold text-on-surface-variant">
                      {branch.type}
                    </span>
                  </div>
                  <span
                    className={[
                      "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                      branch.active
                        ? "bg-success-container text-on-success-container"
                        : "bg-surface-container text-outline",
                    ].join(" ")}
                  >
                    {branch.active ? "Aktif" : "Nonaktif"}
                  </span>
                </div>

                <h3 className="mt-3 text-label-lg text-on-surface">
                  {branch.name}
                </h3>
                <p className="mt-1 text-body-sm text-on-surface-variant">
                  {branch.address}
                </p>

                <dl className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-outline-variant/70 bg-surface p-3 text-body-sm">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.06em] text-outline">
                      Jam Layanan
                    </dt>
                    <dd className="mt-0.5 font-medium text-on-surface">
                      {branch.serviceHours}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.06em] text-outline">
                      Penanggung Jawab
                    </dt>
                    <dd className="mt-0.5 font-medium text-on-surface">
                      {branch.picName} ({branch.phone})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.06em] text-outline">
                      Koleksi &amp; Sirkulasi
                    </dt>
                    <dd className="mt-0.5 font-medium text-on-surface">
                      {itemCount} judul · {activeLoans} transaksi aktif
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.06em] text-outline">
                      Kotak Pengembalian
                    </dt>
                    <dd className="mt-0.5 font-medium text-on-surface">
                      {branch.hasBookDrop
                        ? "Book Drop 24 Jam Tersedia"
                        : "Meja Layanan Reguler"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 flex items-center justify-end gap-2 border-t border-outline-variant/60 pt-3">
                <button
                  type="button"
                  onClick={() => openEdit(branch)}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant px-3 text-label-sm text-primary transition-colors hover:border-primary-container hover:bg-primary-subtle"
                >
                  <span
                    aria-hidden
                    className="material-symbols-outlined text-base"
                  >
                    edit
                  </span>
                  Sunting Lokasi
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1">
          <h3 className="text-label-lg text-on-surface">
            Jalur Pengambilan Buku Fisik yang Didukung
          </h3>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Anggota memilih salah satu jalur saat mengajukan peminjaman di
            katalog.
          </p>
          <ul className="mt-4 space-y-3">
            {PICKUP_METHODS.map((method) => (
              <li
                key={method.value}
                className="flex items-start gap-3 rounded-lg border border-outline-variant/70 bg-surface p-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary">
                  <span
                    aria-hidden
                    className="material-symbols-outlined text-lg"
                  >
                    {method.icon}
                  </span>
                </span>
                <div>
                  <p className="text-label-md text-on-surface">
                    {method.label}
                  </p>
                  <p className="mt-0.5 text-body-sm text-on-surface-variant">
                    {method.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1">
          <h3 className="text-label-lg text-on-surface">
            Jalur Pengembalian &amp; Standar Bukti Transaksi
          </h3>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Setiap serah terima wajib mencocokkan Kode Bukti (
            <span className="font-mono">BKT-PDM-...</span>) dan PIN 6 digit.
          </p>
          <ul className="mt-4 space-y-3">
            {RETURN_METHODS.map((method) => (
              <li
                key={method.value}
                className="flex items-start gap-3 rounded-lg border border-outline-variant/70 bg-surface p-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-warning-container text-on-warning-container">
                  <span
                    aria-hidden
                    className="material-symbols-outlined text-lg"
                  >
                    {method.icon}
                  </span>
                </span>
                <div>
                  <p className="text-label-md text-on-surface">
                    {method.label}
                  </p>
                  <p className="mt-0.5 text-body-sm text-on-surface-variant">
                    {method.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="branch-modal-title"
        >
          <button
            type="button"
            aria-label="Tutup dialog"
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 bg-on-surface/45 backdrop-blur-sm"
          />
          <div className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-3 sm:p-6">
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant/70 pb-4">
              <div>
                <p className="text-label-sm uppercase tracking-[0.08em] text-primary">
                  Master Lokasi Daerah
                </p>
                <h3
                  id="branch-modal-title"
                  className="mt-0.5 text-headline-sm text-on-surface"
                >
                  {editingBranch
                    ? `Sunting ${editingBranch.name}`
                    : "Tambah Lokasi Perpustakaan Daerah"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Tutup form"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span aria-hidden className="material-symbols-outlined text-xl">
                  close
                </span>
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-3.5">
              {formError ? (
                <div
                  role="alert"
                  className="rounded-lg border border-error/20 bg-error-container px-3.5 py-2.5 text-body-sm text-on-error-container"
                >
                  {formError}
                </div>
              ) : null}

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="loc-code"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Kode Lokasi
                  </label>
                  <input
                    id="loc-code"
                    required
                    value={form.code}
                    onChange={(event) =>
                      setForm((c) => ({ ...c, code: event.target.value }))
                    }
                    placeholder="PCM-ML-05"
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="loc-type"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Jenis Unit
                  </label>
                  <select
                    id="loc-type"
                    value={form.type}
                    onChange={(event) =>
                      setForm((c) => ({
                        ...c,
                        type: event.target.value as LibraryBranch["type"],
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-body-sm"
                  >
                    <option value="Perpustakaan Pusat PDM">
                      Perpustakaan Pusat PDM
                    </option>
                    <option value="Taman Baca Cabang (PCM)">
                      Taman Baca Cabang (PCM)
                    </option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="loc-name"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Nama Lokasi Perpustakaan
                  </label>
                  <input
                    id="loc-name"
                    required
                    value={form.name}
                    onChange={(event) =>
                      setForm((c) => ({ ...c, name: event.target.value }))
                    }
                    placeholder="Taman Baca PCM Mergangsan"
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="loc-address"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Alamat Lengkap
                  </label>
                  <input
                    id="loc-address"
                    required
                    value={form.address}
                    onChange={(event) =>
                      setForm((c) => ({ ...c, address: event.target.value }))
                    }
                    placeholder="Jl. ..."
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="loc-daerah"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Wilayah PDM / PCM
                  </label>
                  <input
                    id="loc-daerah"
                    value={form.daerah}
                    onChange={(event) =>
                      setForm((c) => ({ ...c, daerah: event.target.value }))
                    }
                    placeholder="PCM Mergangsan"
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="loc-hours"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Jam Layanan
                  </label>
                  <input
                    id="loc-hours"
                    value={form.serviceHours}
                    onChange={(event) =>
                      setForm((c) => ({
                        ...c,
                        serviceHours: event.target.value,
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="loc-pic"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Petugas Penanggung Jawab
                  </label>
                  <input
                    id="loc-pic"
                    value={form.picName}
                    onChange={(event) =>
                      setForm((c) => ({ ...c, picName: event.target.value }))
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="loc-phone"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Kontak Layanan
                  </label>
                  <input
                    id="loc-phone"
                    value={form.phone}
                    onChange={(event) =>
                      setForm((c) => ({ ...c, phone: event.target.value }))
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2 text-body-sm text-on-surface">
                  <input
                    type="checkbox"
                    checked={form.hasBookDrop}
                    onChange={(event) =>
                      setForm((c) => ({
                        ...c,
                        hasBookDrop: event.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded border-outline-variant accent-primary-container"
                  />
                  Tersedia Book Drop 24 Jam
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 text-body-sm text-on-surface">
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(event) =>
                      setForm((c) => ({ ...c, active: event.target.checked }))
                    }
                    className="h-4 w-4 rounded border-outline-variant accent-primary-container"
                  />
                  Lokasi Aktif Menerima Sirkulasi
                </label>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-outline-variant/70 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-outline-variant px-4 text-label-lg text-on-surface-variant"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary-container px-5 text-label-lg text-on-primary hover:bg-primary"
                >
                  Simpan Lokasi
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
