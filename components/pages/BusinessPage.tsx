import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { RevealEmail } from "@/components/RevealEmail";
import { tx } from "@/components/RichText";
import { BOOKING_ENABLED, BOOKING_URL, businessPortraitAvailable } from "@/lib/business";
import { getCopy } from "@/lib/copy";
import { localizePath, type Locale } from "@/lib/locale";
import { businessPageLd } from "@/lib/structured-data";

function contactHref(locale: Locale, topic: string) {
  return `${localizePath("/contact", locale)}?topic=${encodeURIComponent(topic)}`;
}

function BookingLink({ href, label }: { href: string; label: string }) {
  return (
    <a className="btn btn-ghost" href={href} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}

export function BusinessPage({ locale }: { locale: Locale }) {
  const { businessPage, offers } = getCopy(locale);
  const text = (value: string) => tx(locale, value);
  const home = localizePath("/", locale);
  const posts = localizePath("/posts", locale);
  const portrait = businessPortraitAvailable();
  const booking = BOOKING_ENABLED ? BOOKING_URL : "";

  return (
    <div className="biz">
      <JsonLd data={businessPageLd(locale)} />
      <header className="biz-hero">
        <div className={portrait ? "biz-wrap biz-hero-grid" : "biz-wrap biz-hero-grid biz-hero-solo"}>
          <div className="biz-hero-copy">
            <p className="eyebrow">{text(businessPage.eyebrow)}</p>
            <p className="biz-name">{text(businessPage.name)}</p>
            <h1 className="serif">{text(businessPage.title)}</h1>
            <p className="biz-sub">{text(businessPage.subline)}</p>
            <p className="biz-quiet">{text(businessPage.quiet)}</p>
            <div className="biz-actions">
              <Link className="btn" href={contactHref(locale, "conversation")}>
                {text(businessPage.cta)}
              </Link>
              {booking ? <BookingLink href={booking} label={text(businessPage.book)} /> : null}
              <Link className="btn btn-ghost" href="#how">
                {text(businessPage.seeHow)}
              </Link>
              <RevealEmail label={businessPage.showEmail} />
            </div>
          </div>
          {portrait ? (
            <div className="biz-photo">
              <figure>
                <Image
                  src="/business/tareq.jpg"
                  alt={businessPage.portraitAlt}
                  width={960}
                  height={1200}
                  sizes="(max-width: 800px) 70vw, 400px"
                />
              </figure>
            </div>
          ) : null}
        </div>
      </header>

      <div className="biz-strip">
        <ul aria-label={businessPage.trustLabel}>
          {businessPage.trust.map((item) => (
            <li key={item.label}>
              {item.figure ? <b>{item.figure}</b> : null}
              <span>{text(item.label)}</span>
            </li>
          ))}
        </ul>
      </div>

      <section className="biz-section" aria-labelledby="biz-problems">
        <div className="biz-wrap">
          <div className="biz-head">
            <p className="eyebrow">{text(businessPage.problemsEyebrow)}</p>
            <h2 id="biz-problems" className="serif">
              {text(businessPage.problemsTitle)}
            </h2>
            <p>{text(businessPage.problemsIntro)}</p>
          </div>
          <ul className="biz-problems">
            {businessPage.problems.map((item) => (
              <li key={item.title}>
                <strong>{text(item.title)}</strong>
                {text(item.body)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="biz-section" id="services" aria-labelledby="biz-services">
        <div className="biz-wrap">
          <div className="biz-head">
            <p className="eyebrow">{text(businessPage.servicesEyebrow)}</p>
            <h2 id="biz-services" className="serif">
              {text(businessPage.servicesTitle)}
            </h2>
            <p>{text(businessPage.servicesIntro)}</p>
          </div>
          <div className="biz-services">
            {offers.map((offer) => (
              <article className="biz-card" key={offer.id}>
                <span className="biz-n">{offer.n}</span>
                <h3 className="serif">{text(offer.title)}</h3>
                <p className="biz-outcome">{text(offer.summary)}</p>
                <p className="biz-for">{text(offer.who)}</p>
                <ul>
                  {offer.points.map((point) => (
                    <li key={point}>{text(point)}</li>
                  ))}
                </ul>
                {offer.note ? <p className="biz-note">{text(offer.note)}</p> : null}
                <p className="biz-starts">
                  <b>{text(businessPage.startsWith)}</b>
                  {text(offer.starts)}
                </p>
                <Link className="biz-go" href={contactHref(locale, offer.id)}>
                  {text(businessPage.writeAbout)}
                </Link>
              </article>
            ))}
          </div>
          <p className="biz-handover">{text(businessPage.handover)}</p>
        </div>
      </section>

      <section className="biz-section" aria-labelledby="biz-answers">
        <div className="biz-wrap">
          <div className="biz-head">
            <p className="eyebrow">{text(businessPage.answersEyebrow)}</p>
            <h2 id="biz-answers" className="serif">
              {text(businessPage.answersTitle)}
            </h2>
            <p>{text(businessPage.answersIntro)}</p>
          </div>
          <div className="biz-answers">
            {businessPage.answers.map((answer) => (
              <article className="biz-answer" key={answer.title}>
                <h2 className="serif">{text(answer.title)}</h2>
                <p>{text(answer.body)}</p>
                {answer.note ? <p className="biz-note">{text(answer.note)}</p> : null}
                {locale === "en" && answer.links.length > 0 ? (
                  <p className="biz-links">
                    {answer.links.map((link) => (
                      <Link key={link.href} href={localizePath(link.href, locale)}>
                        {text(link.label)}
                      </Link>
                    ))}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="biz-section" id="how" aria-labelledby="biz-how">
        <div className="biz-wrap">
          <div className="biz-head">
            <p className="eyebrow">{text(businessPage.processEyebrow)}</p>
            <h2 id="biz-how" className="serif">
              {text(businessPage.processTitle)}
            </h2>
          </div>
          <ol className="biz-steps">
            {businessPage.steps.map((step) => (
              <li key={step.n}>
                <span className="biz-n">{step.n}</span>
                <strong>{text(step.title)}</strong>
                <p>{text(step.body)}</p>
              </li>
            ))}
          </ol>
          <p className="biz-closing-line">{text(businessPage.processClose)}</p>
        </div>
      </section>

      <section className="biz-section" aria-labelledby="biz-sectors">
        <div className="biz-wrap">
          <div className="biz-head">
            <p className="eyebrow">{text(businessPage.sectorsEyebrow)}</p>
            <h2 id="biz-sectors" className="serif">
              {text(businessPage.sectorsTitle)}
            </h2>
            <p>{text(businessPage.sectorsIntro)}</p>
          </div>
          <ul className="biz-chips">
            {businessPage.sectors.map((sector) => (
              <li key={sector}>{text(sector)}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="biz-section" aria-labelledby="biz-proof">
        <div className="biz-wrap biz-proof">
          <div>
            <p className="eyebrow">{text(businessPage.proofEyebrow)}</p>
            <h2 id="biz-proof" className="serif">
              {text(businessPage.proofTitle)}
            </h2>
            <p className="biz-sub">{text(businessPage.proof)}</p>
            <p className="biz-links">
              <Link href={`${home}#story`}>{text(businessPage.record)}</Link>
            </p>
          </div>
          <div>
            <p className="eyebrow">{text(businessPage.certsEyebrow)}</p>
            <ul className="biz-certs">
              {businessPage.certs.map((cert) => (
                <li key={cert}>{text(cert)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {locale === "en" && businessPage.posts.length > 0 ? (
        <section className="biz-section" aria-labelledby="biz-writing">
          <div className="biz-wrap">
            <div className="biz-head">
              <p className="eyebrow">{text(businessPage.writingEyebrow)}</p>
              <h2 id="biz-writing" className="serif">
                {text(businessPage.writingTitle)}
              </h2>
              <p>{text(businessPage.writingIntro)}</p>
            </div>
            <div className="biz-posts">
              {businessPage.posts.map((post) => (
                <Link className="biz-post" key={post.href} href={localizePath(post.href, locale)}>
                  <small>{text(post.kicker)}</small>
                  <span className="biz-post-title">{text(post.title)}</span>
                  <em>{text(businessPage.readPost)}</em>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="biz-close" aria-labelledby="biz-close">
        <div className="biz-wrap">
          <h2 id="biz-close" className="serif">
            {text(businessPage.closeTitle)}
          </h2>
          <p>{text(businessPage.close)}</p>
          <div className="biz-actions">
            <Link className="btn" href={contactHref(locale, "conversation")}>
              {text(businessPage.cta)}
            </Link>
            {booking ? <BookingLink href={booking} label={text(businessPage.book)} /> : null}
            <Link className="btn btn-ghost" href={posts}>
              {text(businessPage.readHow)}
            </Link>
            <RevealEmail label={businessPage.showEmail} />
          </div>
          <p className="biz-route">{text(businessPage.route)}</p>
        </div>
      </section>
    </div>
  );
}
