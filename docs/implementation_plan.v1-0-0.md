# 蕃茄時鐘 (Pomodoro Timer) 實作計畫

**版本資訊**: v1.0.0
**更新日期時間**: 2026-04-14 11:15

## 專案目標
使用 React + Vite + Tailwind CSS 建立一個現代化蕃茄時鐘應用程式。預設為 40 分鐘專注、5 分鐘短休息、雙數循環 10 分鐘長休息。外觀採用深色模式 (Dark Mode) 與毛玻璃效果 (Glassmorphism)，並支援 localStorage 資料保存、自訂設定彈出視窗、階段提示音效及桌面通知。

## User Review Required
> [!IMPORTANT]
> - **專案初始化方式**：計畫將在 `c:\Labs\aiganLabs\demo01\` 建立一個子資料夾（如 `pomodoro-timer`）並使用 `npx create-vite` 初始化 React 專案，或是直接在根目錄下覆寫。
> - **通知權限同意**：桌面通知在使用前會自動向使用者請求瀏覽器權限，如果拒絕則自動 fallback 為靜音模式下也不通知。

## Proposed Changes

### 1. 專案初始化與相依套件

#### [NEW] React + Vite 專案
- 執行指令：`npx create-vite@latest ./ --template react-ts` (若直接於根目錄)
- 安裝相依：`tailwindcss`, `postcss`, `autoprefixer`, `lucide-react` (用於 UI 圖示)。
- 設定 Tailwind CSS，使其預設啟用深色模式並建立所需的背景與毛玻璃 Utilities。

### 2. 核心組件與功能模組

#### [NEW] `src/App.tsx`
- **定位**：主容器。
- **功能**：套用深色漸層背景與整體毛玻璃容器。管理設定面板的開關狀態與全局狀態。

#### [NEW] `src/hooks/useTimer.ts`
- **定位**：計時器核心邏輯。
- **功能**：
  - 處理 `setInterval` 倒數。
  - 管理當前狀態 (`focus`, `shortBreak`, `longBreak`) 與「當前循環次數」。
  - 與 `localStorage` 互動保存狀態。
  - 控制靜音及音效/通知的觸發。

#### [NEW] `src/components/TimerDisplay.tsx`
- **定位**：倒數顯示畫面。
- **功能**：
  - 大字體顯示剩餘時間。
  - 顯示當前狀態與目前循環數。

#### [NEW] `src/components/Controls.tsx`
- **定位**：操作區域。
- **功能**：開始、暫停、重置按鈕。

#### [NEW] `src/components/SettingsModal.tsx`
- **定位**：自訂設定 Modal。
- **功能**：調整時間與靜音模式開關。

#### [NEW] `src/utils/audio.ts` & `src/utils/notification.ts`
- **定位**：系統與音效通知模組。
- **功能**：播放 Base64 音效及請求/發送 Desktop Notifications。

## Open Questions
> [!NOTE]
> 1. 您希望將專案建立在 `demo01/pomodoro-timer` 資料夾，還是直接建立在目前的 `demo01` 下？
> 2. 關於音效部分，我們使用一個簡單內建的叮聲，沒有問題吧？

## Verification Plan

### Manual Verification
1. `npm run dev` 啟動測試。
2. 驗證深色及毛玻璃主題視覺表現。
3. 測試設定及自動/手動階段切換 (專注 -> 短休息 -> 專注 -> 長休息)。
4. 驗證重新整理後是否能從 `localStorage` 讀取資料。
5. 推理音效及桌面提示通知的切換是否正常。
