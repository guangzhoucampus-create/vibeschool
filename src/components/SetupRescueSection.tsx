import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TerminalSquare,
  Copy,
  Check,
  CheckCircle2,
  LifeBuoy,
  Sparkles,
} from 'lucide-react';
import { ERROR_RESCUES, SETUP_STEPS } from '../data/modelsAndSetup';
import type { ErrorCategory } from '../types';
import { useCopyText, useLocalStorage } from '../hooks/useLocalStorage';

const ERROR_CATEGORIES: ('全部' | ErrorCategory)[] = [
  '全部',
  '环境安装',
  '依赖报错',
  'Git 冲突',
  '部署上线',
];

export function SetupRescueSection() {
  const [os, setOs] = useState<'mac' | 'win'>('mac');
  const [doneSteps, setDoneSteps] = useLocalStorage<string[]>('vibeschool-setup-done', []);
  const [errCat, setErrCat] = useState<'全部' | ErrorCategory>('全部');
  const { copiedKey, copy } = useCopyText();

  const toggleStep = (id: string) => {
    setDoneSteps((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const visibleErrors =
    errCat === '全部' ? ERROR_RESCUES : ERROR_RESCUES.filter((e) => e.category === errCat);

  return (
    <section
      id="setup"
      className="scroll-mt-20 border-t border-slate-200/70 dark:border-white/5 bg-slate-100/50 dark:bg-white/[0.015] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part A: 5-step First-Day Setup */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <TerminalSquare className="h-3.5 w-3.5" />
              零基础环境向导 &amp; 急救包
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              第一天环境搭建 5 步走 &amp; 高频报错急救对照表
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
              告别第一天被终端红字劝退：按你的电脑系统一键复制命令完成配置，遇到常见报错直接抄解法或一键发给 AI 排错。
            </p>
          </div>

          {/* OS Switcher */}
          <div className="inline-flex self-start rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0d1224] p-1">
            {(
              [
                ['mac', 'macOS / Linux'],
                ['win', 'Windows (PowerShell)'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setOs(val)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  os === val
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SETUP_STEPS.map((st) => {
            const isDone = doneSteps.includes(st.id);
            const cmd = os === 'mac' ? st.macCommand : st.winCommand;
            const copyId = `setup-${st.id}-${os}`;
            return (
              <div
                key={st.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  isDone
                    ? 'border-emerald-500/40 bg-emerald-50/40 dark:bg-emerald-500/[0.05]'
                    : 'border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0d1224]/90'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-cyan-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-cyan-700 dark:text-cyan-300">
                      STEP 0{st.step}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleStep(st.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition cursor-pointer ${
                        isDone
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:text-cyan-500'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isDone ? '已配好' : '标记完成'}
                    </button>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {st.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {st.why}
                  </p>

                  <div className="mt-3 rounded-xl bg-slate-950 text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-slate-400">
                      <span>{os === 'mac' ? 'Terminal' : 'PowerShell'}</span>
                      <button
                        type="button"
                        onClick={() => copy(cmd, copyId)}
                        className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 cursor-pointer"
                      >
                        {copiedKey === copyId ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            已复制
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            复制命令
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed text-emerald-300">
                      {cmd}
                    </pre>
                  </div>
                </div>

                <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
                  <strong>验证成功标准：</strong>
                  {st.verifyHint}
                </p>
              </div>
            );
          })}
        </div>

        {/* Part B: 8 High-Frequency Error Rescue Table */}
        <div className="mt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <LifeBuoy className="h-5 w-5 text-rose-500" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                8 大高频报错终端急救对照表
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ERROR_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setErrCat(cat)}
                  className={`rounded-lg px-3 py-1 text-xs font-medium transition cursor-pointer ${
                    errCat === cat
                      ? 'bg-slate-900 text-white dark:bg-cyan-500/20 dark:text-cyan-300'
                      : 'bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {visibleErrors.map((err) => {
              const aiCopyKey = `err-ai-${err.id}`;
              const cmdCopyKey = `err-cmd-${err.id}`;
              return (
                <motion.div
                  key={err.id}
                  layout
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0d1224]/90 p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-mono text-xs font-bold text-rose-600 dark:text-rose-400">
                          {err.code}
                        </div>
                        <h4 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                          {err.title}
                        </h4>
                      </div>
                      <span className="shrink-0 rounded-md bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        {err.category}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      <strong>常见现象：</strong>
                      {err.symptom}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong>真正原因：</strong>
                      {err.cause}
                    </p>

                    <div className="mt-3 rounded-xl bg-slate-950 p-3 text-xs font-mono text-slate-200 overflow-x-auto">
                      <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                        <span>快速排查 / 修复命令</span>
                        <button
                          type="button"
                          onClick={() => copy(err.fixCommand, cmdCopyKey)}
                          className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 cursor-pointer"
                        >
                          {copiedKey === cmdCopyKey ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" />
                              已复制
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              复制
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="whitespace-pre-wrap text-emerald-300">{err.fixCommand}</pre>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 dark:border-white/5 pt-3">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      搞不定？直接把标准排错指令发给 AI：
                    </span>
                    <button
                      type="button"
                      onClick={() => copy(err.aiPrompt, aiCopyKey)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500/15 to-violet-500/15 border border-cyan-500/30 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:brightness-110 transition cursor-pointer"
                    >
                      {copiedKey === aiCopyKey ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span>已复制 AI 排错词</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>一键复制发给 AI 修</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
