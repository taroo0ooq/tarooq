---
title: "Migration volume doesn't define cloud maturity: what a CIO should measure instead"
date: 2026-12-01
description: "Counting migrated workloads shows how busy the program was, not how mature the cloud is. What a CIO should measure instead."
lang: en
image: /posts/cloud-maturity-not-migration-volume-en.jpg
imageAlt: "Light glossy isometric illustration of many small potted seedlings and a spilled bag of soil beside two neatly tended formal garden beds, a watering can and a pair of pruning shears."
seoTitle: "Cloud maturity isn't migration volume: what a CIO should measure"
seoDescription: "Counting migrated workloads shows how busy the program was, not how mature the cloud is. What a CIO should measure instead."
tag: "Cloud as a regional capability"
updatedAt: 2026-12-01
mentions: "Cloud Adoption Framework, Well-Architected Framework, FinOps Foundation, Microsoft Cost Management, Azure Policy, Microsoft Entra ID"
linkedinStatus: hold
---

Cloud maturity is how well your platform runs once the migration report has been filed. It's whether the standard is followed and every exception has an owner, whether each business unit can see and own what it spends, and whether the platform still holds on a bad week. Migration volume tells you how busy the program was. It can't tell you any of that.

> "Migration volume does not define maturity. Operational discipline, cost transparency, and architectures that survive Dev, SIT, UAT, and Production do."

[needs Tareq: a short scene, in your words, where a migration count was treated as proof of maturity. Sector only, no client or employer names, no figures. Remove this line if you'd rather not add one.]

## Why is migration volume the wrong maturity measure?

Because it measures the project, not the platform. A workload counts as migrated the day it lands, whether it came in through the standard path or through a hero ticket, and whether or not anyone can say what it costs to run. So the number can climb while the platform underneath it gets harder to operate every month.

It's the same trap I wrote about in [datacenter moves don't prepare you for a VMware-to-cloud migration](https://alghazzi.org/posts/2026-10-22-vmware-to-cloud-migration-path). A wave that shows green in Azure Migrate on the plan isn't finished in Production, and a count of moves won't show you the difference.

To be fair, volume isn't useless. When a co-location contract has a hard exit date, the count is what keeps the program honest, and I'd track it too. But it's a delivery measure. Keep it on the program dashboard and off the maturity slide.

A useful count still needs a definition, or two programs will report two different numbers and both will look finished. Write down what "migrated" includes. A virtual machine that is powered on in Azure is not the same thing as a workload whose identity, backup, monitoring, and cost tags are in place. Decide whether a move counts at cutover, when the old host is switched off, or when the business owner has accepted the new runbook, and use that definition for every wave.

## What should a CIO measure instead?

Measure what keeps the platform healthy after the project team has gone home. I'd look at it as a set of questions you can ask in any steering meeting, and none of them needs a dashboard to answer honestly.

### Is the standard followed, and who approves the exceptions?

A landing zone standard that nobody can bend is a standard teams route around. So the real question is whether there's a named owner for the standard, a working path for exceptions, and an expiry on every exception, an Azure Policy exemption with an end date, so it doesn't quietly become the new normal. I've written about that in [your landing zone needs a working exception path](https://alghazzi.org/posts/2026-11-05-your-landing-zone-needs-a-working-exception-path). If the answer to "who approved this?" is a shrug, the platform isn't mature, however much has moved onto it.

Read the exception register as a control, not as a graveyard of old tickets. Each row should name the workload, the rule that was bypassed, the reason, the person who asked, the person who approved, and the date the exception ends. An exception with no end date is a second standard. Before a steering meeting, ask which open exceptions expire soon and who will close them.

### Can every business unit see and own its cost?

Cost transparency means each business unit or product can open a report and recognise its own spend, with tags, subscriptions and management groups that map to how the business is actually organised, so Microsoft Cost Management shows them something they recognise. If finance has to reverse-engineer the invoice every month, the cost isn't transparent, it's just available.

The practical test is small. Pick one business unit and one month. Can someone in that unit point at the subscriptions, the resource groups, and the tags that make up its number, without a platform engineer translating? If not, the maturity claim is still a delivery claim. Put the missing tags on the program dashboard next to the migration count.

### Does the platform survive a bad week?

This is the one programs skip. Are Dev, SIT, UAT and Production built from the same design, so a pass in UAT means something in Production? Has anyone restored a real system from Azure Backup, end to end, and kept the evidence? And when an incident lands on a Thursday night, does the on-call team know who owns the fix, or do they start by finding out?

Treat the bad week as a checklist you can rehearse. The same pipeline, the same policy assignments, and the same network pattern should build Dev and Production. A restore test should name the system, the date, who ran it, and where the evidence sits. The on-call rota should name a service owner for each critical workload. If any of those is missing, the platform is not mature yet, even if the migration count is complete.

## What should be true before a workload counts as done?

Use one short gate for every wave. It is the minimum that stops a powered-on virtual machine from being reported as a finished move.

Identity is assigned on purpose. The workload's managed identities and role assignments exist in the target subscription, and they were not copied in bulk from the old one. Someone can say which roles are privileged and who reviews them.

The network path is the standard path. The workload lands in the hub and spoke design, or it has a current exception with an end date. Private endpoints, where the service needs them, resolve from the network the users and the operators actually use.

Backup and monitoring are on. A recovery point exists, a restore has been tried or is scheduled with a date, and the logs go to the workspace you already decided on. An alert that nobody receives is not monitoring.

Cost is visible. The tags the business unit needs are present, the subscription is the one that unit expects to see, and the first month of spend will not arrive as a surprise in the invoice.

The old environment has a fate. It is switched off, or it has a dated plan to be switched off. A migration that leaves the old host running has not reduced the estate. It has doubled it.

If a wave cannot pass that gate, it is still in delivery. Report it as delivery. Do not add it to the maturity slide.

If you run in more than one market, check the standard in each one. I went through when to split it and when to hold one core in [one cloud standard, many markets](https://alghazzi.org/posts/2026-11-08-one-cloud-standard-many-markets-split-it-or-hold).

That's what I mean when I say cloud is not infrastructure, cloud is a regional capability. Microsoft's [Cloud Adoption Framework](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/) and [Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/) give you the reference patterns, and they're worth following. They don't decide who owns the policy set, though. You do.

## Who owns the standard, who owns the exception, and how do you prove both on a bad week?

Ownership has to be written down before it's tested. The platform team owns the standard and the guardrails that enforce it. Each exception has a requester, an approver and an end date. And proof means you can show the evidence when it's asked for: the policy assignment, the approval record, the restore result. Not a slide that says the process exists.

If your leaders still mix up a landing zone and a subscription, start one step earlier with [landing zone vs subscription](https://alghazzi.org/posts/2026-11-15-landing-zone-vs-subscription-the-question-i-stil). Ownership is hard to assign when people don't agree on what the thing is.

## Where does FinOps sit in a regional operating model?

Inside it, not beside it. The [FinOps Foundation](https://www.finops.org/framework/) describes FinOps as a practice that "creates financial accountability through collaboration between engineering, finance, and business teams", and one of its principles is that "everyone takes ownership for their technology usage". That ownership has to land on the business unit that uses the service, or it doesn't land at all.

My take: start with showback, not chargeback. Show every business unit what it spends, in its own terms, until the numbers are trusted. The counterargument is fair. Chargeback changes behaviour faster, because money actually moves between ledgers. But if the allocation is wrong, chargeback just moves the argument from the platform team to finance, and you lose a quarter fixing tags while everyone defends their own number. Showback first, then chargeback once nobody's disputing the data.

So the next time a migration count lands in the board pack, ask the question behind it: which of those workloads would you trust on your worst week, and who'd answer for them?
