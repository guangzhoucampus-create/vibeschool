import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BookMarked, CheckCircle2, RotateCcw, Search } from 'lucide-react';
import { CONCEPT_CATEGORIES, CONCEPTS } from '../data/concepts';
import type { Concept, ConceptCategoryId, DifficultyLevel } from '../types';

interface ConceptLibrarySectionProps {
  masteredConceptIds: string[];
  onSelectConcept: (concept: Concept) => void;
  onToggleConcept: (id: string) => void;
}

const LEVEL_OPTIONS: ('全部' | DifficultyLevel)[] = ['全部', '入门', '进阶', '架构'];
const MASTERY_OPTIONS = [
  { id: 'all', label: '全部状态' },
  { id: 'todo', label: '未学' },
  { id: 'done', label: '已掌握' },
] as const;

const LEVEL_BADGE: Record<DifficultyLevel, string> = {
  入门: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  进阶: 'bg-blue-500/12 text-blue-700 dark:text-blue-300 border-blue-500/25',
  架构: 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/25',
};

export function ConceptLibrarySection({
  masteredConceptIds,
  onSelectConcept,
  onToggleConcept,
}: ConceptLibrarySectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ConceptCategoryId>('all');
  const [levelFilter, setLevelFilter] = useState<'全部' | DifficultyLevel>('全部');
  const [masteryFilter, setMasteryFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [query, setQuery] = useState('');

  const masteredSet = useMemo(() => new Set(masteredConceptIds), [masteredConceptIds]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: CONCEPTS.length };
    for (const c of CONCEPTS) {
      map[c.category] = (map[c.category] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CONCEPTS.filter((c) => {
      if (activeCategory !== 'all' && c.category !== activeCategory) return false;
      if (levelFilter !== '全部' && c.level !== levelFilter) return false;
      const isDone = masteredSet.has(c.id);
      if (masteryFilter === 'done' && !isDone) return false;
      if (masteryFilter === 'todo' && isDone) return false;
      if (q) {
        const hay = `${c.term} ${c.title} ${c.oneLiner} ${c.deepDive}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, levelFilter, masteryFilter, query, masteredSet]);

  const activeCategoryMeta = CONCEPT_CATEGORIES.find((cat) => cat.id === activeCategory);

  const resetFilters = () => {
    setActiveCategory('all');
    setLevelFilter('全部');
    setMasteryFilter('all');
    setQuery('');
  };

  return (
    <section
      id="concepts"
      className="scroll-mt-20 border-t border-slate-200/70 dark:border-white/5 bg-slate-100/50 dark:bg-white/[0.015] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-300">
              <BookMarked className="h-3.5 w-3.5" />
              SECTION 02 · 知识百科
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              7 大知识板块 · 72 个核心概念百科
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
              每个词条都配有“一句话白话解释 + 原理解析 + Vibe Coding 实战用法 + 可复制 Prompt + 关联词条跳转”。
            </p>
          </div>
          <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
            已掌握{' '}
            <span className="font-bold text-cyan-600 dark:text-cyan-400">
              {masteredConceptIds.length}
            </span>{' '}
            / {CONCEPTS.length} 个词条
          </div>
        </div>

        {/* Category Tabs with sliding layoutId */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`relative rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition cursor-pointer ${
              activeCategory === 'all'
                ? 'text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/5'
            }`}
          >
            {activeCategory === 'all' && (
              <motion.span
                layoutId="concept-cat-pill"
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 shadow-sm"
              />
            )}
            <span className="relative z-10">全部 ({categoryCounts.all})</span>
          </button>

          {CONCEPT_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="concept-cat-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className={`absolute inset-0 rounded-xl bg-gradient-to-r ${cat.accent} shadow-sm`}
                  />
                )}
                <span className="relative z-10">
                  {cat.shortName} ({categoryCounts[cat.id] || 0})
                </span>
              </button>
            );
          })}
        </div>

        {/* Category description banner */}
        {activeCategoryMeta && (
          <div className="mt-4 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] px-4 py-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <strong className="text-slate-900 dark:text-white">{activeCategoryMeta.name}：</strong>
            {activeCategoryMeta.description}
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="按中英文词条或关键词筛选..."
              className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0d1224] py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Level filter */}
            <div className="inline-flex rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0d1224] p-1">
              {LEVEL_OPTIONS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                    levelFilter === lvl
                      ? 'bg-slate-900 text-white dark:bg-cyan-500/20 dark:text-cyan-300'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            {/* Mastery filter */}
            <div className="inline-flex rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0d1224] p-1">
              {MASTERY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMasteryFilter(opt.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                    masteryFilter === opt.id
                      ? 'bg-slate-900 text-white dark:bg-violet-500/20 dark:text-violet-300'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-500 dark:text-slate-400 ml-1">
              显示 {filtered.length} 条
            </span>
          </div>
        </div>

        {/* Concept Cards Grid */}
        {filtered.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/[0.02] py-14 text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              当前筛选条件下没有匹配的概念词条
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/25 transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              重置所有筛选
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((concept) => {
              const isDone = masteredSet.has(concept.id);
              const cat = CONCEPT_CATEGORIES.find((c) => c.id === concept.category);
              return (
                <motion.div
                  key={concept.id}
                  layout
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.16 }}
                  onClick={() => onSelectConcept(concept)}
                  className={`group flex flex-col justify-between rounded-2xl border p-5 cursor-pointer transition-colors ${
                    isDone
                      ? 'border-emerald-500/35 bg-emerald-50/40 dark:bg-emerald-500/[0.05]'
                      : 'border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0d1224]/90 hover:border-cyan-400/50'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${LEVEL_BADGE[concept.level]}`}
                      >
                        {concept.level}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleConcept(concept.id);
                        }}
                        title={isDone ? '取消已掌握' : '标记已掌握'}
                        className={`rounded-full p-1 transition cursor-pointer ${
                          isDone
                            ? 'text-emerald-500 hover:bg-emerald-500/15'
                            : 'text-slate-400 hover:bg-slate-100 hover:text-cyan-500 dark:hover:bg-white/10'
                        }`}
                        aria-label={isDone ? '取消已掌握' : '标记已掌握'}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2.5">
                      <div className="font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                        {concept.term}
                      </div>
                      <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                        {concept.title}
                      </h3>
                    </div>

                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">
                      {concept.oneLiner}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 dark:border-white/5 pt-3 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{cat?.shortName}</span>
                    <span className="font-medium text-cyan-600 dark:text-cyan-400">
                      查看详解 →
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
