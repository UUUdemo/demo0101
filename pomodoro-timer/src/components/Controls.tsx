import React from 'react';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';

interface ControlsProps {
  isRunning: boolean;
  toggleTimer: () => void;
  resetTimer: () => void;
  skipPhase: () => void;
}

export const Controls: React.FC<ControlsProps> = ({
  isRunning,
  toggleTimer,
  resetTimer,
  skipPhase,
}) => {
  return (
    <div className="flex items-center justify-center gap-8 mt-12">
      {/* 重置按鈕 — Professional 風格：精準小圓角 + 極低調 */}
      <button
        id="btn-reset"
        onClick={resetTimer}
        className="p-4 rounded-xl glass-button text-white/25 hover:text-white/60 group"
        title="重置目前計時"
      >
        <RotateCcw className="w-5 h-5 group-hover:-rotate-90 transition-transform duration-300" />
      </button>

      {/* 主控按鈕 — 毛玻璃質感 + 物理微動態 */}
      <button
        id="btn-toggle"
        onClick={toggleTimer}
        className="p-7 rounded-[2rem] bg-white/5 border border-white/5 text-white shadow-2xl hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] active:scale-95"
        title={isRunning ? '暫停' : '開始'}
      >
        {isRunning ? (
          <Pause className="w-9 h-9 fill-current" />
        ) : (
          <Play className="w-9 h-9 fill-current translate-x-0.5" />
        )}
      </button>

      {/* 跳過按鈕 */}
      <button
        id="btn-skip"
        onClick={skipPhase}
        className="p-4 rounded-xl glass-button text-white/25 hover:text-white/60 group"
        title="跳過此階段"
      >
        <SkipForward className="w-5 h-5 group-hover:translate-x-0.5 transition-transform duration-300" />
      </button>
    </div>
  );
};
