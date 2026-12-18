import { RotateCcw } from 'lucide-react';

interface FooterProps {
  onResetProgress: () => void;
  completedCount: number;
}

export function Footer({ onResetProgress, completedCount }: FooterProps) {
  return (
    <footer className="border-t border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#060811] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <img
            src="./logo.jpg"
            alt="VibeSchool"
            className="h-9 w-9 rounded-xl object-cover border border-cyan-400/30"
          />
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">VibeSchool</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              用对话与工程思维，从零打造真正能上线的 AI 产品
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500 dark:text-slate-400">
          <a href="#lessons" className="hover:text-cyan-500 transition-colors">
            实战主线
          </a>
          <a href="#blueprints" className="hover:text-cyan-500 transition-colors">
            项目样板
          </a>
          <a href="#concepts" className="hover:text-cyan-500 transition-colors">
            知识百科
          </a>
          <a href="#models" className="hover:text-cyan-500 transition-colors">
            大模型选型
          </a>
          <a href="#labs" className="hover:text-cyan-500 transition-colors">
            互动工坊
          </a>
          <a href="#setup" className="hover:text-cyan-500 transition-colors">
            报错急救
          </a>
          <a href="#templates" className="hover:text-cyan-500 transition-colors">
            模板库
          </a>
          <a href="#quiz" className="hover:text-cyan-500 transition-colors">
            实战闯关
          </a>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('确定要清空本地保存的所有学习进度与测验记录吗？')) {
                  onResetProgress();
                }
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/10 px-2.5 py-1 text-slate-500 hover:border-rose-400/50 hover:text-rose-500 transition cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              重置进度
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
