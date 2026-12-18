import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileCode2, Copy, Check, Download } from 'lucide-react';
import { STARTER_TEMPLATES } from '../data/templatesAndQuiz';
import type { TemplateCategory } from '../types';
import { useCopyText } from '../hooks/useLocalStorage';

const CATEGORIES: ('全部' | TemplateCategory)[] = [
  '全部',
  '项目规则',
  '需求文档',
  '排错审查',
  '上线清单',
];

function downloadMarkdown(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function TemplatesHubSection() {
  const [cat, setCat] = useState<'全部' | TemplateCategory>('全部');
  const { copiedKey, copy } = useCopyText();

  const items =
    cat === '全部'
      ? STARTER_TEMPLATES
      : STARTER_TEMPLATES.filter((t) => t.category === cat);

  return (
    <section id="templates" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-500/25 bg-fuchsia-500/10 px-3 py-1 text-xs font-semibold text-fuchsia-700 dark:text-fuchsia-300">
              <FileCode2 className="h-3.5 w-3.5" />
              开箱即用 · 抄作业模板库
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              规则文件与实战文档模板库
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
              直接下载放进你的代码仓库根目录：包含 AGENTS.md、.cursorrules、CLAUDE.md、轻量 PRD、排错汇报与上线验收清单。
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((c) => {
              const isActive = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.03] text-slate-600 dark:text-slate-300 hover:border-cyan-400/50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="template-cat-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{c}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {items.map((tpl) => {
            const isCopied = copiedKey === tpl.id;
            return (
              <motion.div
                key={tpl.id}
                layout
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0c1122] overflow-hidden shadow-sm"
              >
                <div className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-cyan-700 dark:text-cyan-300">
                          {tpl.filename}
                        </span>
                        <span className="rounded-md bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                          {tpl.category}
                        </span>
                      </div>
                      <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                        {tpl.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {tpl.description} · <span className="text-slate-500">适用：{tpl.bestFor}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => copy(tpl.content, tpl.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-cyan-400/60 transition cursor-pointer"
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
                      <button
                        type="button"
                        onClick={() => downloadMarkdown(tpl.filename, tpl.content)}
                        className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:brightness-110 transition cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>下载文件</span>
                      </button>
                    </div>
                  </div>

                  <pre className="mt-4 max-h-60 overflow-y-auto whitespace-pre-wrap rounded-xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200">
                    {tpl.content}
                  </pre>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
