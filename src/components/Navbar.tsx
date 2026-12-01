import Link from "next/link";
import { cookies, headers } from "next/headers";
import { Home, FileText, Shield, ShieldOff, Sparkles } from "lucide-react";

function getActivePath(): string {
  const headersList = headers();
  const path = headersList.get("x-invoke-path") || "/";
  return path;
}

function isLoggedInServer(): boolean {
  const cookieStore = cookies();
  const token = cookieStore.get("tech-nav-session")?.value;
  return !!token;
}

export default function Navbar() {
  const path = getActivePath();
  const loggedIn = isLoggedInServer();

  const navItems = [
    { href: "/", label: "首页", icon: Home },
    { href: "/blog", label: "Blog", icon: FileText },
  ];

  // Admin link — 根据登录态变
  const adminItem = loggedIn
    ? { href: "/admin", label: "Admin", icon: Shield }
    : { href: "/admin/login", label: "登录", icon: ShieldOff };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-cyan-500/10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
        >
          <Sparkles className="w-6 h-6 text-cyan-400 group-hover:rotate-12 transition-transform" />
          <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Tech Navigator
          </span>
        </Link>

        {/* Nav items */}
        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/"
                ? path === "/"
                : path.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                  transition-all duration-200
                  ${
                    isActive
                      ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                      : "text-slate-400 hover:text-cyan-300 hover:bg-cyan-500/5 border border-transparent"
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}

          {/* Admin/Login */}
          <Link
            href={adminItem.href}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
              transition-all duration-200 ml-1
              ${
                path.startsWith("/admin")
                  ? loggedIn
                    ? "bg-purple-500/15 text-purple-300 border border-purple-500/30"
                    : "bg-purple-500/15 text-purple-300 border border-purple-500/30"
                  : "text-slate-400 hover:text-purple-300 hover:bg-purple-500/5 border border-transparent"
              }
            `}
          >
            <adminItem.icon className="w-4 h-4" />
            {adminItem.label}
          </Link>
        </div>
      </div>
    </nav>
  );
}
