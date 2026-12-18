import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  Copy,
  Check,
  Target,
  Lightbulb,
  AlertTriangle,
  Rocket,
  ChevronLeft,
  ChevronRight,
  Clock,
} from 'lucide-react';
import type { Lesson } from '../types';
import { LESSONS } from '../data/lessons';
import { useCopyText } from '../hooks/useLocalStorage';

interface LessonModalProps {
  lesson: Lesson | null;
  isCompleted: boolean;
  onClose: () => void;
  onToggleComplete: (id: number) => void;
  onNavigate: (lesson: Lesson) => void;
}

export function LessonModal({
  lesson,
  isCompleted,
  onClose,
  onToggleComplete,
  onNavigate,
}: LessonModalProps) {
  const { copiedKey, copy } = useCopyText();

  useEffect(() => {
    if (!lesson) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lesson, onClose]);

  const prevLesson = lesson ? LESSONS.find((l) => l.id === lesson.id - 1) ?? null : null;
  const nextLesson = lesson ? LESSONS.find((l) => l.id === lesson.id + 1) ?? null : null;

  return (
    <AnimatePresence>
      {lesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0c1021] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-md bg-cyan-500/15 px-2.5 py-0.5 font-semibold text-cyan-700 dark:text-cyan-300">
                    Stage {lesson.stage} · {lesson.stageTitle}
                  </span>
                  <span className="rounded-md bg-slate-100 dark:bg-white/10 px-2.5 py-0.5 font-semibold text-slate-700 dark:text-slate-200">
                    第 {lesson.id} 课 / 12
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    预计 {lesson.duration}
                  </span>
                </div>
                <h3 className="mt-2 text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {lesson.title}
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

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 space-y-5">
              {/* Goals */}
              <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] p-4">
                <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Target className="h-4 w-4 text-cyan-500" />
                  本课学习目标
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {lesson.goals.map((g, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mindset */}
              <div className="rounded-2xl border border-blue-500/20 bg-blue-50/50 dark:bg-blue-500/[0.06] p-4">
                <h4 className="flex items-center gap-2 text-sm font-bold text-blue-900 dark:text-blue-200">
                  <Lightbulb className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                  核心心法
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {lesson.mindset}
                </p>
              </div>

              {/* Copyable Prompt Template */}
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-900 text-slate-100 overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
                  <span className="text-xs font-semibold text-cyan-300">
                    可直接复制的实战 Prompt 模板
                  </span>
                  <button
                    type="button"
                    onClick={() => copy(lesson.promptTemplate, `lesson-${lesson.id}`)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/20 transition cursor-pointer"
                  >
                    {copiedKey === `lesson-${lesson.id}` ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>一键复制</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap p-4 text-xs sm:text-sm leading-relaxed font-mono text-slate-200">
                  {lesson.promptTemplate}
                </pre>
              </div>

              {/* Pitfall & Microtask */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-amber-500/25 bg-amber-50/60 dark:bg-amber-500/[0.06] p-4">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-300">
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                    常见误区
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {lesson.commonMistake}
                  </p>
                </div>

                <div className="rounded-2xl border border-violet-500/25 bg-violet-50/60 dark:bg-violet-500/[0.06] p-4">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-violet-900 dark:text-violet-300">
                    <Rocket className="h-4 w-4 text-violet-500" />
                    动手微任务
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {lesson.microTask}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] px-5 py-3.5 sm:px-7">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!prevLesson}
                  onClick={() => prevLesson && onNavigate(prevLesson)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 transition hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  上一课
                </button>
                <button
                  type="button"
                  disabled={!nextLesson}
                  onClick={() => nextLesson && onNavigate(nextLesson)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 transition hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  下一课
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onToggleComplete(lesson.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35 hover:bg-emerald-500/25'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-blue-600/20 hover:brightness-110'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted ? '已标记学完（点击取消）' : '标记本课已学'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
