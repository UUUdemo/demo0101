---
trigger: always_on
---

# Artifacts 與文檔管理規範
- **存放路徑**：所有專案文檔類 Artifacts（如實施計畫、技術說明、Walkthrough）應建立於專案根目錄的 `\docs` 資料夾中。
- **命名慣例**：檔名必須遵循 `[描述名稱].v大版號-次版號-小版號.md` 格式（例：`implementation_plan.v1-0-0.md`）。
- **文件標頭**：每個 Markdown Artifact 開頭必須包含「版本資訊」與「更新日期時間」（格式：YYYY-MM-DD HH:mm）。
- **版本遞增原則**：
    - **大版號 (Major)**：結構性變更或重大架構調整。
    - **次版號 (Minor)**：新增功能或模組。
    - **小版號 (Patch)**：功能微調、修正或說明補充。