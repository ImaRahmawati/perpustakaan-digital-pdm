import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { MemberShell } from "@/components/member-shell";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Ruang Anggota",
  description:
    "Ruang anggota Perpustakaan Digital Majelis PDM: peminjaman, koleksi tersimpan, riwayat bacaan, dan profil keanggotaan.",
};

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getSession();
  if (!session) {
    redirect("/?next=/dashboard");
  }

  return <MemberShell user={session}>{children}</MemberShell>;
}
