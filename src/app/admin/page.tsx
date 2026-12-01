"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Terminal,
  Plus,
  Edit3,
  Trash2,
  Eye,
  LogOut,
  Search,
  Calendar,
  Tag,
} from "lucide-react";

interface Post {
  id: string;
  title: string;
  slug: string;
  techStack: string;
  tags: string;
  published: boolean;
  createdAt: string;
}

export default function AdminPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then((r) => r.json())
      .then((d) => {
        if (!d.loggedIn) router.replace("/admin/login");
        else loadPosts();
      })
      .catch(() => {
        router.replace("/admin/login");
      });
  }, [router]);

  async function loadPosts() {
    const res = await fetch("/api/posts?all=true", { credentials: "include" });
    const data = await res.json();
    setPosts(data);
    setLoading(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("确认删除这篇文章？")) return;
    await fetch(`/api/posts/${id}`, { method: "DELETE" });
    loadPosts();
  }

  async function handleTogglePublish(id: string, current: boolean) {
    await fetch(`/api/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !current }),
    });
    loadPosts();
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  const filtered = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.techStack.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-dark">
      <header className="sticky top-0 z-40 glass-card border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="text-accent-cyan" size={20} />
            <span className="font-mono text-sm font-semibold">Admin · Tech Navigator</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => router.push("/admin/new")}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple text-bg-dark font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <Plus size={14} /> New Post
            </button>
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-1">文章管理</h1>
            <p className="text-slate-400 text-sm">
              共 {posts.length} 篇文章 · {posts.filter((p) => p.published).length} 已发布
            </p>
          </div>
        </div>

        <div className="relative mb-6">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索文章标题或技术栈..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-accent-cyan/50"
          />
        </div>

        <div className="glass-card rounded-xl border border-white/10 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-slate-500 font-mono border-b border-white/5">
                <th className="text-left px-6 py-3">标题</th>
                <th className="text-left px-6 py-3 hidden md:table-cell">技术栈</th>
                <th className="text-left px-6 py-3 hidden sm:table-cell">日期</th>
                <th className="text-center px-6 py-3">状态</th>
                <th className="text-right px-6 py-3">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((post) => (
                <tr key={post.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{post.title}</div>
                    <div className="text-xs text-slate-500 font-mono mt-0.5">/{post.slug}</div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    {post.techStack && (
                      <span className="inline-block px-2 py-0.5 rounded text-xs bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30">
                        {post.techStack}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-sm hidden sm:table-cell">
                    {new Date(post.createdAt).toLocaleDateString("zh-CN")}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => handleTogglePublish(post.id, post.published)}
                      className={`text-xs px-2.5 py-1 rounded-full font-medium border transition-colors ${
                        post.published
                          ? "bg-accent-green/15 text-accent-green border-accent-green/30"
                          : "bg-white/5 text-slate-400 border-white/15"
                      }`}
                    >
                      {post.published ? "● Published" : "○ Draft"}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 justify-end">
                      <a
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="p-2 rounded-lg text-slate-400 hover:text-accent-cyan hover:bg-white/5 transition-colors"
                        title="Preview"
                      >
                        <Eye size={16} />
                      </a>
                      <button
                        onClick={() => router.push(`/admin/edit/${post.id}`)}
                        className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                        title="Edit"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="p-2 rounded-lg text-slate-400 hover:text-accent-pink hover:bg-white/5 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center text-slate-500">
                    暂无文章
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
