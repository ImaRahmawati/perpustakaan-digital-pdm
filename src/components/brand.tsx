import Link from "next/link";

type BrandMarkProps = {
  variant?: "light" | "dark";
  compact?: boolean;
  showText?: boolean;
};

export function BrandMark({
  variant = "light",
  compact = false,
  showText = true,
}: BrandMarkProps) {
  const isLight = variant === "light";

  return (
    <span className="flex items-center gap-3.5">
      <span
        className={[
          "flex items-center justify-center rounded-xl border shadow-sm",
          compact ? "h-9 w-9" : "h-11 w-11",
          isLight
            ? "border-tertiary-fixed-dim/40 bg-on-primary/10"
            : "border-primary-container/25 bg-primary-container",
        ].join(" ")}
      >
        <span className="relative flex items-center justify-center">
          <span
            aria-hidden
            className={[
              "material-symbols-outlined text-on-primary",
              compact ? "text-xl" : "text-2xl",
            ].join(" ")}
          >
            menu_book
          </span>
          <span
            aria-hidden
            className={[
              "material-symbols-outlined absolute -right-1.5 -top-1",
              compact ? "text-[9px]" : "text-xs",
              isLight ? "text-tertiary-fixed-dim" : "text-tertiary-fixed",
            ].join(" ")}
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            dark_mode
          </span>
        </span>
      </span>
      {showText ? (
        <span className="flex flex-col">
          <span
            className={[
              "block font-semibold tracking-tight",
              compact ? "text-[14px] leading-5" : "text-headline-sm",
              isLight ? "text-on-primary" : "text-on-surface",
            ].join(" ")}
          >
            Perpustakaan Digital
          </span>
          <span
            className={[
              "block font-semibold tracking-[0.01em]",
              compact ? "text-[10px] leading-4" : "text-label-md",
              isLight ? "text-tertiary-fixed-dim" : "text-primary-container",
            ].join(" ")}
          >
            Majelis PDM Muhammadiyah
          </span>
        </span>
      ) : null}
    </span>
  );
}

export function BrandPanel() {
  return (
    <aside className="islamic-geo-pattern relative hidden overflow-hidden bg-primary-container text-on-primary lg:sticky lg:top-0 lg:col-span-5 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:p-12 xl:col-span-6 xl:p-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary opacity-40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-tertiary-container opacity-10 blur-3xl"
      />

      <div className="relative z-10">
        <Link
          href="/beranda"
          className="inline-flex rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tertiary-fixed"
          aria-label="Beranda Perpustakaan Digital Majelis PDM"
        >
          <BrandMark variant="light" />
        </Link>
      </div>

      <div className="relative z-10 my-12 max-w-xl lg:my-auto">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-on-primary/15 bg-on-primary/10 px-3 py-1">
          <span className="h-2 w-2 rounded-full bg-tertiary-fixed-dim" />
          <span className="text-label-sm text-tertiary-fixed">
            Portal Literasi Resmi Persyarikatan
          </span>
        </div>
        <h1 className="text-display-mobile text-on-primary lg:text-display">
          Khazanah Literasi Islam
          <br className="hidden xl:block" /> Berkemajuan
        </h1>
        <p className="mt-5 max-w-lg text-body-lg leading-relaxed text-on-primary-container/90">
          Akses ribuan kitab rujukan, putusan Majelis Tarjih, tafsir, dan arsip
          resmi Persyarikatan Muhammadiyah dalam satu portal digital.
        </p>
      </div>

      <figure className="relative z-10 max-w-xl rounded-xl border border-on-primary/15 bg-primary/60 p-6 backdrop-blur-sm">
        <div className="flex items-start gap-4">
          <span
            aria-hidden
            className="material-symbols-outlined mt-1 shrink-0 text-2xl text-tertiary-fixed-dim"
          >
            format_quote
          </span>
          <div className="w-full">
            <p
              className="font-arabic mb-3 text-right text-2xl leading-loose text-on-primary"
              dir="rtl"
              lang="ar"
            >
              طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ
            </p>
            <figcaption className="text-body-sm leading-relaxed text-on-primary-container">
              &ldquo;Menuntut ilmu itu wajib atas setiap Muslim.&rdquo; &mdash;{" "}
              <span className="font-medium text-tertiary-fixed">
                HR. Ibnu Majah
              </span>
            </figcaption>
          </div>
        </div>
      </figure>
    </aside>
  );
}
