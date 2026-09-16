import type { GateRule, Requirement } from "../types/governance";

export const requirements: Requirement[] = [
  {
    id: "FR-001", type: "FR", title: "使用者可選擇已儲存的付款方式",
    description: "結帳時顯示已權杖化的信用卡，使用者可直接選取並完成付款。",
    status: "Approved", owner: "Alex Chen", initials: "AC", version: 3,
    source: "使用者訪談 #12", updated: "今天 09:42",
    links: { BR: ["BR-003"], DATA: ["DATA-001"], FLOW: ["FLOW-01"], AC: ["AC-001", "AC-002"], DEC: ["DEC-02"] },
    acceptanceCriteria: [
      { id: "AC-001", text: "已儲存卡片清單於 2 秒內完成顯示", complete: true },
      { id: "AC-002", text: "無已儲存卡片時顯示新增卡片表單", complete: true },
    ],
  },
  {
    id: "FR-002", type: "FR", title: "支援 3DS 2.0 身分驗證流程",
    description: "高風險付款需進入 3DS 挑戰流程，並保存驗證結果。",
    status: "Approved", owner: "Maya Patel", initials: "MP", version: 3,
    source: "Compliance Doc v4", updated: "昨天",
    links: { BR: ["BR-007"], DATA: ["DATA-002"], STATE: ["STATE-01"], AC: ["AC-003"], DEC: ["DEC-01"] },
    acceptanceCriteria: [{ id: "AC-003", text: "挑戰視窗正確回傳成功、失敗與逾時狀態", complete: true }],
  },
  {
    id: "FR-003", type: "FR", title: "處理部分退款與退款上限",
    description: "客服可針對單筆交易輸入部分退款金額，總額不得超過原始交易。",
    status: "Pending review", owner: "Jon Wu", initials: "JW", version: 1,
    source: "客服單 #892", updated: "2 小時前",
    links: { BR: ["BR-002"], DATA: ["DATA-003"], FLOW: ["FLOW-03"] }, acceptanceCriteria: [],
  },
  {
    id: "FR-004", type: "FR", title: "允許拆分多種付款方式",
    description: "單筆訂單可拆分至最多三種付款方式，並確保總額一致。",
    status: "Draft", owner: "Alex Chen", initials: "AC", version: 1,
    source: "Workshop 2026-09-02", updated: "3 天前",
    links: { DATA: ["DATA-001"], STATE: ["STATE-02"], AC: ["AC-004"] },
    acceptanceCriteria: [{ id: "AC-004", text: "最多可拆分三種付款方式", complete: false }],
  },
  {
    id: "FR-005", type: "FR", title: "串接詐欺風險評分服務",
    description: "授權前取得風險分數，依門檻自動通過、複核或阻擋。",
    status: "Blocked", owner: "Maya Patel", initials: "MP", version: 2,
    source: "Risk Team RFC", updated: "9 月 12 日",
    links: { BR: ["BR-009"], AC: ["AC-005"], DEC: ["DEC-03"] },
    acceptanceCriteria: [{ id: "AC-005", text: "分數低於 30 自動核准，高於 80 阻擋", complete: false }],
  },
  {
    id: "FR-006", type: "FR", title: "產生付款收據與電子發票",
    description: "付款完成後產生收據，寄送電子郵件並保留應用程式內副本。",
    status: "Approved", owner: "Alex Chen", initials: "AC", version: 2,
    source: "BRD §4.2", updated: "9 月 10 日",
    links: { BR: ["BR-004"], DATA: ["DATA-004"], STATE: ["STATE-03"], AC: ["AC-006", "AC-007"] },
    acceptanceCriteria: [
      { id: "AC-006", text: "付款完成後 5 秒內產生收據", complete: true },
      { id: "AC-007", text: "同步提供郵件與站內副本", complete: true },
    ],
  },
  {
    id: "FR-007", type: "FR", title: "失敗付款採指數退避重試",
    description: "暫時性錯誤依退避策略自動重試，永久錯誤立即結束。",
    status: "Pending review", owner: "Jon Wu", initials: "JW", version: 1,
    source: "Incident Postmortem", updated: "9 月 8 日",
    links: { DATA: ["DATA-002"] }, acceptanceCriteria: [],
  },
  {
    id: "FR-008", type: "FR", title: "付款連結到期與清理排程",
    description: "付款連結依設定期限失效，背景工作定期清理過期資料。",
    status: "Draft", owner: "Alex Chen", initials: "AC", version: 1,
    source: "Engineering Proposal", updated: "9 月 6 日",
    links: { BR: ["BR-005"], STATE: ["STATE-04"], AC: ["AC-008"] },
    acceptanceCriteria: [{ id: "AC-008", text: "期限可設定為 1 小時至 7 天", complete: false }],
  },
  {
    id: "BR-003", type: "BR", title: "已儲存卡片必須使用 PCI 權杖化",
    description: "系統不得保存完整卡號，僅能保存 PSP 所提供的權杖。",
    status: "Approved", owner: "Maya Patel", initials: "MP", version: 1,
    source: "Security Review", updated: "9 月 5 日", links: {}, acceptanceCriteria: [],
  },
  {
    id: "DATA-001", type: "DATA", title: "PaymentMethod 資料規格",
    description: "付款方式包含 id、type、last4 與 token 欄位。",
    status: "Approved", owner: "Jon Wu", initials: "JW", version: 3,
    source: "Data Modeling", updated: "9 月 4 日", links: {}, acceptanceCriteria: [],
  },
  {
    id: "STATE-01", type: "STATE", title: "3DS 驗證狀態機",
    description: "idle → challenging → verified / failed / timed_out。",
    status: "Approved", owner: "Maya Patel", initials: "MP", version: 2,
    source: "State Machine Doc", updated: "9 月 3 日", links: {}, acceptanceCriteria: [],
  },
];

export const gateRules: GateRule[] = [
  { id: "DR-01", title: "每項功能需求必須連結來源", level: "必要", status: "PASS", detail: "8 / 8 項功能需求已有來源" },
  { id: "DR-02", title: "每項功能需求必須連結流程", level: "必要", status: "FAIL", detail: "FR-004、FR-008 缺少 FLOW", affected: ["FR-004", "FR-008"] },
  { id: "DR-03", title: "功能需求必須具備驗收條件", level: "必要", status: "FAIL", detail: "FR-003、FR-007 缺少 AC", affected: ["FR-003", "FR-007"] },
  { id: "DR-04", title: "功能需求須連結商業規則或資料規格", level: "必要", status: "FAIL", detail: "3 項功能需求缺少 BR" },
  { id: "DR-05", title: "錯誤處理必須完整覆蓋", level: "建議", status: "FAIL", detail: "4 項功能需求尚未定義 ERR" },
  { id: "DR-06", title: "測試案例覆蓋率需高於 80%", level: "建議", status: "FAIL", detail: "目前覆蓋率 62.5%（5 / 8）" },
  { id: "DR-07", title: "待審需求不得進入核准 Gate", level: "必要", status: "BLOCKED", detail: "FR-003、FR-007 仍在待審", affected: ["FR-003", "FR-007"] },
  { id: "DR-09", title: "阻擋項目必須具備解鎖計畫", level: "必要", status: "BLOCKED", detail: "FR-005 尚無解鎖計畫", affected: ["FR-005"] },
  { id: "DR-12", title: "複雜狀態需求需附狀態圖", level: "建議", status: "PASS", detail: "4 / 4 項皆已完成" },
];

export const decisions = [
  { id: "DEC-01", title: "採用 Adyen 3DS2 SDK，不自行開發", context: "降低 PCI 合規與維護成本", decision: "採用 Adyen Checkout SDK v5.2", links: ["FR-002"], date: "2026-09-05" },
  { id: "DEC-02", title: "已儲存卡片上限為 5 張", context: "平衡風險與操作體驗", decision: "超過上限時，引導使用者先刪除舊卡", links: ["FR-001", "FR-004"], date: "2026-09-08" },
  { id: "DEC-03", title: "風控分數採用 30 / 80 門檻", context: "與 Risk Team 對齊處置級距", decision: "低於 30 通過、30–80 複核、高於 80 阻擋", links: ["FR-005"], date: "2026-09-10" },
];

export const changeRequests = [
  { id: "CR-014", title: "付款方式新增 Apple Pay Later", version: "v3 → v4", stage: "提案中", owner: "Alex", tags: ["ROLE", "AC"], diff: "+ 新增 AC-014：支援分期付款選項" },
  { id: "CR-015", title: "退款增加原路退回校驗", version: "v1 → v2", stage: "影響分析", owner: "Maya", tags: ["DATA", "BR"], diff: "+ 校驗 originalMethod === refundMethod" },
  { id: "CR-016", title: "風控阻擋門檻調整為 85", version: "v2 → v3", stage: "已核准", owner: "Risk Team", tags: ["BR"], diff: "~ 門檻 80 → 85，影響 DEC-03" },
  { id: "CR-017", title: "3DS 逾時由 5 分鐘縮短為 3 分鐘", version: "v3 → v4", stage: "版本更新", owner: "Jon", tags: ["STATE", "ERR"], diff: "~ 更新逾時邏輯與 STATE-01" },
];
