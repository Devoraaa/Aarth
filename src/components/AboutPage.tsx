import React, { useEffect, useState } from "react";
import { getAboutPages, type ShopifyPage } from "../lib/shopify";

interface AboutPageProps {
  onClose: () => void;
  onNavigateToCollection?: () => void;
  onNavigateToContact?: () => void;
}

const FALLBACK_OUR_STORY: ShopifyPage = {
  id: "fallback-our-story",
  handle: "our-story",
  title: "Our Story",
  bodySummary: "",
  body: `<p><em>"Culture is not costume. It is language. It is memory"</em></p>
<p>AARTH was not built from a business plan. It was built from a feeling — the one you get standing inside Adalaj Stepwell at dusk, watching light move through stone that has held a thousand years of stories.</p>
<p>The feeling that something this beautiful should not stay behind glass. It should be worn. Carried forward. Taken with you wherever you go.</p>
<p>We are a Gujarati brand. Not in the sense of geography alone — but in spirit. In the way we see craft, colour, and cultural memory as inseparable. AARTH exists at that intersection: where heritage becomes wearable, without apology, without dilution.</p>`,
};

const FALLBACK_FOUNDER_STORY: ShopifyPage = {
  id: "fallback-founder-story",
  handle: "founder-story",
  title: "Founder Story",
  bodySummary: "",
  body: `<p><strong>Hitarth Joshi - </strong><em>Founder, AARTH</em></p>
<p>Growing up Gujarat means growing up surrounded by craft — in the fabrics your family wears, the patterns on the walls, the stories told through colour. For Hitarth, that upbringing was not background. It became a blueprint.</p>
<p>AARTH started with one question: why do the richest visual cultures in the world so rarely make it onto clothes that young people actually want to wear? The answer was not that the culture lacked relevance. It was that no one had translated it honestly — without making it a caricature, a festival costume, or a heritage brand that forgot to be contemporary.</p>
<p>AARTH is that translation. Premium, intentional, and deeply Gujarati at its core.</p>`,
};

/** Normalizes Shopify rich-text HTML by stripping stray line breaks and non-breaking spaces. */
function cleanShopifyHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/(?:&nbsp;|\u00a0)/gi, " ")
    .replace(/<p([^>]*)>\s*(?:<br\s*\/?>\s*)+/gi, "<p$1>")
    .replace(/(?:<em>\s*<br\s*\/?>\s*<\/em>|<br\s*\/?>)\s*<\/p>/gi, "</p>")
    .replace(/<p[^>]*>\s*<\/p>/gi, "")
    .trim();
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onClose,
  onNavigateToCollection,
  onNavigateToContact,
}) => {
  const [loading, setLoading] = useState(true);
  const [aboutPage, setAboutPage] = useState<ShopifyPage | null>(null);
  const [ourStory, setOurStory] = useState<ShopifyPage | null>(null);
  const [founderStory, setFounderStory] = useState<ShopifyPage | null>(null);

  useEffect(() => {
    let isMounted = true;
    window.scrollTo({ top: 0, behavior: "smooth" });

    getAboutPages()
      .then((res) => {
        if (!isMounted) return;
        setAboutPage(res.about);
        setOurStory(res.ourStory || FALLBACK_OUR_STORY);
        setFounderStory(res.founderStory || FALLBACK_FOUNDER_STORY);
      })
      .catch(() => {
        if (!isMounted) return;
        setOurStory(FALLBACK_OUR_STORY);
        setFounderStory(FALLBACK_FOUNDER_STORY);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const activeOurStory = ourStory || FALLBACK_OUR_STORY;
  const activeFounderStory = founderStory || FALLBACK_FOUNDER_STORY;

  return (
    <div
      className="contact-page-container about-page-container"
      style={{
        position: "relative",
        isolation: "isolate",
        minHeight: "100vh",
        paddingTop: "var(--nav-height)",
        backgroundColor: "#f7f2e9",
        overflow: "hidden",
      }}
    >
      {/* Top Navigation Bar */}
      <div className="pdp-top-bar-wrapper">
        <div className="pdp-top-bar container-wide">
          <button className="pdp-back-btn" onClick={onClose}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            <span>RETURN TO STORE</span>
          </button>
        </div>
      </div>

      {/* Top Campaign Video Showcase */}
      <section className="about-video-hero" aria-label="AARTH Story Reel">
        <video
          className="about-video-ambient"
          src="/assets/about-story.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="about-video-stage">
          <video
            className="about-video-main"
            src="/assets/about-story.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      </section>

      {/* Editorial Body with Vintage Stamps strictly behind content */}
      <div className="about-editorial-section">
        <img
          className="vintage-bg-stamp"
          src="/assets/stamps/stamp1.png"
          style={{
            position: "absolute",
            top: "14px",
            left: "2%",
            width: "clamp(48px, 7vw, 96px)",
            transform: "rotate(-15deg)",
            opacity: 0.25,
            mixBlendMode: "multiply",
            zIndex: 0,
            pointerEvents: "none",
          }}
          alt="Vintage Stamp"
        />
        <img
          className="vintage-bg-stamp"
          src="/assets/stamps/stamp4.png"
          style={{
            position: "absolute",
            bottom: "12%",
            right: "6%",
            width: "clamp(70px, 9vw, 110px)",
            transform: "rotate(18deg)",
            opacity: 0.35,
            mixBlendMode: "multiply",
            zIndex: 0,
            pointerEvents: "none",
          }}
          alt="Vintage Stamp"
        />
        <img
          className="vintage-bg-stamp"
          src="/assets/stamps/stamp2.png"
          style={{
            position: "absolute",
            top: "46%",
            right: "3%",
            width: "clamp(65px, 8vw, 105px)",
            transform: "rotate(-10deg)",
            opacity: 0.25,
            mixBlendMode: "multiply",
            zIndex: 0,
            pointerEvents: "none",
          }}
          alt="Vintage Stamp"
        />

        {/* Editorial Content */}
        <div className="about-editorial-wrapper">
        <header className="section-header-antique">
          <div className="section-header-flourish">✤ ✦ ✤</div>
          <h1 className="section-title">About AARTH</h1>
          <p className="about-eyebrow">
            MOVE WITH MEANING · CULTURE × STREETWEAR
          </p>
        </header>

        {loading ? (
          <div className="about-skeleton-group" aria-label="Loading about content">
            <div className="about-skeleton-line wide" />
            <div className="about-skeleton-line" />
            <div className="about-skeleton-line" />
            <div className="about-skeleton-line medium" />
          </div>
        ) : (
          <div className="about-sections-stack">
            {aboutPage && (
              <section className="about-article-block">
                <div className="about-section-label">
                  <span>00</span>
                  <h2>{aboutPage.title || "About"}</h2>
                </div>
                <div
                  className="about-prose"
                  dangerouslySetInnerHTML={{
                    __html: cleanShopifyHtml(aboutPage.body),
                  }}
                />
              </section>
            )}

            <section className="about-article-block">
              <div className="about-section-label">
                <span>I.</span>
                <h2>{activeOurStory.title || "Our Story"}</h2>
              </div>
              <div
                className="about-prose"
                dangerouslySetInnerHTML={{
                  __html: cleanShopifyHtml(activeOurStory.body),
                }}
              />
            </section>

            <div className="about-ornament-divider" aria-hidden="true">
              <span>❦ — ✦ — ❧</span>
            </div>

            <section className="about-article-block">
              <div className="about-section-label">
                <span>II.</span>
                <h2>{activeFounderStory.title || "Founder Story"}</h2>
              </div>
              <div
                className="about-prose"
                dangerouslySetInnerHTML={{
                  __html: cleanShopifyHtml(activeFounderStory.body),
                }}
              />
            </section>

            {/* Studio Registry & CTA */}
            <section className="about-studio-ledger">
              <div className="about-ledger-meta">
                <span className="about-ledger-heading">ARTH STUDIO LIMITED</span>
                <p>
                  Company No. 17091464 · Designed in the UK, rooted in Gujarat ·{" "}
                  <a href="mailto:hello@aarth.uk">hello@aarth.uk</a>
                </p>
              </div>
              <div className="about-ledger-actions">
                {onNavigateToCollection && (
                  <button
                    type="button"
                    className="about-cta-primary"
                    onClick={onNavigateToCollection}
                  >
                    EXPLORE GARVI
                  </button>
                )}
                {onNavigateToContact && (
                  <button
                    type="button"
                    className="about-cta-secondary"
                    onClick={onNavigateToContact}
                  >
                    GET IN TOUCH
                  </button>
                )}
              </div>
            </section>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
