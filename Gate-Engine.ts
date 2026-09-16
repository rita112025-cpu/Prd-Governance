export type RuleResult = {
  id: string;
  status: "PASS" | "FAIL" | "BLOCKED" | "NA";
  message: string;
  affected?: string[];
};

export type ProjectContext = {
  requirements: {
    id: string;
    humanId: string;
    type: string;
    status: string;
    acCount: number;
    sourceId?: string;
  }[];
  traceability: { missing: string[] };
};

export type GateRule = (context: ProjectContext) => RuleResult;

export const DR_03_FR_MUST_HAVE_AC: GateRule = (context) => {
  const failed = context.requirements.filter(
    (requirement) => requirement.type === "FR" && requirement.acCount === 0,
  );

  return failed.length > 0
    ? {
        id: "DR-03",
        status: "FAIL",
        message: `${failed.length} 項 FR 缺少 AC`,
        affected: failed.map((requirement) => requirement.humanId),
      }
    : { id: "DR-03", status: "PASS", message: "所有 FR 皆具備 AC" };
};

export const DR_07_PENDING_BLOCKED: GateRule = (context) => {
  const pending = context.requirements.filter(
    (requirement) => requirement.status === "Draft" || requirement.status === "PendingReview",
  );

  return pending.length > 0
    ? {
        id: "DR-07",
        status: "BLOCKED",
        message: `仍有 ${pending.length} 項需求尚未核准`,
        affected: pending.map((requirement) => requirement.humanId),
      }
    : { id: "DR-07", status: "PASS", message: "沒有待審或草稿需求" };
};

// MVP 規則集，後續擴充至 DR-17。
export const allRules: GateRule[] = [DR_03_FR_MUST_HAVE_AC, DR_07_PENDING_BLOCKED];

export function runGateReview(context: ProjectContext) {
  const results = allRules.map((rule) => rule(context));
  const hasFail = results.some((result) => result.status === "FAIL");
  const hasBlocked = results.some((result) => result.status === "BLOCKED");
  const finalResult = hasBlocked ? "Blocked" : hasFail ? "Conditional" : "Development Ready";

  return { finalResult, results };
}
