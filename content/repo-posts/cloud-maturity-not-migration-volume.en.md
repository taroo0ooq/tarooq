---
title: "Migration volume doesn't define cloud maturity: what a CIO should measure instead"
date: 2026-12-01
description: "Counting migrated workloads shows how busy the program was, not how mature the cloud is. What a CIO should measure instead, across one market or many."
lang: en
image: /posts/cloud-maturity-not-migration-volume-en.png
imageAlt: "Light glossy isometric illustration of a brass balance scale. A tall pile of cardboard moving boxes on one side is outweighed by a checklist, a clear coin tray and a blue shield on the other."
seoTitle: "Cloud maturity isn't migration volume: what a CIO should measure"
seoDescription: "Counting migrated workloads shows how busy the program was, not how mature the cloud is. What a CIO should measure instead, across one market or many."
tag: "Cloud as a regional capability"
updatedAt: 2026-12-01
pairSlug: cloud-maturity-not-migration-volume
mentions: "Cloud Adoption Framework, Well-Architected Framework, FinOps Foundation, Microsoft Cost Management, Azure Policy, Microsoft Entra ID, GCC, MENA"
linkedinStatus: hold
---

Cloud maturity is how well your platform runs once the migration report has been filed. It's whether the standard is followed and every exception has an owner, whether each market and business unit can see and own what it spends, and whether the platform still holds on a bad week. Migration volume tells you how busy the program was. It can't tell you any of that.

> "Migration volume does not define maturity. Operational discipline, cost transparency, and architectures that survive Dev, SIT, UAT, and Production do."

I've watched a migration count get treated as proof the cloud is mature, in banking, in government and in large groups that run across the Gulf. The count goes up at every steering committee. Then someone asks who approved the exception that let one team skip the hub network, or which market pays for the subscriptions nobody tagged, and the room goes quiet.

## Why is migration volume the wrong maturity measure?

Because it measures the project, not the platform. A workload counts as migrated the day it lands, whether it came in through the standard path or through a hero ticket, and whether or not anyone can say what it costs to run. So the number can climb while the platform underneath it gets harder to operate every month.

It's the same trap I wrote about in [datacenter moves don't prepare you for a VMware-to-cloud migration](https://alghazzi.org/posts/2026-10-22-vmware-to-cloud-migration-path). A wave that shows green in Azure Migrate on the plan isn't finished in Production, and a count of moves won't show you the difference.

To be fair, volume isn't useless. When a co-location contract has a hard exit date, the count is what keeps the program honest, and I'd track it too. But it's a delivery measure. Keep it on the program dashboard and off the maturity slide.

## What should a CIO measure instead?

Measure what keeps the platform healthy after the project team has gone home. I'd look at it as a set of questions you can ask in any steering meeting, and none of them needs a dashboard to answer honestly.

### Is the standard followed, and who approves the exceptions?

A landing zone standard that nobody can bend is a standard teams route around. So the real question is whether there's a named owner for the standard, a working path for exceptions, and an expiry on every exception, an Azure Policy exemption with an end date, so it doesn't quietly become the new normal. I've written about that in [your landing zone needs a working exception path](https://alghazzi.org/posts/2026-11-05-your-landing-zone-needs-a-working-exception-path). If the answer to "who approved this?" is a shrug, the platform isn't mature, however much has moved onto it.

### Can every market and business unit see and own its cost?

Cost transparency means each market, product or business unit can open a report and recognise its own spend, with tags, subscriptions and management groups that map to how the business is actually organised, so Microsoft Cost Management shows them something they recognise. If finance has to reverse-engineer the invoice every month, the cost isn't transparent, it's just available.

### Does the platform survive a bad week?

This is the one programs skip. Are Dev, SIT, UAT and Production built from the same design, so a pass in UAT means something in Production? Has anyone restored a real system from Azure Backup, end to end, and kept the evidence? And when an incident lands on a Thursday night, does the on-call team know who owns the fix, or do they start by finding out?

## How do you run one standard across several markets with different regulators?

Keep one core standard and make the differences explicit. Identity, policy and data location get set per jurisdiction, each with a named owner, and everything else stays the same everywhere. One Entra ID tenant, one set of Conditional Access rules, one policy baseline, with the SAMA-specific settings for Saudi banking sitting on top as a documented layer instead of a fork. I went through when to split the standard and when to hold one core in [one cloud standard, many markets](https://alghazzi.org/posts/2026-11-08-one-cloud-standard-many-markets-split-it-or-hold).

That's what I mean when I say cloud is not infrastructure, cloud is a regional capability. Microsoft's [Cloud Adoption Framework](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/) and [Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/) give you the reference patterns, and they're worth following. They don't decide who owns the policy set in each market, though. You do.

## Who owns the standard, who owns the exception, and how do you prove both on a bad week?

Ownership has to be written down before it's tested. The platform team owns the standard and the guardrails that enforce it. Each exception has a requester, an approver and an end date. And proof means you can show the evidence when it's asked for: the policy assignment, the approval record, the restore result. Not a slide that says the process exists.

If your leaders still mix up a landing zone and a subscription, start one step earlier with [landing zone vs subscription](https://alghazzi.org/posts/2026-11-15-landing-zone-vs-subscription-the-question-i-stil). Ownership is hard to assign when people don't agree on what the thing is.

## Where does FinOps sit in a regional operating model?

Inside it, not beside it. The [FinOps Foundation](https://www.finops.org/framework/) describes FinOps as a practice that "creates financial accountability through collaboration between engineering, finance, and business teams", and one of its principles is that "everyone takes ownership for their technology usage". In a regional group, that ownership has to land per market, or it doesn't land at all.

My take: start with showback, not chargeback. Show every market what it spends, in its own terms, until the numbers are trusted. The counterargument is fair. Chargeback changes behaviour faster, because money actually moves between ledgers. But if the allocation is wrong, chargeback just moves the argument from the platform team to finance, and you lose a quarter fixing tags while everyone defends their own number. Showback first, then chargeback once nobody's disputing the data.

So the next time a migration count lands in the board pack, ask the question behind it: which of those workloads would you trust on your worst week, and who'd answer for them?
