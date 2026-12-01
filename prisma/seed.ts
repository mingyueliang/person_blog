import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminHash = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { username: "admin" },
    update: { password: adminHash },
    create: {
      username: "admin",
      password: adminHash,
    },
  });
  console.log("Admin ensured:", admin.username);

  const posts = [
    {
      title: "从零搭建一个 Next.js 14 + Prisma 博客",
      slug: "nextjs14-prisma-blog",
      excerpt:
        "手把手教你用 Next.js App Router、Prisma ORM、SQLite 搭建一个带后台管理的现代博客系统。",
      content: `# 从零搭建 Next.js 14 + Prisma 博客

## 为什么选这一套？

Next.js 14 的 App Router 带来了全新的开发体验，配合 Prisma 的类型安全 ORM，
可以让你以极低的成本快速搭建一个生产级别的博客。

## 核心技术栈

- **Next.js 14** — App Router + React Server Components
- **Prisma ORM** — 类型安全的数据库访问
- **SQLite** — 零配置数据库，开发首选
- **Tailwind CSS** — 原子化 CSS

## 关键步骤

1. 初始化项目
2. 配置 Prisma Schema
3. 设计数据模型
4. 实现认证
5. 搭建后台
6. 前台展示

## 总结

这一套组合下来，你可以在半天内拥有一个完整可用的博客系统。`,
      cover:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
      tags: "Next.js,Prisma,Tutorial",
      techStack: "Next.js",
      published: true,
    },
    {
      title: "React Server Components 深度解析",
      slug: "react-server-components-deep-dive",
      excerpt:
        "RSC 到底解决了什么问题？它和传统的 CSR/SSR 有什么本质区别？本文带你深入理解。",
      content: `# React Server Components 深度解析

## 背景

React 18 引入了 Server Components，Next.js 14 则把它发扬光大。

## 核心概念

Server Components 运行在服务端，不需要发送到客户端，
因此可以直接访问数据库、文件系统等资源。

## 优势

- 更小的 bundle size
- 更快的首屏渲染
- 直接访问后端资源

## 实践建议

什么时候用 Server Component，什么时候用 Client Component，
需要根据实际场景来权衡。`,
      cover:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
      tags: "React,RSC,DeepDive",
      techStack: "React",
      published: true,
    },
    {
      title: "Docker Compose 快速上手",
      slug: "docker-compose-quickstart",
      excerpt:
        "用一个 docker-compose.yml 文件搞定前端、后端、数据库的本地开发环境。",
      content: `# Docker Compose 快速上手

## 为什么需要 Compose？

微服务架构下，一个项目往往涉及多个服务。
Docker Compose 可以用一个 YAML 文件来编排多个容器。

## 示例

\`\`\`yaml
version: '3'
services:
  web:
    build: .
    ports:
      - "3000:3000"
  db:
    image: postgres
    environment:
      POSTGRES_PASSWORD: secret
\`\`\`

## 常用命令

- docker-compose up -d
- docker-compose down
- docker-compose logs -f`,
      cover:
        "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800",
      tags: "Docker,DevOps,Tutorial",
      techStack: "Docker",
      published: true,
    },
    {
      title: "TypeScript 高级类型技巧",
      slug: "typescript-advanced-types",
      excerpt:
        "条件类型、映射类型、模板字面量类型——让你的 TS 代码更安全、更优雅。",
      content: `# TypeScript 高级类型技巧

## 条件类型

\`\`\`ts
type IsString<T> = T extends string ? true : false;
\`\`\`

## 映射类型

\`\`\`ts
type Readonly<T> = { readonly [K in keyof T]: T[K] };
\`\`\`

## 模板字面量类型

\`\`\`ts
type Greeting = \`Hello, \${string}!\`;
\`\`\`

## 实战场景

高级类型在构建类型安全的 API、表单验证、状态管理时特别有用。`,
      cover:
        "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800",
      tags: "TypeScript,Tips",
      techStack: "TypeScript",
      published: true,
    },
    {
      title: "Framer Motion 打造丝滑动画",
      slug: "framer-motion-smooth-animations",
      excerpt:
        "用 Framer Motion 给你的 React 应用加上专业级动画，几行代码搞定页面过渡。",
      content: `# Framer Motion 打造丝滑动画

## 基础用法

\`\`\`tsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
/>
\`\`\`

## 页面过渡

配合 AnimatePresence 可以实现元素进出动画。

## 手势交互

drag、hover、tap 等手势开箱即用。`,
      cover:
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800",
      tags: "Framer Motion,Animation",
      techStack: "Framer Motion",
      published: true,
    },
    {
      title: "LangChain + RAG 实战",
      slug: "langchain-rag-in-practice",
      excerpt:
        "构建你的第一个检索增强生成（RAG）应用，让大模型拥有私有知识。",
      content: `# LangChain + RAG 实战

## 什么是 RAG？

Retrieval-Augmented Generation，检索增强生成。
先检索，再生成。

## 核心流程

1. 文档加载
2. 文本切分
3. 向量化
4. 存入向量数据库
5. 用户查询 → 检索相关片段 → 喂给 LLM

## 实践要点

- 切分策略很重要
- Embedding 模型选择
- Prompt Engineering 配合`,
      cover:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
      tags: "LangChain,RAG,AI",
      techStack: "LangChain",
      published: true,
    },
  ];

  for (const p of posts) {
    await prisma.post.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }
  console.log(`${posts.length} posts seeded.`);
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
