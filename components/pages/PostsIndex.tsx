import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PostCover } from "@/components/PostCover";
import { tx } from "@/components/RichText";
import { getCopy } from "@/lib/copy";
import { localizePath, type Locale } from "@/lib/locale";
import { postCanonicalPath, postLanguage } from "@/lib/post-locale";
import { formatPostDate, postsForLocale, type PostMeta } from "@/lib/posts";
import { pageBreadcrumbs } from "@/lib/structured-data";
import { parseTopicParam, postMatchesTopic, resolveTopics, type TopicId } from "@/lib/topics";

function postsHref(locale: Locale, topic?: TopicId) {
  const path = localizePath("/posts", locale);
  return topic ? `${path}?topic=${topic}` : path;
}

function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}

export function PostsIndex({
  locale,
  posts,
  topic,
}: {
  locale: Locale;
  posts: PostMeta[];
  topic?: string | string[];
}) {
  const { pillars, ui } = getCopy(locale);
  const text = (value: string) => tx(locale, value);
  const active = parseTopicParam(topic);
  const ordered = postsForLocale(posts, locale);
  const visible = ordered.filter((post) => (active ? postMatchesTopic(post, active) : true));
  const counts = Object.fromEntries(pillars.map((item) => [item.id, ordered.filter((post) => postMatchesTopic(post, item.id)).length])) as Record<
    TopicId,
    number
  >;
  const activeLabel = pillars.find((item) => item.id === active)?.label ?? "";
  return (
    <main className="page">
      <JsonLd data={pageBreadcrumbs(locale, "posts", { home: ui.nav.home, current: ui.nav.posts })} />
      <header className="page-head">
        <p className="eyebrow">{ui.posts.eyebrow}</p>
        <h1 className="serif">{text(ui.posts.title)}</h1>
        <p>{text(ui.posts.intro)}</p>
        <nav className="pillar-filter" aria-label={ui.posts.filter}>
          <Link href={postsHref(locale)} aria-current={active ? undefined : "page"}>
            {ui.posts.allPillars} <span className="topic-count">{ordered.length}</span>
          </Link>
          {pillars.map((item) => (
            <Link key={item.id} href={postsHref(locale, item.id)} aria-current={active === item.id ? "page" : undefined}>
              {text(item.label)} <span className="topic-count">{counts[item.id]}</span>
            </Link>
          ))}
        </nav>
        {active ? (
          <p className="topic-status">
            {fill(visible.length === 1 ? ui.posts.showingOne : ui.posts.showing, {
              count: String(visible.length),
              topic: text(activeLabel),
            })}{" "}
            <Link href={postsHref(locale)}>{ui.posts.showAll}</Link>
          </p>
        ) : null}
      </header>
      {visible.length === 0 ? (
        <p className="note">{active ? ui.posts.emptyPillar : ui.posts.empty}</p>
      ) : (
        <div className="post-list">
          {visible.map((post) => {
            const postLocale = postLanguage(post.lang);
            const resolved = resolveTopics(post);
            const postTopic = pillars.find((item) => item.id === resolved.topic);
            return (
              <Link
                className="post-card"
                href={postCanonicalPath(post.slug, post.lang)}
                hrefLang={postLocale}
                key={post.slug}
                lang={postLocale}
                dir={postLocale === "ar" ? "rtl" : "ltr"}
              >
                {post.image ? (
                  <PostCover className="post-card-image" src={post.image} alt={post.imageAlt} sizes="(max-width: 840px) 88vw, 704px" />
                ) : null}
                <p className="post-meta">
                  <time dateTime={post.date}>{formatPostDate(post.date, postLocale)}</time>
                  <span className="lang-mark" lang={postLocale}>
                    {postLocale === "ar" ? ui.posts.arabicMark : ui.posts.englishMark}
                  </span>
                  {postTopic ? <span className="pillar-mark">{text(postTopic.label)}</span> : null}
                </p>
                <h2 className="serif">{post.title}</h2>
                <p>{post.description}</p>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}
