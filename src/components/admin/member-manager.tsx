"use client";

import Link from "next/link";
import {
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import { AdminNotice } from "@/components/admin/admin-notice";
import {
  useAdminStore,
  type MemberFormValues,
} from "@/components/admin-store";
import { StatusBadge } from "@/components/status-badge";
import type { AdminMember, MemberStatus } from "@/lib/admin";
import { getRoleDefinition, ROLES, type RoleSlug } from "@/lib/rbac";

const STATUS_FILTERS: Array<"Semua" | MemberStatus> = [
  "Semua",
  "Aktif",
  "Menunggu",
  "Nonaktif",
];

function emptyMemberForm(): MemberFormValues {
  return {
    nbm: "",
    name: "",
    email: "",
    phone: "",
    branch: "PCM Gondokusuman",
    ranting: "PRM Baciro",
    roleSlug: "anggota",
    status: "Aktif",
  };
}

function memberToForm(member: AdminMember): MemberFormValues {
  return {
    nbm: member.nbm,
    name: member.name,
    email: member.email,
    phone: member.phone,
    branch: member.branch,
    ranting: member.ranting,
    roleSlug: member.roleSlug,
    status: member.status,
  };
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function MemberManager() {
  const { members, addMember, updateMember, toggleMemberStatus } =
    useAdminStore();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [statusFilter, setStatusFilter] =
    useState<(typeof STATUS_FILTERS)[number]>("Semua");
  const [notice, setNotice] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<AdminMember | null>(null);
  const [form, setForm] = useState<MemberFormValues>(emptyMemberForm);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!modalOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setModalOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();
    return members.filter((member) => {
      const matchesStatus =
        statusFilter === "Semua" || member.status === statusFilter;
      const matchesQuery =
        !needle ||
        [
          member.nbm,
          member.name,
          member.email,
          member.branch,
          member.ranting,
          member.role,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      return matchesStatus && matchesQuery;
    });
  }, [members, deferredQuery, statusFilter]);

  function openAddModal() {
    setEditingMember(null);
    setForm(emptyMemberForm());
    setFormError(null);
    setModalOpen(true);
  }

  function openEditModal(member: AdminMember) {
    setEditingMember(member);
    setForm(memberToForm(member));
    setFormError(null);
    setModalOpen(true);
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanNbm = form.nbm.trim().toUpperCase();
    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim();

    if (!cleanNbm || !cleanName || !cleanEmail) {
      setFormError("NBM, nama lengkap, dan email wajib diisi.");
      return;
    }

    const duplicate = members.find(
      (item) =>
        item.nbm.toLowerCase() === cleanNbm.toLowerCase() &&
        item.id !== editingMember?.id,
    );
    if (duplicate) {
      setFormError(
        `NBM ${cleanNbm} sudah terdaftar atas nama ${duplicate.name}.`,
      );
      return;
    }

    const payload: MemberFormValues = {
      ...form,
      nbm: cleanNbm,
      name: cleanName,
      email: cleanEmail,
      phone: form.phone.trim() || "-",
      branch: form.branch.trim() || "PDM Kota",
      ranting: form.ranting.trim() || "-",
    };

    if (editingMember) {
      updateMember(editingMember.id, payload);
      setNotice(`Data anggota ${payload.name} (${payload.nbm}) diperbarui.`);
    } else {
      addMember(payload);
      setNotice(
        `Anggota baru ${payload.name} (${payload.nbm}) berhasil ditambahkan.`,
      );
    }

    setModalOpen(false);
    setEditingMember(null);
  }

  return (
    <div className="space-y-5">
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
              Manajemen Data Anggota (NBM)
            </span>
          </nav>
          <h2 className="mt-2 text-headline-sm text-on-surface">
            Manajemen Data Anggota (NBM)
          </h2>
          <p className="mt-0.5 text-body-sm text-on-surface-variant">
            Kelola Nomor Baku Muhammadiyah, asal cabang/ranting, penetapan role
            RBAC, status aktif, dan pinjaman anggota.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
        >
          <span aria-hidden className="material-symbols-outlined text-lg">
            person_add
          </span>
          Tambah Anggota
        </button>
      </div>

      <AdminNotice message={notice} onDismiss={() => setNotice(null)} />

      <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-3 shadow-level-1 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <span
              aria-hidden
              className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-outline"
            >
              search
            </span>
            <label htmlFor="member-search" className="sr-only">
              Cari anggota berdasarkan NBM, nama, atau cabang
            </label>
            <input
              id="member-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari NBM, nama lengkap, cabang/ranting, atau role…"
              className="h-10 w-full rounded-lg border border-outline-variant pl-11 pr-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {STATUS_FILTERS.map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={[
                    "h-9 rounded-full border px-3 text-label-sm transition-colors",
                    active
                      ? "border-primary-container bg-primary-subtle text-primary"
                      : "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary-container/60",
                  ].join(" ")}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>
        <p className="mt-2.5 border-t border-outline-variant/60 pt-2.5 text-body-sm text-outline">
          Menampilkan {filtered.length} dari {members.length} anggota terdaftar
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1">
        <table className="hidden w-full text-left md:table">
          <thead>
            <tr className="border-b border-outline-variant bg-surface">
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                NBM
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Nama Lengkap &amp; Role
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Cabang / Ranting
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Status Aktif
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Jumlah Pinjaman
              </th>
              <th className="px-4 py-2.5 text-right text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/60">
            {filtered.map((member) => {
              const roleDef = getRoleDefinition(member.roleSlug);
              return (
                <tr key={member.id} className="transition-colors hover:bg-surface">
                  <td className="whitespace-nowrap px-4 py-3">
                    <span className="inline-flex rounded-md bg-surface-container px-2 py-1 font-mono text-label-sm text-primary">
                      {member.nbm}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-label-sm font-bold text-primary">
                        {initials(member.name)}
                      </span>
                      <div className="min-w-0">
                        <p className="line-clamp-1 text-label-md text-on-surface">
                          {member.name}
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${roleDef.badgeTone}`}
                          >
                            {roleDef.name}
                          </span>
                          <span className="text-[11px] text-outline">
                            {member.email}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-body-sm font-medium text-on-surface">
                      {member.branch}
                    </p>
                    <p className="text-[11px] text-outline">{member.ranting}</p>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={member.status} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-body-sm text-on-surface-variant">
                    <span className="font-semibold text-on-surface">
                      {member.activeLoans}
                    </span>{" "}
                    aktif · {member.totalLoans} total
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(member)}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant px-2.5 text-label-sm text-primary transition-colors hover:border-primary-container hover:bg-primary-subtle"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const next = toggleMemberStatus(member.id);
                          setNotice(
                            `Status ${member.name} (${member.nbm}) diubah menjadi ${next}.`,
                          );
                        }}
                        className="inline-flex h-8 items-center rounded-lg border border-outline-variant px-2.5 text-label-sm text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary"
                      >
                        {member.status === "Aktif" ? "Nonaktifkan" : "Aktifkan"}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <ul className="divide-y divide-outline-variant/60 md:hidden">
          {filtered.map((member) => {
            const roleDef = getRoleDefinition(member.roleSlug);
            return (
              <li key={member.id} className="space-y-2.5 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-label-sm font-bold text-primary">
                      {initials(member.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-label-md text-on-surface">
                        {member.name}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[11px] font-semibold text-primary">
                          {member.nbm}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${roleDef.badgeTone}`}
                        >
                          {roleDef.name}
                        </span>
                      </div>
                    </div>
                  </div>
                  <StatusBadge status={member.status} />
                </div>

                <div className="text-body-sm text-on-surface-variant">
                  <p>
                    {member.branch} · {member.ranting}
                  </p>
                  <p className="text-[11px] text-outline">
                    {member.activeLoans} pinjaman aktif · {member.totalLoans}{" "}
                    riwayat total
                  </p>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(member)}
                    className="inline-flex h-8 items-center rounded-lg border border-outline-variant px-3 text-label-sm text-primary"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = toggleMemberStatus(member.id);
                      setNotice(
                        `Status ${member.name} (${member.nbm}) diubah menjadi ${next}.`,
                      );
                    }}
                    className="inline-flex h-8 items-center rounded-lg border border-outline-variant px-3 text-label-sm text-on-surface-variant"
                  >
                    {member.status === "Aktif" ? "Nonaktifkan" : "Aktifkan"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        {filtered.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container text-on-surface-variant">
              <span aria-hidden className="material-symbols-outlined text-xl">
                group_off
              </span>
            </span>
            <p className="mt-3 text-label-lg text-on-surface">
              Anggota tidak ditemukan
            </p>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Periksa kembali NBM atau kata kunci pencarian.
            </p>
          </div>
        ) : null}
      </div>

      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-modal-title"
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
                  {editingMember ? "Perbarui data NBM" : "Registrasi anggota"}
                </p>
                <h3
                  id="member-modal-title"
                  className="mt-0.5 text-headline-sm text-on-surface"
                >
                  {editingMember
                    ? `Edit Anggota: ${editingMember.name}`
                    : "Tambah Anggota Perpustakaan (NBM)"}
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

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              {formError ? (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-lg border border-error/20 bg-error-container px-3.5 py-2.5 text-body-sm text-on-error-container"
                >
                  <span
                    aria-hidden
                    className="material-symbols-outlined text-base"
                  >
                    error
                  </span>
                  {formError}
                </div>
              ) : null}

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="mbr-nbm"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Nomor Baku Muhammadiyah (NBM)
                  </label>
                  <input
                    id="mbr-nbm"
                    type="text"
                    required
                    value={form.nbm}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        nbm: event.target.value,
                      }))
                    }
                    placeholder="contoh: M-94102"
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mbr-status"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Status Keanggotaan
                  </label>
                  <select
                    id="mbr-status"
                    value={form.status}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        status: event.target.value as MemberStatus,
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Menunggu">Menunggu</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="mbr-name"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="mbr-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    placeholder="Nama sesuai KTAM"
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mbr-email"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Email
                  </label>
                  <input
                    id="mbr-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    placeholder="nama@muhammadiyah.or.id"
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mbr-phone"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    No. WhatsApp / Telepon
                  </label>
                  <input
                    id="mbr-phone"
                    type="text"
                    value={form.phone}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        phone: event.target.value,
                      }))
                    }
                    placeholder="0812-xxxx-xxxx"
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mbr-branch"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Cabang (PCM)
                  </label>
                  <input
                    id="mbr-branch"
                    type="text"
                    value={form.branch}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        branch: event.target.value,
                      }))
                    }
                    placeholder="PCM Gondokusuman"
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mbr-ranting"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Ranting (PRM)
                  </label>
                  <input
                    id="mbr-ranting"
                    type="text"
                    value={form.ranting}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        ranting: event.target.value,
                      }))
                    }
                    placeholder="PRM Baciro"
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="mbr-role"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Role / Hak Akses (RBAC)
                  </label>
                  <select
                    id="mbr-role"
                    value={form.roleSlug}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        roleSlug: event.target.value as RoleSlug,
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  >
                    {ROLES.map((role) => (
                      <option key={role.slug} value={role.slug}>
                        {role.name} ({role.slug})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-outline-variant/70 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-outline-variant px-4 text-label-lg text-on-surface-variant hover:bg-surface-container-low"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary-container px-5 text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary"
                >
                  <span
                    aria-hidden
                    className="material-symbols-outlined text-lg"
                  >
                    save
                  </span>
                  {editingMember ? "Simpan Perubahan" : "Simpan Anggota"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
