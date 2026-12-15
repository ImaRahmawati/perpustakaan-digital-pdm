import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { LoginForm } from "@/components/login-form";
import { hasPermissionTo } from "@/lib/rbac";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Masuk",
  description:
    "Masuk ke akun Perpustakaan Digital Majelis PDM menggunakan Email atau Nomor Baku Muhammadiyah (NBM).",
};

type LoginPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await getSession();
  if (session) {
    redirect(
      hasPermissionTo(session, "dashboard.view") ? "/admin" : "/dashboard",
    );
  }

  const params = await searchParams;
  const requestedNext =
    typeof params.next === "string" ? params.next : "/dashboard";
  const redirectTo =
    requestedNext.startsWith("/") && !requestedNext.startsWith("//")
      ? requestedNext
      : "/dashboard";

  return (
    <AuthShell>
      <div className="animate-rise">
        <div className="mb-8">
          <h1 className="text-headline-lg-mobile text-on-surface lg:text-headline-lg">
            Masuk ke Akun Anda
          </h1>
          <p className="mt-2 text-body-md text-on-surface-variant">
            Gunakan Email atau Nomor Baku Muhammadiyah (NBM) yang terdaftar.
          </p>
        </div>

        <LoginForm redirectTo={redirectTo} />
      </div>
    </AuthShell>
  );
}
