# FocusFlow - 現代化蕃茄時鐘

一個基於 React + Vite + Tailwind CSS v4 打造的極簡、美觀且具備高度自定義功能的蕃茄時鐘應用程式。

## 🌟 特色功能

- **智能循環邏輯**：
  - 預設專注時間：40 分鐘。
  - 短休息時間：5 分鐘。
  - **雙數循環長休息**：每完成兩次專注，自動切換為 10 分鐘長休息。
- **個性化自定義**：使用者可隨時調整專注與休息的時間長度。
- **localStorage 狀態保存**：自動記憶您的時間設定、當前進度與循環次數，重新整理頁面也不會丟失。
- **現代化視覺設計**：
  - **深色模式 (Dark Mode)**：保護眼睛的太空深色基調。
  - **毛玻璃效果 (Glassmorphism)**：高級感的透明毛玻璃介面設計。
  - **微互動動畫**：流暢的轉場與脈衝光環效果。
- **雙重提醒機制**：
  - **音效提醒**：內建輕快雙響叮聲（使用 Web Audio API）。
  - **桌面通知**：支援靜音模式，改以瀏覽器系統通知提醒。

## 🛠️ 技術棧

- **框架**: [React 18](https://react.dev/)
- **建置工具**: [Vite](https://vitejs.dev/)
- **樣式方案**: [Tailwind CSS v4](https://tailwindcss.com/)
- **圖示庫**: [Lucide React](https://lucide.dev/)
- **語言**: [TypeScript](https://www.typescriptlang.org/)

## 🚀 快速開始

### 前置需求

確保您的電腦已安裝 [Node.js](https://nodejs.org/)。

### 安裝步驟

1. 進入專案目錄：
   ```powershell
   cd pomodoro-timer
   ```

2. 安裝依賴：
   ```powershell
   npm install
   ```

3. 啟動開發伺服器：
   ```powershell
   npm run dev
   ```

4. 開啟瀏覽器並造訪 `http://localhost:5173/`。

## 📂 專案結構

- `src/hooks/useTimer.ts`: 核心計時邏輯與狀態管理 Hook。
- `src/components/`: UI 組件（計時顯示、控制按鈕、設定彈窗）。
- `src/utils/`: 輔助工具（音效播放、通知權限）。
- `src/index.css`: Tailwind CSS v4 設定與全局樣式。

## 📝 授權

此專案僅供開發展示與學習使用。
