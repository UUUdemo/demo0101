# 版本資訊：v1.1.0
# 更新日期時間：2026-04-15 19:30

# UI 視覺標準優化實施計畫 (FocusFlow v4 導入)

這份計畫目標是將現有的番茄鐘介面全面導入 FocusFlow v4 視覺規範（`.agents/skills/focusflow-v4/skill.md`），以「毛玻璃質地 (Glassmorphism)」、「品牌色彩系統」與「微動態回饋」三大主軸來讓介面更具專業與清晰感。

## 審核需求 (User Review Required)

> [!IMPORTANT]  
> 以下計畫將對應用程式的主視覺進行調整。請確認是否同意全面將主色系（Focus Phase）從靛藍色轉換為 `Focus Red (#ff5f5f)`，以及加入背景毛玻璃容器？  

## 提議的變更 (Proposed Changes)

---

### Pomodoro Timer GUI Components

#### [MODIFY] [App.tsx](file:///c:/Labs/aiganLabs/demo01/pomodoro-timer/src/App.tsx)
- 在 `<main>` 區域內，額外包覆一層「主容器 (Main)」層級的毛玻璃樣式：`backdrop-blur-md bg-white/[0.02] border border-white/[0.05] rounded-[2rem] shadow-2xl`，讓主畫面不再只是字體浮在半空中，而是有明確的面板結構。
- 為了確保版面不擁擠，會加入適當的內邊距 (`p-8` / `p-10`)。

#### [MODIFY] [TimerDisplay.tsx](file:///c:/Labs/aiganLabs/demo01/pomodoro-timer/src/components/TimerDisplay.tsx)
- 更新 `PHASE_CONFIG` 色彩配置：
  - **Focus (專注中)**：將色碼從靛藍色 `#818cf8` 改為品牌指定的 **Focus Red `#ff5f5f`**。其光暈 (glowColor) 也同等調整。
  - **ShortBreak / LongBreak**：暫時維持輔助語意色系綠色 `Emerald` 與藍色 `Blue`，以匹配成功／放鬆的語意。

#### [MODIFY] [Controls.tsx](file:///c:/Labs/aiganLabs/demo01/pomodoro-timer/src/components/Controls.tsx)
- 移除主控按鈕 (Play/Pause) 原有的深色靛藍高對比背景，改採規範定義的「互動區塊」層級：`bg-white/5 border border-white/5 rounded-2xl`。
- 新增指定的微動畫回饋：`transition-all duration-300 hover:scale-[1.02] active:scale-95`。

## 驗證計畫 (Verification Plan)

### Manual Verification
- 修改後，在已經執行的 `npm run dev` 畫面上（或是重啟伺服器開發預覽網址）直接觀察：
  1. 專注模式的圓環是否為紅色 (`#ff5f5f`)。
  2. 中間是否有透明毛玻璃的卡片承載所有的文字及按鈕。
  3. 滑鼠滑入控制按鈕是否有放大的物理微動態感。
