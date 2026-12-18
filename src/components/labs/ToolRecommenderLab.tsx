import { useMemo, useState } from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { AI_TOOLS } from '../../data/pitfalls';
import type { AiTool } from '../../types';

type SkillChoice = 'zero' | 'builder' | 'engineer';
type GoalChoice = 'prototype' | 'fullstack' | 'automation';
type BudgetChoice = 'free' | 'standard' | 'pro';

export function ToolRecommenderLab() {
  const [skill, setSkill] = useState<SkillChoice>('zero');
  const [goal, setGoal] = useState<GoalChoice>('prototype');
  const [budget, setBudget] = useState<BudgetChoice>('standard');
  const [categoryFilter, setCategoryFilter] = useState<'全部' | AiTool['category']>('全部');

  const ranked = useMemo(() => {
    const scored = AI_TOOLS.map((tool) => {
      let score = 0;
      if (tool.skillFit.includes(skill)) score += 40;
      if (tool.goalFit.includes(goal)) score += 40;
      if (
        budget === 'pro' ||
        (budget === 'standard' && tool.budgetTier !== 'pro') ||
        (budget === 'free' && tool.budgetTier === 'free')
      ) {
        score += 20;
      }
      return { tool, score };
    }).sort((a, b) => b.score - a.score);
    return scored;
  }, [skill, goal, budget]);

  const topTwoIds = new Set(ranked.slice(0, 2).map((r) => r.tool.id));
  const tableTools =
    categoryFilter === '全部'
      ? AI_TOOLS
      : AI_TOOLS.filter((t) => t.category === categoryFilter);

  return (
    <div id="labs-tools" className="scroll-mt-28 space-y-6">
      {/* 3-Question Recommender */}
      <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] p-4 sm:p-5">
        <div className="grid gap-4 md:grid-cols-3">
          {/* Q1 */}
          <div>
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
              1. 你的当前背景
            </div>
            <div className="flex flex-col gap-1.5">
              {(
                [
                  ['zero', '零代码 / 产品与设计背景'],
                  ['builder', '会改一点代码 / 独立创作者'],
                  ['engineer', '专业工程师 / 习惯终端与 Git'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setSkill(val)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition cursor-pointer ${
                    skill === val
                      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                      : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#0d1224] text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Q2 */}
          <div>
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
              2. 当前最想做什么
            </div>
            <div className="flex flex-col gap-1.5">
              {(
                [
                  ['prototype', '快速出高颜值 Demo / 落地页'],
                  ['fullstack', '做能长期迭代的全栈产品'],
                  ['automation', '重度仓库重构 / 自动化工作流'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setGoal(val)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition cursor-pointer ${
                    goal === val
                      ? 'border-blue-500 bg-blue-500/15 text-blue-700 dark:text-blue-300'
                      : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#0d1224] text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Q3 */}
          <div>
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
              3. 月度预算偏好
            </div>
            <div className="flex flex-col gap-1.5">
              {(
                [
                  ['free', '尽量免费起步 / 极致性价比'],
                  ['standard', '主流订阅（约 $15-$20/月）'],
                  ['pro', '效率优先，愿意为深度能力付费'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setBudget(val)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition cursor-pointer ${
                    budget === val
                      ? 'border-violet-500 bg-violet-500/15 text-violet-700 dark:text-violet-300'
                      : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#0d1224] text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Top 2 Recommendation Cards */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {ranked.slice(0, 2).map(({ tool, score }, i) => (
            <div
              key={tool.id}
              className="rounded-2xl border border-cyan-500/35 bg-gradient-to-br from-cyan-500/[0.08] via-blue-500/[0.05] to-violet-500/[0.08] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-cyan-500" />
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    推荐 #{i + 1}：{tool.name}
                  </span>
                  <span className="rounded-md bg-white/80 dark:bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    {tool.category}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400">
                  匹配度 {score}%
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {tool.tagline}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {tool.strengths.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1 rounded-md bg-white/70 dark:bg-white/5 px-2 py-0.5 text-[11px] text-slate-700 dark:text-slate-200"
                  >
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filterable Full Comparison Table */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            主流 AI 编程工具全景对比表
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {(['全部', 'AI IDE', 'CLI Agent', '云端原型', '插件辅助'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-slate-900 text-white dark:bg-cyan-500/20 dark:text-cyan-300'
                    : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10">
          <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
            <thead className="bg-slate-100/80 dark:bg-white/[0.04] text-xs font-semibold text-slate-600 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3">工具名称</th>
                <th className="px-4 py-3">形态</th>
                <th className="px-4 py-3">最适合场景</th>
                <th className="px-4 py-3">参考定价</th>
                <th className="px-4 py-3">注意事项</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 dark:divide-white/5 bg-white dark:bg-[#0b1020]">
              {tableTools.map((t) => {
                const isTop = topTwoIds.has(t.id);
                return (
                  <tr
                    key={t.id}
                    className={isTop ? 'bg-cyan-50/40 dark:bg-cyan-500/[0.05]' : ''}
                  >
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                      {t.name}
                      {isTop && (
                        <span className="ml-2 rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-600 dark:text-cyan-300">
                          推荐
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-slate-600 dark:text-slate-300">
                      {t.category}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      {t.bestFor.join(' · ')}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap font-mono text-xs text-slate-700 dark:text-slate-200">
                      {t.pricing}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">
                      {t.watchOut}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
