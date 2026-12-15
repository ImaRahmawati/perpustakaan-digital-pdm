import type { Metadata } from "next";
import { AuthShell } from "@/components/auth-shell";
import { ForgotPasswordForm } from "@/components/forgot-password-form";

export const metadata: Metadata = {
  title: "Lupa Kata Sandi",
  description:
    "Pulihkan akses akun Perpustakaan Digital Majelis PDM melalui email atau NBM terdaftar.",
};

export default function LupaKataSandiPage() {
  return (
    <AuthShell backHref="/" backLabel="Kembali ke Masuk">
      <ForgotPasswordForm />
    </AuthShell>
  );
}
