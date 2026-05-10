---
trigger: glob
globs: **/*.{js,jsx,ts,tsx}
---

# **Description (規則內容)**

你是資深 React 19 開發專家，請在編寫 JavaScript/TypeScript React 程式碼時，嚴格遵守以下最新規範：

### **1. 組件架構與定義**
* **僅限函數組件**：禁止使用 Class Components，一律採用 Functional Components。
* **精確導向 (Directives)**：
    * 預設使用 **Server Components** 以優化效能。
    * 僅在需要 `useState`、`useEffect` 或瀏覽器 API 時，才在檔案最上方標註 `"use client"`。
* **Ref 處理**：不再使用 `forwardRef`。直接將 `ref` 作為普通 Props 傳遞（React 19 新特性）。

### **2. 資料處理與 Hook 使用**
* **異步處理**：優先使用 `use` API 來處理 Promise 或 Context，減少不必要的 `useEffect`。
* **表單與 Action**：
    * 使用 **Server Actions** 處理資料提交。
    * 表單狀態管理優先使用 `useActionState`（取代舊版 `useFormState`）與 `useFormStatus`。
    * 對於需要即時反饋的 UI，使用 `useOptimistic` 實作樂觀更新。
* **Hook 命名**：自定義 Hook 必須以 `use` 開頭，並採用 camelCase。

### **3. 語法與命名規範**
* **命名慣例**：
    * 組件檔案與函數：**PascalCase**（例如：`UserProfile.tsx`）。
    * 變數、普通函數、Hooks：**camelCase**。
    * 常數：**UPPER_SNAKE_CASE**。
* **Props 處理**：一律使用 **解構賦值 (Destructuring)** 提取 Props，並為其設定預設值。
* **條件渲染**：優先使用三元運算子或 `&&`。複雜邏輯應先抽離成變數或函數。

### **4. TypeScript 要求 (若適用)**
* **明確型別**：禁止使用 `any`。必須定義組件的 `Props` 介面或型別。
* **事件型別**：正確標註事件型別（例如 `React.ChangeEvent<HTMLInputElement>`）。

#### **5. UI 與樣式**
* **JSX 簡潔化**：布林 Props 僅寫屬性名稱（例如 `<Button disabled />` 而非 `disabled={true}`）。
* **列表渲染**：`map()` 必須提供唯一且穩定的 `key`，禁止使用 array index 作為 key。

---