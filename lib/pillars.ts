export { topicIds as pillarIds, isTopicId as isPillarId, fallbackTopics, resolveTopics } from "./topics";
export type { TopicId as PillarId } from "./topics";

import { resolveTopics, type TopicId } from "./topics";

/** @deprecated Use resolveTopics. Kept so older imports still resolve a main topic. */
export function pillarForSlug(slug: string): TopicId | null {
  return resolveTopics({ slug }).topic;
}
