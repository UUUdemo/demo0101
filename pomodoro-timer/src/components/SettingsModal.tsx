import React, { useState, useEffect } from 'react';
import { X, Bell, BellOff } from 'lucide-react';
import type { TimerSettings } from '../hooks/useTimer';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: TimerSettings;
  updateSettings: (newSettings: Partial<TimerSettings>) => void;
}

/** 設定表單的欄位定義，避免重複 JSX */
const TIME_FIELDS = [
  { name: 'focusTime' as const, label: '專注時間', min: 1, max: 120 },
  { name: 'shortBreakTime' as const, label: '短休息', min: 1, max: 60 },
  { name: 'longBreakTime' as const, label: '長休息', min: 1, max: 60 },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  updateSettings,
}) => {
  const [localSettings, setLocalSettings] = useState<TimerSettings>(settings);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setLocalSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : parseInt(value, 10) || 0,
    }));
  };

  const handleSave = () => {
    updateSettings(localSettings);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 遮罩層 — 深色半透明 + 輕微模糊 */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal 面板 — Professional 風格小圓角 + 極致通透 */}
      <div className="relative w-full max-w-sm glass-panel rounded-2xl p-8">
        {/* 標頭 */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-black tracking-tight text-white">
              設定
            </h2>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/25 mt-1">
              Configuration
            </p>
          </div>
          <button
            id="settings-close"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/[0.05] text-white/25 hover:text-white/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* 時間設定區 */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-black text-white/25 uppercase tracking-[0.2em] pl-1">
              時間設定 (分鐘)
            </h3>

            {TIME_FIELDS.map((field) => (
              <div
                key={field.name}
                className="flex items-center justify-between bg-white/[0.02] p-3.5 rounded-xl border border-white/[0.06]"
              >
                <label className="text-sm text-white/60 font-medium ml-1">
                  {field.label}
                </label>
                <input
                  type="number"
                  name={field.name}
                  min={field.min}
                  max={field.max}
                  value={localSettings[field.name]}
                  onChange={handleChange}
                  className="w-20 bg-white/[0.03] border border-white/[0.08] rounded-lg py-1.5 px-3 text-white text-center text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all font-medium"
                />
              </div>
            ))}
          </div>

          {/* 分隔線 */}
          <div className="h-px bg-white/[0.06]" />

          {/* 通知設定區 */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-black text-white/25 uppercase tracking-[0.2em] pl-1">
              通知設定
            </h3>

            <label className="flex items-center justify-between cursor-pointer group bg-white/[0.02] p-4 rounded-xl border border-white/[0.06]">
              <div className="flex items-center gap-3 text-white/60 font-medium text-sm">
                {localSettings.isMuted ? (
                  <BellOff className="w-4 h-4 text-white/25" />
                ) : (
                  <Bell className="w-4 h-4 text-indigo-400/60" />
                )}
                <span>靜音 (改用桌面通知)</span>
              </div>
              {/* 自製 Toggle Switch — 精準型 */}
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  name="isMuted"
                  checked={localSettings.isMuted}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div
                  className={`block w-11 h-6 rounded-full transition-colors duration-300 ${
                    localSettings.isMuted ? 'bg-indigo-600/70' : 'bg-white/[0.08]'
                  }`}
                />
                <div
                  className={`absolute left-0.5 w-5 h-5 rounded-full bg-white transition-transform duration-300 shadow-sm ${
                    localSettings.isMuted ? 'translate-x-5' : ''
                  }`}
                />
              </div>
            </label>
          </div>

          {/* 儲存按鈕 */}
          <button
            id="settings-save"
            onClick={handleSave}
            className="w-full mt-2 py-3.5 rounded-xl bg-indigo-600/70 hover:bg-indigo-500/85 text-white font-semibold text-sm tracking-wide transition-all active:scale-[0.98] border border-indigo-400/15"
          >
            儲存設定
          </button>
        </div>
      </div>
    </div>
  );
};
