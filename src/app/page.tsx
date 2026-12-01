import { prisma } from "@/lib/prisma";
import HomeClient from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function Page() {
  let posts: any[] = [];
  try {
    posts = await prisma.post.findMany({
      where: { published: true },
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        techStack: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });
  } catch (e) {
    // DB not connected yet — return empty gracefully
    console.error("[home] DB unavailable:", (e as Error).message);
  }

  const serialized = posts.map((p) => ({
    ...p,
    createdAt: p.createdAt.toISOString(),
  }));

  return <HomeClient posts={serialized} />;
}
