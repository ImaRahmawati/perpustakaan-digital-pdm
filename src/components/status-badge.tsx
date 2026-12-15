import type { Availability } from "@/lib/library";

export type BadgeStatus =
  | Availability
  | "Aktif"
  | "Jatuh tempo"
  | "Terlambat"
  | "Selesai"
  | "Menunggu Persetujuan"
  | "Dikembalikan"
  | "Menunggu"
  | "Nonaktif"
  | "Ditolak";

type StatusBadgeProps = {
  status: BadgeStatus;
  variant?: "default" | "circulation";
  className?: string;
};

const styles: Record<string, string> = {
  Tersedia: "bg-success-container text-on-success-container",
  Terbatas: "bg-warning-container text-on-warning-container",
  Dipinjam: "bg-surface-container text-on-surface-variant",
  Dipesan: "bg-[#fef3c7] text-[#92400e]",
  Aktif: "bg-success-container text-on-success-container",
  "Jatuh tempo": "bg-warning-container text-on-warning-container",
  "Menunggu Persetujuan": "bg-warning-container text-on-warning-container",
  Menunggu: "bg-warning-container text-on-warning-container",
  Terlambat: "bg-error-container text-on-error-container",
  Ditolak: "bg-error-container text-on-error-container",
  Nonaktif: "bg-surface-container text-on-surface-variant",
  Selesai: "bg-surface-container text-on-surface-variant",
  Dikembalikan: "bg-surface-container text-on-surface-variant",
};

const dots: Record<string, string> = {
  Tersedia: "bg-success",
  Terbatas: "bg-warning",
  Dipinjam: "bg-outline",
  Dipesan: "bg-warning",
  Aktif: "bg-success",
  "Jatuh tempo": "bg-warning",
  "Menunggu Persetujuan": "bg-warning",
  Menunggu: "bg-warning",
  Terlambat: "bg-error",
  Ditolak: "bg-error",
  Nonaktif: "bg-outline",
  Selesai: "bg-outline",
  Dikembalikan: "bg-outline",
};

export function StatusBadge({
  status,
  variant = "default",
  className = "",
}: StatusBadgeProps) {
  const pillStyle =
    variant === "circulation" && status === "Dipinjam"
      ? "bg-primary-subtle text-primary"
      : styles[status] ?? "bg-surface-container text-on-surface-variant";

  const dotStyle =
    variant === "circulation" && status === "Dipinjam"
      ? "bg-primary-container"
      : dots[status] ?? "bg-outline";

  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-label-sm font-semibold",
        pillStyle,
        className,
      ].join(" ")}
    >
      <span
        aria-hidden
        className={`h-1.5 w-1.5 rounded-full ${dotStyle}`}
      />
      {status}
    </span>
  );
}
