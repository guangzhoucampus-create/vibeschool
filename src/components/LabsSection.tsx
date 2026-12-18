import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Hash, Wand2, Workflow, Compass } from 'lucide-react';
import { TokenVisualizerLab } from './labs/TokenVisualizerLab';
import { PromptBuilderLab } from './labs/PromptBuilderLab';
import { AgentMcpLab } from './labs/AgentMcpLab';
import { ToolRecommenderLab } from './labs/ToolRecommenderLab';

export type LabTabId = 'token' | 'prompt' | 'mcp' | 'tools';

interface LabsSectionProps {
  activeLab: LabTabId;
  onChangeLab: (lab: LabTabId) => void;
}

const LAB_TABS: { id: LabTabId; title: string; subtitle: string; icon: typeof Hash }[] = [
  { id: 'token', title: 'Token 可视化器', subtitle: '分词、窗口与费用估算', icon: Hash },
  { id: 'prompt', title: 'Prompt 诊断生成器', subtitle: '四要素打分与组装', icon: Wand2 },
  { id: 'mcp', title: 'Agent & MCP 模拟器', subtitle: '6 步调用链路演示', icon: Workflow },
  { id: 'tools', title: 'AI 工具选型对比', subtitle: '3 问匹配 + 全景表', icon: Compass },
];

export function LabsSection({ activeLab, onChangeLab }: LabsSectionProps) {
  // Listen to hash #labs-tools so clicking "工具对比" in navbar opens Lab 4 automatically
  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#labs-tools') {
        onChangeLab('tools');
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [onChangeLab]);

  return (
    <section id="labs" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hidden anchor for #labs-tools when another tab is open */}
        {activeLab !== 'tools' && <div id="labs-tools" className="scroll-mt-24" />}

        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
            <FlaskConical className="h-3.5 w-3.5" />
            SECTION 03 · 互动工坊
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            4 大互动实验工坊
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
            看十遍概念不如亲手点一遍：在浏览器里实时拆解 Token、诊断提示词、单步观察 Agent 调用 MCP，并挑出最适合你的主力编程工具。
          </p>
        </div>

        {/* Animated Lab Tabs */}
        <div className="mt-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {LAB_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeLab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeLab(tab.id)}
                className={`relative flex items-start gap-3 rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                  isActive
                    ? 'border-cyan-400/60 text-slate-900 dark:text-white'
                    : 'border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.02] text-slate-600 dark:text-slate-300 hover:border-cyan-400/40'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="lab-tab-bg"
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/15 via-blue-500/10 to-violet-500/15"
                  />
                )}
                <span
                  className={`relative z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                    isActive
                      ? 'bg-gradient-to-br from-cyan-500 to-violet-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="relative z-10 min-w-0">
                  <div className="text-xs sm:text-sm font-bold truncate">{tab.title}</div>
                  <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {tab.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Lab Panel */}
        <div className="mt-6 rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0c1122] p-5 sm:p-7 shadow-xl shadow-slate-900/[0.03] dark:shadow-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {activeLab === 'token' && <TokenVisualizerLab />}
              {activeLab === 'prompt' && <PromptBuilderLab />}
              {activeLab === 'mcp' && <AgentMcpLab />}
              {activeLab === 'tools' && <ToolRecommenderLab />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
