"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AdminNotice } from "@/components/admin/admin-notice";
import { useAdminStore } from "@/components/admin-store";
import {
  hasPermissionTo,
  PERMISSIONS,
  ROLES,
  type PermissionDefinition,
  type RoleSlug,
} from "@/lib/rbac";

type RbacManagerProps = {
  currentUserRoleSlug: RoleSlug;
};

export function RbacManager({ currentUserRoleSlug }: RbacManagerProps) {
  const {
    members,
    rolePermissions,
    toggleRolePermission,
    resetRolePermissions,
  } = useAdminStore();
  const [selectedRole, setSelectedRole] =
    useState<RoleSlug>("admin-perpustakaan");
  const [notice, setNotice] = useState<string | null>(null);

  const canManageRoles = hasPermissionTo(
    { roleSlug: currentUserRoleSlug },
    "roles.manage",
    rolePermissions,
  );

  const groupedPermissions = useMemo(() => {
    const groups = new Map<string, PermissionDefinition[]>();
    for (const permission of PERMISSIONS) {
      const list = groups.get(permission.group) ?? [];
      list.push(permission);
      groups.set(permission.group, list);
    }
    return Array.from(groups.entries());
  }, []);

  const activeRole = ROLES.find((item) => item.slug === selectedRole) ?? ROLES[0];
  const activePerms = rolePermissions[selectedRole] ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-body-sm text-outline"
          >
            <Link href="/admin" className="hover:text-primary">
              Dashboard Admin
            </Link>
            <span aria-hidden className="material-symbols-outlined text-sm">
              chevron_right
            </span>
            <span className="text-on-surface-variant">
              Role &amp; Permission (RBAC)
            </span>
          </nav>
          <h2 className="mt-2 text-headline-sm text-on-surface">
            Manajemen Role &amp; Permission (Pola Spatie RBAC)
          </h2>
          <p className="mt-0.5 text-body-sm text-on-surface-variant">
            Atur struktur peran (<span className="font-mono">roles</span>), izin
            granular (<span className="font-mono">permissions</span>), dan
            pemetaan hak akses (<span className="font-mono">role_has_permissions</span>).
          </p>
        </div>

        {canManageRoles ? (
          <button
            type="button"
            onClick={() => {
              resetRolePermissions();
              setNotice("Matriks role & permission dikembalikan ke setelan awal.");
            }}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest px-4 text-label-lg text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary"
          >
            <span aria-hidden className="material-symbols-outlined text-lg">
              restart_alt
            </span>
            Reset Default
          </button>
        ) : null}
      </div>

      <AdminNotice message={notice} onDismiss={() => setNotice(null)} />

      {!canManageRoles ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-warning/30 bg-warning-container px-4 py-3 text-body-sm text-on-warning-container">
          <span
            aria-hidden
            className="material-symbols-outlined mt-px text-base"
          >
            lock
          </span>
          <span>
            Anda masuk dengan peran yang memiliki izin{" "}
            <strong className="font-mono">roles.view</strong> (mode baca).
            Hanya <strong>Super Admin PDM</strong> (<span className="font-mono">roles.manage</span>) yang dapat mengubah daftar izin pada matriks ini.
          </span>
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {ROLES.map((role) => {
          const active = selectedRole === role.slug;
          const permCount = (rolePermissions[role.slug] ?? []).length;
          const memberCount = members.filter(
            (member) => member.roleSlug === role.slug,
          ).length;

          return (
            <button
              key={role.slug}
              type="button"
              onClick={() => setSelectedRole(role.slug)}
              className={[
                "flex flex-col justify-between rounded-xl border p-4 text-left transition-all",
                active
                  ? "border-primary-container bg-primary-subtle shadow-level-2"
                  : "border-outline-variant bg-surface-container-lowest shadow-level-1 hover:border-primary-container/60",
              ].join(" ")}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${role.badgeTone}`}
                  >
                    guard: {role.guardName}
                  </span>
                  {active ? (
                    <span className="h-2 w-2 rounded-full bg-primary-container" />
                  ) : null}
                </div>
                <p className="mt-2.5 text-label-lg text-on-surface">
                  {role.name}
                </p>
                <p className="font-mono text-[11px] text-outline">{role.slug}</p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-outline-variant/60 pt-2.5 text-[11px] text-on-surface-variant">
                <span>{permCount} izin</span>
                <span>{memberCount} akun</span>
              </div>
            </button>
          );
        })}
      </div>

      <section className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-level-1">
        <div className="flex flex-col gap-2 border-b border-outline-variant/70 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-headline-sm text-on-surface">
                {activeRole.name}
              </h3>
              <span className="rounded bg-surface-container px-2 py-0.5 font-mono text-[11px] text-primary">
                {activeRole.slug}
              </span>
            </div>
            <p className="mt-1 text-body-sm text-on-surface-variant">
              {activeRole.description}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-primary-subtle px-3 py-1 text-label-sm text-primary">
            {activePerms.length} dari {PERMISSIONS.length} izin aktif
          </span>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {groupedPermissions.map(([groupName, groupPerms]) => (
            <div
              key={groupName}
              className="rounded-xl border border-outline-variant/80 bg-surface p-4"
            >
              <h4 className="text-label-md uppercase tracking-[0.06em] text-primary">
                {groupName}
              </h4>
              <div className="mt-3 space-y-2.5">
                {groupPerms.map((permission) => {
                  const enabled = activePerms.includes(permission.name);
                  const locked =
                    !canManageRoles || selectedRole === "super-admin";
                  return (
                    <label
                      key={permission.name}
                      className={[
                        "flex items-start justify-between gap-3 rounded-lg border bg-surface-container-lowest p-3 transition-colors",
                        enabled
                          ? "border-primary-fixed"
                          : "border-outline-variant/70 opacity-80",
                        locked ? "cursor-default" : "cursor-pointer",
                      ].join(" ")}
                    >
                      <div className="min-w-0">
                        <p className="text-label-md text-on-surface">
                          {permission.label}
                        </p>
                        <p className="font-mono text-[11px] text-primary">
                          {permission.name}
                        </p>
                        <p className="mt-0.5 text-[12px] text-on-surface-variant">
                          {permission.description}
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={enabled}
                        disabled={locked}
                        onChange={() => {
                          toggleRolePermission(selectedRole, permission.name);
                          setNotice(
                            `Permission "${permission.name}" untuk role ${activeRole.name} diperbarui.`,
                          );
                        }}
                        className="mt-1 h-4 w-4 shrink-0 rounded border-outline-variant accent-primary-container"
                      />
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
