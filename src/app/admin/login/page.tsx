"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Terminal, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then((r) => r.json())
      .then((d) => {
        if (d.loggedIn) router.replace("/admin");
      })
      .catch(() => {});
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const username = usernameRef.current?.value.trim() || "";
    const password = passwordRef.current?.value || "";
    setError("");

    if (!username || !password) {
      setError("请输入用户名和密码");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "登录失败");
      }
      await new Promise((r) => setTimeout(r, 100));
      router.replace("/admin");
    } catch (err: any) {
      setError(err.message || "用户名或密码错误");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-bg-dark">
      <div className="fixed inset-0 grid-bg opacity-50" />
      <div className="fixed top-0 left-0 w-[400px] h-[400px] bg-accent-cyan/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 -z-10" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[150px] translate-x-1/3 translate-y-1/3 -z-10" />

      <div className="glass-card rounded-2xl p-8 w-full max-w-md border border-white/10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-accent-cyan/15 border border-accent-cyan/30 flex items-center justify-center">
            <Terminal className="text-accent-cyan" size={20} />
          </div>
          <div>
            <div className="font-mono text-sm text-slate-500">Admin</div>
            <div className="font-bold text-white">Tech Navigator</div>
          </div>
        </div>

        <h1 className="text-2xl font-bold mb-2">登录后台</h1>
        <p className="text-slate-400 text-sm mb-6">
          默认账号: <span className="font-mono text-accent-cyan">admin</span> /{" "}
          <span className="font-mono text-accent-pink">admin123</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label className="text-xs text-slate-400 font-mono block mb-1.5">USERNAME</label>
            <input
              ref={usernameRef}
              type="text"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-accent-cyan/50 focus:bg-white/10 transition-colors"
              placeholder="admin"
              autoComplete="username"
              defaultValue="admin"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400 font-mono block mb-1.5">PASSWORD</label>
            <div className="relative">
              <input
                ref={passwordRef}
                type={showPwd ? "text" : "password"}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-accent-cyan/50 focus:bg-white/10 transition-colors pr-10"
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
              >
                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="text-accent-pink text-sm bg-accent-pink/10 border border-accent-pink/30 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg font-semibold bg-gradient-to-r from-accent-cyan to-accent-purple text-bg-dark hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? "登录中..." : "Sign In →"}
          </button>
        </form>
      </div>
    </div>
  );
}
