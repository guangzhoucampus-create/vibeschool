import { motion } from 'framer-motion';
import { ShieldAlert, Terminal, Copy, Check, CheckCircle2, XCircle } from 'lucide-react';
import { GOLDEN_PROMPTS, PITFALLS } from '../data/pitfalls';
import { useCopyText } from '../hooks/useLocalStorage';

export function PitfallsSection() {
  const { copiedKey, copy } = useCopyText();

  return (
    <section
      id="pitfalls"
      className="scroll-mt-20 border-t border-slate-200/70 dark:border-white/5 bg-slate-100/50 dark:bg-white/[0.015] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
            <ShieldAlert className="h-3.5 w-3.5" />
            SECTION 04 · 避坑速查
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            新手避坑清单 &amp; 高频救场指令
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
            8 个最容易把项目拖垮的常见陷阱，以及 6 条随手就能复制救场的黄金排错与审查 Prompt。
          </p>
        </div>

        {/* 8 Pitfalls */}
        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {PITFALLS.map((p, i) => (
            <motion.div
              key={p.id}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.16 }}
              className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0d1224]/90 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  <span className="mr-2 font-mono text-xs text-amber-600 dark:text-amber-400">
                    0{i + 1}
                  </span>
                  {p.title}
                </h3>
                <span className="shrink-0 rounded-md bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  {p.tag}
                </span>
              </div>
              <div className="mt-3 space-y-2 text-xs sm:text-sm leading-relaxed">
                <p className="flex items-start gap-2 text-rose-700 dark:text-rose-300/90">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <span>
                    <strong className="font-semibold">问题症状：</strong>
                    {p.symptom}
                  </span>
                </p>
                <p className="flex items-start gap-2 text-emerald-800 dark:text-emerald-300/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>
                    <strong className="font-semibold">正确做法：</strong>
                    {p.fix}
                  </span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 6 Golden Prompts */}
        <div className="mt-14">
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-cyan-500" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              6 条高频黄金指令速查（一键复制）
            </h3>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {GOLDEN_PROMPTS.map((gp) => {
              const isCopied = copiedKey === gp.id;
              return (
                <div
                  key={gp.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0d1224]/90 overflow-hidden"
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          {gp.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {gp.scenario}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copy(gp.prompt, gp.id)}
                        className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-cyan-400/60 hover:text-cyan-600 dark:hover:text-cyan-300 transition cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                            <span>已复制</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>复制</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-slate-950/95 p-3 text-xs leading-relaxed font-mono text-slate-200">
                      {gp.prompt}
                    </pre>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
