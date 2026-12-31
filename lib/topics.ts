export const topicIds = ["cloud", "saudi-regulation", "ai", "syria", "talent"] as const;

export type TopicId = (typeof topicIds)[number];

export type TopicPair = {
  topic: TopicId | null;
  secondaryTopic: TopicId | null;
};

/**
 * Fallback topics for the 13 published posts.
 * Preview deployments share the production database, so the site must keep
 * working before the topic columns exist and while those columns are still null.
 * A stored topic wins. A post with no stored topic and no entry here stays on All.
 */
const assigned: Record<string, TopicPair> = {
  "2026-12-27-syrias-government-cloud-and-digital-identity-pro": { topic: "syria", secondaryTopic: null },
  "2026-12-22-where-your-ai-prompts-are-processed-and-saved-wh": { topic: "saudi-regulation", secondaryTopic: "ai" },
  "2026-12-08-two-years-on-what-in-syrias-digital-foundations": { topic: "syria", secondaryTopic: null },
  "2026-12-03-bring-information-security-into-your-ai-pilot-fr": { topic: "ai", secondaryTopic: null },
  "2026-11-15-landing-zone-vs-subscription-the-question-i-stil": { topic: "cloud", secondaryTopic: null },
  "2026-11-08-one-cloud-standard-many-markets-split-it-or-hold": { topic: "cloud", secondaryTopic: null },
  "2026-11-05-your-landing-zone-needs-a-working-exception-path": { topic: "cloud", secondaryTopic: null },
  "2026-10-26-loyal-to-the-place-that-grew-your-career-and-the": { topic: "talent", secondaryTopic: null },
  "2026-10-26-how-much-of-what-we-learned-abroad-makes-it-back": { topic: "talent", secondaryTopic: null },
  "2026-10-22-vmware-to-cloud-migration-path": { topic: "cloud", secondaryTopic: null },
  "2026-10-22-syrian-talent-needs-a-path": { topic: "talent", secondaryTopic: null },
  "2026-10-21-syrias-digital-systems": { topic: "syria", secondaryTopic: null },
  "2026-10-20-kubernetes-isnt-cloud": { topic: "talent", secondaryTopic: "cloud" },
};

const legacyPillars: Record<string, TopicId | "all"> = {
  platforms: "cloud",
  regional: "syria",
  ai: "ai",
  talent: "talent",
};

export function isTopicId(value: unknown): value is TopicId {
  return typeof value === "string" && (topicIds as readonly string[]).includes(value);
}

export function parseTopicId(value: unknown): TopicId | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().toLowerCase();
  return isTopicId(trimmed) ? trimmed : null;
}

export function fallbackTopics(slug: string): TopicPair {
  return assigned[slug] ?? { topic: null, secondaryTopic: null };
}

export function resolveTopics(post: { slug: string; topic?: string | null; secondaryTopic?: string | null }): TopicPair {
  const stored = parseTopicId(post.topic);
  if (stored) {
    const secondary = parseTopicId(post.secondaryTopic);
    return {
      topic: stored,
      secondaryTopic: secondary && secondary !== stored ? secondary : null,
    };
  }
  return fallbackTopics(post.slug);
}

export function postMatchesTopic(post: { slug: string; topic?: string | null; secondaryTopic?: string | null }, topic: TopicId) {
  const resolved = resolveTopics(post);
  return resolved.topic === topic || resolved.secondaryTopic === topic;
}

export function parseTopicParam(value: string | string[] | undefined): TopicId | undefined {
  if (typeof value !== "string") return undefined;
  return parseTopicId(value) ?? undefined;
}

export function legacyPillarRedirect(value: string | string[] | undefined): TopicId | "all" | null {
  if (typeof value !== "string") return null;
  return legacyPillars[value] ?? null;
}

export function topicsFromInput(topic: unknown, secondaryTopic: unknown): TopicPair {
  const main = parseTopicId(topic);
  const secondary = parseTopicId(secondaryTopic);
  if (!main) return { topic: null, secondaryTopic: null };
  return {
    topic: main,
    secondaryTopic: secondary && secondary !== main ? secondary : null,
  };
}

export function topicFieldError(value: unknown, label: string): string | null {
  if (value == null) return null;
  if (typeof value !== "string") return `${label} must be a topic id.`;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return parseTopicId(trimmed) ? null : `${label} must be one of: ${topicIds.join(", ")}.`;
}
