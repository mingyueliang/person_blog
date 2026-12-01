"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import MDEditor from "@uiw/react-md-editor";
import {
  Save,
  Send,
  ArrowLeft,
  Eye,
  Terminal,
  Tag,
  Link,
  FileText,
} from "lucide-react";
import { techData } from "@/data/techData";

interface PostData {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover: string;
  tags: string;
  techStack: string;
  published: boolean;
}

export default function EditorPage({ postId }: { postId?: string }) {
  const [post, setPost] = useState<PostData>({
    title: "",
    slug: "",
    excerpt: "",
    content: "# 新文章\n\n开始写作...",
    cover: "",
    tags: "",
    techStack: "",
    published: false,
  });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.loggedIn) {
          router.replace("/admin/login");
          return;
        }
        if (postId) {
          loadPost();
        } else {
          setLoading(false);
        }
      });
  }, [postId, router]);

  async function loadPost() {
    const res = await fetch(`/api/posts/${postId}`);
    if (!res.ok) {
      router.replace("/admin");
      return;
    }
    const data = await res.json();
    setPost(data);
    setLoading(false);
  }

  function updateSlugFromTitle() {
    setPost((p) => ({
      ...p,
      slug: p.title
        .toLowerCase()
        .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-")
        .replace(/^-|-$/g, ""),
    }));
  }

  async function handleSave(publish = false) {
    if (!post.title.trim()) {
      setError("请输入标题");
      return;
    }
    setError("");
    setSaving(true);
    try {
      const payload = { ...post, published: publish ? true : post.published };
      const url = postId ? `/api/posts/${postId}` : "/api/posts";
      const method = postId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("保存失败");
      if (publish || post.published) {
        const data = await res.json();
        router.push(`/blog/${data.slug || post.slug}`);
      } else {
        router.push("/admin");
      }
    } catch (e) {
      setError("保存失败，请重试");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-bg-dark">
      <header className="sticky top-0 z-40 glass-card border-b border-white/5">
        <div className="max-w-5xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> 返回
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleSave(false)}
              disabled={saving}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/15 text-slate-300 hover:bg-white/5 transition-colors disabled:opacity-50"
            >
              <Save size={14} /> 保存草稿
            </button>
            <button
              onClick={() => handleSave(true)}
              disabled={saving}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple text-bg-dark font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              <Send size={14} /> {saving ? "发布中..." : "发布"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 md:px-6 py-8">
        {error && (
          <div className="mb-4 text-accent-pink text-sm bg-accent-pink/10 border border-accent-pink/30 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <div className="space-y-4 mb-6">
          <input
            type="text"
            value={post.title}
            onChange={(e) => setPost({ ...post, title: e.target.value })}
            onBlur={!post.slug ? updateSlugFromTitle : undefined}
            placeholder="文章标题"
            className="w-full bg-transparent text-3xl md:text-4xl font-extrabold text-white placeholder-slate-600 focus:outline-none"
          />
          <div className="flex items-center gap-2 text-slate-500 font-mono text-sm">
            <Link size={12} />/blog/
            <input
              type="text"
              value={post.slug}
              onChange={(e) => setPost({ ...post, slug: e.target.value })}
              className="bg-transparent text-accent-cyan focus:outline-none border-b border-transparent focus:border-accent-cyan/30"
              placeholder="url-slug"
            />
          </div>
        </div>

        <div className="glass-card rounded-xl p-5 border border-white/10 mb-6 space-y-4">
          <div className="flex items-start gap-3">
            <FileText size={16} className="text-slate-500 mt-1.5 shrink-0" />
            <textarea
              value={post.excerpt}
              onChange={(e) => setPost({ ...post, excerpt: e.target.value })}
              placeholder="文章摘要（显示在卡片上的简介）"
              rows={2}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-slate-200 text-sm focus:outline-none focus:border-accent-cyan/50 resize-none"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-slate-500 font-mono block mb-1.5">封面图 URL</label>
              <input
                type="text"
                value={post.cover}
                onChange={(e) => setPost({ ...post, cover: e.target.value })}
                placeholder="https://..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-cyan/50"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 font-mono block mb-1.5">关联技术栈</label>
              <select
                value={post.techStack}
                onChange={(e) => setPost({ ...post, techStack: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-cyan/50 text-white"
              >
                <option value="">— 选择 —</option>
                {techData.flatMap((c) =>
                  c.items.map((i) => (
                    <option key={i.name} value={i.name}>{i.name}</option>
                  ))
                )}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-500 font-mono block mb-1.5">标签（逗号分隔）</label>
              <input
                type="text"
                value={post.tags}
                onChange={(e) => setPost({ ...post, tags: e.target.value })}
                placeholder="Next.js, Tutorial, Blog"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent-cyan/50"
              />
            </div>
          </div>
        </div>

        <div data-color-mode="dark" className="glass-card rounded-xl border border-white/10 overflow-hidden">
          <MDEditor
            value={post.content}
            onChange={(v) => setPost({ ...post, content: v || "" })}
            height={520}
            preview="live"
            hideToolbar={false}
            className="!bg-transparent"
          />
        </div>
      </main>
    </div>
  );
}
