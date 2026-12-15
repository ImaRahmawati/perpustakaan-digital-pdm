export type PickupMethod =
  | "Meja Sirkulasi Pusat PDM"
  | "Titik Layanan Cabang (PCM)"
  | "Kurir Lokal / Titip Pengurus";

export type ReturnMethod =
  | "Meja Sirkulasi Pusat PDM"
  | "Book Drop 24 Jam Lobi PDM"
  | "Titip Pengembalian Cabang (PCM)";

export type LibraryBranch = {
  id: string;
  code: string;
  name: string;
  daerah: string;
  type: "Perpustakaan Pusat PDM" | "Taman Baca Cabang (PCM)";
  address: string;
  serviceHours: string;
  picName: string;
  phone: string;
  hasBookDrop: boolean;
  active: boolean;
};

export const LOAN_POLICY = {
  loanDurationDays: 14,
  maxActiveLoans: 3,
  maxRenewals: 2,
  renewalDurationDays: 7,
  pickupHoldHours: 48,
  finePerDay: 1000,
} as const;

export const PICKUP_METHODS: Array<{
  value: PickupMethod;
  label: string;
  description: string;
  icon: string;
}> = [
  {
    value: "Meja Sirkulasi Pusat PDM",
    label: "Ambil di Meja Sirkulasi Pusat PDM",
    description:
      "Pengambilan langsung di Gedung Dakwah Muhammadiyah dengan menunjukkan Bukti Transaksi & NBM (batas ambil 2 × 24 jam).",
    icon: "storefront",
  },
  {
    value: "Titik Layanan Cabang (PCM)",
    label: "Ambil di Titik Layanan Cabang (PCM)",
    description:
      "Buku fisik dikirim melalui kurir internal ke Taman Baca PCM terdekat yang Anda pilih dalam 1–2 hari kerja.",
    icon: "local_library",
  },
  {
    value: "Kurir Lokal / Titip Pengurus",
    label: "Kurir Lokal / Titip Pengurus PCM",
    description:
      "Pengantaran kolektif melalui pengurus PCM/PRM atau kurir dalam kota bagi anggota terverifikasi.",
    icon: "local_shipping",
  },
];

export const RETURN_METHODS: Array<{
  value: ReturnMethod;
  label: string;
  description: string;
  icon: string;
}> = [
  {
    value: "Meja Sirkulasi Pusat PDM",
    label: "Serahkan di Meja Sirkulasi Pusat PDM",
    description:
      "Petugas memeriksa kondisi buku fisik dan langsung menerbitkan status verifikasi selesai pada Bukti Transaksi.",
    icon: "assignment_turned_in",
  },
  {
    value: "Book Drop 24 Jam Lobi PDM",
    label: "Book Drop 24 Jam (Lobi Gedung Dakwah PDM)",
    description:
      "Masukkan buku beserta slip kode bukti ke kotak pengembalian mandiri. Verifikasi diproses petugas maksimal 1 hari kerja.",
    icon: "inventory_2",
  },
  {
    value: "Titip Pengembalian Cabang (PCM)",
    label: "Titip di Taman Baca Cabang (PCM)",
    description:
      "Serahkan buku ke petugas Taman Baca PCM setempat dan tunjukkan kode bukti agar dicatat untuk dikirim ke PDM.",
    icon: "location_city",
  },
];

export const initialLibraryBranches: LibraryBranch[] = [
  {
    id: "LOC-PDM-01",
    code: "PDM-YK-01",
    name: "Perpustakaan Pusat PDM Kota Yogyakarta",
    daerah: "PDM Kota Yogyakarta",
    type: "Perpustakaan Pusat PDM",
    address: "Gedung Dakwah Muhammadiyah Lt. 1–2, Jl. Sultan Agung No. 14, Yogyakarta",
    serviceHours: "Senin–Sabtu, 08.00–16.00 WIB",
    picName: "Ust. Hanif Pratama",
    phone: "(0274) 375-114",
    hasBookDrop: true,
    active: true,
  },
  {
    id: "LOC-PCM-02",
    code: "PCM-GK-02",
    name: "Taman Baca PCM Gondokusuman",
    daerah: "PCM Gondokusuman",
    type: "Taman Baca Cabang (PCM)",
    address: "Komplek Pusat Dakwah Gondokusuman, Jl. Suroto No. 8, Yogyakarta",
    serviceHours: "Senin–Jumat, 08.30–15.30 WIB",
    picName: "Siti Aminah, M.Pd.",
    phone: "0813-2211-4455",
    hasBookDrop: false,
    active: true,
  },
  {
    id: "LOC-PCM-03",
    code: "PCM-KG-03",
    name: "Taman Baca PCM Kotagede",
    daerah: "PCM Kotagede",
    type: "Taman Baca Cabang (PCM)",
    address: "Pusat Dakwah Muhammadiyah Kotagede, Jl. Kemasan No. 42, Yogyakarta",
    serviceHours: "Senin–Sabtu, 09.00–15.00 WIB",
    picName: "Muhammad Ridwan",
    phone: "0856-7788-1122",
    hasBookDrop: true,
    active: true,
  },
  {
    id: "LOC-PCM-04",
    code: "PCM-UH-04",
    name: "Layanan Literasi PCM Umbulharjo",
    daerah: "PCM Umbulharjo",
    type: "Taman Baca Cabang (PCM)",
    address: "Kantor PCM Umbulharjo, Jl. Veteran No. 105, Yogyakarta",
    serviceHours: "Senin–Jumat, 08.00–15.30 WIB",
    picName: "Hasanuddin Malik",
    phone: "0821-4433-9900",
    hasBookDrop: false,
    active: true,
  },
];

export function generateReceiptCode(transactionId: string): string {
  const suffix = transactionId.replace(/[^A-Za-z0-9]/g, "").slice(-6);
  return `BKT-PDM-${suffix.toUpperCase()}`;
}

export function generateReceiptPin(seed: string): string {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) % 900000;
  }
  return String(100000 + Math.abs(hash)).slice(0, 6);
}
