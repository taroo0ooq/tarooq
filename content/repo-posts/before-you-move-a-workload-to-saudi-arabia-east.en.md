---
title: "Before you move a workload to Saudi Arabia East: what to check first"
date: 2026-12-01
description: "Microsoft announced it for November 2026; as I see it, it's in managed access now, with public access expected in Q1 2027. What to check per workload first: services, zones, DR, landing zone, network, identity."
lang: en
image: /posts/before-you-move-a-workload-to-saudi-arabia-east-en.jpg
imageAlt: "Light glossy isometric illustration of a small truck loaded with servers waiting at a checkpoint barrier, a magnifying glass inspecting its cargo, and three data centre buildings on sand near the sea and palm trees."
seoTitle: "Before you move a workload to Saudi Arabia East: what to check first"
seoDescription: "Microsoft announced it for November 2026; as I see it, it's in managed access now, with public access expected in Q1 2027. What to check per workload first: services, zones, DR, landing zone, network, identity."
tag: "Platforms that survive reality"
updatedAt: 2026-12-01
mentions: "Microsoft Azure, Azure Saudi Arabia East, availability zones, Azure Policy, Microsoft Entra ID, Azure Private Link, Azure DNS, Azure Site Recovery"
linkedinStatus: hold
---

Saudi Arabia East is Microsoft's Azure region in Dammam, in the Eastern Province, with three availability zones and no paired region. Microsoft announced the region for November 2026. From what I'm seeing, it's open through managed access now, and I expect public access in Q1 2027. Before you move a workload there, check it one workload at a time: whether every service and VM size it needs is offered in the region for your subscription, where its disaster recovery copy will go, and whether your landing zone, network and identity setup already include the new region.

The region being there doesn't mean your platform is ready for it. Most of the decisions that make a move safe are yours, and most of them sit in your own platform.

## What has Microsoft said publicly about Saudi Arabia East?

On 31 Aug 2026 Microsoft [announced](https://news.microsoft.com/source/emea/2026/08/microsoft-announces-saudi-arabia-east-datacenter-region-will-be-available-in-november-2026/) that the region would be available to customers from November 2026, with access to "supported Microsoft cloud and AI services" and the ability to "host eligible workloads and data locally in the Kingdom". Microsoft's [list of Azure regions](https://learn.microsoft.com/en-us/azure/reliability/regions-list) shows Saudi Arabia East in Dammam, with three availability zones, no paired region, and the programmatic name saudiarabiaeast.

Microsoft announced the region for November 2026. From what I'm seeing, it's open through managed access now, and I expect public access in Q1 2027. Read the words "supported" and "eligible" carefully, because they carry most of the meaning. And check the region's status on the day you plan, not the day you read this.

## Will everything the workload needs be there when you place it?

Don't assume it. Check when you plan to place the workload, and check again before public access opens. The list you used for the plan is not a promise about the day you deploy. Go through each workload and list every service it uses (Azure SQL Database, Azure Kubernetes Service, Key Vault, whatever it really runs on), the VM size or SKU, the tier, and whether that service supports availability zones in this region. An availability zone is a separate datacenter location inside the region, with its own power, cooling and network, so losing one building doesn't take the workload down.

Microsoft's [products by region](https://azure.microsoft.com/en-us/explore/global-infrastructure/products-by-region/) page is the place to check which services are offered where. Then check your own subscription, because what the region offers and what your subscription can deploy aren't always the same thing. The Azure CLI command [az vm list-skus](https://learn.microsoft.com/en-us/cli/azure/vm#az-vm-list-skus) lists the VM sizes your subscription can use in a given region, and a size that's [not available](https://learn.microsoft.com/en-us/azure/azure-resource-manager/troubleshooting/error-sku-not-available) for you shows up there before it fails a deployment. Check [quotas](https://learn.microsoft.com/en-us/azure/quotas/quotas-overview) at the same time.

Write the check down per workload. One row per dependency is enough: the service, the SKU or tier, whether zones are supported, the quota you have, and the quota you will need. If a row is blank, the workload is not ready to move. Repeat the sheet before public access opens.

If a workload needs something that isn't listed yet, it waits. That's a plan, not a failure.

## Which workloads should move first, and which should wait?

Sort them by why they'd move: does residency actually require it, does latency matter to the users, and what does the workload depend on? New builds and workloads whose dependencies are all available in the region are the natural first movers. Tightly coupled estates, and anything that needs a service that isn't listed yet, wait.

A plan driven by the count of workloads moved, instead of by readiness, misses the point. Moving to the local region isn't maturity, any more than a migration count is. I wrote about that in [migration volume doesn't define cloud maturity](https://alghazzi.org/posts/cloud-maturity-not-migration-volume), and the same lesson from [VMware-to-cloud migrations](https://alghazzi.org/posts/2026-10-22-vmware-to-cloud-migration-path) applies here: the wave plan and the dependencies matter more than the date.

A practical order is residency first, then latency, then simplicity. If the data must sit in the Kingdom, the workload is a candidate, and the checklist above still applies. If users in the Eastern Province will feel the latency and every dependency is listed for your subscription, it can go early. If the workload calls systems that are not moving, leave it until those systems have a date.

## Where does disaster recovery go when there's no paired region?

Availability zones protect you from losing a building. They don't protect you from losing a region. Microsoft's [list of region pairs](https://learn.microsoft.com/en-us/azure/reliability/regions-paired) records Saudi Arabia East with no paired region. Many Azure regions have a [paired region](https://learn.microsoft.com/en-us/azure/reliability/cross-region-replication-azure) that Microsoft uses for some platform-level recovery. This one does not, so you do not inherit a second site from the platform.

So the second location is your decision, and you should make it on purpose. Weigh where the DR copy is allowed to sit under your residency rules, how far it is in latency terms, whether the services you need exist in both places, and whether you've actually tested a restore there. Check that the replication tool you rely on, Azure Site Recovery or something else, supports the source and target you pick. Keep your existing region as the fallback until the full stack has been proven in the new one.

Write the decision in one place. Name the system, the copy's region, why that region is allowed, and the last date a restore was tried. If the copy cannot leave the Kingdom, say so, and check that recovery still works with the sites you are allowed to use. A diagram with a dotted line to "DR" is not a decision.

## What has to change in the landing zone first?

Start with allowed locations. The Azure Policy [allowed locations](https://learn.microsoft.com/en-us/azure/governance/policy/samples/built-in-policies) rule decides where resources can be created, and in most landing zones it won't include Saudi Arabia East yet. Add it deliberately, per management group, before anyone deploys, so the first workload doesn't arrive through a one-off exemption. While you're there, decide where the Log Analytics workspace, Key Vault and backup vault for those workloads will sit, because logs and keys are data too.

Then look at the exemptions you already have. A new region is exactly when old exceptions get copied without anyone asking why they exist. If your exception path is a ticket that nobody owns, fix that first. I've written about what a [working exception path](https://alghazzi.org/posts/2026-11-05-your-landing-zone-needs-a-working-exception-path) looks like.

Before the first deployment, walk the landing zone as a list. Allowed locations include the region, on purpose. Exemptions that would let a team deploy anywhere are closed or dated. The workspace, the key vault, and the backup vault each have a region, and someone can say why. If any of those is still undecided, the workload should wait.

## What changes in network, DNS and private endpoints?

Hub and spoke means one central network that each workload network connects to, and a new region usually needs its own hub. Plan the peering between hubs, the Azure Firewall rules in the new hub, and the on-premises path over ExpressRoute or VPN before the first spoke lands.

Private endpoints give platform services a private address inside your network, so traffic stays off the public internet. They depend on private DNS zones resolving the right address from both regions. Microsoft's [private endpoint DNS guidance](https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns) is the reference. Get name resolution working across both regions before you move anything that uses it, because DNS is where region moves tend to fail quietly.

Test the path before you move the workload. From the new spoke, the private endpoint name should return the private address. From the old region, the same name should still resolve for anything that must keep talking to it. The firewall should allow that flow, and the route to on-premises should be the one you meant. A move that is right in the portal and wrong in DNS looks healthy until users open the application.

## Does identity change with the new region?

No, and that's the point. Microsoft Entra ID doesn't move with the region. It's the same tenant, the same [Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview) rules (the rules for who can sign in, from where and how), and the same privileged roles. What changes is scope: managed identities and role assignments need to be set on the new subscriptions on purpose, not copied in bulk from the old ones. Identity is the real regional boundary, and it's already there before the region is.

Treat the new subscription as empty until you have listed what it needs: workload identities, operators, privileged roles, and which Conditional Access policies already cover sign-in from the Kingdom. Copying every assignment from the old subscription also copies the ones you no longer want. A short reviewed list is the check. A bulk copy is not.

## Does a local region mean data residency is settled?

Not on its own. Microsoft speaks of eligible workloads and data hosted in the Kingdom. Map which data must stay in the Kingdom, and who says so, with your compliance team, and check it per market if you run in more than one, which I covered in [one cloud standard, many markets](https://alghazzi.org/posts/2026-11-08-one-cloud-standard-many-markets-split-it-or-hold).

[needs Tareq: a short scene, in your words, about a region move where a policy or service gap surprised the team. Sector only, no client or employer names, no figures. Remove this line if you'd rather not add one.]

A local region is a start, not a finish.

Which workload would you move first, and what would you check before you do?
