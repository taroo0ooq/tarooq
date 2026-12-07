import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Intro-call page. The button renders only when BOOKING_ENABLED is true.
 * The page is live: a 30-minute intro call, Sunday to Thursday, 10:00 to 17:00 Asia/Riyadh.
 */
export const BOOKING_ENABLED = true;
export const BOOKING_URL = "https://cal.com/tareq-alghazzi/intro-call";

/** Old contact query ids keep working. They are not shown as extra topics. */
export const topicAliases: Record<string, string> = {
  strategy: "assessment",
  landing: "architecture",
  resilience: "security",
};

export function resolveTopicId(topic: string | undefined) {
  if (!topic) return undefined;
  return topicAliases[topic] ?? topic;
}

export const businessPortraitPath = "/business/tareq.jpg";

export function businessPortraitAvailable() {
  return existsSync(path.join(process.cwd(), "public", "business", "tareq.jpg"));
}
