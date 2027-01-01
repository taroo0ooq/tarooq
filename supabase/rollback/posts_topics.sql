-- Undo 20261231120000_posts_topics.sql and 20261231120100_posts_topics_backfill.sql.
-- Drops the topic indexes, check constraints, and columns.
-- Do not place this file in supabase/migrations. That folder is applied in filename order.

begin;

drop index if exists posts_topic_idx;
drop index if exists posts_secondary_topic_idx;

alter table public.posts drop constraint if exists posts_topic_check;
alter table public.posts drop constraint if exists posts_secondary_topic_check;
alter table public.posts drop constraint if exists posts_secondary_topic_differs;

alter table public.posts drop column if exists topic;
alter table public.posts drop column if exists secondary_topic;

notify pgrst, 'reload schema';

commit;
