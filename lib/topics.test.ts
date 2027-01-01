import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { toOwnerPost } from "./post-view.ts";
import type { PostRow } from "./post-types.ts";
import {
  fallbackTopics,
  legacyPillarRedirect,
  parseTopicParam,
  postMatchesTopic,
  resolveTopics,
  topicFieldError,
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

  it("rejects a non-empty topic that is not on the list", () => {
    assert.equal(topicFieldError("", "Topic"), null);
    assert.equal(topicFieldError("CLOUD", "Topic"), null);
    assert.match(topicFieldError("platforms", "Topic") ?? "", /must be one of/);
    assert.match(topicFieldError(["cloud"], "Topic") ?? "", /topic id/);
  });

  it("prefills the desk from the slug map when the stored topic is null", () => {
    const row = {
      id: "1",
      slug: "2026-10-20-kubernetes-isnt-cloud",
      title: "Kubernetes",
      description: "Note",
      body: "Body",
      lang: "ar",
      status: "published",
      published_on: "2026-10-20",
      published_at: null,
      scheduled_for: null,
      cover_path: "",
      cover_alt: "",
      seo_title: "",
      seo_description: "",
      linkedin_text: "",
      linkedin_mode: "site",
      linkedin_status: "hold",
      linkedin_urn: "",
      linkedin_url: "",
      linkedin_error: "",
      link_placement: "comment",
      first_comment: "",
      doc_path: "",
      doc_title: "",
      topic: null,
      secondary_topic: null,
      created_at: "",
      updated_at: "",
    } satisfies PostRow;
    const desk = toOwnerPost(row, "https://example.supabase.co");
    assert.equal(desk.topic, "talent");
    assert.equal(desk.secondaryTopic, "cloud");
  });
});
