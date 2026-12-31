import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  fallbackTopics,
  legacyPillarRedirect,
  parseTopicParam,
  postMatchesTopic,
  resolveTopics,
  topicsFromInput,
} from "./topics.ts";

describe("post topics", () => {
  it("maps the published posts, including the Kubernetes note as talent then cloud", () => {
    assert.deepEqual(fallbackTopics("2026-10-20-kubernetes-isnt-cloud"), { topic: "talent", secondaryTopic: "cloud" });
    assert.deepEqual(fallbackTopics("2026-12-22-where-your-ai-prompts-are-processed-and-saved-wh"), {
      topic: "saudi-regulation",
      secondaryTopic: "ai",
    });
    assert.equal(fallbackTopics("2026-11-15-landing-zone-vs-subscription-the-question-i-stil").topic, "cloud");
    assert.equal(fallbackTopics("2026-12-27-syrias-government-cloud-and-digital-identity-pro").topic, "syria");
    assert.equal(fallbackTopics("unknown-slug").topic, null);
  });

  it("prefers a stored topic and falls back when the column is missing or null", () => {
    assert.deepEqual(resolveTopics({ slug: "2026-10-20-kubernetes-isnt-cloud", topic: null, secondaryTopic: null }), {
      topic: "talent",
      secondaryTopic: "cloud",
    });
    assert.deepEqual(resolveTopics({ slug: "2026-10-20-kubernetes-isnt-cloud", topic: "cloud", secondaryTopic: "ai" }), {
      topic: "cloud",
      secondaryTopic: "ai",
    });
    assert.deepEqual(resolveTopics({ slug: "new-post" }), { topic: null, secondaryTopic: null });
  });

  it("matches a filter on the main or secondary topic", () => {
    const post = { slug: "2026-12-22-where-your-ai-prompts-are-processed-and-saved-wh" };
    assert.equal(postMatchesTopic(post, "saudi-regulation"), true);
    assert.equal(postMatchesTopic(post, "ai"), true);
    assert.equal(postMatchesTopic(post, "cloud"), false);
  });

  it("treats unknown or repeated query values as All, and maps old pillar links", () => {
    assert.equal(parseTopicParam("cloud"), "cloud");
    assert.equal(parseTopicParam("nope"), undefined);
    assert.equal(parseTopicParam(["cloud", "ai"]), undefined);
    assert.equal(legacyPillarRedirect("platforms"), "cloud");
    assert.equal(legacyPillarRedirect("regional"), "syria");
    assert.equal(legacyPillarRedirect("ai"), "ai");
  });

  it("drops a secondary topic that repeats the main topic or arrives alone", () => {
    assert.deepEqual(topicsFromInput("cloud", "cloud"), { topic: "cloud", secondaryTopic: null });
    assert.deepEqual(topicsFromInput("", "ai"), { topic: null, secondaryTopic: null });
    assert.deepEqual(topicsFromInput("talent", "cloud"), { topic: "talent", secondaryTopic: "cloud" });
  });
});
