import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, ArrowRight, CheckCircle2, AlertCircle, Zap } from 'lucide-react';
import { MODEL_FAMILIES, MODEL_SCENARIOS } from '../data/modelsAndSetup';

export function ModelsGuideSection() {
  const [scenarioId, setScenarioId] = useState(MODEL_SCENARIOS[0].id);
  const scenario = MODEL_SCENARIOS.find((s) => s.id === scenarioId) || MODEL_SCENARIOS[0];

  const primary = MODEL_FAMILIES.find((m) => m.id === scenario.primaryId);
  const secondary = MODEL_FAMILIES.find((m) => m.id === scenario.secondaryId);

  return (
    <section id="models" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
            <Cpu className="h-3.5 w-3.5" />
            模型选型与路由指南
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            主流大模型全景对比 &amp; 场景路由选型器
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
            没有“一个模型打天下”。高手都在用分层路由：规划与疑难排错用强推理 → 日常开发用主力编码 → 机械改动与高频线上接口用快速低价模型。
          </p>
        </div>

        {/* Scenario Recommender */}
        <div className="mt-8 rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0c1122] p-5 sm:p-6">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            你当前正在做什么环节？（点击切换推荐组合）
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {MODEL_SCENARIOS.map((sc) => {
              const isActive = sc.id === scenario.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScenarioId(sc.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300 hover:border-cyan-400/50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="model-scenario-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{sc.label}</span>
                </button>
              );
            })}
          </div>

          {/* Highlighted Routing Recommendation */}
          <div className="mt-5 grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/[0.08] via-blue-500/[0.05] to-violet-500/[0.08] p-4 sm:p-5">
              <p className="text-xs text-slate-600 dark:text-slate-300">{scenario.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <span className="rounded-lg bg-cyan-500/20 px-2.5 py-1 text-cyan-800 dark:text-cyan-200">
                  首选：{primary?.name}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
                <span className="rounded-lg bg-violet-500/20 px-2.5 py-1 text-violet-800 dark:text-violet-200">
                  搭配：{secondary?.name}
                </span>
              </div>
              <p className="mt-3 flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                <Zap className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <span>
                  <strong className="font-semibold">黄金路由打法：</strong>
                  {scenario.workflowTip}
                </span>
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] p-4 sm:p-5 flex flex-col justify-center">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                Vibe Coding 经典三段式省钱路由
              </div>
              <ol className="mt-2.5 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 font-mono text-[11px] font-bold text-cyan-700 dark:text-cyan-300">
                    1
                  </span>
                  <span>
                    <strong>规划与定架构</strong> → 旗舰推理模型（少走弯路）
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/20 font-mono text-[11px] font-bold text-blue-700 dark:text-blue-300">
                    2
                  </span>
                  <span>
                    <strong>主力写功能</strong> → 工程编码模型（稳准快）
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/20 font-mono text-[11px] font-bold text-violet-700 dark:text-violet-300">
                    3
                  </span>
                  <span>
                    <strong>小改与线上接口</strong> → 快速低价模型（省 70% 费用）
                  </span>
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* 5 Model Families Matrix */}
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MODEL_FAMILIES.map((m) => {
            const isPrimary = m.id === scenario.primaryId;
            const isSecondary = m.id === scenario.secondaryId;
            return (
              <motion.div
                key={m.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.16 }}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  isPrimary
                    ? 'border-cyan-400 bg-cyan-50/40 dark:bg-cyan-500/[0.07] shadow-md shadow-cyan-500/10'
                    : isSecondary
                    ? 'border-violet-400/60 bg-violet-50/30 dark:bg-violet-500/[0.05]'
                    : 'border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0d1224]/90'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                      {m.badge}
                    </span>
                    {isPrimary && (
                      <span className="rounded-md bg-cyan-500 px-2 py-0.5 text-[10px] font-bold text-white">
                        当前首选
                      </span>
                    )}
                    {!isPrimary && isSecondary && (
                      <span className="rounded-md bg-violet-500/20 px-2 py-0.5 text-[10px] font-bold text-violet-700 dark:text-violet-300">
                        推荐搭配
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {m.name}
                  </h3>
                  <div className="mt-0.5 font-mono text-xs text-cyan-600 dark:text-cyan-400">
                    {m.examples}
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] p-2.5 text-center text-[11px]">
                    <div>
                      <div className="text-slate-400">上下文</div>
                      <div className="mt-0.5 font-semibold text-slate-800 dark:text-slate-200">
                        {m.contextWindow}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">成本档</div>
                      <div className="mt-0.5 font-semibold text-slate-800 dark:text-slate-200">
                        {m.costTier}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">响应速度</div>
                      <div className="mt-0.5 font-semibold text-slate-800 dark:text-slate-200">
                        {m.speed}
                      </div>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    {m.strengths.map((s) => (
                      <li key={s} className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 space-y-1.5 border-t border-slate-100 dark:border-white/5 pt-3 text-xs">
                  <p className="text-slate-700 dark:text-slate-200">
                    <strong>最适合：</strong>
                    {m.bestUse}
                  </p>
                  <p className="flex items-start gap-1 text-slate-500 dark:text-slate-400">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                    <span>避免：{m.avoidWhen}</span>
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
