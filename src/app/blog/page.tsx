import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowRight, Tag, Calendar } from "lucide-react";
import ParticleBackground from "@/components/ParticleBackground";
import { techData } from "@/data/techData";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog — Tech Navigator",
  description: "技术文章与思考",
};

async function getPosts() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });
  return posts;
}

function getTechColor(tech: string) {
  for (const cat of techData) {
    const item = cat.items.find((i) => i.name.toLowerCase() === tech.toLowerCase());
    if (item) return item.color;
  }
  return "#00f0ff";
}

export default async function BlogPage() {
  const posts = await getPosts();
  const tags = Array.from(new Set(posts.flatMap((p) => p.tags.split(",").filter(Boolean))));
  const techStacks = Array.from(new Set(posts.map((p) => p.techStack).filter(Boolean)));

  if (posts.length === 0) {
    return (
      <main className="relative min-h-screen pt-40 text-center">
        <ParticleBackground />
        <div className="text-slate-400">暂无文章</div>
      </main>
    );
  }

  const [featured, ...rest] = posts;

  return (
    <main className="relative min-h-screen">
      <ParticleBackground />
      <div className="grid-bg fixed inset-0 -z-20 opacity-60" />

      <section className="max-w-6xl mx-auto px-6 pt-40 pb-10">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
            <span className="bg-gradient-to-r from-accent-cyan to-accent-purple bg-clip-text text-transparent">
              Blog
            </span>
          </h1>
          <p className="text-slate-400">技术文章 · 实战心得 · 读书笔记</p>
        </div>

        <div className="flex flex-wrap gap-4 mb-12">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
            <Tag size={14} />
            TECH STACKS:
          </div>
          {techStacks.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full text-xs font-medium glass-card"
              style={{
                borderColor: `${getTechColor(t)}40`,
                color: getTechColor(t),
              }}
            >
              {t}
            </span>
          ))}
        </div>

        <Link href={`/blog/${featured.slug}`} className="group block mb-12">
          <div className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-accent-cyan/50 transition-all duration-500 group-hover:shadow-[0_0_40px_rgba(0,240,255,0.15)]">
            {featured.cover && (
              <div className="relative h-64 md:h-80 overflow-hidden">
                <img
                  src={featured.cover}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent" />
                <div
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: `${getTechColor(featured.techStack)}20`,
                    color: getTechColor(featured.techStack),
                    border: `1px solid ${getTechColor(featured.techStack)}50`,
                  }}
                >
                  ⭐ Featured · {featured.techStack}
                </div>
              </div>
            )}
            <div className="p-6 md:p-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-accent-cyan transition-colors">
                {featured.title}
              </h2>
              <p className="text-slate-400 mb-4 line-clamp-2">{featured.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                  <Calendar size={12} />
                  {featured.createdAt.toLocaleDateString("zh-CN")}
                </div>
                <span className="flex items-center gap-1 text-accent-cyan text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  阅读全文 <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </div>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
              <article className="glass-card rounded-2xl overflow-hidden border border-white/8 hover:border-white/25 transition-all duration-400 group-hover:-translate-y-1 group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.4)] h-full flex flex-col">
                {post.cover && (
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={post.cover}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-card to-transparent opacity-70" />
                    <div
                      className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{
                        background: `${getTechColor(post.techStack)}25`,
                        color: getTechColor(post.techStack),
                        border: `1px solid ${getTechColor(post.techStack)}50`,
                      }}
                    >
                      {post.techStack}
                    </div>
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-accent-cyan transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-400 line-clamp-2 flex-1 mb-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
                    <Calendar size={10} />
                    {post.createdAt.toLocaleDateString("zh-CN")}
                    {post.tags && post.tags.split(",").filter(Boolean).slice(0, 2).map((t) => (
                      <span key={t} className="px-1.5 py-0.5 rounded bg-white/5 ml-1">#{t.trim()}</span>
                    ))}
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
