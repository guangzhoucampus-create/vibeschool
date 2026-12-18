import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipForward, RotateCcw, Cpu } from 'lucide-react';

interface StepData {
  node: string;
  summary: string;
  payload: Record<string, unknown>;
}

interface Scenario {
  id: string;
  label: string;
  userPrompt: string;
  steps: StepData[];
}

const SCENARIOS: Scenario[] = [
  {
    id: 'travel',
    label: '查天气订机票',
    userPrompt: '帮我查一下周六上海天气，并找一班上午出发去北京的直飞航班草稿。',
    steps: [
      {
        node: '用户输入',
        summary: '接收自然语言目标，识别出“天气查询 + 航班检索”两个子意图。',
        payload: {
          role: 'user',
          content: '帮我查一下周六上海天气，并找一班上午出发去北京的直飞航班草稿。',
          timestamp: '2026-12-18T23:30:00+08:00',
        },
      },
      {
        node: '意图规划',
        summary: 'Agent 大脑制定两步只读查询计划，明确不自动下单付款。',
        payload: {
          plan: [
            '1. 调用 weather MCP 查询上海周六天气',
            '2. 调用 flights MCP 检索 SHA -> PEK 上午直飞航班',
            '3. 汇总方案并等待用户确认后再决定是否预订',
          ],
          requiresApprovalBeforeBooking: true,
        },
      },
      {
        node: 'MCP 工具发现',
        summary: '从已挂载的 MCP Server 列表匹配到 weather.get_forecast 与 flights.search。',
        payload: {
          discoveredServers: ['mcp://weather-service', 'mcp://flight-search'],
          selectedTools: ['weather.get_forecast', 'flights.search'],
        },
      },
      {
        node: '参数校验与调用',
        summary: '按 JSON Schema 校验参数并发起并行只读调用。',
        payload: {
          calls: [
            { tool: 'weather.get_forecast', args: { city: 'Shanghai', date: '2026-12-19' } },
            { tool: 'flights.search', args: { from: 'SHA', to: 'PEK', window: '08:00-12:00', nonstop: true } },
          ],
          status: '200 OK (420ms)',
        },
      },
      {
        node: '上下文汇总',
        summary: '将工具返回的结构化真实数据注入上下文，消除时间与票价幻觉。',
        payload: {
          weather: { condition: '多云转晴', tempC: '6°C ~ 13°C' },
          topFlight: { flightNo: 'MU5105', depart: '09:00', arrive: '11:20', priceCNY: 980 },
        },
      },
      {
        node: '流式输出',
        summary: '向用户逐字输出清晰建议，并附上“需确认后才会下单”的安全提示。',
        payload: {
          stream: true,
          responsePreview:
            '周六上海多云转晴（6~13°C）。推荐上午直飞 MU5105（09:00-11:20，¥980）。如需锁定座位请回复确认。',
        },
      },
    ],
  },
  {
    id: 'github-pr',
    label: '读 GitHub 提 PR',
    userPrompt: '检查仓库里最近的构建失败日志，修复类型错误并起草一个 PR 说明。',
    steps: [
      {
        node: '用户输入',
        summary: '接收工程排错与 PR 起草指令。',
        payload: { role: 'user', repo: 'guangzhoucampus-create/vibeschool', task: '修复构建报错并起草 PR' },
      },
      {
        node: '意图规划',
        summary: '先拉取 CI 日志与相关文件，本地验证构建通过后再准备 PR 草稿。',
        payload: {
          plan: ['读取最新 workflow 报错', '定位报错文件行号', '应用最小修复并跑 tsc', '生成 PR 描述等待审批'],
        },
      },
      {
        node: 'MCP 工具发现',
        summary: '发现 GitHub MCP 的只读日志工具与本地终端构建工具。',
        payload: {
          selectedTools: ['github.get_workflow_logs', 'box.read_file', 'box.run_build'],
          blockedWithoutApproval: ['github.create_pull_request'],
        },
      },
      {
        node: '参数校验与调用',
        summary: '读取报错定位到 Navbar.tsx 缺少可选属性判断，执行本地类型检查通过。',
        payload: {
          errorFound: "TS2532: Object is possibly 'undefined' at Navbar.tsx:48",
          fixApplied: '添加空值兜底判断',
          verifyCommand: 'npx tsc --noEmit && npm run build -> exit 0',
        },
      },
      {
        node: '上下文汇总',
        summary: '汇总修改的 Diff 摘要与验证结果，准备结构化 PR 卡片。',
        payload: {
          changedFiles: ['src/components/Navbar.tsx'],
          additions: 3,
          deletions: 1,
          checksPassed: true,
        },
      },
      {
        node: '流式输出',
        summary: '向用户呈现修复根因、Diff 摘要与 PR 草稿，等待一键批准创建。',
        payload: {
          prTitle: 'fix(navbar): guard undefined progress count',
          status: 'Awaiting Human-in-the-Loop approval',
        },
      },
    ],
  },
  {
    id: 'db-analytics',
    label: '数据库分析',
    userPrompt: '统计本周最受欢迎的前 3 个课程，并给出下周内容优化建议。',
    steps: [
      {
        node: '用户输入',
        summary: '接收业务数据分析请求。',
        payload: { role: 'user', metric: 'top_3_lessons_this_week' },
      },
      {
        node: '意图规划',
        summary: '限定使用只读 SQL 通道，严禁执行任何 UPDATE/DELETE 语句。',
        payload: { readOnlyMode: true, targetTable: 'lesson_events', dateRange: 'last_7_days' },
      },
      {
        node: 'MCP 工具发现',
        summary: '匹配到 postgres-readonly MCP 的 list_tables 与 query_readonly。',
        payload: { server: 'mcp://postgres-readonly', permissions: ['SELECT'] },
      },
      {
        node: '参数校验与调用',
        summary: '生成聚合查询 SQL 并经过只读校验器放行执行。',
        payload: {
          sql: "SELECT lesson_id, COUNT(*) AS completions FROM lesson_events WHERE created_at >= NOW() - INTERVAL '7 days' GROUP BY lesson_id ORDER BY completions DESC LIMIT 3;",
          durationMs: 38,
        },
      },
      {
        node: '上下文汇总',
        summary: '整理前三名完课数据与转化率，结合课程主题提炼洞察。',
        payload: {
          rows: [
            { lesson: '第 4 课 高质量 Prompt 四要素', completions: 412 },
            { lesson: '第 10 课 Agent 与 MCP 实战', completions: 368 },
            { lesson: '第 1 课 什么是 Vibe Coding', completions: 355 },
          ],
        },
      },
      {
        node: '流式输出',
        summary: '输出带真实数字的榜单与可落地的下周选题建议。',
        payload: {
          stream: true,
          insight: 'Prompt 与 MCP 实战完课率最高，建议下周补充 2 个 MCP 本地实战案例。',
        },
      },
    ],
  },
];

export function AgentMcpLab() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];
  const currentStep = scenario.steps[stepIdx];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= scenario.steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(timer);
  }, [playing, scenario.steps.length]);

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    setStepIdx(0);
    setPlaying(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            切换场景：
          </span>
          {SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSelectScenario(sc.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                sc.id === scenario.id
                  ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                  : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (!playing && stepIdx === scenario.steps.length - 1) {
                setStepIdx(0);
              }
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:brightness-110 transition cursor-pointer"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? '暂停演示' : '自动播放'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => (i + 1) % scenario.steps.length);
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-cyan-400/50 transition cursor-pointer"
          >
            <SkipForward className="h-3.5 w-3.5" />
            单步推进
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-cyan-400/50 transition cursor-pointer"
            title="重置"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 6-Node Animated Pipeline */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {scenario.steps.map((st, idx) => {
          const isCurrent = idx === stepIdx;
          const isPassed = idx < stepIdx;
          return (
            <motion.button
              key={st.node}
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx(idx);
              }}
              animate={isCurrent ? { scale: 1.03 } : { scale: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className={`relative rounded-2xl border p-3 text-left transition cursor-pointer ${
                isCurrent
                  ? 'border-cyan-400 bg-cyan-500/15 shadow-md shadow-cyan-500/15'
                  : isPassed
                  ? 'border-emerald-500/35 bg-emerald-500/[0.06]'
                  : 'border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] hover:border-slate-300 dark:hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span
                  className={
                    isCurrent
                      ? 'font-bold text-cyan-600 dark:text-cyan-300'
                      : isPassed
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-400'
                  }
                >
                  STEP 0{idx + 1}
                </span>
                {isCurrent && (
                  <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                )}
              </div>
              <div className="mt-1.5 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                {st.node}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Step Detail & Simulated JSON Payload */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] p-5 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-cyan-500/15 px-2.5 py-0.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
              <Cpu className="h-3.5 w-3.5" />
              当前节点：{currentStep.node}（{stepIdx + 1}/6）
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {currentStep.summary}
            </p>
          </div>

          <div className="mt-5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0d1224] p-3 text-xs text-slate-600 dark:text-slate-400">
            <strong className="text-slate-900 dark:text-white">原始用户指令：</strong>
            {scenario.userPrompt}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-950 overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-mono text-cyan-300">
            <span>simulated-mcp-payload.json</span>
            <span className="text-slate-400">Step {stepIdx + 1}</span>
          </div>
          <motion.pre
            key={`${scenario.id}-${stepIdx}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-x-auto p-4 text-xs leading-relaxed font-mono text-emerald-300"
          >
            {JSON.stringify(currentStep.payload, null, 2)}
          </motion.pre>
        </div>
      </div>
    </div>
  );
}
