"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpenCheck,
  Boxes,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDot,
  ClipboardCheck,
  Download,
  FileClock,
  FileText,
  GitBranch,
  LayoutDashboard,
  Link2,
  Menu,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { changeRequests, decisions, gateRules, requirements } from "../data/mock-data";
import type { Requirement, RequirementStatus, ViewId } from "../types/governance";

const navItems: { id: ViewId; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
  { id: "overview", label: "治理總覽", icon: LayoutDashboard },
  { id: "requirements", label: "需求清冊", icon: FileText, badge: 11 },
  { id: "traceability", label: "可追溯矩陣", icon: GitBranch },
  { id: "gate", label: "Gate Review", icon: ClipboardCheck, badge: 2 },
  { id: "decisions", label: "決策紀錄", icon: BookOpenCheck },
  { id: "changes", label: "變更申請", icon: FileClock, badge: 3 },
];

const viewMeta: Record<ViewId, { title: string; description: string }> = {
  overview: { title: "治理總覽", description: "掌握需求完整度、阻擋項與下一步行動。" },
  requirements: { title: "需求清冊", description: "管理需求狀態、版本與驗收證據。" },
  traceability: { title: "可追溯矩陣", description: "檢查功能需求上下游的證據鏈是否完整。" },
  gate: { title: "Gate Review", description: "以確定性規則判定開發就緒程度。" },
  decisions: { title: "決策紀錄", description: "保存決策背景、結論與受影響需求。" },
  changes: { title: "變更申請", description: "從提案、影響分析到版本更新，全程留痕。" },
};

const matrixColumns = ["來源", "決策", "流程", "角色", "規則", "資料", "狀態", "錯誤", "驗收", "測試"];

const matrixCoverage: Record<string, boolean[]> = {
  "FR-001": [true, true, true, true, true, true, false, true, true, true],
  "FR-002": [true, true, true, false, true, true, true, true, true, true],
  "FR-003": [true, false, true, true, true, true, false, false, false, false],
  "FR-004": [true, false, false, true, false, true, true, false, true, false],
  "FR-005": [true, true, true, true, true, false, false, true, true, true],
  "FR-006": [true, false, true, true, true, true, true, true, true, true],
  "FR-007": [true, false, true, false, false, true, false, false, false, false],
  "FR-008": [true, false, false, false, true, false, true, false, true, false],
};

function StatusBadge({ status }: { status: RequirementStatus }) {
  const labels: Record<RequirementStatus, string> = {
    Approved: "已核准",
    "Pending review": "待審查",
    Draft: "草稿",
    Blocked: "已阻擋",
  };
  return <span className={`status status-${status.toLowerCase().replace(" ", "-")}`}><i />{labels[status]}</span>;
}

function EmptyMark({ filled, label }: { filled: boolean; label: string }) {
  return (
    <span className={`matrix-mark ${filled ? "is-filled" : "is-empty"}`} title={`${label}：${filled ? "已連結" : "缺少連結"}`}>
      {filled ? <Check size={13} strokeWidth={3} /> : <span />}
    </span>
  );
}

function Metric({ label, value, note, tone = "default" }: { label: string; value: string; note: string; tone?: "default" | "warn" }) {
  return (
    <div className={`metric metric-${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}

function Overview({ onNavigate, onSelectRequirement }: { onNavigate: (view: ViewId) => void; onSelectRequirement: (item: Requirement) => void }) {
  return (
    <div className="view-stack">
      <section className="project-intro">
        <div>
          <div className="project-id"><span>PRD-2026-04</span><i />付款平台重構</div>
          <h1>需求離開文件，<br />成為可驗證的交付契約。</h1>
          <p>最後更新於今天 09:42，由 Alex Chen 編輯</p>
        </div>
        <div className="readiness-seal">
          <span>Development gate</span>
          <strong>Blocked</strong>
          <small>2 項規則阻擋</small>
        </div>
      </section>

      <section className="metrics-row" aria-label="專案指標">
        <Metric label="需求總數" value="42" note="8 項功能需求" />
        <Metric label="追溯覆蓋率" value="78%" note="較上週 +6%" />
        <Metric label="待審查" value="04" note="其中 2 項逾期" tone="warn" />
        <Metric label="開放變更" value="03" note="1 項等待影響分析" />
      </section>

      <div className="overview-grid">
        <section className="panel readiness-panel">
          <div className="panel-heading">
            <div><span className="section-kicker">開發就緒度</span><h2>還有 4 個缺口需要處理</h2></div>
            <button className="text-button" onClick={() => onNavigate("gate")}>查看 Gate <ArrowUpRight size={15} /></button>
          </div>
          <div className="readiness-content">
            <div className="score-ring" aria-label="就緒度 72%"><div><strong>72</strong><span>/ 100</span></div></div>
            <div className="blocker-list">
              <button onClick={() => onSelectRequirement(requirements[2])}>
                <span className="severity-icon"><ShieldAlert size={17} /></span>
                <span><strong>2 項需求缺少驗收條件</strong><small>FR-003、FR-007</small></span>
                <ChevronRight size={17} />
              </button>
              <button onClick={() => onSelectRequirement(requirements[4])}>
                <span className="severity-icon"><Link2 size={17} /></span>
                <span><strong>1 項阻擋需求缺少解鎖計畫</strong><small>FR-005 · 已停留 5 天</small></span>
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </section>

        <section className="panel pulse-panel">
          <div className="panel-heading">
            <div><span className="section-kicker">證據鏈</span><h2>追溯完整度</h2></div>
            <span className="coverage-number">78%</span>
          </div>
          <div className="pulse-visual" aria-label="追溯完整度示意圖">
            {Object.entries(matrixCoverage).slice(0, 6).map(([id, cells]) => (
              <div key={id} className="pulse-row">
                <span>{id}</span>
                <div>{cells.map((filled, index) => <i key={index} className={filled ? "filled" : "missing"} />)}</div>
              </div>
            ))}
          </div>
          <button className="panel-link" onClick={() => onNavigate("traceability")}>檢視完整矩陣 <ArrowUpRight size={15} /></button>
        </section>
      </div>

      <section className="panel action-panel">
        <div className="panel-heading">
          <div><span className="section-kicker">今日焦點</span><h2>下一步行動</h2></div>
          <span className="muted">依風險與逾期時間排序</span>
        </div>
        <div className="action-table">
          <button onClick={() => onSelectRequirement(requirements[2])}><span className="action-priority critical">P0</span><span><strong>補齊部分退款的驗收條件</strong><small>FR-003 · Jon Wu</small></span><span className="due overdue">逾期 2 天</span><ChevronRight size={17} /></button>
          <button onClick={() => onSelectRequirement(requirements[4])}><span className="action-priority">P1</span><span><strong>確認風控服務解鎖計畫</strong><small>FR-005 · Maya Patel</small></span><span className="due">今天</span><ChevronRight size={17} /></button>
          <button onClick={() => onNavigate("changes")}><span className="action-priority">P1</span><span><strong>完成 CR-015 影響分析</strong><small>退款增加原路退回校驗</small></span><span className="due">明天</span><ChevronRight size={17} /></button>
        </div>
      </section>
    </div>
  );
}

function RequirementsView({ onSelect }: { onSelect: (item: Requirement) => void }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<RequirementStatus | "All">("All");
  const filtered = useMemo(() => requirements.filter((item) => {
    const matchesQuery = `${item.id} ${item.title} ${item.owner}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (filter === "All" || item.status === filter);
  }), [query, filter]);

  return (
    <section className="panel registry-panel">
      <div className="registry-toolbar">
        <div className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜尋 ID、標題或負責人" aria-label="搜尋需求" /></div>
        <div className="filter-tabs" aria-label="需求狀態篩選">
          {(["All", "Approved", "Pending review", "Draft", "Blocked"] as const).map((value) => (
            <button key={value} className={filter === value ? "active" : ""} onClick={() => setFilter(value)}>{value === "All" ? "全部" : value === "Approved" ? "已核准" : value === "Pending review" ? "待審查" : value === "Draft" ? "草稿" : "已阻擋"}</button>
          ))}
        </div>
        <button className="secondary-button"><SlidersHorizontal size={16} />篩選</button>
      </div>
      <div className="table-wrap">
        <table className="requirements-table">
          <thead><tr><th>需求</th><th>狀態</th><th>負責人</th><th>來源</th><th>版本</th><th><span className="sr-only">操作</span></th></tr></thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} onClick={() => onSelect(item)} tabIndex={0} onKeyDown={(event) => event.key === "Enter" && onSelect(item)}>
                <td><span className="req-id">{item.id}</span><strong>{item.title}</strong><small>更新於 {item.updated}</small></td>
                <td><StatusBadge status={item.status} /></td>
                <td><span className="owner"><i>{item.initials}</i>{item.owner}</span></td>
                <td>{item.source}</td>
                <td><span className="version">v{item.version}</span></td>
                <td><MoreHorizontal size={18} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 ? <div className="empty-state"><Search size={22} /><strong>找不到符合條件的需求</strong><span>調整關鍵字或清除狀態篩選。</span></div> : null}
      </div>
      <div className="table-footer"><span>顯示 {filtered.length} / {requirements.length} 筆</span><span>資料更新於今天 09:42</span></div>
    </section>
  );
}

function TraceabilityView() {
  const functionalRequirements = requirements.filter((item) => item.type === "FR");
  const missing = Object.values(matrixCoverage).flat().filter((value) => !value).length;
  return (
    <div className="view-stack">
      <div className="matrix-summary">
        <div><span>整體覆蓋率</span><strong>78%</strong><small>62 / 80 個關聯已建立</small></div>
        <div><span>必要缺口</span><strong>{missing}</strong><small>集中於 5 項需求</small></div>
        <div><span>最弱環節</span><strong>錯誤處理</strong><small>僅 50% 已連結</small></div>
      </div>
      <section className="panel matrix-panel">
        <div className="panel-heading"><div><span className="section-kicker">FR → delivery evidence</span><h2>功能需求追溯矩陣</h2></div><div className="legend"><span><i className="filled" />已連結</span><span><i className="missing" />缺少</span></div></div>
        <div className="table-wrap">
          <table className="matrix-table">
            <thead><tr><th>功能需求</th>{matrixColumns.map((column) => <th key={column}>{column}</th>)}<th>完整度</th></tr></thead>
            <tbody>{functionalRequirements.map((item) => {
              const cells = matrixCoverage[item.id];
              const count = cells.filter(Boolean).length;
              return <tr key={item.id}><td><span className="req-id">{item.id}</span><strong>{item.title}</strong></td>{cells.map((filled, index) => <td key={matrixColumns[index]}><EmptyMark filled={filled} label={`${item.id} ${matrixColumns[index]}`} /></td>)}<td><strong className={count < 7 ? "coverage-low" : ""}>{count * 10}%</strong></td></tr>;
            })}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function GateView() {
  const [running, setRunning] = useState(false);
  const [lastRun, setLastRun] = useState("今天 09:35");
  const runReview = () => {
    setRunning(true);
    window.setTimeout(() => { setRunning(false); setLastRun("剛剛"); }, 900);
  };
  return (
    <div className="gate-layout">
      <aside className="gate-result">
        <span>目前判定</span>
        <ShieldAlert size={34} />
        <strong>Blocked</strong>
        <p>2 項必要規則阻擋開發交付。修正後請重新執行檢查。</p>
        <button className="primary-button full" onClick={runReview} disabled={running}><RefreshCw size={16} className={running ? "spinning" : ""} />{running ? "檢查中…" : "重新執行檢查"}</button>
        <small>上次執行：{lastRun}</small>
        <div className="gate-counts"><div><strong>2</strong><span>通過</span></div><div><strong>5</strong><span>失敗</span></div><div><strong>2</strong><span>阻擋</span></div></div>
      </aside>
      <section className="panel rules-panel">
        <div className="panel-heading"><div><span className="section-kicker">DR-01 — DR-17</span><h2>治理規則檢查結果</h2></div><button className="secondary-button"><SlidersHorizontal size={16} />僅顯示異常</button></div>
        <div className="rules-list">{gateRules.map((rule) => <div className="rule-row" key={rule.id}><span className={`rule-icon ${rule.status.toLowerCase()}`}>{rule.status === "PASS" ? <Check size={16} /> : <ShieldAlert size={16} />}</span><span className="rule-id">{rule.id}</span><div><strong>{rule.title}</strong><small>{rule.detail}</small>{rule.affected ? <p>{rule.affected.map((id) => <span key={id}>{id}</span>)}</p> : null}</div><span className={`rule-state ${rule.status.toLowerCase()}`}>{rule.status}</span><span className="level">{rule.level}</span></div>)}</div>
      </section>
    </div>
  );
}

function DecisionsView() {
  return <div className="record-grid">{decisions.map((item) => <article className="panel record-card" key={item.id}><div className="record-top"><span className="record-id">{item.id}</span><span>{item.date}</span></div><h2>{item.title}</h2><dl><div><dt>背景</dt><dd>{item.context}</dd></div><div><dt>決策</dt><dd>{item.decision}</dd></div></dl><div className="record-links"><Link2 size={14} />{item.links.map((link) => <span key={link}>{link}</span>)}</div></article>)}</div>;
}

function ChangesView() {
  return <div className="change-board">{["提案中", "影響分析", "已核准", "版本更新"].map((stage) => <section key={stage}><header><span>{stage}</span><i>{changeRequests.filter((item) => item.stage === stage).length}</i></header>{changeRequests.filter((item) => item.stage === stage).map((item) => <article className="change-card" key={item.id}><div><span className="record-id">{item.id}</span><small>{item.version}</small></div><h3>{item.title}</h3><pre>{item.diff}</pre><footer><div>{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><strong>{item.owner}</strong></footer></article>)}<button className="add-card"><Plus size={15} />新增變更</button></section>)}</div>;
}

function RequirementDrawer({ item, onClose }: { item: Requirement; onClose: () => void }) {
  return (
    <div className="drawer-layer" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
        <div className="drawer-head"><div><span className="req-id">{item.id}</span><span className="version">v{item.version}</span></div><button className="icon-button" onClick={onClose} aria-label="關閉需求詳情"><X size={20} /></button></div>
        <div className="drawer-body">
          <StatusBadge status={item.status} />
          <h2 id="drawer-title">{item.title}</h2>
          <p className="drawer-description">{item.description}</p>
          <dl className="detail-grid"><div><dt>負責人</dt><dd><span className="owner"><i>{item.initials}</i>{item.owner}</span></dd></div><div><dt>來源</dt><dd>{item.source}</dd></div><div><dt>最後更新</dt><dd>{item.updated}</dd></div><div><dt>類型</dt><dd>{item.type}</dd></div></dl>
          <section className="drawer-section"><div className="drawer-section-title"><h3>驗收條件</h3><span>{item.acceptanceCriteria.length}</span></div>{item.acceptanceCriteria.length ? <div className="criteria-list">{item.acceptanceCriteria.map((criterion) => <div key={criterion.id}><span className={criterion.complete ? "complete" : ""}>{criterion.complete ? <Check size={14} /> : null}</span><p><strong>{criterion.id}</strong>{criterion.text}</p></div>)}</div> : <div className="inline-empty"><ShieldAlert size={18} /><span><strong>尚未定義驗收條件</strong><small>這會阻擋需求進入開發就緒狀態。</small></span><button>新增 AC</button></div>}</section>
          <section className="drawer-section"><div className="drawer-section-title"><h3>關聯證據</h3><span>{Object.values(item.links).flat().length}</span></div><div className="link-groups">{Object.entries(item.links).map(([type, links]) => <div key={type}><span>{type}</span>{links.map((link) => <button key={link}>{link}<ArrowUpRight size={12} /></button>)}</div>)}</div></section>
          <section className="drawer-section"><div className="drawer-section-title"><h3>版本軌跡</h3></div><div className="timeline"><i /><div><strong>v{item.version} · {item.status === "Approved" ? "核准" : "更新狀態"}</strong><span>{item.updated} · {item.owner}</span></div></div><div className="timeline"><i /><div><strong>v1 · 建立需求</strong><span>{item.source}</span></div></div></section>
        </div>
        <div className="drawer-footer"><button className="secondary-button" onClick={onClose}>關閉</button><button className="primary-button">編輯需求</button></div>
      </aside>
    </div>
  );
}

export function GovernanceWorkspace() {
  const [view, setView] = useState<ViewId>("overview");
  const [drawerItem, setDrawerItem] = useState<Requirement | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState("");
  const currentMeta = viewMeta[view];

  const exportMarkdown = () => {
    const content = `# 付款平台重構\n\n## 功能需求\n${requirements.filter((item) => item.type === "FR").map((item) => `- **${item.id}** ${item.title}（${item.status}）`).join("\n")}`;
    const url = URL.createObjectURL(new Blob([content], { type: "text/markdown;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url; link.download = "payment-platform-prd.md"; link.click(); URL.revokeObjectURL(url);
    setToast("Markdown 已匯出");
    window.setTimeout(() => setToast(""), 2200);
  };

  const navigate = (nextView: ViewId) => { setView(nextView); setMobileMenu(false); };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "mobile-open" : ""}`}>
        <div className="brand"><span className="brand-mark"><CircleDot size={22} /></span><div><strong>Compass</strong><small>PRD governance</small></div><button className="mobile-close" onClick={() => setMobileMenu(false)} aria-label="關閉導覽"><X size={20} /></button></div>
        <button className="project-switcher"><span>P</span><span><strong>付款平台重構</strong><small>PRD-2026-04</small></span><ChevronDown size={16} /></button>
        <nav>{navItems.map((item) => { const Icon = item.icon; return <button key={item.id} className={view === item.id ? "active" : ""} onClick={() => navigate(item.id)}><Icon size={18} /><span>{item.label}</span>{item.badge ? <i>{item.badge}</i> : null}</button>; })}</nav>
        <div className="sidebar-note"><Sparkles size={17} /><div><strong>AI 建議已就緒</strong><span>3 個候選需求等待確認</span></div><ArrowUpRight size={15} /></div>
        <div className="user-block"><span>YL</span><div><strong>Yuna Lin</strong><small>Product owner</small></div><MoreHorizontal size={17} /></div>
      </aside>
      {mobileMenu ? <button className="mobile-overlay" onClick={() => setMobileMenu(false)} aria-label="點擊背景關閉導覽" /> : null}

      <main className="main-shell">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileMenu(true)} aria-label="開啟導覽"><Menu size={20} /></button>
          <div className="breadcrumb"><Boxes size={16} /><span>付款平台重構</span><ChevronRight size={14} /><strong>{currentMeta.title}</strong></div>
          <div className="top-actions"><button className="command-search"><Search size={16} /><span>搜尋工作區</span><kbd>⌘ K</kbd></button><button className="secondary-button export-button" onClick={exportMarkdown}><Download size={16} />匯出 PRD</button><button className="primary-button" onClick={() => { setToast("已建立需求草稿"); window.setTimeout(() => setToast(""), 2200); }}><Plus size={16} />新增需求</button></div>
        </header>
        <div className="main-content">
          {view !== "overview" ? <div className="page-heading"><div><h1>{currentMeta.title}</h1><p>{currentMeta.description}</p></div>{view === "requirements" ? <button className="primary-button"><Plus size={16} />新增需求</button> : null}</div> : null}
          {view === "overview" ? <Overview onNavigate={navigate} onSelectRequirement={setDrawerItem} /> : null}
          {view === "requirements" ? <RequirementsView onSelect={setDrawerItem} /> : null}
          {view === "traceability" ? <TraceabilityView /> : null}
          {view === "gate" ? <GateView /> : null}
          {view === "decisions" ? <DecisionsView /> : null}
          {view === "changes" ? <ChangesView /> : null}
        </div>
      </main>
      {drawerItem ? <RequirementDrawer item={drawerItem} onClose={() => setDrawerItem(null)} /> : null}
      {toast ? <div className="toast"><CheckCircle2 size={17} />{toast}</div> : null}
    </div>
  );
}
