import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, ArrowRight } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import ParticleBackground from "@/components/ParticleBackground";
import { techData } from "@/data/techData";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

export const dynamic = "force-dynamic";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

async function getPost(slug: string) {
  const post = await prisma.post.findUnique({ where: { slug } });
  return post;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: "Not found" };
  return { title: `${post.title} — Blog`, description: post.excerpt };
}

function getTechColor(tech: string) {
  for (const cat of techData) {
    const item = cat.items.find((i) => i.name.toLowerCase() === tech.toLowerCase());
    if (item) return item.color;
  }
  return "#00f0ff";
}

export default async function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const color = getTechColor(post.techStack);

  const related = await prisma.post.findMany({
    where: { techStack: post.techStack, slug: { not: post.slug }, published: true },
    take: 3,
  });

  return (
    <main className="relative min-h-screen">
      <ParticleBackground />
      <div className="grid-bg fixed inset-0 -z-20 opacity-60" />

      <article className="max-w-3xl mx-auto px-6 pt-32 pb-20">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={14} /> Back to Blog
        </Link>

        {post.cover && (
          <div className="relative rounded-2xl overflow-hidden mb-8 h-64 md:h-80">
            <img src={post.cover} alt={post.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark to-transparent" />
          </div>
        )}

        <div className="flex items-center gap-3 mb-4">
          {post.techStack && (
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                background: `${color}20`,
                color,
                border: `1px solid ${color}40`,
              }}
            >
              {post.techStack}
            </span>
          )}
          <span className="text-slate-500 text-xs font-mono flex items-center gap-1">
            <Calendar size={12} /> {post.createdAt.toLocaleDateString("zh-CN")}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4 text-white">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="text-lg text-slate-400 mb-10">{post.excerpt}</p>
        )}

        <div className="prose-custom">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            skipHtml={false}
            components={{
              code({ inline, className, children, ...props }: any) {
                const match = /language-(\w+)/.exec(className || "");
                return !inline && match ? (
                  <SyntaxHighlighter
                    style={oneDark as any}
                    language={match[1]}
                    PreTag="div"
                    className="rounded-xl !my-6"
                  >
                    {String(children).replace(/\n$/, "")}
                  </SyntaxHighlighter>
                ) : (
                  <code
                    className="px-1.5 py-0.5 rounded bg-white/10 text-accent-pink font-mono text-sm"
                    {...props}
                  >
                    {children}
                  </code>
                );
              },
              h1: () => null,
              h2: ({ children }) => (
                <h2 className="text-xl font-bold mt-8 mb-3 text-white">{children}</h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-lg font-semibold mt-6 mb-2 text-slate-100">{children}</h3>
              ),
              p: ({ children }) => (
                <p className="text-slate-300 leading-relaxed mb-5">{children}</p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc pl-6 text-slate-300 space-y-2 mb-5">{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal pl-6 text-slate-300 space-y-2 mb-5">{children}</ol>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-accent-cyan pl-4 italic text-slate-400 my-6">
                  {children}
                </blockquote>
              ),
              a: ({ href, children }) => (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent-cyan hover:underline"
                >
                  {children}
                </a>
              ),
              hr: () => (
                <hr className="my-8 border-t border-white/10" />
              ),
              table: ({ children }) => (
                <div className="overflow-x-auto my-6">
                  <table className="w-full text-sm border-collapse">
                    {children}
                  </table>
                </div>
              ),
              thead: ({ children }) => (
                <thead className="bg-white/5">{children}</thead>
              ),
              th: ({ children }) => (
                <th className="text-left px-4 py-2 border border-white/10 text-slate-200 font-semibold">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="px-4 py-2 border border-white/10 text-slate-400">
                  {children}
                </td>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        {related.length > 0 && (
          <div className="mt-16 pt-10 border-t border-white/5">
            <h3 className="text-lg font-bold mb-6 text-slate-300">相关文章</h3>
            <div className="grid gap-4">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/blog/${r.slug}`}
                  className="flex items-center justify-between p-4 glass-card rounded-xl hover:border-accent-cyan/50 transition-all group"
                >
                  <div>
                    <div className="font-medium group-hover:text-accent-cyan transition-colors">
                      {r.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {r.createdAt.toLocaleDateString("zh-CN")}
                    </div>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-slate-500 group-hover:text-accent-cyan group-hover:translate-x-1 transition-all"
                  />
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </main>
  );
}
