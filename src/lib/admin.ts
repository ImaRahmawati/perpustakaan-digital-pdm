import {
  books,
  coverThemes,
  decisions,
  type Book,
  type CoverTheme,
} from "@/lib/library";
import {
  generateReceiptCode,
  generateReceiptPin,
  initialLibraryBranches,
  LOAN_POLICY,
  type LibraryBranch,
  type PickupMethod,
  type ReturnMethod,
} from "@/lib/library-ops";
import {
  DEFAULT_ROLE_PERMISSIONS,
  type RolePermissionMatrix,
  type RoleSlug,
} from "@/lib/rbac";

export type CollectionKind = "Buku" | "Putusan";
export type CollectionFormat = "Fisik" | "E-Book" | "Fisik & E-Book";

export type AdminCatalogItem = {
  id: string;
  kind: CollectionKind;
  title: string;
  subtitle: string;
  author: string;
  publisher: string;
  year: number;
  category: string;
  code: string;
  isbn: string;
  format: CollectionFormat;
  branchCode: string;
  branchName: string;
  shelfLocation: string;
  copiesTotal: number;
  copiesAvailable: number;
  coverKey: string;
  cover: CoverTheme;
  description: string;
  slug?: string;
};

export type CirculationStatus =
  | "Menunggu Persetujuan"
  | "Dipinjam"
  | "Terlambat"
  | "Dikembalikan"
  | "Ditolak";

export type AdminLoanRecord = {
  id: string;
  receiptCode: string;
  receiptPin: string;
  itemId: string;
  itemSlug?: string;
  itemTitle: string;
  itemAuthor: string;
  itemCategory: string;
  cover: CoverTheme;
  memberNbm: string;
  memberName: string;
  memberBranch: string;
  branchCode: string;
  branchName: string;
  pickupMethod: PickupMethod;
  returnMethod: ReturnMethod;
  requestedAt: string;
  borrowedAt?: string;
  dueAt: string;
  returnedAt?: string;
  status: CirculationStatus;
  renewals: number;
  overdueDays: number;
  finePerDay: number;
  fineAmount: number;
};

export type MemberStatus = "Aktif" | "Menunggu" | "Nonaktif";

export type AdminMember = {
  id: string;
  nbm: string;
  name: string;
  email: string;
  phone: string;
  branch: string;
  ranting: string;
  role: string;
  roleSlug: RoleSlug;
  status: MemberStatus;
  activeLoans: number;
  totalLoans: number;
  joinedAt: string;
};

export type LibraryOperationalState = {
  catalog: AdminCatalogItem[];
  loans: AdminLoanRecord[];
  members: AdminMember[];
  branches: LibraryBranch[];
  rolePermissions: RolePermissionMatrix;
};

export const ADMIN_CATEGORIES = [
  "Tarjih",
  "Tafsir",
  "Hadis",
  "Fiqih",
  "Akidah",
  "Sejarah",
  "Pendidikan",
  "Ibadah",
  "Khazanah",
  "Jurnal",
  "Putusan",
  "Fatwa",
  "Maklumat",
];

function findCoverKey(theme: CoverTheme): string {
  const entry = Object.entries(coverThemes).find(
    ([, value]) => value.gradient === theme.gradient,
  );
  return entry?.[0] ?? "emerald";
}

function decisionCoverKey(type: "Fatwa" | "Putusan" | "Maklumat"): string {
  if (type === "Fatwa") return "gold";
  if (type === "Maklumat") return "midnight";
  return "emerald";
}

function bookFormat(book: Book): CollectionFormat {
  if (book.slug === "manuskrip-ulama-pdm") return "E-Book";
  if (book.slug === "jurnal-tarjih-vol-12") return "E-Book";
  return "Fisik & E-Book";
}

function defaultBranchForBook(index: number): LibraryBranch {
  if (index % 5 === 3) return initialLibraryBranches[1];
  if (index % 5 === 4) return initialLibraryBranches[2];
  return initialLibraryBranches[0];
}

export const initialAdminCatalog: AdminCatalogItem[] = [
  ...books.map((book, index) => {
    const branch = defaultBranchForBook(index);
    return {
      id: `BK-${book.slug}`,
      kind: "Buku" as const,
      title: book.title,
      subtitle: book.subtitle,
      author: book.author,
      publisher: book.publisher,
      year: book.year,
      category: book.category,
      code: book.ddc,
      isbn: book.isbn,
      format: bookFormat(book),
      branchCode: branch.code,
      branchName: branch.name,
      shelfLocation: `Rak ${book.category} · Lt. ${index % 2 === 0 ? "2" : "1"}`,
      copiesTotal: book.copiesTotal,
      copiesAvailable: book.copiesAvailable,
      coverKey: findCoverKey(book.cover),
      cover: book.cover,
      description: book.description,
      slug: book.slug,
    };
  }),
  ...decisions.map((decision) => {
    const coverKey = decisionCoverKey(decision.type);
    const branch = initialLibraryBranches[0];
    return {
      id: `PT-${decision.id}`,
      kind: "Putusan" as const,
      title: decision.title,
      subtitle: decision.arabicTitle,
      author: "Majelis Tarjih dan Tajdid PDM",
      publisher: "Pimpinan Daerah Muhammadiyah",
      year: decision.year,
      category: decision.type,
      code: decision.number,
      isbn: `Arsip ${decision.fileSize}`,
      format: "E-Book" as const,
      branchCode: branch.code,
      branchName: branch.name,
      shelfLocation: "Repositori Digital Tarjih",
      copiesTotal: 1,
      copiesAvailable: 1,
      coverKey,
      cover: coverThemes[coverKey],
      description: decision.summary,
    };
  }),
];

export function toBookPreview(item: AdminCatalogItem): Book {
  return {
    slug: item.slug ?? item.id,
    title: item.title,
    subtitle: item.subtitle,
    author: item.author,
    publisher: item.publisher,
    year: item.year,
    category: item.category,
    ddc: item.code,
    pages: 200,
    language: "Indonesia",
    edition: "Edisi PDM",
    isbn: item.isbn,
    status:
      item.copiesAvailable === 0
        ? "Dipinjam"
        : item.copiesAvailable <= 1
          ? "Terbatas"
          : "Tersedia",
    copiesTotal: item.copiesTotal,
    copiesAvailable: item.copiesAvailable,
    rating: 4.8,
    reviews: 0,
    description: item.description,
    summary: [item.description],
    tags: [item.category],
    cover: item.cover,
  };
}

function makeLoan(
  partial: Omit<
    AdminLoanRecord,
    "receiptCode" | "receiptPin" | "finePerDay" | "fineAmount"
  >,
): AdminLoanRecord {
  const finePerDay = LOAN_POLICY.finePerDay;
  return {
    ...partial,
    receiptCode: generateReceiptCode(partial.id),
    receiptPin: generateReceiptPin(`${partial.id}:${partial.memberNbm}`),
    finePerDay,
    fineAmount: partial.overdueDays * finePerDay,
  };
}

export const initialAdminLoans: AdminLoanRecord[] = [
    makeLoan({
      id: "TRX-2026-0164",
      itemId: "BK-risalah-islam-berkemajuan",
      itemSlug: "risalah-islam-berkemajuan",
      itemTitle: "Risalah Islam Berkemajuan",
      itemAuthor: "Pimpinan Pusat Muhammadiyah",
      itemCategory: "Akidah",
      cover: coverThemes.gold,
    memberNbm: "M-90412",
    memberName: "Siti Aminah, M.Pd.",
    memberBranch: "PCM Gondokusuman",
    branchCode: "PCM-GK-02",
    branchName: "Taman Baca PCM Gondokusuman",
    pickupMethod: "Titik Layanan Cabang (PCM)",
    returnMethod: "Titip Pengembalian Cabang (PCM)",
    requestedAt: "15 Des 2026, 08.15",
    dueAt: "29 Des 2026",
    status: "Menunggu Persetujuan",
    renewals: 0,
    overdueDays: 0,
  }),
  makeLoan({
    id: "TRX-2026-0163",
    itemId: "BK-hadis-tarjih-pilihan",
    itemSlug: "hadis-tarjih-pilihan",
    itemTitle: "Hadis Tarjih Pilihan",
    itemAuthor: "Tim Penyusun Hadis PDM",
    itemCategory: "Hadis",
    cover: coverThemes.teal,
    memberNbm: "M-88105",
    memberName: "Muhammad Ridwan",
    memberBranch: "PCM Kotagede",
    branchCode: "PCM-KG-03",
    branchName: "Taman Baca PCM Kotagede",
    pickupMethod: "Titik Layanan Cabang (PCM)",
    returnMethod: "Titip Pengembalian Cabang (PCM)",
    requestedAt: "15 Des 2026, 07.40",
    dueAt: "29 Des 2026",
    status: "Menunggu Persetujuan",
    renewals: 0,
    overdueDays: 0,
    }),
  makeLoan({
    id: "TRX-2026-0161",
    itemId: "BK-fikih-wakaf-produktif",
    itemSlug: "fikih-wakaf-produktif",
    itemTitle: "Fikih Wakaf Produktif",
    itemAuthor: "Majelis Wakaf & Kehartabendaan",
    itemCategory: "Fiqih",
    cover: coverThemes.emerald,
    memberNbm: "M-91208",
    memberName: "Hasanuddin Malik",
    memberBranch: "PCM Umbulharjo",
    branchCode: "PDM-YK-01",
    branchName: "Perpustakaan Pusat PDM Kota Yogyakarta",
    pickupMethod: "Meja Sirkulasi Pusat PDM",
    returnMethod: "Book Drop 24 Jam Lobi PDM",
    requestedAt: "14 Des 2026, 15.20",
    dueAt: "28 Des 2026",
    status: "Menunggu Persetujuan",
    renewals: 0,
    overdueDays: 0,
    }),
  makeLoan({
    id: "TRX-2026-0155",
    itemId: "BK-sirah-nabi-kepemimpinan",
    itemSlug: "sirah-nabi-kepemimpinan",
    itemTitle: "Sirah Nabi: Teladan Kepemimpinan",
    itemAuthor: "Dr. Abdul Munir",
    itemCategory: "Sejarah",
    cover: coverThemes.maroon,
    memberNbm: "M-89240",
    memberName: "Ahmad Fauzi",
    memberBranch: "PCM Mergangsan",
    branchCode: "PDM-YK-01",
    branchName: "Perpustakaan Pusat PDM Kota Yogyakarta",
    pickupMethod: "Meja Sirkulasi Pusat PDM",
    returnMethod: "Meja Sirkulasi Pusat PDM",
    requestedAt: "28 Nov 2026, 09.10",
    borrowedAt: "28 Nov 2026",
    dueAt: "12 Des 2026",
    status: "Terlambat",
    renewals: 1,
    overdueDays: 3,
    }),
  makeLoan({
    id: "TRX-2026-0152",
    itemId: "BK-doa-dzikir-harian",
    itemSlug: "doa-dzikir-harian",
    itemTitle: "Doa & Dzikir Harian",
    itemAuthor: "Majelis Tabligh PDM",
    itemCategory: "Ibadah",
    cover: coverThemes.emerald,
    memberNbm: "M-87531",
    memberName: "Nurhayati Rahmah",
    memberBranch: "PCM Jetis",
    branchCode: "PDM-YK-01",
    branchName: "Perpustakaan Pusat PDM Kota Yogyakarta",
    pickupMethod: "Kurir Lokal / Titip Pengurus",
    returnMethod: "Book Drop 24 Jam Lobi PDM",
    requestedAt: "25 Nov 2026, 13.05",
    borrowedAt: "25 Nov 2026",
    dueAt: "9 Des 2026",
    status: "Terlambat",
    renewals: 0,
    overdueDays: 6,
    }),
  makeLoan({
    id: "TRX-2026-0158",
    itemId: "BK-fiqih-tarjih-kontemporer",
    itemSlug: "fiqih-tarjih-kontemporer",
    itemTitle: "Fiqih Tarjih Kontemporer",
    itemAuthor: "Majelis Tarjih dan Tajdid PDM",
    itemCategory: "Tarjih",
    cover: coverThemes.emerald,
    memberNbm: "M-89240",
    memberName: "Ahmad Fauzi",
    memberBranch: "PCM Mergangsan",
    branchCode: "PDM-YK-01",
    branchName: "Perpustakaan Pusat PDM Kota Yogyakarta",
    pickupMethod: "Meja Sirkulasi Pusat PDM",
    returnMethod: "Book Drop 24 Jam Lobi PDM",
    requestedAt: "2 Des 2026, 10.00",
    borrowedAt: "2 Des 2026",
    dueAt: "16 Des 2026",
    status: "Dipinjam",
    renewals: 0,
    overdueDays: 0,
    }),
  makeLoan({
    id: "TRX-2026-0159",
    itemId: "BK-tafsir-al-quran-tematik",
    itemSlug: "tafsir-al-quran-tematik",
    itemTitle: "Tafsir Al-Qur'an Tematik",
    itemAuthor: "Lembaga Kajian Tafsir PDM",
    itemCategory: "Tafsir",
    cover: coverThemes.midnight,
    memberNbm: "M-92014",
    memberName: "Farhan Abdillah",
    memberBranch: "PCM Danurejan",
    branchCode: "PDM-YK-01",
    branchName: "Perpustakaan Pusat PDM Kota Yogyakarta",
    pickupMethod: "Meja Sirkulasi Pusat PDM",
    returnMethod: "Meja Sirkulasi Pusat PDM",
    requestedAt: "6 Des 2026, 11.30",
    borrowedAt: "6 Des 2026",
    dueAt: "20 Des 2026",
    status: "Dipinjam",
    renewals: 0,
    overdueDays: 0,
    }),
  makeLoan({
    id: "TRX-2026-0160",
    itemId: "BK-pendidikan-muhammadiyah",
    itemSlug: "pendidikan-muhammadiyah",
    itemTitle: "Pendidikan Muhammadiyah",
    itemAuthor: "Majelis Dikdasmen PDM",
    itemCategory: "Pendidikan",
    cover: coverThemes.forest,
    memberNbm: "M-90887",
    memberName: "Dr. Rahmat Hidayat",
    memberBranch: "PCM Kraton",
    branchCode: "PCM-KG-03",
    branchName: "Taman Baca PCM Kotagede",
    pickupMethod: "Titik Layanan Cabang (PCM)",
    returnMethod: "Titip Pengembalian Cabang (PCM)",
    requestedAt: "9 Des 2026, 14.12",
    borrowedAt: "9 Des 2026",
    dueAt: "23 Des 2026",
    status: "Dipinjam",
    renewals: 0,
    overdueDays: 0,
    }),
  makeLoan({
    id: "TRX-2026-0145",
    itemId: "BK-satu-abad-muhammadiyah",
    itemSlug: "satu-abad-muhammadiyah",
    itemTitle: "Satu Abad Muhammadiyah Beramal",
    itemAuthor: "Lembaga Pustaka dan Informasi",
    itemCategory: "Sejarah",
    cover: coverThemes.maroon,
    memberNbm: "M-86402",
    memberName: "H. Bambang Sutrisno",
    memberBranch: "PCM Wirobrajan",
    branchCode: "PDM-YK-01",
    branchName: "Perpustakaan Pusat PDM Kota Yogyakarta",
    pickupMethod: "Meja Sirkulasi Pusat PDM",
    returnMethod: "Meja Sirkulasi Pusat PDM",
    requestedAt: "18 Nov 2026, 09.45",
    borrowedAt: "18 Nov 2026",
    dueAt: "2 Des 2026",
    returnedAt: "1 Des 2026",
    status: "Dikembalikan",
    renewals: 0,
    overdueDays: 0,
    }),
  makeLoan({
    id: "TRX-2026-0141",
    itemId: "BK-akidah-islam-berkemajuan",
    itemSlug: "akidah-islam-berkemajuan",
    itemTitle: "Akidah Islam Berkemajuan",
    itemAuthor: "Majelis Tabligh PDM",
    itemCategory: "Akidah",
    cover: coverThemes.slate,
    memberNbm: "M-90412",
    memberName: "Siti Aminah, M.Pd.",
    memberBranch: "PCM Gondokusuman",
    branchCode: "PCM-GK-02",
    branchName: "Taman Baca PCM Gondokusuman",
    pickupMethod: "Titik Layanan Cabang (PCM)",
    returnMethod: "Titip Pengembalian Cabang (PCM)",
    requestedAt: "10 Nov 2026, 10.20",
    borrowedAt: "10 Nov 2026",
    dueAt: "24 Nov 2026",
    returnedAt: "22 Nov 2026",
    status: "Dikembalikan",
    renewals: 0,
    overdueDays: 0,
  }),
];

export const initialAdminMembers: AdminMember[] = [
  {
    id: "MBR-01",
    nbm: "M-89240",
    name: "Ahmad Fauzi",
    email: "nama@muhammadiyah.or.id",
    phone: "0812-3456-7890",
    branch: "PCM Mergangsan",
    ranting: "PRM Wirogunan",
    role: "Anggota",
    roleSlug: "anggota",
    status: "Aktif",
    activeLoans: 2,
    totalLoans: 14,
    joinedAt: "12 Jan 2024",
  },
  {
    id: "MBR-02",
    nbm: "PTG-002",
    name: "Siti Aminah, M.Pd.",
    email: "sirkulasi@muhammadiyah.or.id",
    phone: "0813-2211-4455",
    branch: "PCM Gondokusuman",
    ranting: "PRM Baciro",
    role: "Petugas Sirkulasi",
    roleSlug: "petugas-sirkulasi",
    status: "Aktif",
    activeLoans: 1,
    totalLoans: 22,
    joinedAt: "3 Mar 2023",
  },
  {
    id: "MBR-03",
    nbm: "M-88105",
    name: "Muhammad Ridwan",
    email: "m.ridwan@muhammadiyah.or.id",
    phone: "0856-7788-1122",
    branch: "PCM Kotagede",
    ranting: "PRM Purbayan",
    role: "Anggota",
    roleSlug: "anggota",
    status: "Aktif",
    activeLoans: 1,
    totalLoans: 9,
    joinedAt: "19 Jul 2024",
  },
  {
    id: "MBR-04",
    nbm: "M-91208",
    name: "Hasanuddin Malik",
    email: "hasanuddin@muhammadiyah.or.id",
    phone: "0821-4433-9900",
    branch: "PCM Umbulharjo",
    ranting: "PRM Pandeyan",
    role: "Anggota",
    roleSlug: "anggota",
    status: "Aktif",
    activeLoans: 1,
    totalLoans: 6,
    joinedAt: "5 Feb 2025",
  },
  {
    id: "MBR-05",
    nbm: "M-87531",
    name: "Nurhayati Rahmah",
    email: "nurhayati@muhammadiyah.or.id",
    phone: "0817-9900-3322",
    branch: "PCM Jetis",
    ranting: "PRM Cokrodiningratan",
    role: "Anggota",
    roleSlug: "anggota",
    status: "Aktif",
    activeLoans: 1,
    totalLoans: 11,
    joinedAt: "24 Agu 2023",
  },
  {
    id: "MBR-06",
    nbm: "M-92014",
    name: "Farhan Abdillah",
    email: "farhan.a@muhammadiyah.or.id",
    phone: "0852-1199-8877",
    branch: "PCM Danurejan",
    ranting: "PRM Suryatmajan",
    role: "Pustakawan Katalog",
    roleSlug: "pustakawan-katalog",
    status: "Aktif",
    activeLoans: 1,
    totalLoans: 17,
    joinedAt: "14 Nov 2024",
  },
  {
    id: "MBR-07",
    nbm: "ADM-001",
    name: "Ust. Hanif Pratama",
    email: "admin@muhammadiyah.or.id",
    phone: "0811-2839-4756",
    branch: "PDM Kota Yogyakarta",
    ranting: "Majelis Pustaka & Informasi",
    role: "Admin Perpustakaan",
    roleSlug: "admin-perpustakaan",
    status: "Aktif",
    activeLoans: 0,
    totalLoans: 19,
    joinedAt: "8 Mei 2023",
  },
  {
    id: "MBR-08",
    nbm: "SUP-001",
    name: "Drs. H. Syamsuddin, M.Ag.",
    email: "superadmin@muhammadiyah.or.id",
    phone: "0811-9001-2233",
    branch: "PDM Kota Yogyakarta",
    ranting: "Pimpinan Daerah",
    role: "Super Admin PDM",
    roleSlug: "super-admin",
    status: "Aktif",
    activeLoans: 0,
    totalLoans: 12,
    joinedAt: "1 Jan 2022",
  },
  {
    id: "MBR-09",
    nbm: "M-93510",
    name: "Aisyah Azzahra",
    email: "aisyah.z@muhammadiyah.or.id",
    phone: "0895-6677-1234",
    branch: "PCM Tegalrejo",
    ranting: "PRM Kricak",
    role: "Anggota",
    roleSlug: "anggota",
    status: "Menunggu",
    activeLoans: 0,
    totalLoans: 0,
    joinedAt: "14 Des 2026",
  },
  {
    id: "MBR-10",
    nbm: "M-86402",
    name: "H. Bambang Sutrisno",
    email: "bambang.s@muhammadiyah.or.id",
    phone: "0815-7890-2345",
    branch: "PCM Wirobrajan",
    ranting: "PRM Patangpuluhan",
    role: "Anggota",
    roleSlug: "anggota",
    status: "Nonaktif",
    activeLoans: 0,
    totalLoans: 8,
    joinedAt: "10 Sep 2022",
  },
];

export const defaultOperationalState: LibraryOperationalState = {
  catalog: initialAdminCatalog,
  loans: initialAdminLoans,
  members: initialAdminMembers,
  branches: initialLibraryBranches,
  rolePermissions: DEFAULT_ROLE_PERMISSIONS,
};

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
