import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { resolveRoleSlug, type RoleSlug } from "@/lib/rbac";

export const SESSION_COOKIE = "pdm_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days
export const SESSION_SHORT_MAX_AGE = 60 * 60 * 8; // 8 hours

const DEV_SECRET = "perpustakaan-pdm-local-development-secret";
const secret = process.env.AUTH_SECRET ?? DEV_SECRET;

export type SessionUser = {
  name: string;
  nbm: string;
  email: string;
  role: string;
  roleSlug: RoleSlug;
};

type SessionPayload = SessionUser & {
  exp: number;
};

function sign(value: string): string {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export function createSessionToken(
  user: SessionUser,
  maxAgeSeconds: number,
): string {
  const payload: SessionPayload = {
    ...user,
    exp: Math.floor(Date.now() / 1000) + maxAgeSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );

  return `${encoded}.${sign(encoded)}`;
}

export function verifySessionToken(
  token: string | undefined,
): SessionUser | null {
  if (!token) return null;

  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;

  const expected = sign(encoded);
  if (signature.length !== expected.length) return null;

  if (
    !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as SessionPayload;

    if (!payload || typeof payload.exp !== "number") return null;
    if (payload.exp <= Math.floor(Date.now() / 1000)) return null;

    return {
      name: payload.name,
      nbm: payload.nbm,
      email: payload.email,
      role: payload.role,
      roleSlug: resolveRoleSlug(payload.roleSlug ?? payload.role),
    };
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}
