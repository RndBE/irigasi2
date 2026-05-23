import { cookies } from "next/headers"

export type SessionUser = {
  id: string
  name: string
  email: string
  role: string
  access?: string
}

const COOKIE_NAME = "irigasi_session"
const MAX_AGE = 60 * 60 * 24 * 7 // 7 hari

function encode(user: SessionUser): string {
  return Buffer.from(JSON.stringify(user), "utf8").toString("base64url")
}

function decode(raw: string): SessionUser | null {
  try {
    const json = Buffer.from(raw, "base64url").toString("utf8")
    const parsed = JSON.parse(json)
    if (parsed && typeof parsed.id === "string" && typeof parsed.email === "string") {
      return parsed as SessionUser
    }
    return null
  } catch {
    return null
  }
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const store = await cookies()
  const raw = store.get(COOKIE_NAME)?.value
  if (!raw) return null
  return decode(raw)
}

export async function setSessionCookie(user: SessionUser): Promise<void> {
  const store = await cookies()
  store.set(COOKIE_NAME, encode(user), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  })
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies()
  store.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    secure: process.env.NODE_ENV === "production",
  })
}

export const SESSION_COOKIE_NAME = COOKIE_NAME
