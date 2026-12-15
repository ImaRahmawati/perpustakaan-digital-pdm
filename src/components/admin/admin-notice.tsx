"use client";

type AdminNoticeProps = {
  message: string | null;
  onDismiss: () => void;
};

export function AdminNotice({ message, onDismiss }: AdminNoticeProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      className="animate-fade flex items-start gap-2.5 rounded-xl border border-primary-fixed bg-primary-subtle px-4 py-3 text-body-sm text-on-secondary-container"
    >
      <span aria-hidden className="material-symbols-outlined mt-px text-base">
        check_circle
      </span>
      <span className="flex-1">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Tutup pemberitahuan"
        className="rounded p-0.5 text-on-secondary-container/70 hover:text-on-secondary-container"
      >
        <span aria-hidden className="material-symbols-outlined text-base">
          close
        </span>
      </button>
    </div>
  );
}
