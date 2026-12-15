import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { RbacManager } from "@/components/admin/rbac-manager";
import { hasPermissionTo } from "@/lib/rbac";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Role & Permission (RBAC)",
};

export default async function AdminAksesPage() {
  const session = await getSession();
  if (!session) {
    redirect("/?next=/admin/akses");
  }
  if (!hasPermissionTo(session, "roles.view")) {
    redirect("/admin");
  }

  return <RbacManager currentUserRoleSlug={session.roleSlug} />;
}
