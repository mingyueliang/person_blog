import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isLoggedIn } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const techStack = searchParams.get("techStack");
  const published = searchParams.get("published");
  const all = searchParams.get("all");

  const where: Record<string, unknown> = {};
  if (techStack) where.techStack = techStack;
  if (all !== "true") {
    if (published) where.published = published === "true";
    else where.published = true;
  }

  const posts = await prisma.post.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  const loggedIn = await isLoggedIn(req);
  if (!loggedIn) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const post = await prisma.post.create({
    data: { ...body, slug },
  });
  return NextResponse.json(post, { status: 201 });
}
