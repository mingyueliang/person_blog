"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Cloud,
  Brain,
  Github,
  Mail,
  Terminal,
  Sparkles,
  BookOpen,
  ArrowRight,
  X,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import ParticleBackground from "@/components/ParticleBackground";
import { techData, type TechCategory, type TechItem } from "@/data/techData";

interface RelatedPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  techStack: string;
  createdAt: string;
}

interface HomeProps {
  posts: RelatedPost[];
}

const iconMap: Record<string, React.ReactNode> = {
  Monitor: <Monitor size={22} />,
  Server: <Server size={22} />,
  Database: <Database size={22} />,
  Cloud: <Cloud size={22} />,
  Brain: <Brain size={22} />,
};

function LevelBar({ level, color }: { level: number; color: string }) {
  return (
    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="h-full rounded-full"
        style={{
          background: `linear-gradient(90deg, ${color}, ${color}80)`,
          boxShadow: `0 0 10px ${color}50`,
        }}
      />
    </div>
  );
}

function TechCard({
  tech,
  accent,
  posts,
  onClick,
}: {
  tech: TechItem;
  accent: string;
  posts: RelatedPost[];
  onClick: () => void;
}) {
  const related = posts.filter(
    (p) => p.techStack.toLowerCase() === tech.name.toLowerCase()
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="tech-card glass-card rounded-2xl p-5 cursor-pointer group"
      style={{ borderColor: `${accent}30` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="text-3xl"
          style={{ filter: `drop-shadow(0 0 8px ${tech.color}80)` }}
        >
          {tech.icon}
        </div>
        <div className="flex items-center gap-1">
          {related.length > 0 && (
            <span
              className="text-[10px] font-mono px-1.5 py-0.5 rounded"
              style={{
                background: `${tech.color}15`,
                color: tech.color,
              }}
            >
              {related.length} 📖
            </span>
          )}
          <span
            className="text-xs font-mono px-2 py-0.5 rounded-full"
            style={{
              background: `${tech.color}15`,
              color: tech.color,
              border: `1px solid ${tech.color}40`,
            }}
          >
            {tech.projects}
          </span>
        </div>
      </div>
      <h3 className="text-lg font-semibold mb-2 tracking-wide">{tech.name}</h3>
      <div className="space-y-1.5">
        <LevelBar level={tech.level} color={tech.color} />
        <div className="flex justify-between text-xs text-slate-400 font-mono">
          <span>Proficiency</span>
          <span style={{ color: tech.color }}>{tech.level}%</span>
        </div>
      </div>
    </motion.div>
  );
}

function TechDrawer({
  tech,
  posts,
  accent,
  color,
  onClose,
}: {
  tech: TechItem;
  posts: RelatedPost[];
  accent: string;
  color: string;
  onClose: () => void;
}) {
  const related = posts.filter(
    (p) => p.techStack.toLowerCase() === tech.name.toLowerCase()
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
      >
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="absolute right-0 top-0 bottom-0 w-full max-w-md glass-card border-l border-white/10 overflow-y-auto"
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div
                  className="text-4xl"
                  style={{ filter: `drop-shadow(0 0 12px ${color})` }}
                >
                  {tech.icon}
                </div>
                <div>
                  <h2 className="text-xl font-bold">{tech.name}</h2>
                  <div className="text-xs text-slate-400 font-mono">
                    {tech.level}% · {tech.projects} projects
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div
              className="h-1 w-full rounded-full mb-6"
              style={{
                background: `linear-gradient(90deg, ${color}50, ${color}10)`,
              }}
            />

            <div className="mb-4 text-xs font-mono text-slate-500 flex items-center gap-2">
              <BookOpen size={12} />
              相关文章 ({related.length})
            </div>

            {related.length > 0 ? (
              <div className="space-y-3">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    href={`/blog/${p.slug}`}
                    className="block glass-card rounded-xl p-4 border border-white/8 hover:border-accent-cyan/40 transition-all group"
                    onClick={onClose}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-white group-hover:text-accent-cyan transition-colors line-clamp-2">
                        {p.title}
                      </h4>
                      <ExternalLink size={14} className="text-slate-500 shrink-0 mt-1" />
                    </div>
                    {p.excerpt && (
                      <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">
                        {p.excerpt}
                      </p>
                    )}
                    <div className="text-[10px] text-slate-500 font-mono mt-2">
                      {new Date(p.createdAt).toLocaleDateString("zh-CN")}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-slate-500">
                <BookOpen size={32} className="mx-auto mb-2 opacity-50" />
                <div className="text-sm">暂无相关文章</div>
                <Link
                  href="/blog"
                  onClick={onClose}
                  className="inline-flex items-center gap-1 text-xs text-accent-cyan mt-3 hover:underline"
                >
                  查看全部文章 <ArrowRight size={12} />
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function CategorySection({
  category,
  index,
  posts,
  onSelect,
}: {
  category: TechCategory;
  index: number;
  posts: RelatedPost[];
  onSelect: (tech: TechItem) => void;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="mb-20"
    >
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: `${category.accent}20`,
            border: `1px solid ${category.accent}40`,
            color: category.accent,
          }}
        >
          {iconMap[category.icon]}
        </div>
        <h2
          className="text-2xl font-bold tracking-wide"
          style={{ color: category.accent }}
        >
          {category.label}
        </h2>
        <div
          className="flex-1 h-px"
          style={{
            background: `linear-gradient(90deg, ${category.accent}40, transparent)`,
          }}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {category.items.map((tech) => (
            <TechCard
              key={tech.name}
              tech={tech}
              accent={category.accent}
              posts={posts}
              onClick={() => onSelect(tech)}
            />
          ))}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

export default function HomeClient({ posts }: HomeProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);

  const filteredData =
    activeFilter === "all"
      ? techData
      : techData.filter((c) => c.id === activeFilter);

  const totalTech = techData.reduce((sum, c) => sum + c.items.length, 0);
  const totalProjects = techData.reduce(
    (sum, c) => sum + c.items.reduce((s, i) => s + i.projects, 0),
    0
  );
  const totalPosts = posts.length;

  const selectedCategory = selectedTech
    ? techData.find((c) => c.items.some((i) => i.name === selectedTech.name))
    : null;

  return (
    <main className="relative min-h-screen">
      <ParticleBackground />

      <div className="grid-bg fixed inset-0 -z-20 opacity-60" />

      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 -z-10 pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-accent-cyan/10 rounded-full blur-[150px] translate-x-1/3 translate-y-1/3 -z-10 pointer-events-none" />

      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="text-accent-cyan" size={24} />
            <span className="font-mono text-sm font-semibold">
              <span className="text-accent-cyan">./</span>
              <span className="text-white">tech-nav</span>
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Link
              href="/blog"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <BookOpen size={16} /> Blog
            </Link>
            <Link
              href="/admin"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Terminal size={16} /> Admin
            </Link>
            <div className="w-px h-6 bg-white/10 mx-1" />
            <a
              href="#"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-6 pt-40 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card mb-6 text-sm font-mono text-accent-cyan">
            <Sparkles size={14} />
            <span>Developer · Engineer · Builder</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            <span className="bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-pink bg-clip-text text-transparent">
              Tech Navigator
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            我的技术栈全景 · 从前端到后端，从数据库到 DevOps，
            <br className="hidden md:block" />
            探索我熟悉和热爱的每一项技术。
          </p>

          <div className="flex items-center justify-center gap-6 md:gap-10 flex-wrap">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent-cyan glow-text">
                {totalTech}+
              </div>
              <div className="text-xs md:text-sm text-slate-500 mt-1 font-mono">
                Technologies
              </div>
            </div>
            <div className="w-px h-10 bg-white/10 hidden md:block" />
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent-purple glow-text">
                {totalProjects}+
              </div>
              <div className="text-xs md:text-sm text-slate-500 mt-1 font-mono">
                Projects
              </div>
            </div>
            <div className="w-px h-10 bg-white/10 hidden md:block" />
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent-pink glow-text">
                {totalPosts}
              </div>
              <div className="text-xs md:text-sm text-slate-500 mt-1 font-mono">
                Articles
              </div>
            </div>
            <div className="w-px h-10 bg-white/10 hidden md:block" />
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent-green glow-text">
                {techData.length}
              </div>
              <div className="text-xs md:text-sm text-slate-500 mt-1 font-mono">
                Categories
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="sticky top-16 z-40 glass-card border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-3 overflow-x-auto">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeFilter === "all"
                ? "bg-white/10 text-white border border-white/20"
                : "text-slate-400 hover:text-white border border-transparent"
            }`}
          >
            All
          </button>
          {techData.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                activeFilter === cat.id
                  ? "border"
                  : "text-slate-400 hover:text-white border border-transparent"
              }`}
              style={
                activeFilter === cat.id
                  ? {
                      background: `${cat.accent}15`,
                      borderColor: `${cat.accent}40`,
                      color: cat.accent,
                    }
                  : undefined
              }
            >
              {iconMap[cat.icon]}
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <AnimatePresence mode="wait">
          <motion.div key={activeFilter}>
            {filteredData.map((cat, i) => (
              <CategorySection
                key={cat.id}
                category={cat}
                index={i}
                posts={posts}
                onSelect={setSelectedTech}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {selectedTech && selectedCategory && (
        <TechDrawer
          tech={selectedTech}
          posts={posts}
          accent={selectedCategory.accent}
          color={selectedTech.color}
          onClose={() => setSelectedTech(null)}
        />
      )}

      <footer className="border-t border-white/5 py-8 mt-20">
        <div className="max-w-6xl mx-auto px-6 text-center text-slate-500 text-sm font-mono">
          <div className="mb-2">
            <span className="text-accent-cyan">$</span> echo "Built with React +
            Next.js + ❤️"
          </div>
          <div>© 2026 Tech Navigator</div>
        </div>
      </footer>
    </main>
  );
}
