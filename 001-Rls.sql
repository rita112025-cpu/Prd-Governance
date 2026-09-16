-- 啟用 RLS
alter table projects enable row level security;
alter table requirements enable row level security;
alter table requirement_versions enable row level security;
alter table audit_logs enable row level security;

-- 範例：只有專案成員可讀 requirements
-- 假設有 project_members 表
create policy "members can read requirements"
on requirements for select
using (
  exists (
    select 1 from project_members pm
    where pm.project_id = requirements.project_id
    and pm.user_id = auth.uid()
  )
);

create policy "editors can insert requirements"
on requirements for insert
with check (
  exists (
    select 1 from project_members pm
    where pm.project_id = requirements.project_id
    and pm.user_id = auth.uid()
    and pm.role in ('Owner','Editor')
  )
);

-- 重要：Drizzle 直連時必須在 transaction 內執行：
-- select set_config('request.jwt.claims', '{...}', true);
-- select set_config('role', 'authenticated', true);
