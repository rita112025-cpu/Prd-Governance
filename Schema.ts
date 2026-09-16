import { pgTable, uuid, text, integer, timestamp, jsonb, pgEnum } from 'drizzle-orm/pg-core';

export const requirementTypeEnum = pgEnum('requirement_type', ['OBJ','SCOPE','OOS','ROLE','FLOW','FR','BR','DATA','STATE','ERR','INT','NFR','SEC','LOG','AC','DEC','CR']);
export const requirementStatusEnum = pgEnum('requirement_status', ['Draft','PendingReview','Approved','Rejected','Deprecated','Blocked']);
export const reviewResultEnum = pgEnum('review_result', ['PASS','FAIL','BLOCKED','NA']);

export const projects = pgTable('projects', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  status: text('status').default('Active'),
  ownerId: uuid('owner_id').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const requirements = pgTable('requirements', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id').references(() => projects.id).notNull(),
  humanId: text('human_id').notNull(), // FR-014
  type: requirementTypeEnum('type').notNull(),
  title: text('title').notNull(),
  description: text('description'),
  sourceId: uuid('source_id'),
  status: requirementStatusEnum('status').default('Draft').notNull(),
  ownerId: uuid('owner_id').notNull(),
  currentVersion: integer('current_version').default(1).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const requirementVersions = pgTable('requirement_versions', {
  id: uuid('id').primaryKey().defaultRandom(),
  requirementId: uuid('requirement_id').references(() => requirements.id).notNull(),
  version: integer('version').notNull(),
  snapshot: jsonb('snapshot').notNull(), // 完整快照
  changeRequestId: uuid('change_request_id'),
  createdBy: uuid('created_by').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const traceabilityLinks = pgTable('traceability_links', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id').references(() => projects.id).notNull(),
  sourceType: text('source_type').notNull(),
  sourceId: uuid('source_id').notNull(),
  targetType: text('target_type').notNull(),
  targetId: uuid('target_id').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const decisions = pgTable('decisions', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id').references(() => projects.id).notNull(),
  title: text('title').notNull(),
  context: text('context'),
  decision: text('decision').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const reviews = pgTable('reviews', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id').references(() => projects.id).notNull(),
  gate: text('gate').notNull(), // Gate 1, Gate 2
  result: reviewResultEnum('result').notNull(),
  ruleResults: jsonb('rule_results').notNull(), // DR-01~17 詳細
  reviewerId: uuid('reviewer_id').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const auditLogs = pgTable('audit_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id').notNull(),
  entityType: text('entity_type').notNull(),
  entityId: uuid('entity_id').notNull(),
  action: text('action').notNull(),
  before: jsonb('before'),
  after: jsonb('after'),
  actorId: uuid('actor_id').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});
