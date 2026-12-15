import type { Metadata } from "next";
import { CatalogManager } from "@/components/admin/catalog-manager";

export const metadata: Metadata = {
  title: "Kelola Katalog Buku & Putusan",
};

type AdminKatalogPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function AdminKatalogPage({
  searchParams,
}: AdminKatalogPageProps) {
  const params = await searchParams;
  const openAddOnMount = params.tambah === "1";

  return <CatalogManager openAddOnMount={openAddOnMount} />;
}
