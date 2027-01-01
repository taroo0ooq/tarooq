import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createSupabasePostsDb } from "./supabase-posts.ts";

describe("supabase posts client", () => {
  it("sends the secret key and stores the LinkedIn token through a private RPC", async () => {
    const calls: { url: string; method: string; authorization: string; body: unknown }[] = [];
    const fetchImpl: typeof fetch = async (input, init) => {
      const url = String(input);
      const method = init?.method ?? "GET";
      const authorization = new Headers(init?.headers).get("authorization") ?? "";
      const body = typeof init?.body === "string" ? JSON.parse(init.body) : null;
      calls.push({ url, method, authorization, body });
      if (url.endsWith("/rest/v1/posts?select=id&limit=1")) return Response.json([{ id: "1" }]);
      if (url.includes("/rpc/claim_linkedin_publish")) return Response.json({ claimed: true, state: "posting", urn: "", url: "" });
      if (url.includes("/rpc/linkedin_connection")) return Response.json([]);
      if (url.includes("/rpc/save_linkedin_connection")) return new Response(null, { status: 204 });
      return Response.json([]);
    };
    const db = createSupabasePostsDb({ url: "https://example.supabase.co", key: "sb_secret_test", fetchImpl });
    assert.equal(await db.hasAny(), true);
    const claim = await db.claimLinkedIn("post-id");
    assert.equal(claim.claimed, true);
    await db.saveConnection({
      access_token: "sealed",
      expires_at: "2026-12-01T00:00:00.000Z",
      person_id: "owner",
      person_urn: "urn:li:person:owner",
      name: "Tareq",
      email: "",
    });
    assert.equal(await db.getConnection(), null);
    assert.equal(calls.every((call) => call.authorization === "Bearer sb_secret_test"), true);
    const save = calls.find((call) => call.url.includes("save_linkedin_connection"));
    assert.equal((save?.body as { p_access_token?: string }).p_access_token, "sealed");
    assert.equal(calls.some((call) => call.url.includes("/rest/v1/rpc/")), true);
  });

  it("issues a signed upload URL on the project host for a private PDF", async () => {
    const fetchImpl: typeof fetch = async (input, init) => {
      const url = String(input);
      assert.equal(init?.method, "POST");
      assert.match(url, /\/storage\/v1\/object\/upload\/sign\/post-documents\/documents\/[a-f0-9]{32}\.pdf$/);
      assert.equal(new Headers(init?.headers).get("authorization"), "Bearer sb_secret_test");
      return Response.json({
        url: "/object/upload/sign/post-documents/documents/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.pdf?token=signed",
        token: "signed",
      });
    };
    const db = createSupabasePostsDb({ url: "https://example.supabase.co", key: "sb_secret_test", fetchImpl });
    const ticket = await db.createDocumentUpload(`documents/${"a".repeat(32)}.pdf`);
    assert.equal(ticket.token, "signed");
    assert.equal(ticket.signedUrl, "https://example.supabase.co/storage/v1/object/upload/sign/post-documents/documents/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.pdf?token=signed");
    const foreign: typeof fetch = async () => Response.json({ url: "https://evil.example/object/upload/sign/post-documents/x.pdf?token=signed", token: "signed" });
    const unsafe = createSupabasePostsDb({ url: "https://example.supabase.co", key: "sb_secret_test", fetchImpl: foreign });
    await assert.rejects(() => unsafe.createDocumentUpload(`documents/${"b".repeat(32)}.pdf`), /unexpected upload URL/);
  });

  it("rejects a publishable key", () => {
    assert.throws(() => createSupabasePostsDb({ url: "https://example.supabase.co", key: "sb_publishable_test", fetchImpl: fetch }), /server secret key/);
  });

  it("retries insert and update without topic columns, and does not swallow a check constraint", async () => {
    const bodies: unknown[] = [];
    const row = {
      id: "1",
      slug: "2026-10-20-kubernetes-isnt-cloud",
      title: "Kubernetes",
      description: "Note",
      body: "Body",
      lang: "ar",
      status: "published",
      published_on: "2026-10-20",
      topic: null,
      secondary_topic: null,
    };
    const fetchImpl: typeof fetch = async (_input, init) => {
      const body = typeof init?.body === "string" ? JSON.parse(init.body) as Record<string, unknown> : {};
      bodies.push(body);
      if ("topic" in body || "secondary_topic" in body) {
        return Response.json({ message: "Could not find the 'topic' column of 'posts' in the schema cache", code: "PGRST204" }, { status: 400 });
      }
      return Response.json([row]);
    };
    const db = createSupabasePostsDb({ url: "https://example.supabase.co", key: "sb_secret_test", fetchImpl });
    const inserted = await db.insert({
      slug: row.slug,
      title: row.title,
      description: row.description,
      body: row.body,
      lang: "ar",
      status: "published",
      published_on: row.published_on,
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
      topic: "talent",
      secondary_topic: "cloud",
    });
    assert.equal(inserted.slug, row.slug);
    assert.equal(bodies.length, 2);
    assert.equal("topic" in (bodies[0] as object), true);
    assert.equal("topic" in (bodies[1] as object), false);

    bodies.length = 0;
    const updated = await db.update(row.slug, { title: "Updated", topic: "talent", secondary_topic: "cloud" });
    assert.equal(updated?.slug, row.slug);
    assert.equal(bodies.length, 2);
    assert.equal("topic" in (bodies[1] as object), false);

    const rejecting: typeof fetch = async () => Response.json({
      message: "new row for relation \"posts\" violates check constraint \"posts_topic_check\"",
      code: "23514",
    }, { status: 400 });
    const strict = createSupabasePostsDb({ url: "https://example.supabase.co", key: "sb_secret_test", fetchImpl: rejecting });
    await assert.rejects(
      () => strict.update(row.slug, { topic: "talent" }),
      /posts_topic_check/,
    );
  });
});
