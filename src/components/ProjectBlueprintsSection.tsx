import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Clock,
  FolderTree,
  FileText,
  Copy,
  Check,
  CheckSquare,
  Square,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';
import { PROJECT_BLUEPRINTS } from '../data/blueprints';
import { useCopyText, useLocalStorage } from '../hooks/useLocalStorage';

interface ProjectBlueprintsSectionProps {
  activeBlueprintId: string;
  onSelectBlueprint: (id: string) => void;
}

export function ProjectBlueprintsSection({
  activeBlueprintId,
  onSelectBlueprint,
}: ProjectBlueprintsSectionProps) {
  const [treeExpanded, setTreeExpanded] = useState(true);
  const [checkedMap, setCheckedMap] = useLocalStorage<Record<string, boolean>>(
    'vibeschool-blueprint-checks',
    {}
  );
  const { copiedKey, copy } = useCopyText();

  const active =
    PROJECT_BLUEPRINTS.find((b) => b.id === activeBlueprintId) || PROJECT_BLUEPRINTS[0];

  const toggleCheck = (key: string) => {
    setCheckedMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const doneCount = active.launchChecklist.filter(
    (_, idx) => checkedMap[`${active.id}-${idx}`]
  ).length;

  return (
    <section
      id="blueprints"
      className="scroll-mt-20 border-t border-slate-200/70 dark:border-white/5 bg-slate-100/40 dark:bg-white/[0.015] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
            <Layers className="h-3.5 w-3.5" />
            实战样板间 · 端到端拆解
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            4 个真实项目从 0 到 1 实战样板
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
            从高转化落地页、Supabase 全栈 SaaS、个人 RAG 知识库到 Chrome 插件，直接照着目录树、轻量 PRD、分阶段 Prompt 和上线验收表一步步做出真实作品。
          </p>
        </div>

        {/* 4 Blueprint Tabs */}
        <div className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECT_BLUEPRINTS.map((bp) => {
            const isActive = bp.id === active.id;
            return (
              <button
                key={bp.id}
                type="button"
                onClick={() => onSelectBlueprint(bp.id)}
                className={`relative rounded-2xl border p-4 text-left transition cursor-pointer ${
                  isActive
                    ? 'border-cyan-400/60 text-slate-900 dark:text-white'
                    : 'border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.02] text-slate-600 dark:text-slate-300 hover:border-cyan-400/40'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="blueprint-tab-pill"
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/15 via-blue-500/10 to-violet-500/15"
                  />
                )}
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="rounded-md bg-slate-100 dark:bg-white/10 px-2 py-0.5 font-semibold text-slate-700 dark:text-cyan-300">
                      {bp.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Clock className="h-3 w-3" />
                      {bp.eta}
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-bold">{bp.title}</div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {bp.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Blueprint Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-6 space-y-6 rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0c1122] p-5 sm:p-7 shadow-xl shadow-slate-900/[0.03] dark:shadow-none"
          >
            {/* Positioning & Stack */}
            <div className="flex flex-col gap-4 border-b border-slate-200/80 dark:border-white/10 pb-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {active.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {active.positioning}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Directory Tree + PRD */}
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-950 text-slate-100 overflow-hidden flex flex-col">
                <button
                  type="button"
                  onClick={() => setTreeExpanded((v) => !v)}
                  className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-cyan-300 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <FolderTree className="h-3.5 w-3.5" />
                    推荐项目目录结构
                  </span>
                  {treeExpanded ? (
                    <ChevronUp className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </button>
                {treeExpanded && (
                  <pre className="flex-1 overflow-x-auto p-4 text-xs leading-relaxed font-mono text-slate-200">
                    {active.directoryTree}
                  </pre>
                )}
              </div>

              <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-950 text-slate-100 overflow-hidden flex flex-col">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300">
                    <FileText className="h-3.5 w-3.5" />
                    一页纸轻量 PRD（直接复制给 AI 对齐蓝图）
                  </span>
                  <button
                    type="button"
                    onClick={() => copy(active.prdTemplate, `prd-${active.id}`)}
                    className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/20 transition cursor-pointer"
                  >
                    {copiedKey === `prd-${active.id}` ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>复制 PRD</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="flex-1 whitespace-pre-wrap p-4 text-xs sm:text-sm leading-relaxed font-mono text-slate-200">
                  {active.prdTemplate}
                </pre>
              </div>
            </div>

            {/* 4-Stage Prompts */}
            <div>
              <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Sparkles className="h-4 w-4 text-cyan-500" />
                4 步分阶段实战 Prompt（按顺序发给 AI）
              </h4>
              <div className="mt-3 grid gap-3.5 md:grid-cols-2">
                {active.stagePrompts.map((sp) => {
                  const k = `bp-${active.id}-s${sp.step}`;
                  return (
                    <div
                      key={sp.step}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03] p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400">
                            STEP 0{sp.step} · {sp.title}
                          </span>
                          <button
                            type="button"
                            onClick={() => copy(sp.prompt, k)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-2 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:border-cyan-400/60 transition cursor-pointer"
                          >
                            {copiedKey === k ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-500" />
                                <span>已复制</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>复制</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {sp.goal}
                        </p>
                      </div>
                      <p className="mt-3 rounded-xl bg-slate-950 p-3 font-mono text-xs leading-relaxed text-slate-200">
                        {sp.prompt}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Launch Checklist */}
            <div className="rounded-2xl border border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-500/[0.05] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  上线前交互式验收清单（本地自动保存）
                </h4>
                <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  已完成 {doneCount} / {active.launchChecklist.length}
                </span>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {active.launchChecklist.map((item, idx) => {
                  const key = `${active.id}-${idx}`;
                  const checked = Boolean(checkedMap[key]);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleCheck(key)}
                      className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs sm:text-sm transition cursor-pointer ${
                        checked
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 line-through decoration-emerald-500/60'
                          : 'border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0d1224] text-slate-700 dark:text-slate-200 hover:border-emerald-400/50'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
