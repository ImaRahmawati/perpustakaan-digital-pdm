import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { MobileTabBar } from "@/components/mobile-tab-bar";
import { getSession } from "@/lib/session";

export default async function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getSession();
  const headerSession = session
    ? { name: session.name, role: session.role }
    : null;

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary-container focus:px-4 focus:py-2 focus:text-label-lg focus:text-on-primary"
      >
        Lewati ke konten utama
      </a>
      <SiteHeader session={headerSession} />
      <main id="konten" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <div aria-hidden className="h-16 bg-[#0b2f2b] lg:hidden" />
      <MobileTabBar authenticated={Boolean(session)} />
    </div>
  );
}
