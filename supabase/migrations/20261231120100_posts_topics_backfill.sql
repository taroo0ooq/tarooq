-- Backfill topics for the 13 published posts. Match by slug.
-- Does not change status, LinkedIn fields, or draft rows.
-- Apply after 20261231120000_posts_topics.sql and before merge.

update public.posts set topic = 'syria', secondary_topic = null
where slug = '2026-12-27-syrias-government-cloud-and-digital-identity-pro';

update public.posts set topic = 'saudi-regulation', secondary_topic = 'ai'
where slug = '2026-12-22-where-your-ai-prompts-are-processed-and-saved-wh';

update public.posts set topic = 'syria', secondary_topic = null
where slug = '2026-12-08-two-years-on-what-in-syrias-digital-foundations';

update public.posts set topic = 'ai', secondary_topic = null
where slug = '2026-12-03-bring-information-security-into-your-ai-pilot-fr';

update public.posts set topic = 'cloud', secondary_topic = null
where slug = '2026-11-15-landing-zone-vs-subscription-the-question-i-stil';

update public.posts set topic = 'cloud', secondary_topic = null
where slug = '2026-11-08-one-cloud-standard-many-markets-split-it-or-hold';

update public.posts set topic = 'cloud', secondary_topic = null
where slug = '2026-11-05-your-landing-zone-needs-a-working-exception-path';

update public.posts set topic = 'talent', secondary_topic = null
where slug = '2026-10-26-loyal-to-the-place-that-grew-your-career-and-the';

update public.posts set topic = 'talent', secondary_topic = null
where slug = '2026-10-26-how-much-of-what-we-learned-abroad-makes-it-back';

update public.posts set topic = 'cloud', secondary_topic = null
where slug = '2026-10-22-vmware-to-cloud-migration-path';

update public.posts set topic = 'talent', secondary_topic = null
where slug = '2026-10-22-syrian-talent-needs-a-path';

update public.posts set topic = 'syria', secondary_topic = null
where slug = '2026-10-21-syrias-digital-systems';

update public.posts set topic = 'talent', secondary_topic = 'cloud'
where slug = '2026-10-20-kubernetes-isnt-cloud';
