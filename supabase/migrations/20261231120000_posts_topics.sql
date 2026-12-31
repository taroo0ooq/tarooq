-- Nullable main and secondary topics for published posts.
-- Preview deployments share this database, so the application treats a missing
-- column or a null value as untagged and falls back to the repo mapping.
-- Apply this file, then 20261231120100_posts_topics_backfill.sql, before merge.
-- Rollback: supabase/rollback/posts_topics.sql

begin;

alter table public.posts add column if not exists topic text;
alter table public.posts add column if not exists secondary_topic text;

do $$ begin
  alter table public.posts
    add constraint posts_topic_check
    check (topic is null or topic in ('cloud', 'saudi-regulation', 'ai', 'syria', 'talent'));
exception when duplicate_object then null;
end $$;

do $$ begin
  alter table public.posts
    add constraint posts_secondary_topic_check
    check (secondary_topic is null or secondary_topic in ('cloud', 'saudi-regulation', 'ai', 'syria', 'talent'));
exception when duplicate_object then null;
end $$;

do $$ begin
  alter table public.posts
    add constraint posts_secondary_topic_differs
    check (secondary_topic is null or topic is null or secondary_topic <> topic);
exception when duplicate_object then null;
end $$;

create index if not exists posts_topic_idx on public.posts (topic);
create index if not exists posts_secondary_topic_idx on public.posts (secondary_topic);

notify pgrst, 'reload schema';

commit;
