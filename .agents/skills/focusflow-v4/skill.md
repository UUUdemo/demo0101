---
name: focusflow-v4-visual-style
description: "開發新頁面或 UI 元件時，強制套用 FocusFlow v4 專屬的毛玻璃視覺規範、配色與字體階層。"
---

# FocusFlow v4 視覺風格 Agent Skill (Visual Style Standard)

## 🎯 觸發時機 (When to apply)
身為 AI 助理，當使用者要求您為 **FocusFlow v4** 專案「開發新頁面」、「建立新 UI 元件」或「調整版面風格」時，您**必須**自動匯入並嚴格遵守以下所有視覺規範。

## 🤖 核心行動指令 (AI Directives)
1. **嚴禁使用 Tailwind 預設色**：絕對不要在程式碼中產出如 `bg-red-500` 或 `text-blue-500`。只能使用下方定義的「色彩系統」。
2. **強迫套用毛玻璃效果**：在建立任何面板 (Panel) 或卡片 (Card) 時，必須帶入 `backdrop-blur` 與極低透明度的白色背景。
3. **強制 RWD 轉換**：設計版面時，必須同時考慮 `lg` 斷點之上（電腦版橫向排版）與之下（手機版縱向堆疊）的佈局變化。

---

## 1. 核心毛玻璃規範 (Core Glassmorphism)

請在對應層級使用以下 Tailwind 組合：

| 層級 | Tailwind Classes | 適用對象 |
| :--- | :--- | :--- |
| **主容器 (Main)** | `backdrop-blur-md bg-white/[0.02] border-white/[0.05] rounded-[2rem] shadow-2xl` | `App.jsx` 主區域、大面板 |
| **子面板 (Card)** | `backdrop-blur-md bg-white/[0.02] border-white/[0.05] rounded-[1.5rem]` | 統計資訊、列表容器 |
| **互動區塊 (Inner)** | `bg-white/5 border-white/5 rounded-2xl` | 列表項目、輸入框、按鈕背景 |
| **懸浮提示 (Tooltip)** | `backdrop-blur-[30px] bg-[#14122d]/95 border-white/20 rounded-2xl` | Tooltips, Modals |

## 2. 色彩系統 (Color Palette)

- **Focus Red (品牌色)**: `#ff5f5f` (用於計時、標記工作)
- **Success Green**: `#4ade80` (用於完成任務、達成目標)
- **Info Blue**: `blue-400` (用於專案分類、中性提示)
- **Text Primary**: `white` (100% 不透明度)
- **Text Secondary**: `white/60` 或 `white/40`
- **Subtle Accent**: `white/30` 或 `white/20` (用於背景標籤或裝飾)

## 3. 字體階層 (Typography Hierarchy)

必須營造「大標題」與「微型標籤」的強烈對比：

- **主標題**: `text-3xl font-black text-white tracking-tight`
- **數值/大字**: `text-7xl md:text-[140px] font-black tracking-tighter`
- **專業標籤 (Small Label)**: `text-[10px] font-black uppercase tracking-[0.2em] text-white/30` *(必須是大寫 + 字母間距)*
- **描述文字**: `text-sm font-medium text-white/40`

## 4. 響應式規範 (RWD Standards)

- **斷點選擇**: 統一使用 `lg` (1024px) 作為切換點。
- **動態堆疊**: 電腦版橫向 `flex-row gap-6` ； 手機版縱向 `flex-col gap-4`。
- **邊距適配**: 電腦版 `p-8` / `p-10` ； 手機版 `p-4` / `p-6`。

## 5. 動畫與效果 (Animations)

元件必須帶有以下動態回饋：
- **進場載入**: `animate-in fade-in duration-700` (主頁面)
- **列表載入**: `animate-in slide-in-from-left duration-500`
- **滑動回饋**: `transition-all duration-300 hover:scale-[1.02] active:scale-95`

## 6. AI 產出範例 (Expected Output Example)

當被要求建立「數據卡片」時，您應該自動結合上述規則產出如下代碼：

```jsx
<div className="backdrop-blur-md bg-white/[0.02] border border-white/[0.05] rounded-[1.5rem] p-6 flex items-center justify-between group hover:scale-[1.02] transition-all">
  <div>
    <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-1">今日專注</p>
    <h4 className="text-3xl font-black text-white tracking-tighter">4.2h</h4>
  </div>
  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
     <Clock className="text-[#ff5f5f]" />
  </div>
</div>
```
