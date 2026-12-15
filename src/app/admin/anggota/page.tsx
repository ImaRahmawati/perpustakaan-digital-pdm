import type { Metadata } from "next";
import { MemberManager } from "@/components/admin/member-manager";

export const metadata: Metadata = {
  title: "Manajemen Data Anggota (NBM)",
};

export default function AdminAnggotaPage() {
  return <MemberManager />;
}
