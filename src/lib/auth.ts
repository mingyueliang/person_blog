import { SignJWT, jwtVerify } from "jose";
import { serialize, parse } from "cookie";
import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "tech-nav-session";

function getSecret() {
  return new TextEncoder().encode(
    process.env.JWT_SECRET || "change-this-to-a-long-random-string"
  );
}

export async function createSession() {
  const token = await new SignJWT({ loggedIn: true })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(getSecret());
  return token;
}

export async function setSessionCookie(res: NextResponse, token: string) {
  res.headers.set(
    "Set-Cookie",
    serialize(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    })
  );
}

export async function clearSessionCookie(res: NextResponse) {
  res.headers.set(
    "Set-Cookie",
    serialize(COOKIE_NAME, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    })
  );
}

export async function isLoggedIn(req: NextRequest): Promise<boolean> {
  const cookieHeader = req.headers.get("cookie") || "";
  const cookies = parse(cookieHeader);
  const token = cookies[COOKIE_NAME];
  if (!token) return false;
  try {
    await jwtVerify(token, getSecret());
    return true;
  } catch {
    return false;
  }
}
