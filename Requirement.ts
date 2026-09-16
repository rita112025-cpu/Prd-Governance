import { z } from 'zod';

export const RequirementType = z.enum(['OBJ','SCOPE','OOS','ROLE','FLOW','FR','BR','DATA','STATE','ERR','INT','NFR','SEC','LOG','AC','DEC','CR']);
export const RequirementStatus = z.enum(['Draft','PendingReview','Approved','Rejected','Deprecated','Blocked']);

export const RequirementSchema = z.object({
  humanId: z.string().regex(/^[A-Z]+-\d+$/),
  type: RequirementType,
  title: z.string().min(3).max(200),
  description: z.string().min(10),
  sourceId: z.string().uuid().nullable(),
  status: RequirementStatus,
  projectId: z.string().uuid(),
});

export const CandidateRequirementSchema = z.object({
  title: z.string(),
  suggestedType: RequirementType,
  rationale: z.string(),
  sourceExcerpt: z.string(),
  confidence: z.number().min(0).max(1),
});

// AI -> Zod -> Business Rule -> DB 原則
export const ChangeRequestSchema = z.object({
  requirementId: z.string().uuid(),
  reason: z.string().min(10),
  proposedSnapshot: RequirementSchema.partial(),
});
