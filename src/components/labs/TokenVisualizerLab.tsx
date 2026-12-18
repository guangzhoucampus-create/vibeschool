import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Coins, Layers, Sparkles } from 'lucide-react';

const PRESETS = [
  {
    id: 'cn',
    label: '中文需求',
    text: `我想做一个面向独立开发者的轻量发票整理工具：支持拖拽上传 PDF，自动提取开票日期、金额和销售方名称，并按月份导出 Excel 汇总表。界面需要支持暗黑模式和移动端访问。`,
  },
  {
    id: 'react',
    label: 'React 组件',
    text: `export function CounterCard({ initial = 0 }: { initial?: number }) {
  const [count, setCount] = useState(initial);
  return (
    <button onClick={() => setCount((c) => c + 1)} className="rounded-xl bg-cyan-500 px-4 py-2 text-white">
      当前计数：{count}
    </button>
  );
}`,
  },
  {
    id: 'prd',
    label: '长篇 PRD 片段',
    text: `# 产品规格说明书（VibeSchool 互动模块）
## 1. 核心目标
帮助零基础与进阶开发者通过可视化实验建立对 Token、上下文窗口、Prompt 结构与 MCP 协议的直观理解。
## 2. 非目标项（本期不做）
- 不接入后端账号系统，全部学习进度通过 localStorage 本地持久化；
- 不调用真实付费大模型 API，所有实验均在浏览器本地实时演算，保证零延迟与零费用。
## 3. 验收标准
- TypeScript 严格模式零报错；
- 375px 移动端与 1440px 桌面端均无横向滚动溢出。`,
  },
];

const CHIP_COLORS = [
  'bg-cyan-500/15 text-cyan-700 dark:text-cyan-200 border-cyan-500/30',
  'bg-blue-500/15 text-blue-700 dark:text-blue-200 border-blue-500/30',
  'bg-violet-500/15 text-violet-700 dark:text-violet-200 border-violet-500/30',
  'bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-200 border-fuchsia-500/30',
  'bg-emerald-500/15 text-emerald-700 dark:text-emerald-200 border-emerald-500/30',
];

function tokenizeApproximate(input: string): string[] {
  if (!input) return [];
  const rawMatches =
    input.match(
      /[\u4e00-\u9fff]{1,2}|[A-Za-z_][A-Za-z0-9_]*|[0-9]+|\s+|[^\sA-Za-z0-9\u4e00-\u9fff]/g
    ) || [];
  const tokens: string[] = [];
  for (const seg of rawMatches) {
    if (/^[\u4e00-\u9fff]{2}$/.test(seg)) {
      // Approximate BPE: ~1.5 tokens per 2 Chinese chars -> split occasionally
      tokens.push(seg[0], seg[1]);
    } else if (/^[A-Za-z_]{9,}$/.test(seg)) {
      tokens.push(seg.slice(0, Math.ceil(seg.length / 2)), seg.slice(Math.ceil(seg.length / 2)));
    } else if (/^\s+$/.test(seg)) {
      if (seg.includes('\n')) tokens.push('↵');
    } else {
      tokens.push(seg);
    }
  }
  return tokens;
}

const CONTEXT_WINDOWS = [
  { name: '128K 标准窗口', limit: 128_000, gradient: 'from-cyan-400 to-blue-500' },
  { name: '200K 长上下文', limit: 200_000, gradient: 'from-blue-500 to-indigo-500' },
  { name: '1M 超大窗口', limit: 1_000_000, gradient: 'from-indigo-500 to-violet-500' },
];

const MODEL_TIERS = [
  { name: '轻量高速档', inputPerM: 0.25, outputPerM: 1.0 },
  { name: '主力全能档', inputPerM: 3.0, outputPerM: 15.0 },
  { name: '旗舰推理档', inputPerM: 10.0, outputPerM: 30.0 },
];

export function TokenVisualizerLab() {
  const [text, setText] = useState(PRESETS[0].text);
  const [turnsMultiplier, setTurnsMultiplier] = useState(1);

  const tokens = useMemo(() => tokenizeApproximate(text), [text]);
  const estimatedTokens = tokens.length;
  const effectiveTokens = estimatedTokens * turnsMultiplier;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Input + Presets */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              输入或粘贴任意中英文 / 代码文本
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setText(p.text)}
                  className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-cyan-400/60 hover:text-cyan-600 dark:hover:text-cyan-300 transition cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={7}
            placeholder="在这里输入需求、代码或文档..."
            className="w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080c1a] p-4 text-sm leading-relaxed text-slate-900 dark:text-slate-100 font-mono focus:border-cyan-400 focus:outline-none"
          />

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] p-3">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">字符数</div>
              <div className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {text.length}
              </div>
            </div>
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-50/60 dark:bg-cyan-500/[0.08] p-3">
              <div className="text-[11px] text-cyan-700 dark:text-cyan-300">估算 Token</div>
              <div className="mt-1 text-lg font-bold text-cyan-700 dark:text-cyan-300">
                {estimatedTokens}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] p-3">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">字符/Token 比</div>
              <div className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                {estimatedTokens > 0 ? (text.length / estimatedTokens).toFixed(2) : '0.00'}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Token Chips Visualization */}
        <div className="lg:col-span-6 flex flex-col rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080c1a] p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
              <Sparkles className="h-4 w-4 text-cyan-500" />
              实时分词切片预览
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              前 {Math.min(tokens.length, 160)} / {tokens.length} 个词元
            </span>
          </div>
          <div className="mt-3 flex-1 max-h-56 overflow-y-auto rounded-xl border border-slate-200/70 dark:border-white/5 bg-white dark:bg-[#0d1224] p-3">
            {tokens.length === 0 ? (
              <p className="text-xs text-slate-400">输入文字后即可看到彩色 Token 切片...</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {tokens.slice(0, 160).map((tok, i) => (
                  <span
                    key={i}
                    className={`inline-block rounded-md border px-1.5 py-0.5 font-mono text-xs ${CHIP_COLORS[i % CHIP_COLORS.length]}`}
                  >
                    {tok}
                  </span>
                ))}
                {tokens.length > 160 && (
                  <span className="text-xs text-slate-400 self-center ml-1">
                    ... 还有 {tokens.length - 160} 个词元
                  </span>
                )}
              </div>
            )}
          </div>
          <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
            注：此处为浏览器本地近似分词演算，用于直观理解中英文与代码符号的 Token 消耗规律。
          </p>
        </div>
      </div>

      {/* Bottom: Context Window Fill + Cost Estimator */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Layers className="h-4 w-4 text-blue-500" />
              上下文窗口占用对比
            </h4>
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-500 dark:text-slate-400">模拟体量：</span>
              {[1, 50, 300].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTurnsMultiplier(m)}
                  className={`rounded-lg px-2 py-0.5 font-medium transition cursor-pointer ${
                    turnsMultiplier === m
                      ? 'bg-cyan-500 text-white'
                      : 'bg-slate-200/80 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {m === 1 ? '单次' : `×${m} 轮/份`}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-3.5">
            {CONTEXT_WINDOWS.map((win) => {
              const pct = Math.min(100, (effectiveTokens / win.limit) * 100);
              return (
                <div key={win.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                      {win.name}
                    </span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {effectiveTokens.toLocaleString()} / {win.limit.toLocaleString()} (
                      {pct < 0.01 && effectiveTokens > 0 ? '<0.01' : pct.toFixed(2)}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <motion.div
                      initial={false}
                      animate={{ width: `${Math.max(pct, effectiveTokens > 0 ? 1.2 : 0)}%` }}
                      transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                      className={`h-full rounded-full bg-gradient-to-r ${win.gradient}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] p-4 sm:p-5">
          <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Coins className="h-4 w-4 text-violet-500" />
            月度调用成本参考（按 1 万次/月）
          </h4>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            假设每次输入 {effectiveTokens.toLocaleString()} Token，回复约为输入的 40%。
          </p>
          <div className="mt-3 space-y-2.5">
            {MODEL_TIERS.map((tier) => {
              const outTok = Math.round(effectiveTokens * 0.4);
              const costPer10k =
                ((effectiveTokens / 1_000_000) * tier.inputPerM +
                  (outTok / 1_000_000) * tier.outputPerM) *
                10_000;
              return (
                <div
                  key={tier.name}
                  className="flex items-center justify-between rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0d1224] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">{tier.name}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      输入 ${tier.inputPerM}/M · 输出 ${tier.outputPerM}/M
                    </div>
                  </div>
                  <div className="font-mono text-sm font-bold text-cyan-600 dark:text-cyan-400">
                    ${costPer10k.toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
