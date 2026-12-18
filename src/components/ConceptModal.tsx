import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  Link2,
} from 'lucide-react';
import type { Concept } from '../types';
import { CONCEPT_CATEGORIES, CONCEPTS } from '../data/concepts';
import { useCopyText } from '../hooks/useLocalStorage';

interface ConceptModalProps {
  concept: Concept | null;
  isMastered: boolean;
  onClose: () => void;
  onToggleMastered: (id: string) => void;
  onSelectConcept: (concept: Concept) => void;
}

export function ConceptModal({
  concept,
  isMastered,
  onClose,
  onToggleMastered,
  onSelectConcept,
}: ConceptModalProps) {
  const { copiedKey, copy } = useCopyText();

  useEffect(() => {
    if (!concept) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [concept, onClose]);

  const category = concept
    ? CONCEPT_CATEGORIES.find((c) => c.id === concept.category)
    : null;
  const related = concept
    ? concept.relatedIds
        .map((id) => CONCEPTS.find((c) => c.id === id))
        .filter((c): c is Concept => Boolean(c))
    : [];

  return (
    <AnimatePresence>
      {concept && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          <motion.div
            key={concept.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0c1021] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {category && (
                    <span className="rounded-md bg-cyan-500/15 px-2.5 py-0.5 font-semibold text-cyan-700 dark:text-cyan-300">
                      {category.name}
                    </span>
                  )}
                  <span className="rounded-md bg-slate-100 dark:bg-white/10 px-2.5 py-0.5 font-semibold text-slate-700 dark:text-slate-200">
                    {concept.level}
                  </span>
                </div>
                <div className="mt-2 font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  {concept.term}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {concept.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
                aria-label="关闭"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 space-y-5">
              {/* One liner */}
              <div className="rounded-2xl border border-cyan-500/25 bg-cyan-50/60 dark:bg-cyan-500/[0.07] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                  一句话白话解释
                </div>
                <p className="mt-1.5 text-sm sm:text-base font-medium leading-relaxed text-slate-900 dark:text-white">
                  {concept.oneLiner}
                </p>
              </div>

              {/* Deep dive */}
              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <BookOpen className="h-4 w-4 text-blue-500" />
                  原理解析
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {concept.deepDive}
                </p>
              </div>

              {/* Vibe tip */}
              <div className="rounded-2xl border border-violet-500/25 bg-violet-50/60 dark:bg-violet-500/[0.06] p-4">
                <h4 className="flex items-center gap-2 text-sm font-bold text-violet-900 dark:text-violet-300">
                  <Sparkles className="h-4 w-4 text-violet-500" />
                  Vibe Coding 实战用法
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {concept.vibeTip}
                </p>
              </div>

              {/* Copyable prompt */}
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-900 text-slate-100 overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
                  <span className="text-xs font-semibold text-cyan-300">
                    实战示例 Prompt / 用法
                  </span>
                  <button
                    type="button"
                    onClick={() => copy(concept.examplePrompt, concept.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/20 transition cursor-pointer"
                  >
                    {copiedKey === concept.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>复制示例</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap p-4 text-xs sm:text-sm leading-relaxed font-mono text-slate-200">
                  {concept.examplePrompt}
                </pre>
              </div>

              {/* Related concepts */}
              {related.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <Link2 className="h-3.5 w-3.5" />
                    关联概念（点击直达）
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {related.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => onSelectConcept(rel)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-600 dark:hover:text-cyan-300 cursor-pointer"
                      >
                        <span className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
                          {rel.term}
                        </span>
                        <span>{rel.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end border-t border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] px-5 py-3.5 sm:px-7">
              <button
                type="button"
                onClick={() => onToggleMastered(concept.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  isMastered
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35 hover:bg-emerald-500/25'
                    : 'bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-md shadow-violet-600/20 hover:brightness-110'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isMastered ? '已掌握（点击取消）' : '标记为已掌握'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
