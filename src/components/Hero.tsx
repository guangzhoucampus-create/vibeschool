import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Cpu,
  FlaskConical,
  HardDriveDownload,
  Search,
  Sparkles,
} from 'lucide-react';

interface HeroProps {
  onStartLesson1: () => void;
  onOpenSearch: () => void;
  completedLessons: number;
  completedConcepts: number;
}

const STATS = [
  {
    icon: BookOpen,
    value: '12 课',
    label: '实战主线',
    sub: '4 阶段零基础到上线',
    color: 'text-cyan-500 dark:text-cyan-400',
  },
  {
    icon: Cpu,
    value: '72 个',
    label: '核心词条',
    sub: '7 大板块深度白话拆解',
    color: 'text-blue-500 dark:text-blue-400',
  },
  {
    icon: FlaskConical,
    value: '4 大',
    label: '互动实验室',
    sub: '动手模拟 Token 与 MCP',
    color: 'text-indigo-500 dark:text-indigo-400',
  },
  {
    icon: HardDriveDownload,
    value: '本地持久化',
    label: '学习进度',
    sub: '自动记录已学与已掌握',
    color: 'text-violet-500 dark:text-violet-400',
  },
];

export function Hero({
  onStartLesson1,
  onOpenSearch,
  completedLessons,
  completedConcepts,
}: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/70 dark:border-white/5 pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Ambient Radial Glow & Grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/15 to-violet-600/20 blur-3xl dark:from-cyan-500/20 dark:via-blue-600/15 dark:to-violet-600/25" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Logo Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-500/25 bg-white/80 dark:bg-white/[0.04] px-4 py-1.5 shadow-sm backdrop-blur-md"
          >
            <img
              src="./logo.jpg"
              alt="VibeSchool"
              className="h-6 w-6 rounded-full object-cover ring-1 ring-cyan-400/40"
            />
            <span className="text-xs font-semibold tracking-wide text-slate-800 dark:text-cyan-200">
              VibeSchool
            </span>
            <span className="h-3.5 w-px bg-slate-300 dark:bg-white/15" />
            <span className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
              <Sparkles className="h-3 w-3 text-violet-500 dark:text-violet-400" />
              开源免费 · 互动式 AI 工程学习中心
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="max-w-4xl text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.15]"
          >
            用对话与工程思维，
            <span className="block sm:inline bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 dark:from-cyan-300 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
              从零打造真正能上线的 AI 产品
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300"
          >
            把晦涩的大模型原理、上下文工程、全栈架构与 Agent / MCP 协议，拆成看得懂、抄得走、能亲手点着玩的实战路径。
          </motion.p>

          {/* Quick Search Trigger */}
          <motion.button
            type="button"
            onClick={onOpenSearch}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-8 flex w-full max-w-xl items-center justify-between rounded-2xl border border-slate-200 dark:border-white/12 bg-white/90 dark:bg-white/[0.04] px-4 py-3 text-left text-sm text-slate-500 dark:text-slate-400 shadow-lg shadow-slate-900/5 dark:shadow-cyan-950/20 backdrop-blur-md transition hover:border-cyan-400/60 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <span className="flex items-center gap-2.5 truncate">
              <Search className="h-4 w-4 shrink-0 text-cyan-500" />
              <span className="truncate">搜一搜：Token、MCP 协议、Plan Mode、Supabase、防密钥泄漏...</span>
            </span>
            <kbd className="ml-2 shrink-0 rounded-md border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-white/5 px-2 py-0.5 text-xs font-mono text-slate-500 dark:text-slate-400">
              ⌘K / /
            </kbd>
          </motion.button>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
          >
            <button
              type="button"
              onClick={onStartLesson1}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 cursor-pointer"
            >
              <span>从第 1 课开始</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href="#labs"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition hover:border-cyan-400/60 hover:bg-slate-50 dark:hover:bg-white/10"
            >
              <FlaskConical className="h-4 w-4 text-violet-500 dark:text-violet-400" />
              <span>进入互动工坊</span>
            </a>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="mt-12 grid w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
          >
            {STATS.map((item, idx) => {
              const Icon = item.icon;
              const liveText =
                idx === 0 && completedLessons > 0
                  ? `已完成 ${completedLessons}/12 课`
                  : idx === 1 && completedConcepts > 0
                  ? `已掌握 ${completedConcepts}/72 词条`
                  : item.sub;
              return (
                <div
                  key={item.label}
                  className="group rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] p-4 text-left backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-cyan-400/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.label}
                    </span>
                    <Icon className={`h-4 w-4 ${item.color}`} />
                  </div>
                  <div className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {liveText}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
