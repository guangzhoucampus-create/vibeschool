import { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Search, Sun, Moon, Menu, X, CheckCircle2 } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  completedCount: number;
  totalCount: number;
}

const DESKTOP_NAV = [
  { label: '实战主线', href: '#lessons' },
  { label: '项目样板', href: '#blueprints' },
  { label: '知识百科', href: '#concepts' },
  { label: '模型与工坊', href: '#models' },
  { label: '环境与模板', href: '#setup' },
  { label: '实战闯关', href: '#quiz' },
];

const MOBILE_NAV = [
  { label: '12 课实战主线', href: '#lessons' },
  { label: '4 大项目实战样板', href: '#blueprints' },
  { label: '72 个核心概念百科', href: '#concepts' },
  { label: '主流大模型选型路由', href: '#models' },
  { label: '4 大互动实验工坊', href: '#labs' },
  { label: '环境搭建与报错急救', href: '#setup' },
  { label: '规则与文档模板库', href: '#templates' },
  { label: '避坑清单与救场指令', href: '#pitfalls' },
  { label: '12 题闯关与实战段位', href: '#quiz' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenSearch,
  completedCount,
  totalCount,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-[#070913]/80 backdrop-blur-xl">
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="group flex shrink-0 items-center gap-2.5 focus:outline-none">
          <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-cyan-400/30 bg-slate-900 shadow-sm shadow-cyan-500/20 transition-transform duration-200 group-hover:scale-105">
            <img src="./logo.jpg" alt="VibeSchool Logo" className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-white dark:via-cyan-100 dark:to-violet-200 bg-clip-text text-transparent">
              VibeSchool
            </span>
            <span className="hidden sm:inline text-[10px] font-medium tracking-wider uppercase text-slate-500 dark:text-slate-400">
              AI &amp; Vibe Coding
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-0.5">
          {DESKTOP_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div
            title="总学习成长进度（课程 + 词条 + 闯关测验）"
            className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
            <span>
              已学 <strong className="font-semibold text-slate-900 dark:text-white">{completedCount}</strong>/{totalCount}
            </span>
            <div className="h-1.5 w-11 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ type: 'spring', stiffness: 180, damping: 24 }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 transition hover:border-cyan-400/50 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            aria-label="打开全局搜索"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">全局搜索</span>
            <kbd className="hidden sm:inline-flex items-center rounded border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-slate-500 dark:text-slate-400">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-600 dark:hover:text-cyan-300 cursor-pointer"
            aria-label={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
            title={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 cursor-pointer"
            aria-label="菜单"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0b0f1e] lg:hidden"
          >
            <div className="space-y-1 px-4 py-3">
              <div className="mb-2 flex items-center justify-between rounded-lg bg-slate-100 dark:bg-white/5 px-3 py-2 text-xs text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-cyan-500" />
                  综合成长进度
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {completedCount}/{totalCount} ({progressPct}%)
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                {MOBILE_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
