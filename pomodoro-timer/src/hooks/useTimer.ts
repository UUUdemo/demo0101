import { useState, useEffect, useCallback, useRef } from 'react';
import { playBeep } from '../utils/audio';
import { sendNotification, requestNotificationPermission } from '../utils/notification';

export type Phase = 'focus' | 'shortBreak' | 'longBreak';

export interface TimerSettings {
  focusTime: number; // in minutes
  shortBreakTime: number;
  longBreakTime: number;
  isMuted: boolean;
}

const DEFAULT_SETTINGS: TimerSettings = {
  focusTime: 40,
  shortBreakTime: 5,
  longBreakTime: 10,
  isMuted: false,
};

export const useTimer = () => {
  const [settings, setSettings] = useState<TimerSettings>(() => {
    const saved = localStorage.getItem('pomodoroSettings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [phase, setPhase] = useState<Phase>(() => {
    return (localStorage.getItem('pomodoroPhase') as Phase) || 'focus';
  });

  const [timeLeft, setTimeLeft] = useState<number>(() => {
    const saved = localStorage.getItem('pomodoroTimeLeft');
    return saved ? parseInt(saved, 10) : DEFAULT_SETTINGS.focusTime * 60;
  });

  const [isRunning, setIsRunning] = useState<boolean>(false);
  
  const [cycle, setCycle] = useState<number>(() => {
    const saved = localStorage.getItem('pomodoroCycle');
    return saved ? parseInt(saved, 10) : 1; // 1 represents the first focus cycle
  });

  const timerRef = useRef<number | null>(null);

  // 當設定變更時自動儲存
  useEffect(() => {
    localStorage.setItem('pomodoroSettings', JSON.stringify(settings));
  }, [settings]);

  // 當狀態變更時自動儲存 (除了 isRunning，以免重整後自動開始)
  useEffect(() => {
    localStorage.setItem('pomodoroPhase', phase);
    localStorage.setItem('pomodoroTimeLeft', timeLeft.toString());
    localStorage.setItem('pomodoroCycle', cycle.toString());
  }, [phase, timeLeft, cycle]);

  const updateSettings = (newSettings: Partial<TimerSettings>) => {
    setSettings(prev => {
      const updated = { ...prev, ...newSettings };
      // 若尚未開始且為當前階段，同步更新倒數時間
      if (!isRunning) {
        if (phase === 'focus' && newSettings.focusTime) setTimeLeft(newSettings.focusTime * 60);
        if (phase === 'shortBreak' && newSettings.shortBreakTime) setTimeLeft(newSettings.shortBreakTime * 60);
        if (phase === 'longBreak' && newSettings.longBreakTime) setTimeLeft(newSettings.longBreakTime * 60);
      }
      return updated;
    });
    requestNotificationPermission();
  };

  const handlePhaseComplete = useCallback(() => {
    let nextPhase: Phase = 'focus';
    let nextCycle = cycle;

    if (phase === 'focus') {
      // 雙數循環結束 -> 長休息
      if (cycle % 2 === 0) {
        nextPhase = 'longBreak';
      } else {
        nextPhase = 'shortBreak';
      }
    } else {
      // 休息結束 -> 回到專注，並進行下一個循環
      nextPhase = 'focus';
      nextCycle = cycle + 1;
    }

    setPhase(nextPhase);
    setCycle(nextCycle);
    
    if (nextPhase === 'focus') setTimeLeft(settings.focusTime * 60);
    else if (nextPhase === 'shortBreak') setTimeLeft(settings.shortBreakTime * 60);
    else if (nextPhase === 'longBreak') setTimeLeft(settings.longBreakTime * 60);

    setIsRunning(false); // 暫停計時，讓使用者準備好再自行開始

    const phaseNames = {
      focus: '專注時間',
      shortBreak: '短休息時間',
      longBreak: '長休息時間'
    };

    if (!settings.isMuted) {
      playBeep();
    } else {
      sendNotification(`${phaseNames[phase]} 結束！`, `準備進入 ${phaseNames[nextPhase]}`);
    }
  }, [phase, cycle, settings]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isRunning && timeLeft <= 0) {
      handlePhaseComplete();
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, timeLeft, handlePhaseComplete]);

  const toggleTimer = () => {
    if (!isRunning) {
      requestNotificationPermission();
    }
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    if (phase === 'focus') setTimeLeft(settings.focusTime * 60);
    else if (phase === 'shortBreak') setTimeLeft(settings.shortBreakTime * 60);
    else if (phase === 'longBreak') setTimeLeft(settings.longBreakTime * 60);
  };

  const skipPhase = () => {
    handlePhaseComplete();
  };

  return {
    phase,
    timeLeft,
    isRunning,
    cycle,
    settings,
    toggleTimer,
    resetTimer,
    skipPhase,
    updateSettings,
  };
};
