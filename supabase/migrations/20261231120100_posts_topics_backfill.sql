-- Backfill topics for the 13 published posts. Match by slug.
-- Does not change status, LinkedIn fields, or draft rows.
-- Re-running this file leaves a row alone once either topic column is set.
-- Apply after 20261231120000_posts_topics.sql and before merge.
-- Rollback of the columns: supabase/rollback/posts_topics.sql

begin;

update public.posts set topic = 'syria', secondary_topic = null
where slug = '2026-12-27-syrias-government-cloud-and-digital-identity-pro'
  and topic is null and secondary_topic is null;

update public.posts set topic = 'saudi-regulation', secondary_topic = 'ai'
where slug = '2026-12-22-where-your-ai-prompts-are-processed-and-saved-wh'
  and topic is null and secondary_topic is null;

update public.posts set topic = 'syria', secondary_topic = null
where slug = '2026-12-08-two-years-on-what-in-syrias-digital-foundations'
  and topic is null and secondary_topic is null;

update public.posts set topic = 'ai', secondary_topic = null
where slug = '2026-12-03-bring-information-security-into-your-ai-pilot-fr'
  and topic is null and secondary_topic is null;

update public.posts set topic = 'cloud', secondary_topic = null
where slug = '2026-11-15-landing-zone-vs-subscription-the-question-i-stil'
  and topic is null and secondary_topic is null;

update public.posts set topic = 'cloud', secondary_topic = null
where slug = '2026-11-08-one-cloud-standard-many-markets-split-it-or-hold'
  and topic is null and secondary_topic is null;

update public.posts set topic = 'cloud', secondary_topic = null
where slug = '2026-11-05-your-landing-zone-needs-a-working-exception-path'
  and topic is null and secondary_topic is null;

update public.posts set topic = 'talent', secondary_topic = null
where slug = '2026-10-26-loyal-to-the-place-that-grew-your-career-and-the'
  and topic is null and secondary_topic is null;

update public.posts set topic = 'talent', secondary_topic = null
where slug = '2026-10-26-how-much-of-what-we-learned-abroad-makes-it-back'
  and topic is null and secondary_topic is null;

update public.posts set topic = 'cloud', secondary_topic = null
where slug = '2026-10-22-vmware-to-cloud-migration-path'
  and topic is null and secondary_topic is null;

update public.posts set topic = 'talent', secondary_topic = null
where slug = '2026-10-22-syrian-talent-needs-a-path'
  and topic is null and secondary_topic is null;

update public.posts set topic = 'syria', secondary_topic = null
where slug = '2026-10-21-syrias-digital-systems'
  and topic is null and secondary_topic is null;

update public.posts set topic = 'talent', secondary_topic = 'cloud'
where slug = '2026-10-20-kubernetes-isnt-cloud'
  and topic is null and secondary_topic is null;

notify pgrst, 'reload schema';

commit;
