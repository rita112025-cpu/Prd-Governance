type TraceRequirement = { id: string; humanId: string; type: string };
type TraceLink = { sourceId: string; targetType: string };
type TraceGap = { fr: string; missing: "BR" | "AC" };

// 以確定性規則檢查 Traceability 缺口。
export function checkGaps(requirements: TraceRequirement[], links: TraceLink[]): TraceGap[] {
  const gaps: TraceGap[] = [];

  for (const requirement of requirements.filter((item) => item.type === "FR")) {
    const hasBusinessRule = links.some(
      (link) => link.sourceId === requirement.id && link.targetType === "BR",
    );
    const hasAcceptanceCriteria = links.some(
      (link) => link.sourceId === requirement.id && link.targetType === "AC",
    );

    if (!hasBusinessRule) gaps.push({ fr: requirement.humanId, missing: "BR" });
    if (!hasAcceptanceCriteria) gaps.push({ fr: requirement.humanId, missing: "AC" });
  }

  return gaps;
}
