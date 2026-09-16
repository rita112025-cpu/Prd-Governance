export type ViewId = "overview" | "requirements" | "traceability" | "gate" | "decisions" | "changes";

export type RequirementStatus = "Approved" | "Pending review" | "Draft" | "Blocked";

export type Requirement = {
  id: string;
  type: "FR" | "BR" | "DATA" | "STATE" | "AC";
  title: string;
  description: string;
  status: RequirementStatus;
  owner: string;
  initials: string;
  version: number;
  source: string;
  updated: string;
  links: Record<string, string[]>;
  acceptanceCriteria: { id: string; text: string; complete: boolean }[];
};

export type GateRule = {
  id: string;
  title: string;
  level: "必要" | "建議";
  status: "PASS" | "FAIL" | "BLOCKED";
  detail: string;
  affected?: string[];
};
