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

const NAV_ITEMS = [
  { label: '新手主线', href: '#lessons' },
  { label: '知识百科', href: '#concepts' },
  { label: '互动工坊', href: '#labs' },
  { label: '工具对比', href: '#labs-tools' },
  { label: '避坑速查', href: '#pitfalls' },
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
      {/* Top scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-2.5 focus:outline-none">
          <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-cyan-400/30 bg-slate-900 shadow-sm shadow-cyan-500/20 transition-transform duration-200 group-hover:scale-105">
            <img
              src="./logo.jpg"
              alt="VibeSchool Logo"
              className="h-full w-full object-cover"
            />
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

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Learning progress pill */}
          <div
            title="学习总进度（自动保存在本地浏览器）"
            className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
            <span>
              已学 <strong className="font-semibold text-slate-900 dark:text-white">{completedCount}</strong>/{totalCount}
            </span>
            <div className="h-1.5 w-12 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ type: 'spring', stiffness: 180, damping: 24 }}
              />
            </div>
          </div>

          {/* Search trigger */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 transition hover:border-cyan-400/50 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            aria-label="打开全局搜索"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">搜索课程与词条</span>
            <kbd className="hidden sm:inline-flex items-center rounded border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 px-1.5 py-0.5 text-[10px] font-mono text-slate-500 dark:text-slate-400">
              ⌘K
            </kbd>
          </button>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-600 dark:hover:text-cyan-300 cursor-pointer"
            aria-label={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
            title={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 cursor-pointer"
            aria-label="菜单"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0b0f1e] md:hidden"
          >
            <div className="space-y-1 px-4 py-3">
              <div className="mb-2 flex items-center justify-between rounded-lg bg-slate-100 dark:bg-white/5 px-3 py-2 text-xs text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-cyan-500" />
                  当前学习进度
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {completedCount}/{totalCount} ({progressPct}%)
                </span>
              </div>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
