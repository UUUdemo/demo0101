import { useState } from 'react';
import { Settings } from 'lucide-react';
import { useTimer } from './hooks/useTimer';
import { TimerDisplay } from './components/TimerDisplay';
import { Controls } from './components/Controls';
import { SettingsModal } from './components/SettingsModal';

function App() {
  const {
    phase,
    timeLeft,
    isRunning,
    cycle,
    settings,
    toggleTimer,
    resetTimer,
    skipPhase,
    updateSettings,
  } = useTimer();

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // 計算當前階段的總時間，供進度環計算百分比
  const totalTime =
    phase === 'focus'
      ? settings.focusTime * 60
      : phase === 'shortBreak'
        ? settings.shortBreakTime * 60
        : settings.longBreakTime * 60;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">

      {/* Background — 深色底板 + 極淡光暈 + 幾何點陣 */}
      <div className="fixed inset-0 z-[-2] bg-slate-950" />
      <div className="fixed inset-0 z-[-1] overflow-hidden">
        {/* 精密點陣圖案 — Professional 特徵 */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        {/* 低彩環境光暈 — 不搶焦點但增加深度 */}
        <div className="absolute top-[-20%] left-[-10%] w-[45%] h-[45%] rounded-full bg-indigo-600/[0.06] blur-[150px]" />
        <div className="absolute bottom-[-15%] right-[-5%] w-[35%] h-[35%] rounded-full bg-blue-600/[0.04] blur-[120px]" />
      </div>

      {/* 設定按鈕 — 右上角極簡錨定 */}
      <header className="absolute top-6 right-6 lg:top-8 lg:right-8 z-20">
        <button
          id="settings-trigger"
          onClick={() => setIsSettingsOpen(true)}
          className="p-3 rounded-xl glass-button text-white/25 hover:text-white/60"
          title="開啟設定"
        >
          <Settings className="w-5 h-5" />
        </button>
      </header>

      <main className="w-full max-w-lg mx-auto flex flex-col items-center justify-center backdrop-blur-md bg-white/[0.02] border border-white/[0.05] rounded-[2rem] shadow-2xl p-8 lg:p-10 animate-in fade-in duration-700">
        {/* 標題區 — Skill 規範 Main Title + Metric Label */}
        <div className="text-center mb-14 z-10">
          <h1 className="text-3xl font-black tracking-tight text-white/90 mb-1.5">
            FocusFlow
          </h1>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/20">
            自訂雙數循環機制的蕃茄時鐘
          </p>
        </div>

        {/* 核心互動區 */}
        <div className="w-full z-10">
          <TimerDisplay
            timeLeft={timeLeft}
            phase={phase}
            cycle={cycle}
            totalTime={totalTime}
          />

          <Controls
            isRunning={isRunning}
            toggleTimer={toggleTimer}
            resetTimer={resetTimer}
            skipPhase={skipPhase}
          />
        </div>
      </main>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        updateSettings={updateSettings}
      />
    </div>
  );
}

export default App;
