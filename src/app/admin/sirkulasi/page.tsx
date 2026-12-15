import type { Metadata } from "next";
import { CirculationManager } from "@/components/admin/circulation-manager";

export const metadata: Metadata = {
  title: "Sirkulasi Peminjaman & Pengembalian",
};

export default function AdminSirkulasiPage() {
  return <CirculationManager />;
}
