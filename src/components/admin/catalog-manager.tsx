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
  type CatalogFormValues,
} from "@/components/admin-store";
import { BookCover, BookThumb } from "@/components/book-cover";
import {
  ADMIN_CATEGORIES,
  toBookPreview,
  type AdminCatalogItem,
  type CollectionFormat,
  type CollectionKind,
} from "@/lib/admin";
import { coverThemes } from "@/lib/library";
import { initialLibraryBranches } from "@/lib/library-ops";

type CatalogManagerProps = {
  openAddOnMount?: boolean;
};

const FORMAT_FILTERS = [
  "Semua",
  "Fisik",
  "E-Book",
  "Fisik & E-Book",
  "Putusan",
] as const;

const COVER_KEYS = Object.keys(coverThemes);

function emptyForm(branchCode: string, branchName: string): CatalogFormValues {
  return {
    kind: "Buku",
    title: "",
    subtitle: "",
    author: "",
    publisher: "Suara Muhammadiyah",
    year: 2026,
    category: "Tarjih",
    code: "297.14",
    isbn: "",
    format: "Fisik & E-Book",
    branchCode,
    branchName,
    shelfLocation: "Rak Tarjih · Lt. 2",
    copiesTotal: 5,
    copiesAvailable: 5,
    coverKey: "emerald",
    description: "",
  };
}

function itemToForm(item: AdminCatalogItem): CatalogFormValues {
  return {
    kind: item.kind,
    title: item.title,
    subtitle: item.subtitle,
    author: item.author,
    publisher: item.publisher,
    year: item.year,
    category: item.category,
    code: item.code,
    isbn: item.isbn,
    format: item.format,
    branchCode: item.branchCode,
    branchName: item.branchName,
    shelfLocation: item.shelfLocation,
    copiesTotal: item.copiesTotal,
    copiesAvailable: item.copiesAvailable,
    coverKey: item.coverKey,
    description: item.description,
  };
}

export function CatalogManager({ openAddOnMount = false }: CatalogManagerProps) {
  const {
    catalog,
    branches,
    addCatalogItem,
    updateCatalogItem,
    deleteCatalogItem,
  } = useAdminStore();

  const defaultBranch = branches[0] ?? initialLibraryBranches[0];
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [formatFilter, setFormatFilter] =
    useState<(typeof FORMAT_FILTERS)[number]>("Semua");
  const [categoryFilter, setCategoryFilter] = useState("Semua kategori");
  const [branchFilter, setBranchFilter] = useState("Semua lokasi");
  const [notice, setNotice] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(openAddOnMount);
  const [editingItem, setEditingItem] = useState<AdminCatalogItem | null>(null);
  const [form, setForm] = useState<CatalogFormValues>(() =>
    emptyForm(defaultBranch.code, defaultBranch.name),
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminCatalogItem | null>(
    null,
  );

  useEffect(() => {
    if (!modalOpen && !deleteTarget) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setModalOpen(false);
        setDeleteTarget(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, deleteTarget]);

  const categories = useMemo(
    () => [
      "Semua kategori",
      ...Array.from(new Set(catalog.map((item) => item.category))).sort(),
    ],
    [catalog],
  );

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();
    return catalog.filter((item) => {
      const matchesFormat =
        formatFilter === "Semua"
          ? true
          : formatFilter === "Putusan"
            ? item.kind === "Putusan"
            : item.format === formatFilter;
      const matchesCategory =
        categoryFilter === "Semua kategori" || item.category === categoryFilter;
      const matchesBranch =
        branchFilter === "Semua lokasi" || item.branchCode === branchFilter;
      const matchesQuery =
        !needle ||
        [
          item.title,
          item.author,
          item.category,
          item.code,
          item.isbn,
          item.branchName,
          item.shelfLocation,
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      return matchesFormat && matchesCategory && matchesBranch && matchesQuery;
    });
  }, [catalog, deferredQuery, formatFilter, categoryFilter, branchFilter]);

  function openCreateModal() {
    setEditingItem(null);
    setForm(emptyForm(defaultBranch.code, defaultBranch.name));
    setFormError(null);
    setModalOpen(true);
  }

  function openEditModal(item: AdminCatalogItem) {
    setEditingItem(item);
    setForm(itemToForm(item));
    setFormError(null);
    setModalOpen(true);
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.title.trim() || !form.author.trim()) {
      setFormError("Judul dan nama penulis wajib diisi.");
      return;
    }
    if (form.copiesAvailable > form.copiesTotal) {
      setFormError("Stok tersedia tidak boleh melebihi stok total.");
      return;
    }

    const chosenBranch =
      branches.find((b) => b.code === form.branchCode) ?? defaultBranch;

    const sanitized: CatalogFormValues = {
      ...form,
      title: form.title.trim(),
      subtitle: form.subtitle.trim() || "Koleksi Perpustakaan Digital PDM",
      author: form.author.trim(),
      publisher: form.publisher.trim() || "Majelis PDM",
      code: form.code.trim() || "297",
      isbn: form.isbn.trim() || "-",
      branchCode: chosenBranch.code,
      branchName: chosenBranch.name,
      shelfLocation: form.shelfLocation.trim() || `Rak ${form.category}`,
      description:
        form.description.trim() ||
        "Koleksi resmi Perpustakaan Digital Majelis PDM Muhammadiyah.",
    };

    if (editingItem) {
      updateCatalogItem(editingItem.id, sanitized);
      setNotice(`Koleksi "${sanitized.title}" berhasil diperbarui.`);
    } else {
      addCatalogItem(sanitized);
      setNotice(`Koleksi baru "${sanitized.title}" ditambahkan ke katalog.`);
    }

    setModalOpen(false);
    setEditingItem(null);
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    deleteCatalogItem(deleteTarget.id);
    setNotice(`Koleksi "${deleteTarget.title}" telah dihapus dari daftar.`);
    setDeleteTarget(null);
  }

  const previewBook = toBookPreview({
    id: editingItem?.id ?? "preview",
    ...form,
    cover: coverThemes[form.coverKey] ?? coverThemes.emerald,
  });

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
              Katalog Buku &amp; Putusan
            </span>
          </nav>
          <h2 className="mt-2 text-headline-sm text-on-surface">
            Kelola Katalog Buku &amp; Putusan
          </h2>
          <p className="mt-0.5 text-body-sm text-on-surface-variant">
            Atur metadata koleksi, penempatan lokasi perpustakaan daerah, stok
            eksemplar, dan arsip putusan Tarjih.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary-container px-4 text-label-lg text-on-primary shadow-sm transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-container"
        >
          <span aria-hidden className="material-symbols-outlined text-lg">
            add
          </span>
          Tambah Koleksi Baru
        </button>
      </div>

      <AdminNotice message={notice} onDismiss={() => setNotice(null)} />

      <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-3 shadow-level-1 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <span
              aria-hidden
              className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xl text-outline"
            >
              search
            </span>
            <label htmlFor="admin-catalog-search" className="sr-only">
              Cari koleksi katalog
            </label>
            <input
              id="admin-catalog-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari judul, penulis, kode DDC/nomor putusan, atau lokasi rak…"
              className="h-10 w-full rounded-lg border border-outline-variant pl-11 pr-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="admin-catalog-category" className="sr-only">
              Filter kategori
            </label>
            <select
              id="admin-catalog-category"
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="h-10 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-label-sm text-on-surface-variant focus:border-primary-container focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <label htmlFor="admin-catalog-branch" className="sr-only">
              Filter lokasi daerah
            </label>
            <select
              id="admin-catalog-branch"
              value={branchFilter}
              onChange={(event) => setBranchFilter(event.target.value)}
              className="h-10 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-label-sm text-on-surface-variant focus:border-primary-container focus:outline-none"
            >
              <option value="Semua lokasi">Semua lokasi</option>
              {branches.map((branch) => (
                <option key={branch.code} value={branch.code}>
                  {branch.code} · {branch.daerah}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-outline-variant/60 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {FORMAT_FILTERS.map((item) => {
              const active = formatFilter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFormatFilter(item)}
                  className={[
                    "h-8 rounded-full border px-3 text-label-sm transition-colors",
                    active
                      ? "border-primary-container bg-primary-subtle text-primary"
                      : "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary-container/60",
                  ].join(" ")}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <p className="text-body-sm text-outline">
            Menampilkan {filtered.length} dari {catalog.length} koleksi
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-level-1">
        <table className="hidden w-full text-left md:table">
          <thead>
            <tr className="border-b border-outline-variant bg-surface">
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Cover
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Judul &amp; Lokasi
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Penulis
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Kategori
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Stok
              </th>
              <th className="px-4 py-2.5 text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Format
              </th>
              <th className="px-4 py-2.5 text-right text-label-md uppercase tracking-[0.05em] text-on-surface-variant">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/60">
            {filtered.map((item) => {
              const isEmpty = item.copiesAvailable === 0;
              const isLow = item.kind === "Buku" && item.copiesAvailable <= 1;
              return (
                <tr key={item.id} className="transition-colors hover:bg-surface">
                  <td className="px-4 py-3">
                    <div className="aspect-[2/3] w-10 overflow-hidden rounded">
                      <BookThumb book={toBookPreview(item)} />
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="max-w-xs">
                      <p className="line-clamp-1 text-label-md text-on-surface">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-outline">
                        {item.kind} · {item.code} · {item.branchCode} (
                        {item.shelfLocation})
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-body-sm text-on-surface-variant">
                    {item.author}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-full bg-surface-container px-2.5 py-1 text-label-sm text-on-surface-variant">
                      {item.category}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {item.kind === "Putusan" ? (
                      <span className="text-body-sm text-on-surface-variant">
                        Arsip Digital
                      </span>
                    ) : (
                      <span
                        className={[
                          "inline-flex items-center rounded-full px-2.5 py-1 text-label-sm font-semibold",
                          isEmpty
                            ? "bg-error-container text-on-error-container"
                            : isLow
                              ? "bg-warning-container text-on-warning-container"
                              : "bg-success-container text-on-success-container",
                        ].join(" ")}
                      >
                        {item.copiesAvailable} / {item.copiesTotal}
                      </span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span className="inline-flex items-center gap-1 rounded-full border border-outline-variant px-2.5 py-1 text-label-sm text-on-surface-variant">
                      <span
                        aria-hidden
                        className="material-symbols-outlined text-sm text-primary"
                      >
                        {item.format === "E-Book" ? "tablet_mac" : "menu_book"}
                      </span>
                      {item.format}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant bg-surface-container-lowest px-2.5 text-label-sm text-primary transition-colors hover:border-primary-container hover:bg-primary-subtle"
                      >
                        <span
                          aria-hidden
                          className="material-symbols-outlined text-base"
                        >
                          edit
                        </span>
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant bg-surface-container-lowest px-2.5 text-label-sm text-error transition-colors hover:border-error/40 hover:bg-error-container"
                      >
                        <span
                          aria-hidden
                          className="material-symbols-outlined text-base"
                        >
                          delete
                        </span>
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <ul className="divide-y divide-outline-variant/60 md:hidden">
          {filtered.map((item) => (
            <li key={item.id} className="space-y-3 p-4">
              <div className="flex gap-3">
                <div className="aspect-[2/3] w-12 shrink-0 overflow-hidden rounded">
                  <BookThumb book={toBookPreview(item)} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-label-md text-on-surface">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-body-sm text-outline">
                    {item.author}
                  </p>
                  <p className="mt-0.5 text-[11px] text-outline">
                    {item.branchName} · {item.shelfLocation}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-surface-container px-2 py-0.5 text-label-sm text-on-surface-variant">
                      {item.category}
                    </span>
                    <span className="rounded-full border border-outline-variant px-2 py-0.5 text-label-sm text-on-surface-variant">
                      {item.format}
                    </span>
                    <span className="text-[11px] font-semibold text-on-surface-variant">
                      {item.kind === "Putusan"
                        ? "Arsip Digital"
                        : `Stok ${item.copiesAvailable}/${item.copiesTotal}`}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(item)}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant px-3 text-label-sm text-primary"
                >
                  <span
                    aria-hidden
                    className="material-symbols-outlined text-base"
                  >
                    edit
                  </span>
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-outline-variant px-3 text-label-sm text-error"
                >
                  <span
                    aria-hidden
                    className="material-symbols-outlined text-base"
                  >
                    delete
                  </span>
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>

        {filtered.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container text-on-surface-variant">
              <span aria-hidden className="material-symbols-outlined text-xl">
                library_books
              </span>
            </span>
            <p className="mt-3 text-label-lg text-on-surface">
              Tidak ada koleksi yang cocok
            </p>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              Coba ubah kata kunci pencarian atau pilih filter lain.
            </p>
          </div>
        ) : null}
      </div>

      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalog-modal-title"
        >
          <button
            type="button"
            aria-label="Tutup dialog"
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 bg-on-surface/45 backdrop-blur-sm"
          />
          <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-3 sm:p-6">
            <div className="flex items-start justify-between gap-4 border-b border-outline-variant/70 pb-4">
              <div>
                <p className="text-label-sm uppercase tracking-[0.08em] text-primary">
                  {editingItem ? "Sunting metadata koleksi" : "Koleksi baru"}
                </p>
                <h3
                  id="catalog-modal-title"
                  className="mt-0.5 text-headline-sm text-on-surface"
                >
                  {editingItem
                    ? `Edit: ${editingItem.title}`
                    : "Tambah Koleksi Buku atau Putusan"}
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

              <div className="grid gap-4 sm:grid-cols-[120px_1fr]">
                <div className="space-y-2">
                  <div className="mx-auto aspect-[2/3] w-24 sm:w-full">
                    <BookCover book={previewBook} size="xs" />
                  </div>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {COVER_KEYS.map((key) => {
                      const active = form.coverKey === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            setForm((current) => ({
                              ...current,
                              coverKey: key,
                            }))
                          }
                          aria-label={`Tema sampul ${key}`}
                          className={[
                            "h-5 w-5 rounded-full border transition-transform",
                            coverThemes[key].gradient,
                            active
                              ? "scale-110 ring-2 ring-primary-container ring-offset-2"
                              : "border-outline-variant opacity-80 hover:opacity-100",
                          ].join(" ")}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="col-kind"
                      className="mb-1.5 block text-label-md text-on-surface"
                    >
                      Jenis Koleksi
                    </label>
                    <select
                      id="col-kind"
                      value={form.kind}
                      onChange={(event) => {
                        const kind = event.target.value as CollectionKind;
                        setForm((current) => ({
                          ...current,
                          kind,
                          format:
                            kind === "Putusan" ? "E-Book" : current.format,
                          copiesTotal:
                            kind === "Putusan" ? 1 : current.copiesTotal,
                          copiesAvailable:
                            kind === "Putusan" ? 1 : current.copiesAvailable,
                        }));
                      }}
                      className="h-10 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                    >
                      <option value="Buku">Buku / Kitab</option>
                      <option value="Putusan">Dokumen Putusan / Fatwa</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="col-format"
                      className="mb-1.5 block text-label-md text-on-surface"
                    >
                      Format
                    </label>
                    <select
                      id="col-format"
                      value={form.format}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          format: event.target.value as CollectionFormat,
                        }))
                      }
                      className="h-10 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                    >
                      <option value="Fisik & E-Book">Fisik &amp; E-Book</option>
                      <option value="Fisik">Fisik</option>
                      <option value="E-Book">E-Book</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="col-title"
                      className="mb-1.5 block text-label-md text-on-surface"
                    >
                      Judul Koleksi
                    </label>
                    <input
                      id="col-title"
                      type="text"
                      required
                      value={form.title}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          title: event.target.value,
                        }))
                      }
                      placeholder="contoh: Fiqih Tarjih Kontemporer"
                      className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="col-author"
                      className="mb-1.5 block text-label-md text-on-surface"
                    >
                      Penulis / Penyusun
                    </label>
                    <input
                      id="col-author"
                      type="text"
                      required
                      value={form.author}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          author: event.target.value,
                        }))
                      }
                      placeholder="contoh: Majelis Tarjih dan Tajdid PDM"
                      className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="col-branch"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Lokasi Perpustakaan Daerah
                  </label>
                  <select
                    id="col-branch"
                    value={form.branchCode}
                    onChange={(event) => {
                      const chosen =
                        branches.find((b) => b.code === event.target.value) ??
                        defaultBranch;
                      setForm((current) => ({
                        ...current,
                        branchCode: chosen.code,
                        branchName: chosen.name,
                      }));
                    }}
                    className="h-10 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  >
                    {branches.map((branch) => (
                      <option key={branch.code} value={branch.code}>
                        {branch.name} ({branch.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="col-shelf"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Lokasi Rak / Penyimpanan
                  </label>
                  <input
                    id="col-shelf"
                    type="text"
                    value={form.shelfLocation}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        shelfLocation: event.target.value,
                      }))
                    }
                    placeholder="Rak Tarjih · Lt. 2"
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="col-category"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Kategori
                  </label>
                  <select
                    id="col-category"
                    value={form.category}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        category: event.target.value,
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  >
                    {ADMIN_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="col-code"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    {form.kind === "Putusan" ? "Nomor Putusan" : "Kode DDC"}
                  </label>
                  <input
                    id="col-code"
                    type="text"
                    value={form.code}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        code: event.target.value,
                      }))
                    }
                    placeholder={
                      form.kind === "Putusan" ? "01/TARJIH/2026" : "297.14"
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="col-year"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Tahun Terbit
                  </label>
                  <input
                    id="col-year"
                    type="number"
                    min={1900}
                    max={2100}
                    value={form.year}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        year: Number(event.target.value) || 2026,
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="col-isbn"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    {form.kind === "Putusan" ? "Ukuran Berkas" : "ISBN"}
                  </label>
                  <input
                    id="col-isbn"
                    type="text"
                    value={form.isbn}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        isbn: event.target.value,
                      }))
                    }
                    placeholder="978-602-1234-00-0"
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="col-total"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Stok Total
                  </label>
                  <input
                    id="col-total"
                    type="number"
                    min={0}
                    value={form.copiesTotal}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        copiesTotal: Math.max(0, Number(event.target.value)),
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="col-avail"
                    className="mb-1.5 block text-label-md text-on-surface"
                  >
                    Stok Tersedia
                  </label>
                  <input
                    id="col-avail"
                    type="number"
                    min={0}
                    value={form.copiesAvailable}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        copiesAvailable: Math.max(
                          0,
                          Number(event.target.value),
                        ),
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-outline-variant px-3 text-body-sm text-on-surface focus:border-primary-container focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="col-desc"
                  className="mb-1.5 block text-label-md text-on-surface"
                >
                  Ringkasan / Keterangan
                </label>
                <textarea
                  id="col-desc"
                  rows={2}
                  value={form.description}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      description: event.target.value,
                    }))
                  }
                  placeholder="Deskripsi singkat isi kitab atau dokumen putusan…"
                  className="w-full rounded-lg border border-outline-variant px-3 py-2 text-body-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none focus:ring-1 focus:ring-primary-container"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-outline-variant/70 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-outline-variant px-4 text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-low"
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
                  {editingItem ? "Simpan Perubahan" : "Simpan Koleksi"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {deleteTarget ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
        >
          <button
            type="button"
            aria-label="Tutup konfirmasi"
            onClick={() => setDeleteTarget(null)}
            className="absolute inset-0 bg-on-surface/45 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-3">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-error-container text-on-error-container">
                <span aria-hidden className="material-symbols-outlined text-xl">
                  delete_forever
                </span>
              </span>
              <div>
                <h3
                  id="delete-dialog-title"
                  className="text-label-lg text-on-surface"
                >
                  Hapus koleksi dari katalog?
                </h3>
                <p className="mt-1 text-body-sm text-on-surface-variant">
                  Koleksi{" "}
                  <span className="font-semibold text-on-surface">
                    {deleteTarget.title}
                  </span>{" "}
                  akan dihapus dari daftar aktif katalog admin.
                </p>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="inline-flex h-9 items-center rounded-lg border border-outline-variant px-4 text-label-sm text-on-surface-variant hover:bg-surface-container-low"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="inline-flex h-9 items-center rounded-lg bg-error px-4 text-label-sm text-on-error hover:opacity-90"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
