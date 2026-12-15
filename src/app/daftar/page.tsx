import type { Metadata } from "next";
import { AuthShell } from "@/components/auth-shell";
import { RegisterForm } from "@/components/register-form";

export const metadata: Metadata = {
  title: "Pendaftaran Keanggotaan",
  description:
    "Ajukan keanggotaan Perpustakaan Digital Majelis PDM Muhammadiyah dengan NBM atau email resmi.",
};

export default function DaftarPage() {
  return (
    <AuthShell backHref="/" backLabel="Kembali ke Masuk">
      <RegisterForm />
    </AuthShell>
  );
}
