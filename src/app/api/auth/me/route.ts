import { NextRequest, NextResponse } from "next/server";
import { isLoggedIn } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const ok = await isLoggedIn(req);
  return NextResponse.json({ loggedIn: ok });
}
