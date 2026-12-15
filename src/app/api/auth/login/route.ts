import { NextResponse } from "next/server";
import {
  createSessionToken,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  SESSION_SHORT_MAX_AGE,
  type SessionUser,
} from "@/lib/session";

/**
 * Demo credential set. Replace this with the real member directory
 * (database / SSO KTAM) once the authentication module is specified in the PRD.
 */
const DEMO_ACCOUNTS: Array<{
  identities: string[];
  user: SessionUser;
  redirectTo: string;
}> = [
  {
    identities: ["m-89240", "m89240", "nama@muhammadiyah.or.id"],
    user: {
      name: "Ahmad Fauzi",
      nbm: "M-89240",
      email: "nama@muhammadiyah.or.id",
      role: "Anggota",
      roleSlug: "anggota",
    },
    redirectTo: "/dashboard",
  },
  {
    identities: ["adm-001", "adm001", "admin@muhammadiyah.or.id"],
    user: {
      name: "Ust. Hanif Pratama",
      nbm: "ADM-001",
      email: "admin@muhammadiyah.or.id",
      role: "Admin Perpustakaan",
      roleSlug: "admin-perpustakaan",
    },
    redirectTo: "/admin",
  },
  {
    identities: ["sup-001", "sup001", "superadmin@muhammadiyah.or.id"],
    user: {
      name: "Drs. H. Syamsuddin, M.Ag.",
      nbm: "SUP-001",
      email: "superadmin@muhammadiyah.or.id",
      role: "Super Admin PDM",
      roleSlug: "super-admin",
    },
    redirectTo: "/admin",
  },
  {
    identities: ["ptg-002", "ptg002", "sirkulasi@muhammadiyah.or.id"],
    user: {
      name: "Siti Aminah, M.Pd.",
      nbm: "PTG-002",
      email: "sirkulasi@muhammadiyah.or.id",
      role: "Petugas Sirkulasi",
      roleSlug: "petugas-sirkulasi",
    },
    redirectTo: "/admin/sirkulasi",
  },
];

const DEMO_PASSWORD = "Muhammadiyah123";

type LoginBody = {
  identity?: unknown;
  password?: unknown;
  remember?: unknown;
};

export async function POST(request: Request) {
  let body: LoginBody;

  try {
    body = (await request.json()) as LoginBody;
  } catch {
    return NextResponse.json(
      { message: "Permintaan tidak valid. Silakan muat ulang halaman." },
      { status: 400 },
    );
  }

  const identity = typeof body.identity === "string" ? body.identity.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const remember = body.remember === true;

  if (!identity || !password) {
    return NextResponse.json(
      { message: "Email/NBM dan kata sandi wajib diisi." },
      { status: 422 },
    );
  }

  const normalizedIdentity = identity.toLowerCase();
  const matched = DEMO_ACCOUNTS.find((account) =>
    account.identities.includes(normalizedIdentity),
  );

  if (!matched || password !== DEMO_PASSWORD) {
    return NextResponse.json(
      {
        message:
          "Email/NBM atau kata sandi tidak cocok. Silakan periksa kembali.",
      },
      { status: 401 },
    );
  }

  const maxAge = remember ? SESSION_MAX_AGE : SESSION_SHORT_MAX_AGE;
  const token = createSessionToken(matched.user, maxAge);
  const response = NextResponse.json({
    user: matched.user,
    redirectTo: matched.redirectTo,
  });

  response.cookies.set({
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    // Without maxAge the cookie lives for the browser session only.
    ...(remember ? { maxAge } : {}),
  });

  return response;
}
