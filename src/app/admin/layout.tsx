import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin-shell";
import { AdminProvider } from "@/components/admin-store";
import { hasPermissionTo } from "@/lib/rbac";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: {
    default: "Admin Perpustakaan",
    template: "%s | Admin Perpustakaan PDM",
  },
  description:
    "Panel administrasi Perpustakaan Digital Majelis PDM: kelola katalog buku & putusan, sirkulasi peminjaman, lokasi layanan daerah, data anggota NBM, dan hak akses.",
};

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getSession();
  if (!session) {
    redirect("/?next=/admin");
  }

  if (!hasPermissionTo(session, "dashboard.view")) {
    redirect("/dashboard");
  }

  return (
    <AdminProvider>
      <AdminShell user={session}>{children}</AdminShell>
    </AdminProvider>
  );
}
