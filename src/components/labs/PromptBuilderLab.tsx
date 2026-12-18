import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Wand2, Gauge } from 'lucide-react';
import { useCopyText } from '../../hooks/useLocalStorage';

const TASK_TYPES = ['新功能开发', '排错定位', 'UI 视觉打磨', '代码重构'] as const;
const STACK_OPTIONS = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Next.js',
  'Supabase',
  'Node.js',
  'Framer Motion',
];

export function PromptBuilderLab() {
  const [taskType, setTaskType] = useState<(typeof TASK_TYPES)[number]>('新功能开发');
  const [goal, setGoal] = useState('为课程列表页增加关键词实时搜索和“只看未学”筛选开关');
  const [stacks, setStacks] = useState<string[]>(['React', 'TypeScript', 'Tailwind CSS']);
  const [constraints, setConstraints] = useState(
    '不新增第三方依赖；搜索忽略大小写；移动端单列且无横向溢出'
  );
  const [acceptance, setAcceptance] = useState(
    '筛选无结果时显示空状态与重置按钮；运行 npx tsc --noEmit 和 npm run build 零报错'
  );
  const { copiedKey, copy } = useCopyText();

  const toggleStack = (s: string) => {
    setStacks((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  const fillExample = () => {
    setTaskType('新功能开发');
    setGoal('实现一个可持久化的学习进度面板，支持点击卡片标记已完成并实时更新顶部进度条');
    setStacks(['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion']);
    setConstraints('使用 localStorage 存储，封装独立 Hook，不破坏现有组件 Props，支持暗黑与浅色双主题');
    setAcceptance('刷新页面后进度不丢失；提供二次确认的“重置进度”按钮；tsc 与 build 均零错误');
  };

  const diagnosis = useMemo(() => {
    const goalScore = Math.min(25, goal.trim().length >= 16 ? 25 : Math.round((goal.trim().length / 16) * 25));
    const stackScore = stacks.length >= 2 ? 25 : stacks.length === 1 ? 15 : 0;
    const constraintScore = Math.min(
      25,
      constraints.trim().length >= 14 ? 25 : Math.round((constraints.trim().length / 14) * 25)
    );
    const acceptScore = Math.min(
      25,
      acceptance.trim().length >= 14 ? 25 : Math.round((acceptance.trim().length / 14) * 25)
    );
    const total = goalScore + stackScore + constraintScore + acceptScore;
    return {
      total,
      dimensions: [
        { label: '目标清晰度', score: goalScore, tip: goalScore < 20 ? '建议补充具体页面和用户动作' : '目标明确' },
        { label: '技术上下文', score: stackScore, tip: stackScore < 20 ? '建议勾选至少 2 项技术栈' : '技术栈清晰' },
        { label: '边界约束', score: constraintScore, tip: constraintScore < 20 ? '建议加上禁止项或兼容约束' : '护栏到位' },
        { label: '可验收标准', score: acceptScore, tip: acceptScore < 20 ? '建议明确如何判断改动成功' : '验收可量化' },
      ],
    };
  }, [goal, stacks, constraints, acceptance]);

  const generatedPrompt = useMemo(() => {
    const constraintList = (constraints.trim() || '保持最小改动，不引入无关重构')
      .split(/[；;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .join('\n- ');
    const acceptList = (acceptance.trim() || '功能正常运行，类型检查与构建通过')
      .split(/[；;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .join('\n- ');
    const lines = [
      `【任务类型】${taskType}`,
      `【核心目标】${goal.trim() || '（请填写要实现的具体目标）'}`,
      `【技术栈上下文】${stacks.length ? stacks.join(' + ') : '（请勾选当前项目技术栈）'}`,
      `【约束与边界】\n- ${constraintList}`,
      `【验收标准】\n- ${acceptList}`,
      '【协作要求】\n如涉及 3 个以上文件，请先列出改动清单与思路，再执行修改。',
    ];
    return lines.join('\n\n');
  }, [taskType, goal, stacks, constraints, acceptance]);

  const scoreTone =
    diagnosis.total >= 85
      ? 'text-emerald-600 dark:text-emerald-400'
      : diagnosis.total >= 60
      ? 'text-cyan-600 dark:text-cyan-400'
      : 'text-amber-600 dark:text-amber-400';

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Form */}
      <div className="lg:col-span-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-slate-900 dark:text-white">
            填写四要素，自动组装工程级 Prompt
          </span>
          <button
            type="button"
            onClick={fillExample}
            className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20 transition cursor-pointer"
          >
            <Wand2 className="h-3.5 w-3.5" />
            填充高分范例
          </button>
        </div>

        {/* Task type */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
            1. 任务类型
          </label>
          <div className="flex flex-wrap gap-2">
            {TASK_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTaskType(t)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium border transition cursor-pointer ${
                  taskType === t
                    ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                    : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Goal */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
            2. 产品目标（给谁用、解决什么问题）
          </label>
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="例如：为文章列表添加按标签筛选和收藏功能"
            className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080c1a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-cyan-400 focus:outline-none"
          />
        </div>

        {/* Stack multi-select */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
            3. 技术栈（多选）
          </label>
          <div className="flex flex-wrap gap-1.5">
            {STACK_OPTIONS.map((s) => {
              const selected = stacks.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleStack(s)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium border transition cursor-pointer ${
                    selected
                      ? 'border-violet-500/60 bg-violet-500/15 text-violet-700 dark:text-violet-300'
                      : 'border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {selected ? '✓ ' : '+ '}
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        {/* Constraints */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
            4. 约束条件（用分号分隔多条）
          </label>
          <textarea
            rows={2}
            value={constraints}
            onChange={(e) => setConstraints(e.target.value)}
            placeholder="例如：不引入新库；不修改后端接口；兼容 375px 手机屏幕"
            className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080c1a] px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:border-cyan-400 focus:outline-none"
          />
        </div>

        {/* Acceptance */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
            5. 验收标准（怎么算真正做完）
          </label>
          <textarea
            rows={2}
            value={acceptance}
            onChange={(e) => setAcceptance(e.target.value)}
            placeholder="例如：空状态有友好提示；tsc 和 build 零报错"
            className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080c1a] px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:border-cyan-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Live Score + Output */}
      <div className="lg:col-span-6 flex flex-col gap-4">
        {/* Diagnosis card */}
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
              <Gauge className="h-4 w-4 text-cyan-500" />
              Prompt 完整度诊断
            </span>
            <div className={`text-2xl font-extrabold font-mono ${scoreTone}`}>
              {diagnosis.total}
              <span className="text-xs font-normal text-slate-500"> / 100</span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            {diagnosis.dimensions.map((d) => (
              <div key={d.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-200">{d.label}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">{d.tip}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <motion.div
                    initial={false}
                    animate={{ width: `${(d.score / 25) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Generated Prompt */}
        <div className="flex-1 flex flex-col rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-950 text-slate-100 overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
            <span className="text-xs font-semibold text-cyan-300">
              实时生成的结构化 Prompt
            </span>
            <button
              type="button"
              onClick={() => copy(generatedPrompt, 'builder')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1 text-xs font-medium text-white hover:bg-white/20 transition cursor-pointer"
            >
              {copiedKey === 'builder' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>已复制</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>复制 Prompt</span>
                </>
              )}
            </button>
          </div>
          <pre className="flex-1 whitespace-pre-wrap p-4 text-xs sm:text-sm leading-relaxed font-mono text-slate-200 overflow-y-auto">
            {generatedPrompt}
          </pre>
        </div>
      </div>
    </div>
  );
}
