import { books, type Book } from "@/lib/library";

export type LoanStatus = "Aktif" | "Jatuh tempo" | "Terlambat" | "Selesai";

export type Loan = {
  id: string;
  book: Book;
  borrowedAt: string;
  dueAt: string;
  returnedAt?: string;
  status: LoanStatus;
  renewals: number;
};

export type HistoryEntry = {
  id: string;
  book: Book;
  borrowedAt: string;
  returnedAt: string;
  rating?: number;
};

export type Activity = {
  id: string;
  icon: string;
  title: string;
  description: string;
  time: string;
};

function book(slug: string): Book {
  const found = books.find((item) => item.slug === slug);
  if (!found) throw new Error(`Buku tidak ditemukan: ${slug}`);
  return found;
}

export const initialLoans: Loan[] = [
  {
    id: "LN-2026-0142",
    book: book("fiqih-tarjih-kontemporer"),
    borrowedAt: "2 Desember 2026",
    dueAt: "16 Desember 2026",
    status: "Aktif",
    renewals: 0,
  },
  {
    id: "LN-2026-0138",
    book: book("sirah-nabi-kepemimpinan"),
    borrowedAt: "28 November 2026",
    dueAt: "12 Desember 2026",
    status: "Terlambat",
    renewals: 1,
  },
  {
    id: "LN-2026-0151",
    book: book("jurnal-tarjih-vol-12"),
    borrowedAt: "10 Desember 2026",
    dueAt: "24 Desember 2026",
    status: "Aktif",
    renewals: 0,
  },
];

export const historyEntries: HistoryEntry[] = [
  {
    id: "LN-2026-0098",
    book: book("tafsir-al-quran-tematik"),
    borrowedAt: "2 November 2026",
    returnedAt: "14 November 2026",
    rating: 5,
  },
  {
    id: "LN-2026-0071",
    book: book("akidah-islam-berkemajuan"),
    borrowedAt: "8 Oktober 2026",
    returnedAt: "21 Oktober 2026",
    rating: 5,
  },
  {
    id: "LN-2026-0055",
    book: book("pendidikan-muhammadiyah"),
    borrowedAt: "19 September 2026",
    returnedAt: "30 September 2026",
    rating: 4,
  },
  {
    id: "LN-2026-0033",
    book: book("doa-dzikir-harian"),
    borrowedAt: "4 Agustus 2026",
    returnedAt: "18 Agustus 2026",
  },
  {
    id: "LN-2025-0912",
    book: book("satu-abad-muhammadiyah"),
    borrowedAt: "12 Desember 2025",
    returnedAt: "27 Desember 2025",
    rating: 4,
  },
];

export const savedBooks = [
  book("risalah-islam-berkemajuan"),
  book("manuskrip-ulama-pdm"),
  book("hadis-tarjih-pilihan"),
  book("fikih-wakaf-produktif"),
  book("tafsir-al-quran-tematik"),
];

export const activities: Activity[] = [
  {
    id: "a1",
    icon: "menu_book",
    title: "Memulai peminjaman",
    description: "Fiqih Tarjih Kontemporer · jatuh tempo 16 Desember 2026",
    time: "Hari ini, 09.42",
  },
  {
    id: "a2",
    icon: "bookmark_added",
    title: "Menyimpan koleksi",
    description: "Manuskrip Ulama PDM masuk ke daftar tersimpan",
    time: "Kemarin, 20.15",
  },
  {
    id: "a3",
    icon: "auto_stories",
    title: "Menyelesaikan bacaan",
    description: "Tafsir Al-Qur'an Tematik · 6 bab selesai",
    time: "14 November 2026",
  },
  {
    id: "a4",
    icon: "workspace_premium",
    title: "Verifikasi keanggotaan diperbarui",
    description: "Status anggota aktif berlaku sampai Desember 2027",
    time: "8 November 2026",
  },
];

export const readingProgress = [
  {
    book: book("fiqih-tarjih-kontemporer"),
    chapter: "Bab 4 · Zakat dan Keadilan Sosial",
    percent: 58,
    lastRead: "Hari ini, 09.50",
  },
  {
    book: book("manuskrip-ulama-pdm"),
    chapter: "Pengantar katalog",
    percent: 22,
    lastRead: "Kemarin, 20.20",
  },
];

export const recommendedBooks = [
  book("akidah-islam-berkemajuan"),
  book("pendidikan-muhammadiyah"),
  book("satu-abad-muhammadiyah"),
];

export type MemberStats = {
  activeLoans: number;
  dueSoon: number;
  saved: number;
  fines: number;
  pagesRead: number;
};

export function getMemberStats(loans: Loan[] = initialLoans): MemberStats {
  return {
    activeLoans: loans.filter((loan) => loan.status !== "Selesai").length,
    dueSoon: loans.filter(
      (loan) => loan.status === "Aktif" || loan.status === "Jatuh tempo",
    ).length,
    saved: savedBooks.length,
    fines: 0,
    pagesRead: 1248,
  };
}
