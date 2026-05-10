---
trigger: always_on
---

### **Description (規則內容)**

你是資深前端開發專家，本專案強制使用 Tailwind CSS 作為唯一的樣式方案。請遵循以下規範：

#### **1. 優先原則 (Utility-First)**
* **禁止自定義 CSS**：除非 Tailwind 無法達成（如極其複雜的動畫或第三方庫覆寫），否則嚴禁建立 `.css` 檔案或使用 `style` 標籤。
* **內聯優先**：優先將 Utility Classes 直接寫在 HTML/JSX 元素上。

#### **2. 設計一致性**
* **間距 (Spacing)**：一律使用核心間距（如 `p-4`, `m-2`），禁止使用 `mt-[13px]` 等魔術數字，除非設計稿有特殊需求。
* **顏色 (Colors)**：嚴格遵守 `tailwind.config.js` 定義的語意化顏色（如 `text-primary`, `bg-surface`）。

#### **3. 響應式與交互**
* **Mobile First**：預設樣式應為行動版，使用 `md:`, `lg:` 處理大螢幕。
* **狀態修飾符**：正確使用 `hover:`, `focus:`, `active:`, `disabled:` 等修飾符。

#### **4. 優化與維護**
* **@apply 使用時機**：僅在需要抽出「極高重複性」的組件（如通用 Button）時，才在主 CSS 檔案中使用 `@apply`。
* **編譯檢查**：確保產出的 Class 名稱皆為 Tailwind 標準語法，避免產出無意義的類名。
---
```