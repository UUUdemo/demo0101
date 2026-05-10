import React from 'react';
import { Target, Coffee, Bed } from 'lucide-react';
import type { Phase } from '../hooks/useTimer';

interface TimerDisplayProps {
  timeLeft: number;
  phase: Phase;
  cycle: number;
  /** 當前階段的總秒數，用於計算進度環百分比 */
  totalTime: number;
}

// 各階段的色彩 token — 維持靛藍主色系 + 語意化輔色
const PHASE_CONFIG = {
  focus: {
    icon: Target,
    label: '專注中',
    accentColor: '#ff5f5f',     // Focus Red
    glowColor: 'rgba(255, 95, 95, 0.25)',
  },
  shortBreak: {
    icon: Coffee,
    label: '短休息',
    accentColor: '#34d399',     // emerald-400
    glowColor: 'rgba(52, 211, 153, 0.25)',
  },
  longBreak: {
    icon: Bed,
    label: '長休息',
    accentColor: '#60a5fa',     // blue-400
    glowColor: 'rgba(96, 165, 250, 0.25)',
  },
} as const;

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  timeLeft,
  phase,
  cycle,
  totalTime,
}) => {
  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');

  // SVG 進度環參數
  const SVG_SIZE = 300;
  const CENTER = SVG_SIZE / 2;
  const RADIUS = 138;
  const STROKE_WIDTH = 2.5;
  const circumference = RADIUS * 2 * Math.PI;
  const progress = totalTime > 0 ? timeLeft / totalTime : 1;
  const strokeDashoffset = circumference * (1 - progress);

  const config = PHASE_CONFIG[phase];
  const Icon = config.icon;

  return (
    <div className="flex flex-col items-center justify-center w-full">

      {/* 階段指示器 — Skill 規範 Metric Label (text-[10px] font-black uppercase tracking-[0.2em]) */}
      <div
        className="flex items-center gap-2.5 mb-8"
        style={{ color: config.accentColor }}
      >
        <Icon className="w-4 h-4" />
        <span className="text-[10px] font-black uppercase tracking-[0.2em]">
          {config.label}
        </span>
      </div>

      {/* 進度環 + 倒數計時 — 視覺焦點區 */}
      <div className="relative w-72 h-72 md:w-80 md:h-80">
        <svg
          className="w-full h-full"
          viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
          aria-hidden="true"
        >
          {/* 背景軌道 — 極淡描邊 */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth={STROKE_WIDTH}
          />
          {/* 進度弧線 — 帶柔和發光的階段色 */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke={config.accentColor}
            strokeWidth={STROKE_WIDTH}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="progress-ring-circle"
            style={{
              transform: 'rotate(-90deg)',
              transformOrigin: `${CENTER}px ${CENTER}px`,
              filter: `drop-shadow(0 0 8px ${config.glowColor})`,
            }}
          />
        </svg>

        {/* 時間數字 — 居中於環內 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-7xl md:text-8xl font-black tracking-tighter text-white tabular-nums">
            {minutes}
            <span className="text-white/20 mx-0.5">:</span>
            {seconds}
          </div>
        </div>
      </div>

      {/* 循環計數 — Metric Label 風格 */}
      <div className="mt-8 text-[10px] font-black uppercase tracking-[0.2em] text-white/25">
        Cycle {cycle}
      </div>
    </div>
  );
};
