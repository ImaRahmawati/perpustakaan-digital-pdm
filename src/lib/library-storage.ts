import {
  defaultOperationalState,
  type AdminLoanRecord,
  type LibraryOperationalState,
} from "@/lib/admin";
import type { Book } from "@/lib/library";
import {
  generateReceiptCode,
  generateReceiptPin,
  LOAN_POLICY,
  type PickupMethod,
  type ReturnMethod,
} from "@/lib/library-ops";

export const LIBRARY_STORAGE_KEY = "pdm_library_state_v1";
export const LIBRARY_SYNC_EVENT = "pdm-library-state-updated";

export function loadOperationalState(): LibraryOperationalState {
  if (typeof window === "undefined") {
    return defaultOperationalState;
  }

  try {
    const raw = window.localStorage.getItem(LIBRARY_STORAGE_KEY);
    if (!raw) return defaultOperationalState;
    const parsed = JSON.parse(raw) as Partial<LibraryOperationalState>;
    return {
      catalog:
        Array.isArray(parsed.catalog) && parsed.catalog.length > 0
          ? parsed.catalog
          : defaultOperationalState.catalog,
      loans:
        Array.isArray(parsed.loans) && parsed.loans.length > 0
          ? parsed.loans
          : defaultOperationalState.loans,
      members:
        Array.isArray(parsed.members) && parsed.members.length > 0
          ? parsed.members
          : defaultOperationalState.members,
      branches:
        Array.isArray(parsed.branches) && parsed.branches.length > 0
          ? parsed.branches
          : defaultOperationalState.branches,
      rolePermissions: parsed.rolePermissions
        ? {
            ...defaultOperationalState.rolePermissions,
            ...parsed.rolePermissions,
          }
        : defaultOperationalState.rolePermissions,
    };
  } catch {
    return defaultOperationalState;
  }
}

export function saveOperationalState(state: LibraryOperationalState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event(LIBRARY_SYNC_EVENT));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(date: Date): string {
  const datePart = formatDate(date);
  const timePart = date
    .toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
    .replace(":", ".");
  return `${datePart}, ${timePart}`;
}

function addDays(date: Date, days: number): string {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return formatDate(next);
}

export type CreateBorrowInput = {
  book: Book;
  memberNbm: string;
  memberName: string;
  memberBranch: string;
  branchCode: string;
  branchName: string;
  pickupMethod: PickupMethod;
  returnMethod: ReturnMethod;
};

export function submitMemberBorrowRequest(
  input: CreateBorrowInput,
): AdminLoanRecord {
  const state = loadOperationalState();
  const now = new Date();
  const id = `TRX-${now.getFullYear()}-${String(1000 + state.loans.length + 1)}`;

  const record: AdminLoanRecord = {
    id,
    receiptCode: generateReceiptCode(id),
    receiptPin: generateReceiptPin(`${id}:${input.memberNbm}`),
    itemId: `BK-${input.book.slug}`,
    itemSlug: input.book.slug,
    itemTitle: input.book.title,
    itemAuthor: input.book.author,
    itemCategory: input.book.category,
    cover: input.book.cover,
    memberNbm: input.memberNbm,
    memberName: input.memberName,
    memberBranch: input.memberBranch,
    branchCode: input.branchCode,
    branchName: input.branchName,
    pickupMethod: input.pickupMethod,
    returnMethod: input.returnMethod,
    requestedAt: formatDateTime(now),
    dueAt: addDays(now, LOAN_POLICY.loanDurationDays),
    status: "Menunggu Persetujuan",
    renewals: 0,
    overdueDays: 0,
    finePerDay: LOAN_POLICY.finePerDay,
    fineAmount: 0,
  };

  saveOperationalState({
    ...state,
    loans: [record, ...state.loans],
  });

  return record;
}

export function renewMemberLoanRecord(loanId: string): {
  ok: boolean;
  message: string;
  loans: AdminLoanRecord[];
} {
  const state = loadOperationalState();
  const target = state.loans.find((item) => item.id === loanId);
  if (!target) {
    return { ok: false, message: "Transaksi tidak ditemukan.", loans: state.loans };
  }
  if (target.status === "Terlambat") {
    return {
      ok: false,
      message: "Koleksi terlambat tidak dapat diperpanjang.",
      loans: state.loans,
    };
  }
  if (target.renewals >= LOAN_POLICY.maxRenewals) {
    return {
      ok: false,
      message: `Perpanjangan maksimal ${LOAN_POLICY.maxRenewals} kali telah tercapai.`,
      loans: state.loans,
    };
  }

  const nextDue = addDays(new Date(), LOAN_POLICY.renewalDurationDays);
  const nextLoans = state.loans.map((item) =>
    item.id === loanId
      ? {
          ...item,
          dueAt: nextDue,
          renewals: item.renewals + 1,
          status: "Dipinjam" as const,
        }
      : item,
  );
  saveOperationalState({ ...state, loans: nextLoans });

  return {
    ok: true,
    message: `Perpanjangan berhasil. ${target.itemTitle} kini jatuh tempo ${nextDue}.`,
    loans: nextLoans,
  };
}

export function updateMemberReturnChannel(
  loanId: string,
  returnMethod: ReturnMethod,
): AdminLoanRecord[] {
  const state = loadOperationalState();
  const nextLoans = state.loans.map((item) =>
    item.id === loanId ? { ...item, returnMethod } : item,
  );
  saveOperationalState({ ...state, loans: nextLoans });
  return nextLoans;
}
