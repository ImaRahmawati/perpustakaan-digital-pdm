import type { Metadata } from "next";
import { LocationManager } from "@/components/admin/location-manager";

export const metadata: Metadata = {
  title: "Lokasi & Layanan Daerah",
};

export default function AdminLokasiPage() {
  return <LocationManager />;
}
