export type RoleSlug =
  | "super-admin"
  | "admin-perpustakaan"
  | "petugas-sirkulasi"
  | "pustakawan-katalog"
  | "anggota";

export type PermissionName =
  | "dashboard.view"
  | "katalog.view"
  | "katalog.create"
  | "katalog.update"
  | "katalog.delete"
  | "sirkulasi.view"
  | "sirkulasi.approve"
  | "sirkulasi.verify-return"
  | "sirkulasi.manage-fines"
  | "anggota.view"
  | "anggota.create"
  | "anggota.update"
  | "anggota.verify-nbm"
  | "lokasi.manage"
  | "roles.view"
  | "roles.assign"
  | "roles.manage"
  | "member.borrow"
  | "member.read-digital"
  | "member.manage-profile";

export type RoleDefinition = {
  slug: RoleSlug;
  name: string;
  guardName: "web";
  description: string;
  badgeTone: string;
};

export type PermissionDefinition = {
  name: PermissionName;
  group:
    | "Dashboard"
    | "Katalog & Putusan"
    | "Sirkulasi & Bukti"
    | "Anggota (NBM)"
    | "Lokasi Daerah"
    | "Role & Permission"
    | "Layanan Anggota";
  label: string;
  description: string;
};

export const ROLES: RoleDefinition[] = [
  {
    slug: "super-admin",
    name: "Super Admin PDM",
    guardName: "web",
    description:
      "Akses penuh seluruh modul manajemen perpustakaan, master lokasi daerah, dan pengaturan role permission.",
    badgeTone: "bg-primary-subtle text-primary",
  },
  {
    slug: "admin-perpustakaan",
    name: "Admin Perpustakaan",
    guardName: "web",
    description:
      "Mengelola operasional harian perpustakaan daerah: katalog, sirkulasi, anggota NBM, dan titik layanan cabang.",
    badgeTone: "bg-[#eef2ff] text-[#4338ca]",
  },
  {
    slug: "petugas-sirkulasi",
    name: "Petugas Sirkulasi",
    guardName: "web",
    description:
      "Bertugas di meja sirkulasi & titik layanan cabang untuk verifikasi bukti transaksi, serah terima fisik, dan denda.",
    badgeTone: "bg-warning-container text-on-warning-container",
  },
  {
    slug: "pustakawan-katalog",
    name: "Pustakawan Katalog",
    guardName: "web",
    description:
      "Mengelola entri bibliografi, klasifikasi DDC, stok eksemplar, dan arsip dokumen putusan Majelis Tarjih.",
    badgeTone: "bg-success-container text-on-success-container",
  },
  {
    slug: "anggota",
    name: "Anggota",
    guardName: "web",
    description:
      "Anggota Muhammadiyah (NBM) yang dapat meminjam koleksi fisik/digital, mencetak bukti transaksi, dan membaca.",
    badgeTone: "bg-surface-container text-on-surface-variant",
  },
];

export const PERMISSIONS: PermissionDefinition[] = [
  {
    name: "dashboard.view",
    group: "Dashboard",
    label: "Akses Panel Admin",
    description: "Melihat ringkasan operasional, statistik, dan antrean layanan.",
  },
  {
    name: "katalog.view",
    group: "Katalog & Putusan",
    label: "Lihat Master Katalog",
    description: "Melihat daftar buku, stok per lokasi, dan dokumen putusan.",
  },
  {
    name: "katalog.create",
    group: "Katalog & Putusan",
    label: "Tambah Koleksi Baru",
    description: "Menambahkan buku cetak, e-book, atau arsip putusan baru.",
  },
  {
    name: "katalog.update",
    group: "Katalog & Putusan",
    label: "Sunting Katalog & Stok",
    description: "Memperbarui metadata DDC, jumlah eksemplar, dan lokasi rak.",
  },
  {
    name: "katalog.delete",
    group: "Katalog & Putusan",
    label: "Hapus Koleksi",
    description: "Menghapus entri buku atau putusan dari katalog aktif.",
  },
  {
    name: "sirkulasi.view",
    group: "Sirkulasi & Bukti",
    label: "Lihat Transaksi Sirkulasi",
    description: "Memantau seluruh pengajuan pinjam, status, dan bukti transaksi.",
  },
  {
    name: "sirkulasi.approve",
    group: "Sirkulasi & Bukti",
    label: "Setujui Pengajuan Pinjam",
    description: "Menyetujui atau menolak pengajuan peminjaman anggota.",
  },
  {
    name: "sirkulasi.verify-return",
    group: "Sirkulasi & Bukti",
    label: "Verifikasi Pengembalian",
    description: "Memvalidasi buku fisik kembali melalui meja, drop box, atau cabang.",
  },
  {
    name: "sirkulasi.manage-fines",
    group: "Sirkulasi & Bukti",
    label: "Kelola Denda Keterlambatan",
    description: "Mencatat pelunasan atau penyesuaian denda keterlambatan.",
  },
  {
    name: "anggota.view",
    group: "Anggota (NBM)",
    label: "Lihat Data Anggota",
    description: "Melihat direktori anggota NBM, cabang/ranting, dan pinjaman.",
  },
  {
    name: "anggota.create",
    group: "Anggota (NBM)",
    label: "Tambah Anggota NBM",
    description: "Mendaftarkan anggota baru ke sistem perpustakaan.",
  },
  {
    name: "anggota.update",
    group: "Anggota (NBM)",
    label: "Ubah Data & Status Anggota",
    description: "Menyunting data cabang/ranting serta mengaktifkan/menonaktifkan akun.",
  },
  {
    name: "anggota.verify-nbm",
    group: "Anggota (NBM)",
    label: "Verifikasi NBM",
    description: "Memvalidasi keabsahan Nomor Baku Muhammadiyah pendaftar.",
  },
  {
    name: "lokasi.manage",
    group: "Lokasi Daerah",
    label: "Kelola Lokasi Perpustakaan",
    description: "Mengatur alamat PDM/PCM, jam layanan, dan titik serah terima.",
  },
  {
    name: "roles.view",
    group: "Role & Permission",
    label: "Lihat Matriks Role & Izin",
    description: "Membaca daftar peran dan hak akses Spatie-style RBAC.",
  },
  {
    name: "roles.assign",
    group: "Role & Permission",
    label: "Tetapkan Role ke Anggota",
    description: "Menetapkan peran admin, petugas, pustakawan, atau anggota.",
  },
  {
    name: "roles.manage",
    group: "Role & Permission",
    label: "Ubah Permission Role",
    description: "Mengubah daftar izin (role_has_permissions) setiap peran.",
  },
  {
    name: "member.borrow",
    group: "Layanan Anggota",
    label: "Ajukan Peminjaman",
    description: "Memilih lokasi ambil, meminjam koleksi, dan menerbitkan bukti transaksi.",
  },
  {
    name: "member.read-digital",
    group: "Layanan Anggota",
    label: "Akses Ruang Baca Digital",
    description: "Membaca kitab, tafsir, dan dokumen putusan secara daring.",
  },
  {
    name: "member.manage-profile",
    group: "Layanan Anggota",
    label: "Kelola Profil Pribadi",
    description: "Memperbarui kontak WhatsApp, alamat, dan preferensi pribadi.",
  },
];

export const DEFAULT_ROLE_PERMISSIONS: Record<RoleSlug, PermissionName[]> = {
  "super-admin": PERMISSIONS.map((permission) => permission.name),
  "admin-perpustakaan": [
    "dashboard.view",
    "katalog.view",
    "katalog.create",
    "katalog.update",
    "katalog.delete",
    "sirkulasi.view",
    "sirkulasi.approve",
    "sirkulasi.verify-return",
    "sirkulasi.manage-fines",
    "anggota.view",
    "anggota.create",
    "anggota.update",
    "anggota.verify-nbm",
    "lokasi.manage",
    "roles.view",
    "roles.assign",
    "member.borrow",
    "member.read-digital",
    "member.manage-profile",
  ],
  "petugas-sirkulasi": [
    "dashboard.view",
    "katalog.view",
    "sirkulasi.view",
    "sirkulasi.approve",
    "sirkulasi.verify-return",
    "sirkulasi.manage-fines",
    "anggota.view",
    "member.borrow",
    "member.read-digital",
    "member.manage-profile",
  ],
  "pustakawan-katalog": [
    "dashboard.view",
    "katalog.view",
    "katalog.create",
    "katalog.update",
    "lokasi.manage",
    "member.borrow",
    "member.read-digital",
    "member.manage-profile",
  ],
  anggota: [
    "member.borrow",
    "member.read-digital",
    "member.manage-profile",
  ],
};

export type RolePermissionMatrix = Record<RoleSlug, PermissionName[]>;

export function resolveRoleSlug(roleOrSlug?: string): RoleSlug {
  if (!roleOrSlug) return "anggota";
  const normalized = roleOrSlug.trim().toLowerCase();
  if (normalized === "super-admin" || normalized === "super admin pdm") {
    return "super-admin";
  }
  if (
    normalized === "admin-perpustakaan" ||
    normalized === "admin perpustakaan"
  ) {
    return "admin-perpustakaan";
  }
  if (
    normalized === "petugas-sirkulasi" ||
    normalized === "petugas sirkulasi"
  ) {
    return "petugas-sirkulasi";
  }
  if (
    normalized === "pustakawan-katalog" ||
    normalized === "pustakawan katalog"
  ) {
    return "pustakawan-katalog";
  }
  return "anggota";
}

export function getRoleDefinition(roleOrSlug?: string): RoleDefinition {
  const slug = resolveRoleSlug(roleOrSlug);
  return ROLES.find((item) => item.slug === slug) ?? ROLES[ROLES.length - 1];
}

export function hasRole(
  user: { role?: string; roleSlug?: RoleSlug } | null | undefined,
  role: RoleSlug,
): boolean {
  if (!user) return false;
  return resolveRoleSlug(user.roleSlug ?? user.role) === role;
}

export function hasAnyRole(
  user: { role?: string; roleSlug?: RoleSlug } | null | undefined,
  roles: RoleSlug[],
): boolean {
  if (!user) return false;
  const userSlug = resolveRoleSlug(user.roleSlug ?? user.role);
  return roles.includes(userSlug);
}

export function getPermissionsForRole(
  roleOrSlug: string | undefined,
  matrix: RolePermissionMatrix = DEFAULT_ROLE_PERMISSIONS,
): PermissionName[] {
  const slug = resolveRoleSlug(roleOrSlug);
  return matrix[slug] ?? DEFAULT_ROLE_PERMISSIONS[slug];
}

export function hasPermissionTo(
  user: { role?: string; roleSlug?: RoleSlug } | null | undefined,
  permission: PermissionName,
  matrix: RolePermissionMatrix = DEFAULT_ROLE_PERMISSIONS,
): boolean {
  if (!user) return false;
  const slug = resolveRoleSlug(user.roleSlug ?? user.role);
  if (slug === "super-admin") return true;
  return getPermissionsForRole(slug, matrix).includes(permission);
}

export function hasAnyPermission(
  user: { role?: string; roleSlug?: RoleSlug } | null | undefined,
  permissions: PermissionName[],
  matrix: RolePermissionMatrix = DEFAULT_ROLE_PERMISSIONS,
): boolean {
  return permissions.some((permission) =>
    hasPermissionTo(user, permission, matrix),
  );
}
