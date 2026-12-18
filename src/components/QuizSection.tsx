import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Award,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/templatesAndQuiz';

interface QuizSectionProps {
  quizAnswers: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIdx: number) => void;
  onResetQuiz: () => void;
  completedLessonsCount: number;
  masteredConceptsCount: number;
}

const STAGE_TABS = [
  { id: 0, label: '全部 12 题' },
  { id: 1, label: 'Stage 1 认知破冰' },
  { id: 2, label: 'Stage 2 上下文' },
  { id: 3, label: 'Stage 3 全栈实战' },
  { id: 4, label: 'Stage 4 进阶上线' },
] as const;

function getRankInfo(totalPoints: number) {
  if (totalPoints >= 75) {
    return {
      level: 'Lv.4',
      title: '全栈 Vibe 架构师',
      desc: '你已掌握从需求拆解、全栈落地、Agent 编排到安全上线的完整工程闭环！',
      gradient: 'from-violet-500 via-fuchsia-500 to-pink-500',
      nextAt: 96,
    };
  }
  if (totalPoints >= 40) {
    return {
      level: 'Lv.3',
      title: '独立构建者',
      desc: '能够稳定驾驭上下文、Git 存档与排错闭环，已经可以独立交付线上作品。',
      gradient: 'from-blue-500 via-indigo-500 to-violet-500',
      nextAt: 75,
    };
  }
  if (totalPoints >= 15) {
    return {
      level: 'Lv.2',
      title: '氛围学徒',
      desc: '入门心智已建立，继续吃透核心概念百科并完成全栈与安全闯关！',
      gradient: 'from-cyan-500 to-blue-500',
      nextAt: 40,
    };
  }
  return {
    level: 'Lv.1',
    title: '认知探索者',
    desc: '欢迎来到 VibeSchool！完成课程、点亮词条、答对闯关题即可实时升级实战段位。',
    gradient: 'from-slate-500 to-cyan-600',
    nextAt: 15,
  };
}

export function QuizSection({
  quizAnswers,
  onSelectAnswer,
  onResetQuiz,
  completedLessonsCount,
  masteredConceptsCount,
}: QuizSectionProps) {
  const [stageFilter, setStageFilter] = useState<number>(0);

  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const totalPoints = completedLessonsCount + masteredConceptsCount + correctCount;
  const rank = getRankInfo(totalPoints);
  const rankPct = Math.min(100, Math.round((totalPoints / 96) * 100));

  const visibleQuestions =
    stageFilter === 0
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter((q) => q.stage === stageFilter);

  return (
    <section id="quiz" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
            <Trophy className="h-3.5 w-3.5" />
            互动闯关 · 实战段位
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            12 题情景闯关测验 &amp; Vibe Coder 实战段位
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
            不考死记硬背，全部是真实开发现场的决策题：选完即刻揭晓底层原因，综合你的主线完课、词条掌握与答对题数实时解锁段位。
          </p>
        </div>

        {/* Dynamic Rank Card */}
        <div className="mt-8 rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0c1122] p-5 sm:p-7 shadow-lg shadow-slate-900/[0.03] dark:shadow-none">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${rank.gradient} text-white shadow-lg`}
              >
                <Award className="h-7 w-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-lg bg-gradient-to-r ${rank.gradient} px-2.5 py-0.5 text-xs font-bold text-white`}
                  >
                    {rank.level}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                    {rank.title}
                  </h3>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {rank.desc}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:min-w-[320px]">
              <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] p-3 text-center">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">主线完课</div>
                <div className="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-white">
                  {completedLessonsCount}/12
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] p-3 text-center">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">词条掌握</div>
                <div className="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-white">
                  {masteredConceptsCount}/72
                </div>
              </div>
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-50/60 dark:bg-cyan-500/[0.08] p-3 text-center">
                <div className="text-[11px] text-cyan-700 dark:text-cyan-300">闯关答对</div>
                <div className="mt-0.5 font-mono text-base font-bold text-cyan-700 dark:text-cyan-300">
                  {correctCount}/12
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
                综合成长值：{totalPoints} / 96（{rankPct}%）
              </span>
              <span>
                {totalPoints < 96 ? `距下一档还差 ${Math.max(0, rank.nextAt - totalPoints)} 点` : '已达满级！'}
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <motion.div
                initial={false}
                animate={{ width: `${rankPct}%` }}
                transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                className={`h-full rounded-full bg-gradient-to-r ${rank.gradient}`}
              />
            </div>
          </div>
        </div>

        {/* Stage filter + Reset */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {STAGE_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setStageFilter(t.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  stageFilter === t.id
                    ? 'bg-slate-900 text-white dark:bg-cyan-500/20 dark:text-cyan-300'
                    : 'border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] text-slate-600 dark:text-slate-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={onResetQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-rose-400/50 hover:text-rose-500 transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              重做全部测验
            </button>
          )}
        </div>

        {/* Quiz Questions Grid */}
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {visibleQuestions.map((q, idx) => {
            const picked = quizAnswers[q.id];
            const hasAnswered = picked !== undefined;
            const isRight = picked === q.correctIndex;
            return (
              <div
                key={q.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0d1224]/90 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 font-semibold text-cyan-700 dark:text-cyan-300">
                      Stage {q.stage} · {q.stageTitle}
                    </span>
                    <span className="font-mono text-slate-400">#{idx + 1}</span>
                  </div>

                  <p className="mt-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">情景：</strong>
                    {q.scenario}
                  </p>

                  <h4 className="mt-3 text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {q.question}
                  </h4>

                  <div className="mt-3 space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = picked === oIdx;
                      const isCorrectOpt = oIdx === q.correctIndex;

                      let btnStyle =
                        'border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.02] text-slate-700 dark:text-slate-200 hover:border-cyan-400/50';
                      if (hasAnswered) {
                        if (isCorrectOpt) {
                          btnStyle =
                            'border-emerald-500/60 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200 font-semibold';
                        } else if (isSelected && !isCorrectOpt) {
                          btnStyle =
                            'border-rose-500/60 bg-rose-500/12 text-rose-900 dark:text-rose-200';
                        } else {
                          btnStyle =
                            'border-slate-200/60 dark:border-white/5 opacity-60 text-slate-500 dark:text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => onSelectAnswer(q.id, oIdx)}
                          className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition cursor-pointer ${btnStyle}`}
                        >
                          <span className="mt-0.5 font-mono text-xs font-bold shrink-0">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          <span className="flex-1">{opt}</span>
                          {hasAnswered && isCorrectOpt && (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          )}
                          {hasAnswered && isSelected && !isCorrectOpt && (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {hasAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-4 rounded-xl border p-3.5 text-xs leading-relaxed ${
                      isRight
                        ? 'border-emerald-500/30 bg-emerald-500/[0.08] text-emerald-900 dark:text-emerald-200'
                        : 'border-amber-500/30 bg-amber-500/[0.08] text-amber-900 dark:text-amber-200'
                    }`}
                  >
                    <strong>{isRight ? '答对了！' : '差一点：'}</strong>
                    {q.explanation}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
