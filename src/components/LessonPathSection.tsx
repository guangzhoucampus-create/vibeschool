import { motion } from 'framer-motion';
import { CheckCircle2, Clock, ChevronRight, Sparkles } from 'lucide-react';
import { LESSONS, LESSON_STAGES } from '../data/lessons';
import type { Lesson } from '../types';

interface LessonPathSectionProps {
  completedLessonIds: number[];
  onSelectLesson: (lesson: Lesson) => void;
  onToggleLesson: (lessonId: number) => void;
}

export function LessonPathSection({
  completedLessonIds,
  onSelectLesson,
  onToggleLesson,
}: LessonPathSectionProps) {
  const completedSet = new Set(completedLessonIds);
  const overallPct = Math.round((completedLessonIds.length / LESSONS.length) * 100);

  return (
    <section id="lessons" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-600 dark:text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              SECTION 01 · 实战主线
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              12 课零基础到上线实战主线
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
              按真实做产品的顺序推进：从建立 AI 认知、写好上下文，到全栈联调、Agent 协作与公网部署。每课都附可复制的实战 Prompt 模板。
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] px-4 py-3 min-w-[210px]">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
              <span>主线通关进度</span>
              <span className="font-semibold text-cyan-600 dark:text-cyan-400">
                {completedLessonIds.length} / {LESSONS.length} 课 ({overallPct}%)
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
                initial={false}
                animate={{ width: `${overallPct}%` }}
                transition={{ type: 'spring', stiffness: 160, damping: 24 }}
              />
            </div>
          </div>
        </div>

        {/* 4 Stages */}
        <div className="mt-10 space-y-8">
          {LESSON_STAGES.map((stageInfo) => {
            const stageLessons = LESSONS.filter((l) => l.stage === stageInfo.stage);
            const stageDone = stageLessons.filter((l) => completedSet.has(l.id)).length;

            return (
              <div
                key={stageInfo.stage}
                className="rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.02] p-5 sm:p-6 backdrop-blur-sm"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${stageInfo.gradient} text-xs font-bold text-white shadow-sm`}
                    >
                      0{stageInfo.stage}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          Stage {stageInfo.stage} · {stageInfo.title}
                        </h3>
                        <span className="rounded-md bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                          {stageInfo.range}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        {stageInfo.summary}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-right">
                    本阶段已完成{' '}
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {stageDone}/{stageLessons.length}
                    </span>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {stageLessons.map((lesson) => {
                    const isDone = completedSet.has(lesson.id);
                    return (
                      <motion.div
                        key={lesson.id}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.18 }}
                        onClick={() => onSelectLesson(lesson)}
                        className={`group relative flex flex-col justify-between rounded-2xl border p-5 cursor-pointer transition-colors ${
                          isDone
                            ? 'border-emerald-500/35 bg-emerald-50/40 dark:bg-emerald-500/[0.05]'
                            : 'border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0d1224]/90 hover:border-cyan-400/50'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center rounded-lg bg-slate-100 dark:bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:text-cyan-300">
                              第 {lesson.id} 课
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                                <Clock className="h-3 w-3" />
                                {lesson.duration}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleLesson(lesson.id);
                                }}
                                title={isDone ? '取消已学标记' : '标记为已学'}
                                className={`rounded-full p-1 transition cursor-pointer ${
                                  isDone
                                    ? 'text-emerald-500 hover:bg-emerald-500/15'
                                    : 'text-slate-400 hover:bg-slate-100 hover:text-cyan-500 dark:hover:bg-white/10'
                                }`}
                                aria-label={isDone ? '取消已学标记' : '标记为已学'}
                              >
                                <CheckCircle2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          <h4 className="mt-3 text-base font-bold leading-snug text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                            {lesson.title}
                          </h4>
                          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                            {lesson.subtitle}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 dark:border-white/5 pt-3 text-xs font-medium">
                          <span className={isDone ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}>
                            {isDone ? '已完成学习' : '含 Prompt 模板与微任务'}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-cyan-600 dark:text-cyan-400 group-hover:translate-x-0.5 transition-transform">
                            进入本课
                            <ChevronRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
