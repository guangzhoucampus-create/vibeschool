import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, BookOpen, Cpu, X, CornerDownLeft } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { CONCEPTS } from '../data/concepts';
import type { Concept, Lesson } from '../types';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectLesson: (lesson: Lesson) => void;
  onSelectConcept: (concept: Concept) => void;
}

type SearchResult =
  | { kind: 'lesson'; item: Lesson }
  | { kind: 'concept'; item: Concept };

export function SearchModal({
  open,
  onClose,
  onSelectLesson,
  onSelectConcept,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results: SearchResult[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...LESSONS.slice(0, 4).map((item) => ({ kind: 'lesson' as const, item })),
        ...CONCEPTS.slice(0, 6).map((item) => ({ kind: 'concept' as const, item })),
      ];
    }
    const lessonHits: SearchResult[] = LESSONS.filter((l) =>
      `第${l.id}课 ${l.title} ${l.subtitle} ${l.stageTitle} ${l.mindset}`
        .toLowerCase()
        .includes(q)
    ).map((item) => ({ kind: 'lesson', item }));

    const conceptHits: SearchResult[] = CONCEPTS.filter((c) =>
      `${c.term} ${c.title} ${c.oneLiner} ${c.deepDive} ${c.vibeTip}`
        .toLowerCase()
        .includes(q)
    ).map((item) => ({ kind: 'concept', item }));

    return [...lessonHits, ...conceptHits].slice(0, 18);
  }, [query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const handleChoose = (res: SearchResult) => {
    onClose();
    if (res.kind === 'lesson') {
      onSelectLesson(res.item);
    } else {
      onSelectConcept(res.item);
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (results.length ? (i + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[activeIdx]) {
        e.preventDefault();
        handleChoose(results[activeIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0d1224] shadow-2xl"
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/10 px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-cyan-500" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索 12 节课程或 72 个核心概念（如 MCP、RAG、Git、Supabase）..."
                className="w-full bg-transparent text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
                aria-label="关闭搜索"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                  没有找到与 “{query}” 相关的课程或词条
                </div>
              ) : (
                <ul className="space-y-1">
                  {results.map((res, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <li key={res.kind === 'lesson' ? `l-${res.item.id}` : `c-${res.item.id}`}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIdx(idx)}
                          onClick={() => handleChoose(res)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition cursor-pointer ${
                            isActive
                              ? 'bg-cyan-500/12 text-slate-900 dark:text-white'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                                res.kind === 'lesson'
                                  ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                                  : 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                              }`}
                            >
                              {res.kind === 'lesson' ? (
                                <BookOpen className="h-3.5 w-3.5" />
                              ) : (
                                <Cpu className="h-3.5 w-3.5" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="truncate text-sm font-semibold">
                                  {res.kind === 'lesson'
                                    ? `第 ${res.item.id} 课 · ${res.item.title}`
                                    : `${res.item.term} · ${res.item.title}`}
                                </span>
                              </div>
                              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                                {res.kind === 'lesson' ? res.item.subtitle : res.item.oneLiner}
                              </p>
                            </div>
                          </div>
                          {isActive && (
                            <CornerDownLeft className="h-4 w-4 shrink-0 text-cyan-500" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer tips */}
            <div className="flex items-center justify-between border-t border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] px-4 py-2 text-[11px] text-slate-500 dark:text-slate-400">
              <span>↑ ↓ 切换 · Enter 打开 · Esc 关闭</span>
              <span>共收录 12 课 + 72 词条</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
