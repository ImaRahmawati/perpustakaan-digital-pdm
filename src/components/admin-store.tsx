"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultOperationalState,
  type AdminCatalogItem,
  type AdminLoanRecord,
  type AdminMember,
  type CollectionFormat,
  type CollectionKind,
  type LibraryOperationalState,
  type MemberStatus,
} from "@/lib/admin";
import { coverThemes } from "@/lib/library";
import type { LibraryBranch } from "@/lib/library-ops";
import {
  LIBRARY_SYNC_EVENT,
  loadOperationalState,
  saveOperationalState,
} from "@/lib/library-storage";
import {
  DEFAULT_ROLE_PERMISSIONS,
  getRoleDefinition,
  type PermissionName,
  type RolePermissionMatrix,
  type RoleSlug,
} from "@/lib/rbac";

export type CatalogFormValues = {
  kind: CollectionKind;
  title: string;
  subtitle: string;
  author: string;
  publisher: string;
  year: number;
  category: string;
  code: string;
  isbn: string;
  format: CollectionFormat;
  branchCode: string;
  branchName: string;
  shelfLocation: string;
  copiesTotal: number;
  copiesAvailable: number;
  coverKey: string;
  description: string;
};

export type MemberFormValues = {
  nbm: string;
  name: string;
  email: string;
  phone: string;
  branch: string;
  ranting: string;
  roleSlug: RoleSlug;
  status: MemberStatus;
};

export type BranchFormValues = {
  code: string;
  name: string;
  daerah: string;
  type: LibraryBranch["type"];
  address: string;
  serviceHours: string;
  picName: string;
  phone: string;
  hasBookDrop: boolean;
  active: boolean;
};

type AdminContextValue = {
  catalog: AdminCatalogItem[];
  loans: AdminLoanRecord[];
  members: AdminMember[];
  branches: LibraryBranch[];
  rolePermissions: RolePermissionMatrix;
  stats: {
    totalBooks: number;
    totalBookCopies: number;
    totalDecisions: number;
    activeAndPendingLoans: number;
    pendingLoans: number;
    overdueLoans: number;
    totalMembers: number;
    activeMembers: number;
    activeBranches: number;
    lowStockCount: number;
  };
  addCatalogItem: (values: CatalogFormValues) => AdminCatalogItem;
  updateCatalogItem: (id: string, values: CatalogFormValues) => void;
  deleteCatalogItem: (id: string) => void;
  approveLoan: (loanId: string) => string;
  rejectLoan: (loanId: string) => string;
  completeLoan: (loanId: string) => string;
  addMember: (values: MemberFormValues) => AdminMember;
  updateMember: (id: string, values: MemberFormValues) => void;
  toggleMemberStatus: (id: string) => MemberStatus;
  addBranch: (values: BranchFormValues) => LibraryBranch;
  updateBranch: (id: string, values: BranchFormValues) => void;
  toggleRolePermission: (roleSlug: RoleSlug, permission: PermissionName) => void;
  resetRolePermissions: () => void;
};

const AdminContext = createContext<AdminContextValue | null>(null);

function formatShortDate(date: Date): string {
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function addDays(date: Date, days: number): string {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return formatShortDate(next);
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LibraryOperationalState>(
    defaultOperationalState,
  );

  useEffect(() => {
    setState(loadOperationalState());

    function handleSync() {
      setState(loadOperationalState());
    }

    window.addEventListener(LIBRARY_SYNC_EVENT, handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener(LIBRARY_SYNC_EVENT, handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  const commitState = useCallback(
    (updater: (prev: LibraryOperationalState) => LibraryOperationalState) => {
      setState((prev) => {
        const next = updater(prev);
        saveOperationalState(next);
        return next;
      });
    },
    [],
  );

  const addCatalogItem = useCallback(
    (values: CatalogFormValues) => {
      const theme = coverThemes[values.coverKey] ?? coverThemes.emerald;
      const prefix = values.kind === "Putusan" ? "PT" : "BK";
      const created: AdminCatalogItem = {
        id: `${prefix}-${Date.now().toString(36)}`,
        ...values,
        cover: theme,
      };
      commitState((prev) => ({
        ...prev,
        catalog: [created, ...prev.catalog],
      }));
      return created;
    },
    [commitState],
  );

  const updateCatalogItem = useCallback(
    (id: string, values: CatalogFormValues) => {
      const theme = coverThemes[values.coverKey] ?? coverThemes.emerald;
      commitState((prev) => ({
        ...prev,
        catalog: prev.catalog.map((item) =>
          item.id === id ? { ...item, ...values, cover: theme } : item,
        ),
      }));
    },
    [commitState],
  );

  const deleteCatalogItem = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        catalog: prev.catalog.filter((item) => item.id !== id),
      }));
    },
    [commitState],
  );

  const approveLoan = useCallback(
    (loanId: string) => {
      const target = state.loans.find((item) => item.id === loanId);
      if (!target) return "Transaksi tidak ditemukan.";

      const now = new Date();
      commitState((prev) => ({
        ...prev,
        loans: prev.loans.map((item) =>
          item.id === loanId
            ? {
                ...item,
                status: "Dipinjam",
                borrowedAt: formatShortDate(now),
                dueAt: addDays(now, 14),
                overdueDays: 0,
                fineAmount: 0,
              }
            : item,
        ),
        catalog: prev.catalog.map((book) =>
          book.id === target.itemId
            ? {
                ...book,
                copiesAvailable: Math.max(0, book.copiesAvailable - 1),
              }
            : book,
        ),
        members: prev.members.map((member) =>
          member.nbm === target.memberNbm
            ? {
                ...member,
                activeLoans: member.activeLoans + 1,
                totalLoans: member.totalLoans + 1,
              }
            : member,
        ),
      }));

      return `Peminjaman "${target.itemTitle}" disetujui. Bukti ${target.receiptCode} siap digunakan untuk pengambilan di ${target.branchName}.`;
    },
    [commitState, state.loans],
  );

  const rejectLoan = useCallback(
    (loanId: string) => {
      const target = state.loans.find((item) => item.id === loanId);
      if (!target) return "Transaksi tidak ditemukan.";

      commitState((prev) => ({
        ...prev,
        loans: prev.loans.map((item) =>
          item.id === loanId ? { ...item, status: "Ditolak" } : item,
        ),
      }));

      return `Permintaan peminjaman ${target.id} telah ditolak.`;
    },
    [commitState, state.loans],
  );

  const completeLoan = useCallback(
    (loanId: string) => {
      const target = state.loans.find((item) => item.id === loanId);
      if (!target) return "Transaksi tidak ditemukan.";

      const today = formatShortDate(new Date());
      commitState((prev) => ({
        ...prev,
        loans: prev.loans.map((item) =>
          item.id === loanId
            ? {
                ...item,
                status: "Dikembalikan",
                returnedAt: today,
              }
            : item,
        ),
        catalog: prev.catalog.map((book) =>
          book.id === target.itemId
            ? {
                ...book,
                copiesAvailable: Math.min(
                  book.copiesTotal,
                  book.copiesAvailable + 1,
                ),
              }
            : book,
        ),
        members: prev.members.map((member) =>
          member.nbm === target.memberNbm
            ? {
                ...member,
                activeLoans: Math.max(0, member.activeLoans - 1),
              }
            : member,
        ),
      }));

      return `Pengembalian "${target.itemTitle}" (${target.receiptCode}) diverifikasi selesai melalui ${target.returnMethod}.`;
    },
    [commitState, state.loans],
  );

  const addMember = useCallback(
    (values: MemberFormValues) => {
      const roleDef = getRoleDefinition(values.roleSlug);
      const created: AdminMember = {
        id: `MBR-${Date.now().toString(36)}`,
        ...values,
        role: roleDef.name,
        activeLoans: 0,
        totalLoans: 0,
        joinedAt: formatShortDate(new Date()),
      };
      commitState((prev) => ({
        ...prev,
        members: [created, ...prev.members],
      }));
      return created;
    },
    [commitState],
  );

  const updateMember = useCallback(
    (id: string, values: MemberFormValues) => {
      const roleDef = getRoleDefinition(values.roleSlug);
      commitState((prev) => ({
        ...prev,
        members: prev.members.map((member) =>
          member.id === id
            ? { ...member, ...values, role: roleDef.name }
            : member,
        ),
      }));
    },
    [commitState],
  );

  const toggleMemberStatus = useCallback(
    (id: string): MemberStatus => {
      const target = state.members.find((item) => item.id === id);
      const nextStatus: MemberStatus =
        target?.status === "Aktif" ? "Nonaktif" : "Aktif";
      commitState((prev) => ({
        ...prev,
        members: prev.members.map((member) =>
          member.id === id ? { ...member, status: nextStatus } : member,
        ),
      }));
      return nextStatus;
    },
    [commitState, state.members],
  );

  const addBranch = useCallback(
    (values: BranchFormValues) => {
      const created: LibraryBranch = {
        id: `LOC-${Date.now().toString(36).toUpperCase()}`,
        ...values,
      };
      commitState((prev) => ({
        ...prev,
        branches: [...prev.branches, created],
      }));
      return created;
    },
    [commitState],
  );

  const updateBranch = useCallback(
    (id: string, values: BranchFormValues) => {
      commitState((prev) => ({
        ...prev,
        branches: prev.branches.map((branch) =>
          branch.id === id ? { ...branch, ...values } : branch,
        ),
      }));
    },
    [commitState],
  );

  const toggleRolePermission = useCallback(
    (roleSlug: RoleSlug, permission: PermissionName) => {
      if (roleSlug === "super-admin") return;
      commitState((prev) => {
        const current = prev.rolePermissions[roleSlug] ?? [];
        const exists = current.includes(permission);
        const updated = exists
          ? current.filter((item) => item !== permission)
          : [...current, permission];
        return {
          ...prev,
          rolePermissions: {
            ...prev.rolePermissions,
            [roleSlug]: updated,
          },
        };
      });
    },
    [commitState],
  );

  const resetRolePermissions = useCallback(() => {
    commitState((prev) => ({
      ...prev,
      rolePermissions: DEFAULT_ROLE_PERMISSIONS,
    }));
  }, [commitState]);

  const stats = useMemo(() => {
    const bookItems = state.catalog.filter((item) => item.kind === "Buku");
    const decisionItems = state.catalog.filter(
      (item) => item.kind === "Putusan",
    );
    const pendingLoans = state.loans.filter(
      (loan) => loan.status === "Menunggu Persetujuan",
    ).length;
    const overdueLoans = state.loans.filter(
      (loan) => loan.status === "Terlambat",
    ).length;
    const activeLoans = state.loans.filter(
      (loan) => loan.status === "Dipinjam",
    ).length;

    return {
      totalBooks: bookItems.length,
      totalBookCopies: bookItems.reduce((sum, item) => sum + item.copiesTotal, 0),
      totalDecisions: decisionItems.length,
      activeAndPendingLoans: pendingLoans + activeLoans + overdueLoans,
      pendingLoans,
      overdueLoans,
      totalMembers: state.members.length,
      activeMembers: state.members.filter((member) => member.status === "Aktif")
        .length,
      activeBranches: state.branches.filter((branch) => branch.active).length,
      lowStockCount: bookItems.filter((item) => item.copiesAvailable <= 2)
        .length,
    };
  }, [state]);

  const value = useMemo<AdminContextValue>(
    () => ({
      catalog: state.catalog,
      loans: state.loans,
      members: state.members,
      branches: state.branches,
      rolePermissions: state.rolePermissions,
      stats,
      addCatalogItem,
      updateCatalogItem,
      deleteCatalogItem,
      approveLoan,
      rejectLoan,
      completeLoan,
      addMember,
      updateMember,
      toggleMemberStatus,
      addBranch,
      updateBranch,
      toggleRolePermission,
      resetRolePermissions,
    }),
    [
      state,
      stats,
      addCatalogItem,
      updateCatalogItem,
      deleteCatalogItem,
      approveLoan,
      rejectLoan,
      completeLoan,
      addMember,
      updateMember,
      toggleMemberStatus,
      addBranch,
      updateBranch,
      toggleRolePermission,
      resetRolePermissions,
    ],
  );

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
}

export function useAdminStore() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdminStore harus digunakan di dalam AdminProvider.");
  }
  return ctx;
}
