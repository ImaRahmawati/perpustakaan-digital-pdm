import type { Metadata } from "next";
import { AdminDashboardView } from "@/components/admin/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard Admin",
};

export default function AdminDashboardPage() {
  return <AdminDashboardView />;
}
