import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { useCarbonLandingView } from "@/hooks/use-carbon-landing-view";
import type { CarbonLegalPageBlock } from "@/lib/map-template-to-carbon-landing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Carbon Scroll Studio" },
      {
        name: "description",
        content: "Business website preview — content is driven by Website Admin and sb-template-service.",
      },
    ],
  }),
  component: Index,
});

function galleryHotelItemClass(i: number): string {
  const tall = i % 3 === 0;
  return `g-item reveal${tall ? " g-item--tall" : ""}`;
}

/** Header / footer brand: image logos from Website Admin, or text wordmark from logo alt. */
function CarbonSiteLogo(props: {
  href: string;
  placement: "nav" | "footer";
  brandWord: string;
  brandAccent: string;
  navLogoPrimaryUrl: string | null;
  navLogoDarkUrl: string | null;
  navLogoAlt: string;
}) {
  const { href, placement, brandWord, brandAccent, navLogoPrimaryUrl, navLogoDarkUrl, navLogoAlt } = props;
  const primary = navLogoPrimaryUrl;
  const dark = navLogoDarkUrl;
  const caption = navLogoAlt.trim();
  const wordmark = (
    <>
      {brandWord}
      <span>{brandAccent}</span>
    </>
  );
  const imageLockup = (imgs: ReactNode) => (
    <>
      {imgs}
      {caption ? (
        <span className="logo-caption" title={caption}>
          {caption}
        </span>
      ) : null}
    </>
  );
  if (placement === "footer") {
    const src = dark ?? primary;
    if (!src) {
      return (
        <a href={href} className="logo">
          {wordmark}
        </a>
      );
    }
    return (
      <a href={href} className="logo logo--image logo--lockup">
        {imageLockup(<img className="logo-img" src={src} alt={caption || "Site"} loading="lazy" />)}
      </a>
    );
  }
  if (!primary && !dark) {
    return (
      <a href={href} className="logo">
        {wordmark}
      </a>
    );
  }
  const dual = Boolean(primary && dark);
  return (
    <a href={href} className={`logo logo--image logo--lockup${dual ? " logo--dual" : ""}`}>
      {imageLockup(
        <>
          {primary ? (
            <img
              className={`logo-img${dual ? " logo-img--primary" : ""}`}
              src={primary}
              alt={caption || "Site"}
              loading="eager"
            />
          ) : null}
          {dark ? (
            <img
              className={`logo-img${dual ? " logo-img--dark" : ""}`}
              src={dark}
              alt={dual ? "" : caption || "Site"}
              aria-hidden={dual ? true : undefined}
              loading="eager"
            />
          ) : null}
        </>
      )}
    </a>
  );
}

function CarbonLegalSection({ page }: { page: CarbonLegalPageBlock }) {
  if (!page.visible) return null;
  return (
    <section id={page.sectionId} className="legal-page">
      <div className="container">
        <h2 className="section-title legal-page__title">{page.pageTitle}</h2>
        {page.lastUpdated ? <p className="section-sub legal-page__meta">{page.lastUpdated}</p> : null}
        {page.intro ? (
          <p className="legal-page__intro" style={{ whiteSpace: "pre-wrap" }}>
            {page.intro}
          </p>
        ) : null}
        {page.sections.map((sec, i) => (
          <article key={`${page.sectionId}-${i}-${sec.heading}`} className="legal-article reveal">
            {sec.heading ? <h3 className="legal-article__heading">{sec.heading}</h3> : null}
            {sec.body ? (
              <p className="legal-article__body" style={{ whiteSpace: "pre-wrap" }}>
                {sec.body}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

function contactInputType(fieldType: string): string {
  const t = fieldType.toLowerCase();
  if (t === "email") return "email";
  if (t === "phone" || t === "tel" || t === "telephone") return "tel";
  if (t === "number" || t === "numeric") return "number";
  if (t === "date") return "date";
  return "text";
}

function splitFieldOptions(raw: string): string[] {
  return raw
    .split(/\n|,|\|/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function CarbonContactFieldInput(props: {
  field: {
    label: string;
    fieldName: string;
    fieldType: string;
    placeholder: string;
    required: boolean;
    options: string;
  };
  modelCards: { name: string }[];
}) {
  const { field, modelCards } = props;
  const t = field.fieldType.toLowerCase();
  const opts = splitFieldOptions(field.options);
  const name = field.fieldName.replace(/\s+/g, "_");
  if (t === "textarea") {
    return (
      <div className="field">
        <label>
          {field.label}
          {field.required ? " *" : ""}
        </label>
        <textarea name={name} required={field.required} placeholder={field.placeholder || undefined} rows={4} />
      </div>
    );
  }
  if (t === "select" || t === "dropdown") {
    const lowerLabel = field.label.toLowerCase();
    const lowerName = field.fieldName.toLowerCase();
    const useModelOptions =
      modelCards.length > 0 &&
      (lowerLabel.includes("model") ||
        lowerName.includes("model") ||
        (opts.length === 0 && (lowerLabel.includes("vehicle") || lowerLabel.includes("car"))));
    return (
      <div className="field">
        <label>
          {field.label}
          {field.required ? " *" : ""}
        </label>
        <select name={name} required={field.required} defaultValue="">
          <option value="" disabled>
            {field.placeholder || "Select"}
          </option>
          {useModelOptions
            ? modelCards.map((m) => (
                <option key={m.name} value={m.name}>
                  {m.name}
                </option>
              ))
            : opts.length > 0
              ? opts.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))
              : (
                  <option value="" disabled>
                    Configure options in Website Admin
                  </option>
                )}
        </select>
      </div>
    );
  }
  return (
    <div className="field">
      <label>
        {field.label}
        {field.required ? " *" : ""}
      </label>
      <input
        name={name}
        required={field.required}
        type={contactInputType(field.fieldType)}
        placeholder={field.placeholder || undefined}
      />
    </div>
  );
}

function Index() {
  const v = useCarbonLandingView();
  const [lightbox, setLightbox] = useState<{ src: string; isVideo?: boolean } | null>(null);
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const [cookieDismissed, setCookieDismissed] = useState(false);
  const [leadOpen, setLeadOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [portfolioCat, setPortfolioCat] = useState<string>("all");

  const displayedModelCards = useMemo(() => {
    const cards = Array.isArray(v.modelCards) ? v.modelCards : [];
    if (portfolioCat === "all") return cards;
    return cards.filter((m) => m.cat === portfolioCat);
  }, [v.modelCards, portfolioCat]);

  useEffect(() => {
    setPortfolioCat("all");
  }, [v.revision]);

  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  useEffect(() => {
    setHeroSlideIdx(0);
  }, [v.revision]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!v.heroCarouselAutoplay || v.heroSlides.length <= 1) return;
    const id = window.setInterval(() => {
      setHeroSlideIdx((i) => {
        const last = v.heroSlides.length - 1;
        if (i >= last) return v.heroCarouselLoop ? 0 : i;
        return i + 1;
      });
    }, v.heroCarouselIntervalMs);
    return () => window.clearInterval(id);
  }, [v.heroCarouselAutoplay, v.heroCarouselIntervalMs, v.heroCarouselLoop, v.heroSlides.length, v.revision]);

  const heroSlide =
    v.heroSlides.length > 0 ? v.heroSlides[Math.min(heroSlideIdx, v.heroSlides.length - 1)] : null;
  const hBgColor = heroSlide?.heroBackgroundColor ?? v.heroBackgroundColor;
  const hBgImage = heroSlide?.heroBackgroundImage ?? v.heroBackgroundImage;
  const hBgSize = heroSlide?.heroBackgroundSize ?? v.heroBackgroundSize;
  const hBgPos = heroSlide?.heroBackgroundPosition ?? v.heroBackgroundPosition;
  const hEyebrow = heroSlide?.heroEyebrow ?? v.heroEyebrow;
  const hTitleLines = heroSlide?.heroTitleLines ?? v.heroTitleLines;
  const hLede = heroSlide?.heroLede ?? v.heroLede;
  const hPrimary = heroSlide?.heroCtaPrimary ?? v.heroCtaPrimary;
  const hSecondary = heroSlide?.heroCtaSecondary ?? v.heroCtaSecondary;

  const heroSideLeft = Boolean(v.heroMediaUrl && v.heroMediaPosition === "left");
  const heroSideRight = Boolean(v.heroMediaUrl && v.heroMediaPosition === "right");
  const heroSideCenter = Boolean(v.heroMediaUrl && v.heroMediaPosition === "center");
  const heroRowSides = heroSideLeft || heroSideRight;

  const c = v.navChrome;
  const navStickyScrolled = c.isSticky && navScrolled;
  const topBarOffsetPx = v.topBarStrip.visible ? 38 : 0;

  let navBackgroundColor: string;
  if (!c.isSticky) {
    navBackgroundColor = c.isTransparent ? "transparent" : c.bgColor;
  } else if (navStickyScrolled) {
    navBackgroundColor = c.stickyBgColor;
  } else {
    navBackgroundColor = c.isTransparent ? "transparent" : c.bgColor;
  }

  const navStyle: CSSProperties = {
    position: c.isSticky ? "fixed" : "absolute",
    top: topBarOffsetPx,
    left: 0,
    right: 0,
    zIndex: 50,
    paddingTop: navStickyScrolled ? "var(--s-2)" : "var(--s-3)",
    paddingBottom: navStickyScrolled ? "var(--s-2)" : "var(--s-3)",
    backgroundColor: navBackgroundColor,
    color: c.textColor,
    borderBottom: navStickyScrolled
      ? `1px solid color-mix(in srgb, ${c.textColor} 18%, transparent)`
      : "1px solid transparent",
    backdropFilter: navStickyScrolled ? "blur(14px)" : "none",
    transition:
      "background-color .4s cubic-bezier(.2,.7,.2,1), padding .4s cubic-bezier(.2,.7,.2,1), border-color .4s, color .25s, backdrop-filter .35s",
    ["--nav-fg" as string]: c.textColor,
  };

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.title = v.pageMeta.documentTitle;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", v.pageMeta.metaDescription);
    if (v.pageMeta.ogImageUrl) {
      let og = document.querySelector('meta[property="og:image"]');
      if (!og) {
        og = document.createElement("meta");
        og.setAttribute("property", "og:image");
        document.head.appendChild(og);
      }
      og.setAttribute("content", v.pageMeta.ogImageUrl);
    }
  }, [v.pageMeta.documentTitle, v.pageMeta.metaDescription, v.pageMeta.ogImageUrl]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!v.leadPopup.visible) {
      setLeadOpen(false);
      return;
    }
    setLeadOpen(false);
    const t = window.setTimeout(() => setLeadOpen(true), v.leadPopup.triggerDelayMs);
    return () => window.clearTimeout(t);
  }, [v.leadPopup.visible, v.leadPopup.triggerDelayMs, v.revision]);

  useEffect(() => {
    if (typeof document === "undefined" || typeof window === "undefined") return;
    const nav = document.getElementById("nav");
    const onScroll = () => {
      const s = window.scrollY > 30;
      nav?.classList.toggle("scrolled", s);
      setNavScrolled(s);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);

    const burger = document.getElementById("burger");
    const navLinks = document.getElementById("navLinks");
    const onBurger = () => {
      burger?.classList.toggle("open");
      navLinks?.classList.toggle("open");
    };
    burger?.addEventListener("click", onBurger);
    const onNavClick = (e: Event) => {
      if ((e.target as HTMLElement).tagName === "A") {
        burger?.classList.remove("open");
        navLinks?.classList.remove("open");
      }
    };
    navLinks?.addEventListener("click", onNavClick);

    const sections = document.querySelectorAll<HTMLElement>("section, header.hero");
    const linkMap: Record<string, HTMLAnchorElement> = {};
    document.querySelectorAll<HTMLAnchorElement>(".nav-links a").forEach((a) => {
      const h = a.getAttribute("href");
      if (h?.startsWith("#")) linkMap[h.slice(1)] = a;
    });
    const onActive = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      sections.forEach((s) => {
        if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
          Object.values(linkMap).forEach((a) => a.classList.remove("active"));
          linkMap[s.id]?.classList.add("active");
        }
      });
    };
    window.addEventListener("scroll", onActive);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 25% 0px" }
    );
    const revealNodes = document.querySelectorAll(".reveal");
    const markRevealInView = () => {
      revealNodes.forEach((el) => {
        const r = (el as HTMLElement).getBoundingClientRect();
        if (r.bottom > -60 && r.top < window.innerHeight + 120) {
          el.classList.add("in");
        }
      });
    };
    revealNodes.forEach((el) => io.observe(el));
    markRevealInView();
    const tReveal = window.setTimeout(markRevealInView, 80);
    const tReveal2 = window.setTimeout(markRevealInView, 400);

    const counterIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const target = parseFloat(el.dataset.target || "0");
          const dec = parseInt(el.dataset.decimals || "0", 10);
          const dur = 1800;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = (target * eased).toFixed(dec);
            if (p < 1) requestAnimationFrame(tick);
            else el.textContent = target.toFixed(dec);
          };
          requestAnimationFrame(tick);
          counterIO.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll(".counter").forEach((c) => counterIO.observe(c));

    const form = document.getElementById("bookForm") as HTMLFormElement | null;
    const onSubmit = (e: SubmitEvent) => {
      e.preventDefault();
      document.getElementById("formMsg")?.classList.add("show");
      form?.reset();
    };
    form?.addEventListener("submit", onSubmit);

    const hero = document.querySelector(".hero") as HTMLElement | null;
    const onPara = () => {
      const y = window.scrollY;
      if (!hero || y >= window.innerHeight) return;
      const cur =
        v.heroSlides.length > 0
          ? v.heroSlides[Math.min(heroSlideIdx, v.heroSlides.length - 1)]
          : null;
      const usesParallax = cur?.heroUsesImageParallax ?? v.heroUsesImageParallax;
      const basePos = cur?.heroBackgroundPosition ?? v.heroBackgroundPosition;
      if (usesParallax) {
        hero.style.backgroundPosition = `center center, center ${y * 0.4}px`;
      } else {
        hero.style.backgroundPosition = basePos;
      }
    };
    window.addEventListener("scroll", onPara);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onActive);
      window.removeEventListener("scroll", onPara);
      burger?.removeEventListener("click", onBurger);
      navLinks?.removeEventListener("click", onNavClick);
      form?.removeEventListener("submit", onSubmit);
      io.disconnect();
      counterIO.disconnect();
      window.clearTimeout(tReveal);
      window.clearTimeout(tReveal2);
    };
  }, [
    v.revision,
    v.perfStats,
    v.testimonials,
    v.faq,
    v.heroUsesImageParallax,
    v.heroBackgroundPosition,
    v.heroSlides,
    heroSlideIdx,
  ]);

  return (
    <>
      <style>{CSS}</style>

      {v.isLoading && v.websiteId != null ? (
        <div className="bundle-load-toast" role="status">
          Updating preview…
        </div>
      ) : null}

      {v.topBarStrip.visible ? (
        <div
          className="top-bar-strip"
          style={{ backgroundColor: v.topBarStrip.bgColor, color: v.topBarStrip.textColor }}
        >
          <div className="container top-bar-inner">
            <div className="top-bar-ann">
              {v.topBarStrip.announcementUrl ? (
                <a
                  href={v.topBarStrip.announcementUrl}
                  {...(v.topBarStrip.announcementUrl.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  {v.topBarStrip.announcement}
                </a>
              ) : (
                <span>{v.topBarStrip.announcement}</span>
              )}
            </div>
            <div className="top-bar-meta">
              {v.topBarStrip.showEmail ? (
                <a href={`mailto:${v.topBarStrip.email}`}>{v.topBarStrip.email}</a>
              ) : null}
              {v.topBarStrip.showPhone ? <a href={`tel:${v.topBarStrip.phone.replace(/\s/g, "")}`}>{v.topBarStrip.phone}</a> : null}
              {v.topBarStrip.showSocial ? (
                <span className="top-bar-social-note" style={{ opacity: 0.75 }}>
                  Follow us
                </span>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <nav
        className={`nav nav--themed${v.topBarStrip.visible ? " nav-with-topbar" : ""}${navStickyScrolled ? " scrolled" : ""}`}
        id="nav"
        style={navStyle}
      >
        <div className="container nav-inner">
          <CarbonSiteLogo
            href="#home"
            placement="nav"
            brandWord={v.brandWord}
            brandAccent={v.brandAccent}
            navLogoPrimaryUrl={v.navLogoPrimaryUrl}
            navLogoDarkUrl={v.navLogoDarkUrl}
            navLogoAlt={v.navLogoAlt}
          />
          <ul className="nav-links" id="navLinks">
            {v.navLinks.map((link) => (
              <li key={link.href + link.label}>
                <a href={link.href} className={link.highlighted ? "active" : undefined}>
                  {link.label}
                </a>
              </li>
            ))}
            {v.headerCta.visible ? (
              <li className="nav-cta-item">
                <a
                  href={v.headerCta.href}
                  className="nav-cta btn btn-primary"
                  {...(v.headerCta.openNewTab && /^https?:\/\//i.test(v.headerCta.href)
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  {v.headerCta.label}
                </a>
              </li>
            ) : null}
          </ul>
          <button type="button" className="burger" id="burger" aria-label="Menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <header
        className={`hero${heroRowSides ? " hero-with-side" : ""}${heroSideCenter ? " hero-with-media-center" : ""}${v.heroSlides.length > 1 ? " hero--carousel" : ""}`}
        id="home"
        style={{
          backgroundColor: hBgColor,
          backgroundImage: hBgImage,
          backgroundSize: hBgSize,
          backgroundRepeat: "no-repeat",
          backgroundPosition: hBgPos,
        }}
      >
        <div
          className={`container hero-layout${heroRowSides ? " hero-layout--with-side" : ""}${heroSideCenter ? " hero-layout--media-center" : ""}`}
          style={heroRowSides ? { flexDirection: heroSideLeft ? "row-reverse" : "row" } : undefined}
        >
          {heroSideLeft ? (
            <div className="hero-side reveal">
              <img className="hero-side-img" src={v.heroMediaUrl!} alt="" loading="lazy" />
            </div>
          ) : null}
          <div className={`hero-content${v.heroCopyCentered ? " hero-content--centered" : ""}`}>
            <span className="hero-eyebrow">{hEyebrow}</span>
            <h1>
              {hTitleLines[0]}
              <br />
              <span className="accent">{hTitleLines[1]}</span>
            </h1>
            <p className="lede">{hLede}</p>
            <div className="hero-cta">
              <a href={hPrimary.href} className="btn btn-primary">
                {hPrimary.label} →
              </a>
              <a href={hSecondary.href} className="btn btn-ghost">
                {hSecondary.label}
              </a>
            </div>
            {v.heroSlides.length > 1 && (v.heroCarouselShowDots || v.heroCarouselShowArrows) ? (
              <div className="hero-carousel-ui">
                {v.heroCarouselShowArrows ? (
                  <>
                    <button
                      type="button"
                      className="hero-car-btn hero-car-btn--prev"
                      aria-label="Previous slide"
                      onClick={() =>
                        setHeroSlideIdx((i) => {
                          if (i <= 0) return v.heroCarouselLoop ? v.heroSlides.length - 1 : 0;
                          return i - 1;
                        })
                      }
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="hero-car-btn hero-car-btn--next"
                      aria-label="Next slide"
                      onClick={() =>
                        setHeroSlideIdx((i) => {
                          const last = v.heroSlides.length - 1;
                          if (i >= last) return v.heroCarouselLoop ? 0 : last;
                          return i + 1;
                        })
                      }
                    >
                      ›
                    </button>
                  </>
                ) : null}
                {v.heroCarouselShowDots ? (
                  <div className="hero-car-dots" role="tablist" aria-label="Hero slides">
                    {v.heroSlides.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        role="tab"
                        aria-selected={i === Math.min(heroSlideIdx, v.heroSlides.length - 1)}
                        className={`hero-car-dot${i === Math.min(heroSlideIdx, v.heroSlides.length - 1) ? " is-active" : ""}`}
                        aria-label={`Go to slide ${i + 1}`}
                        onClick={() => setHeroSlideIdx(i)}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
          {heroSideRight ? (
            <div className="hero-side reveal">
              <img className="hero-side-img" src={v.heroMediaUrl!} alt="" loading="lazy" />
            </div>
          ) : null}
          {heroSideCenter ? (
            <div className="hero-side hero-side--center reveal">
              <img className="hero-side-img" src={v.heroMediaUrl!} alt="" loading="lazy" />
            </div>
          ) : null}
        </div>
        <div className="scroll-ind">
          <span>Scroll</span>
          <div className="line"></div>
        </div>
      </header>

      {v.trustedStrip.visible ? (
        <section
          className={`trusted-strip${v.trustedStrip.isGrayscale ? " trusted-strip--grey" : ""}`}
          aria-label={v.trustedStrip.title}
        >
          <div className="container trusted-inner">
            <div className="trusted-copy">
              <div className="section-tag">{v.trustedStrip.title}</div>
              <p className="trusted-sub">{v.trustedStrip.subtitle}</p>
            </div>
            <div
              className={`trusted-logos${v.trustedStrip.isMarquee ? " trusted-logos--marquee" : ""}`}
              style={
                v.trustedStrip.isMarquee
                  ? ({
                      ["--trusted-marquee-sec" as string]: `${v.trustedStrip.marqueeDurationSec}s`,
                    } as CSSProperties)
                  : undefined
              }
            >
              {v.trustedStrip.isMarquee ? (
                <div className="trusted-marquee-track">
                  {[...v.trustedStrip.items, ...v.trustedStrip.items].map((it, i) => (
                    <a
                      key={`marq-${i}-${it.label}-${it.src || "x"}`}
                      href={it.href}
                      className="trusted-logo-item reveal"
                      {...(it.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    >
                      <span className="trusted-logo-stack">
                        {it.src ? (
                          <>
                            <img src={it.src} alt={it.label} className="trusted-logo-img" loading="lazy" />
                            {it.showCaption ? <span className="trusted-name">{it.label}</span> : null}
                          </>
                        ) : (
                          <span className="trusted-fallback">{it.label}</span>
                        )}
                      </span>
                    </a>
                  ))}
                </div>
              ) : (
                v.trustedStrip.items.map((it, i) => (
                  <a
                    key={`${it.label}-${i}-${it.src || "text"}`}
                    href={it.href}
                    className="trusted-logo-item reveal"
                    {...(it.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    <span className="trusted-logo-stack">
                      {it.src ? (
                        <>
                          <img src={it.src} alt={it.label} className="trusted-logo-img" loading="lazy" />
                          {it.showCaption ? <span className="trusted-name">{it.label}</span> : null}
                        </>
                      ) : (
                        <span className="trusted-fallback">{it.label}</span>
                      )}
                    </span>
                  </a>
                ))
              )}
            </div>
          </div>
        </section>
      ) : null}

      {v.modelsSectionVisible ? (
        <section id="models">
          <div className="container">
            <div className="section-head reveal">
              <div className="section-tag">{v.modelsTag}</div>
              <h2 className="section-title" dangerouslySetInnerHTML={{ __html: v.modelsTitleHtml }} />
              <p className="section-sub">{v.modelsSub}</p>
            </div>
            {v.modelsShowCategoryFilter && v.modelsCategories.length > 0 ? (
              <div className="models-filter reveal" role="toolbar" aria-label="Portfolio categories">
                <button
                  type="button"
                  className={portfolioCat === "all" ? "is-active" : ""}
                  onClick={() => setPortfolioCat("all")}
                >
                  All
                </button>
                {v.modelsCategories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={portfolioCat === c ? "is-active" : ""}
                    onClick={() => setPortfolioCat(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            ) : null}
            <div
              className={`models-grid models-grid--${v.modelsLayout}`}
              style={
                {
                  ["--models-cols" as string]: String(v.modelsCols),
                  ["--models-cols-md" as string]: String(Math.min(2, Math.max(1, v.modelsCols))),
                } as CSSProperties
              }
            >
              {displayedModelCards.length === 0 ? (
                <p className="models-empty">No items in this category.</p>
              ) : (
                displayedModelCards.map((m) => (
                  <article
                    key={m.name + m.cat + m.img}
                    className={`car-card reveal${m.isFeatured ? " car-card--featured" : ""}`}
                  >
                    <div className="car-img" style={{ backgroundImage: `url('${m.img}')` }} />
                    {m.isFeatured ? <span className="car-featured-pill">Featured</span> : null}
                    <div className="car-price">{m.price}</div>
                    <div className="car-body">
                      <div className="car-cat">{m.cat}</div>
                      <div className="car-name">{m.name}</div>
                      <div className="car-specs">
                        <div className="spec">
                          <b>{m.hp}</b>
                          <span>Power</span>
                        </div>
                        <div className="spec">
                          <b>{m.s}</b>
                          <span>0–100</span>
                        </div>
                        <div className="spec">
                          <b>V12</b>
                          <span>Engine</span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>
      ) : null}

      <section
        id="performance"
        style={{
          backgroundImage: `linear-gradient(90deg,#0A0A0A 0%,rgba(10,10,10,.7) 60%,rgba(10,10,10,.4) 100%), url(${v.perfSectionBgUrl})`,
        }}
      >
        <div className="container">
          <div className="perf-grid">
            <div className="reveal">
              <div className="section-tag">{v.perfTag}</div>
              <h2 className="section-title" dangerouslySetInnerHTML={{ __html: v.perfTitleHtml }} />
              <p className="section-sub">{v.perfSub}</p>
              <div
                className={`stats${v.perfStatsLayout === "compact" ? " stats--compact" : ""}`}
                style={
                  {
                    ["--perf-cols" as string]: String(v.perfStatsCols),
                    ["--perf-cols-md" as string]: String(Math.min(2, Math.max(1, v.perfStatsCols))),
                  } as CSSProperties
                }
              >
                {v.perfStats.map((st, i) => (
                  <div key={`${st.label}-${i}`} className="stat">
                    <div className="num">
                      <span className="counter" data-target={String(st.target)} data-decimals={String(st.decimals)}>
                        0
                      </span>
                      {st.unit ? <span className="unit">{st.unit}</span> : null}
                    </div>
                    <div className="lbl">{st.label}</div>
                    {st.description ? <p className="stat-desc">{st.description}</p> : null}
                  </div>
                ))}
              </div>
            </div>
            <div
              className="perf-img reveal"
              style={{ backgroundImage: `url(${v.perfPanelUrl})` }}
            />
          </div>
        </div>
      </section>

      <section id="gallery">
        <div className="container">
          <div className="section-head reveal">
            <div className="section-tag">{v.galleryTag}</div>
            <h2 className="section-title" dangerouslySetInnerHTML={{ __html: v.galleryTitleHtml }} />
          </div>
          <div className="gallery reveal">
            {v.galleryImages.map((g, i) => (
              <div
                role="button"
                tabIndex={0}
                key={g.src + i}
                className={galleryHotelItemClass(i)}
                onClick={() => setLightbox({ src: g.src, isVideo: Boolean(g.isVideo) })}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightbox({ src: g.src, isVideo: Boolean(g.isVideo) });
                  }
                }}
              >
                {g.isVideo ? (
                  <video src={g.src} muted playsInline loop className="g-item-media" />
                ) : (
                  <img src={g.src} alt={g.alt} loading="lazy" className="g-item-media" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {v.testimonials.visible ? (
        <section id="voices">
          <div className="container">
            <div className="section-head reveal">
              <div className="section-tag">{v.testimonials.tag}</div>
              <h2 className="section-title" dangerouslySetInnerHTML={{ __html: v.testimonials.titleHtml }} />
              <p className="section-sub">{v.testimonials.sub}</p>
            </div>
            <div className="voices-grid">
              {v.testimonials.items.map((t, i) => (
                <blockquote key={i} className="voice-card reveal">
                  <p className="voice-quote">&ldquo;{t.quote}&rdquo;</p>
                  <div className="voice-foot">
                    {t.avatarUrl ? (
                      <img className="voice-avatar" src={t.avatarUrl} alt="" loading="lazy" />
                    ) : (
                      <div className="voice-avatar voice-avatar-fallback" aria-hidden>
                        {t.author.slice(0, 1)}
                      </div>
                    )}
                    <div>
                      <div className="voice-author">{t.author}</div>
                      {t.role ? <div className="voice-role">{t.role}</div> : null}
                      {t.rating > 0 ? (
                        <div className="voice-rating" aria-label={`${t.rating} of 5`}>
                          {"★".repeat(t.rating)}
                          {"☆".repeat(5 - t.rating)}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {v.faq.visible ? (
        <section id="faq">
          <div className="container">
            <div className="section-head reveal">
              <div className="section-tag">{v.faq.tag}</div>
              <h2 className="section-title" dangerouslySetInnerHTML={{ __html: v.faq.titleHtml }} />
            </div>
            <div className="faq-list">
              {v.faq.items.map((item, i) => (
                <details key={i} className="faq-item reveal">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-text reveal">
              <div className="section-tag">{v.aboutTag}</div>
              <h2 className="section-title" dangerouslySetInnerHTML={{ __html: v.aboutTitleHtml }} />
              {v.aboutParas.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {v.aboutFounderName || v.aboutFounderRole ? (
                <div className="about-founder">
                  {v.aboutFounderName ? <div className="about-founder-name">{v.aboutFounderName}</div> : null}
                  {v.aboutFounderRole ? <div className="about-founder-role">{v.aboutFounderRole}</div> : null}
                </div>
              ) : null}
            </div>
            <div
              className="about-img reveal"
              style={{ backgroundImage: `url(${v.aboutPortraitUrl})` }}
            />
          </div>

          <div className="timeline reveal">
            {v.milestones.map((m) => (
              <div key={m.year + m.label} className="tl-item">
                <div className="tl-dot"></div>
                <div className="tl-year">{m.year}</div>
                <div className="tl-label">{m.label}</div>
              </div>
            ))}
          </div>

          {v.teamBlock.visible ? (
            <div className="team-block reveal">
              <div className="section-head team-block__head">
                <div className="section-tag">{v.teamBlock.tag}</div>
                <h2 className="section-title" dangerouslySetInnerHTML={{ __html: v.teamBlock.titleHtml }} />
                {v.teamBlock.intro ? <p className="section-sub">{v.teamBlock.intro}</p> : null}
              </div>
              {v.teamBlock.members.length > 0 ? (
                <div
                  className="team-grid"
                  style={
                    {
                      ["--team-cols" as string]: String(v.teamBlock.cols),
                      ["--team-cols-md" as string]: String(Math.min(2, Math.max(1, v.teamBlock.cols))),
                    } as CSSProperties
                  }
                >
                  {v.teamBlock.members.map((m) => (
                    <div key={m.name + m.role + (m.photoUrl || "nophoto")} className="team-card">
                      {m.photoUrl ? (
                        <img src={m.photoUrl} alt={m.name} className="team-photo" loading="lazy" />
                      ) : (
                        <div className="team-photo team-photo--placeholder" aria-hidden />
                      )}
                      <div className="team-name">{m.name}</div>
                      <div className="team-role">{m.role}</div>
                      {m.bio ? <p className="team-bio">{m.bio}</p> : null}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="values">
            {v.values.map((val) => (
              <div key={val.title} className="value reveal">
                <div className="value-icon">
                  <span>{val.icon}</span>
                </div>
                <h4>{val.title}</h4>
                <p>{val.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {v.ctaStrip.visible ? (
        <section
          id="cta"
          className="cta-strip reveal"
          style={{
            ...(v.ctaStrip.bgColor ? { backgroundColor: v.ctaStrip.bgColor } : {}),
            ...(v.ctaStrip.textColor ? { color: v.ctaStrip.textColor } : {}),
          }}
        >
          <div className="container cta-strip__inner">
            {v.ctaStrip.tag ? <div className="section-tag">{v.ctaStrip.tag}</div> : null}
            <h2 className="section-title" dangerouslySetInnerHTML={{ __html: v.ctaStrip.titleHtml }} />
            {v.ctaStrip.sub ? <p className="section-sub cta-strip__sub">{v.ctaStrip.sub}</p> : null}
            {v.ctaStrip.buttons.length > 0 ? (
              <div className="cta-strip__actions">
                {v.ctaStrip.buttons.map((b) => (
                  <a
                    key={b.label + b.href}
                    href={b.href}
                    className={`btn${b.variant === "ghost" ? " btn-ghost" : " btn-primary"}`}
                    {...(b.openNewTab ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {b.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section id="contact">
        <div className="container">
          <div className="contact-grid">
            <div className="reveal">
              <div className="section-tag">{v.contactTag}</div>
              <h2 className="section-title" dangerouslySetInnerHTML={{ __html: v.contactTitleHtml }} />
              <p className="section-sub">{v.contactSub}</p>
              {v.contactShowForm ? (
                <form className="form" id="bookForm" style={{ marginTop: "var(--s-4)" }}>
                  {v.contactFormFields.length > 0 ? (
                    <>
                      {v.contactFormFields.map((f, idx) => (
                        <CarbonContactFieldInput key={`${f.fieldName}-${idx}`} field={f} modelCards={v.modelCards} />
                      ))}
                      <button type="submit" className="btn btn-primary" style={{ justifyContent: "center" }}>
                        Submit
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="form-row">
                        <div className="field">
                          <label>Full Name</label>
                          <input required type="text" placeholder="John Doe" />
                        </div>
                        <div className="field">
                          <label>Email</label>
                          <input required type="email" placeholder="you@domain.com" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="field">
                          <label>Phone</label>
                          <input required type="tel" placeholder="+1 555 000 0000" />
                        </div>
                        <div className="field">
                          <label>Preferred Date</label>
                          <input required type="date" />
                        </div>
                      </div>
                      <div className="field">
                        <label>Preferred Model</label>
                        <select required defaultValue="">
                          <option value="" disabled>
                            Select a model
                          </option>
                          {v.modelCards.map((m) => (
                            <option key={m.name} value={m.name}>
                              Veyrion {m.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <button type="submit" className="btn btn-primary" style={{ justifyContent: "center" }}>
                        Reserve My Drive →
                      </button>
                    </>
                  )}
                  <div className="form-msg" id="formMsg">
                    {v.contactSuccessMessage}
                  </div>
                </form>
              ) : null}
            </div>
            <div className="contact-img reveal"></div>
          </div>
        </div>
      </section>

      <CarbonLegalSection page={v.legalPrivacyPage} />
      <CarbonLegalSection page={v.legalTermsPage} />
      <CarbonLegalSection page={v.legalRefundPage} />

      {(v.footerMainVisible || v.footerBottomVisible) ? (
        <footer
          style={{
            ...(v.footerBgColor ? { backgroundColor: v.footerBgColor } : {}),
            ...(v.footerTextColor ? { color: v.footerTextColor } : {}),
            ...(v.footerLinkColor
              ? ({ ["--footer-link" as string]: v.footerLinkColor } as CSSProperties)
              : {}),
          }}
        >
          <div className="container">
            {v.footerMainVisible ? (
              <div className="foot-grid">
                <div className="foot">
                  <CarbonSiteLogo
                    href="#home"
                    placement="footer"
                    brandWord={v.brandWord}
                    brandAccent={v.brandAccent}
                    navLogoPrimaryUrl={v.navLogoPrimaryUrl}
                    navLogoDarkUrl={v.navLogoDarkUrl}
                    navLogoAlt={v.navLogoAlt}
                  />
                  <p>{v.footerBlurb}</p>
                  {v.footerShowSocial ? (
                    <div className="socials">
                      {v.footerSocials.map((s) => (
                        <a
                          key={s.ariaLabel + s.href}
                          href={s.href}
                          aria-label={s.ariaLabel}
                          {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                        >
                          {s.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div className="foot">
                  <h5>{v.footerExplore.heading}</h5>
                  <ul>
                    {v.footerExplore.links.map((l) => (
                      <li key={l.label}>
                        <a href={l.href}>{l.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="foot">
                  <h5>{v.footerOwners.heading}</h5>
                  <ul>
                    {v.footerOwners.links.map((l) => (
                      <li key={l.label}>
                        <a href={l.href}>{l.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                {v.footerShowNewsletter ? (
                  <div className="foot">
                    <h5>{v.newsletterTitle}</h5>
                    <p>{v.newsletterSub}</p>
                    <form
                      className="news"
                      onSubmit={(e) => {
                        e.preventDefault();
                        const f = e.currentTarget;
                        (f.querySelector("input") as HTMLInputElement).value = "";
                        (f.querySelector("button") as HTMLButtonElement).textContent = "✓";
                      }}
                    >
                      <input type="email" placeholder="your@email.com" required />
                      <button type="submit">Join</button>
                    </form>
                  </div>
                ) : null}
              </div>
            ) : null}
            {v.footerBottomVisible ? (
              <div className="legal">
                <div>{v.footerCopyright}</div>
                <div>
                  <a href={v.legalPrivacyHref}>{v.legalPrivacy}</a>
                  <a href={v.legalTermsHref}>{v.legalTerms}</a>
                  <a href={v.legalPrivacyHref}>{v.legalCookies}</a>
                  {v.showLegalRefund ? <a href={v.legalRefundHref}>{v.legalRefundLabel}</a> : null}
                </div>
              </div>
            ) : null}
          </div>
        </footer>
      ) : null}

      {lightbox ? (
        <div
          className="lightbox open"
          role="presentation"
          onClick={() => setLightbox(null)}
        >
          <button type="button" className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">
            ×
          </button>
          <div className="lightbox-inner" role="presentation" onClick={(e) => e.stopPropagation()}>
            {lightbox.isVideo ? (
              <video src={lightbox.src} controls className="lightbox-media lightbox-media--video" />
            ) : (
              <img src={lightbox.src} alt="" className="lightbox-media" />
            )}
          </div>
        </div>
      ) : null}

      {v.cookieBar.visible && !cookieDismissed ? (
        <div
          className="cookie-bar"
          style={{ backgroundColor: v.cookieBar.bgColor, color: v.cookieBar.textColor }}
          role="dialog"
          aria-label="Cookie notice"
        >
          <p className="cookie-msg">{v.cookieBar.message}</p>
          <div className="cookie-actions">
            {v.cookieBar.policyHref !== "#" ? (
              <a href={v.cookieBar.policyHref} className="cookie-link">
                {v.cookieBar.policyLabel}
              </a>
            ) : null}
            <button type="button" className="btn btn-ghost cookie-reject" onClick={() => setCookieDismissed(true)}>
              {v.cookieBar.rejectLabel}
            </button>
            <button type="button" className="btn btn-primary cookie-accept" onClick={() => setCookieDismissed(true)}>
              {v.cookieBar.acceptLabel}
            </button>
          </div>
        </div>
      ) : null}

      {v.floatingActions.length > 0 ? (
        <div className="float-actions" aria-label="Quick links">
          {v.floatingActions.map((f, i) => (
            <a
              key={f.label + i}
              href={f.href}
              className="float-btn"
              style={{ backgroundColor: f.bgColor, color: f.iconColor }}
            >
              {f.label}
            </a>
          ))}
        </div>
      ) : null}

      {v.leadPopup.visible && leadOpen ? (
        <div className="lead-popup-backdrop" role="presentation" onClick={() => setLeadOpen(false)}>
          <div
            className="lead-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-popup-title"
            onClick={(e) => e.stopPropagation()}
          >
            {v.leadPopup.imageUrl ? (
              <img className="lead-popup-img" src={v.leadPopup.imageUrl} alt="" />
            ) : null}
            <h3 id="lead-popup-title">{v.leadPopup.title}</h3>
            {v.leadPopup.bodyHtml ? (
              <div className="lead-popup-body" dangerouslySetInnerHTML={{ __html: v.leadPopup.bodyHtml }} />
            ) : null}
            <div className="lead-popup-actions">
              <a href={v.leadPopup.btnHref} className="btn btn-primary" onClick={() => setLeadOpen(false)}>
                {v.leadPopup.btnLabel}
              </a>
              <button type="button" className="btn btn-ghost" onClick={() => setLeadOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Barlow:wght@300;400;500;700&family=Bebas+Neue&display=swap');

:root{
  --bg:#0A0A0A; --bg-2:#111; --surface:#15151a;
  --line:rgba(255,255,255,.08); --text:#ECECEC; --muted:#8A8A8A;
  --accent:#E5000F; --accent-glow:rgba(229,0,15,.45); --gold:#C9A84C;
  --f-display:'Orbitron', sans-serif; --f-alt:'Bebas Neue', sans-serif; --f-body:'Barlow', sans-serif;
  --s-1:.5rem; --s-2:1rem; --s-3:1.5rem; --s-4:2rem; --s-5:3rem; --s-6:5rem; --s-7:8rem;
  --container:1280px; --ease:cubic-bezier(.2,.7,.2,1);
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:var(--f-body);background:var(--bg);color:var(--text);-webkit-font-smoothing:antialiased;overflow-x:hidden;line-height:1.6}
img{max-width:100%;display:block}
a{color:inherit;text-decoration:none}
button{font-family:inherit;cursor:pointer;border:0;background:none;color:inherit}
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:1;opacity:.06;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/></svg>");mix-blend-mode:overlay}
.container{max-width:var(--container);margin:0 auto;padding:0 var(--s-4)}

.top-bar-strip{position:fixed;top:0;left:0;right:0;z-index:55;padding:.4rem 0;font-size:.72rem;letter-spacing:.06em;border-bottom:1px solid var(--line)}
.top-bar-inner{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.75rem 1.25rem}
.top-bar-ann{flex:1;min-width:12rem;opacity:.95}
.top-bar-ann a{text-decoration:underline;text-underline-offset:3px}
.top-bar-meta{display:flex;flex-wrap:wrap;gap:1rem;align-items:center;font-weight:500}
.top-bar-meta a{opacity:.9}
.top-bar-meta a:hover{opacity:1}
.nav{position:fixed;top:0;left:0;right:0;z-index:50;padding:var(--s-3) 0;transition:background .4s var(--ease),padding .4s var(--ease),border-color .4s,top .3s;border-bottom:1px solid transparent}
.nav-with-topbar{top:38px}
.nav.scrolled{padding:var(--s-2) 0}
.nav--themed .nav-links a{color:color-mix(in srgb,var(--nav-fg) 62%,transparent)}
.nav--themed .nav-links a::after{background:var(--accent)}
.nav--themed .nav-links a:hover,.nav--themed .nav-links a.active{color:var(--nav-fg)}
.nav--themed .logo{color:var(--nav-fg)}
.nav--themed .logo span{color:var(--accent)}
.nav--themed .logo-caption{color:color-mix(in srgb,var(--nav-fg) 88%,transparent)}
.nav-inner>.logo.logo--image{align-self:center}
.nav--themed .burger span{background:var(--nav-fg)}
.nav-inner{display:flex;align-items:center;justify-content:space-between;gap:var(--s-3)}
.logo{font-family:var(--f-display);font-weight:900;letter-spacing:.4em;font-size:1.1rem;color:#fff}
.logo span{color:var(--accent)}
.logo--image{display:inline-flex;align-items:center;letter-spacing:normal}
.logo--lockup{display:inline-flex;align-items:center;gap:.55rem;flex-wrap:nowrap;max-width:min(100%,calc(100vw - 8rem))}
.nav .logo.logo--image.logo--lockup{line-height:1}
.logo-caption{font-family:var(--f-body);font-size:.72rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:rgba(236,236,236,.92);line-height:1.15;max-width:min(11rem,28vw);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-flex;align-items:center;align-self:center;padding:.4rem 0;margin:0}
.logo-img{display:block;max-height:38px;width:auto;max-width:min(220px,44vw);object-fit:contain}
.logo--dual .logo-img--dark{display:none}
.nav.scrolled .logo--dual .logo-img--primary{display:none}
.nav.scrolled .logo--dual .logo-img--dark{display:block}
.nav-links{display:flex;align-items:center;gap:var(--s-4);list-style:none;margin:0;padding:0}
.nav-links a{font-family:var(--f-body);font-weight:500;font-size:.78rem;letter-spacing:.25em;text-transform:uppercase;color:var(--muted);position:relative;padding:.4rem 0;transition:color .3s}
.nav-links a::after{content:"";position:absolute;left:0;bottom:0;height:1px;width:0;background:var(--accent);transition:width .35s var(--ease)}
.nav-links a:hover,.nav-links a.active{color:#fff}
.nav-links a.active::after,.nav-links a:hover::after{width:100%}
.burger{display:none;flex-direction:column;gap:5px;padding:.5rem}
.burger span{width:26px;height:2px;background:#fff;transition:.3s}
.burger.open span:nth-child(1){transform:translateY(7px) rotate(45deg)}
.burger.open span:nth-child(2){opacity:0}
.burger.open span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.nav-cta-item{display:flex;align-items:center;list-style:none;margin:0;padding:0}
.nav-cta-item .nav-cta{padding:.62rem 1.15rem;font-size:.62rem;letter-spacing:.18em}
@media(max-width:900px){
  .nav-cta-item{margin-top:var(--s-2);align-self:stretch}
  .nav-cta-item .nav-cta{width:100%;justify-content:center}
}

.btn{display:inline-flex;align-items:center;gap:.6rem;padding:1rem 2rem;font-family:var(--f-body);font-weight:600;letter-spacing:.25em;text-transform:uppercase;font-size:.8rem;border:1px solid var(--line);transition:all .3s var(--ease);position:relative;overflow:hidden}
.btn-primary{background:var(--accent);border-color:var(--accent);color:#fff;box-shadow:0 0 0 0 var(--accent-glow)}
.btn-primary:hover{box-shadow:0 12px 40px var(--accent-glow);transform:translateY(-2px)}
.btn-ghost:hover{border-color:#fff;background:rgba(255,255,255,.04)}
.btn::before{content:"";position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(120deg,transparent,rgba(255,255,255,.18),transparent);transition:left .6s}
.btn:hover::before{left:100%}

.trusted-strip{padding:var(--s-5) 0;border-bottom:1px solid var(--line);background:linear-gradient(180deg,#0b0b0f,#0A0A0A)}
.trusted-strip--grey{background:linear-gradient(180deg,#131318,#0e0e12)}
.trusted-inner{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--s-4)}
.trusted-copy{min-width:12rem;max-width:420px}
.trusted-sub{color:var(--muted);font-size:.95rem;margin-top:.35rem}
.trusted-logos{display:flex;flex-wrap:wrap;gap:var(--s-3);align-items:center;justify-content:flex-end;flex:1;min-width:0}
.trusted-logos--marquee{overflow:hidden;flex:1 1 100%;max-width:100%;justify-content:flex-start;padding-block:.2rem}
.trusted-marquee-track{display:flex;flex-wrap:nowrap;gap:var(--s-3);width:max-content;animation:trustedMarquee var(--trusted-marquee-sec,38s) linear infinite}
.trusted-logos--marquee:hover .trusted-marquee-track{animation-play-state:paused}
@keyframes trustedMarquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
.trusted-logo-item{display:flex;align-items:center;justify-content:center;padding:.5rem .85rem;border:1px solid var(--line);background:rgba(255,255,255,.02);min-height:52px;min-width:72px;transition:border-color .3s,transform .3s;text-decoration:none;color:inherit}
.trusted-logo-item:hover{border-color:var(--accent);transform:translateY(-2px)}
.trusted-strip--grey .trusted-logo-item{background:rgba(255,255,255,.035);border-color:rgba(255,255,255,.08)}
.trusted-logo-stack{display:flex;flex-direction:column;align-items:center;gap:.35rem;max-width:160px}
.trusted-logo-img{max-height:36px;max-width:140px;width:auto;object-fit:contain;filter:none;opacity:.94}
.trusted-strip--grey .trusted-logo-img{filter:grayscale(1);opacity:.72}
.trusted-strip--grey .trusted-logo-item:hover .trusted-logo-img{filter:grayscale(.12);opacity:1}
.trusted-name{font-size:.62rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);text-align:center;line-height:1.25;max-width:140px}
.trusted-fallback{font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);text-align:center;line-height:1.2}

.hero--carousel .hero-content{position:relative;padding-bottom:4.5rem}
.hero-carousel-ui{position:absolute;left:50%;transform:translateX(-50%);bottom:0;display:flex;flex-direction:column;align-items:center;gap:.65rem;width:100%;max-width:28rem}
.hero-car-dots{display:flex;gap:.45rem;flex-wrap:wrap;justify-content:center}
.hero-car-dot{width:10px;height:10px;border-radius:999px;border:1px solid rgba(255,255,255,.4);background:transparent;padding:0;cursor:pointer;transition:background .2s,border-color .2s}
.hero-car-dot.is-active{background:var(--accent);border-color:var(--accent)}
.hero-car-btn{position:absolute;bottom:2.75rem;width:42px;height:42px;border-radius:999px;border:1px solid var(--line);background:rgba(10,10,10,.6);color:#fff;font-size:1.35rem;line-height:1;cursor:pointer;backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center}
.hero-car-btn--prev{left:0}
.hero-car-btn--next{right:0}
@media(max-width:900px){.hero-car-btn{bottom:1.25rem}}
footer a:not(.logo):not(.logo--image){color:var(--footer-link,var(--muted))}
.legal a{color:var(--footer-link,var(--muted))}
.hero{position:relative;min-height:100vh;display:flex;align-items:center;overflow:hidden;background-color:#0A0A0A;background-size:cover,cover;background-repeat:no-repeat;background-position:center center,center center}
.hero::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.25;background-image:repeating-linear-gradient(45deg,#000 0 2px,transparent 2px 4px),repeating-linear-gradient(-45deg,#000 0 2px,transparent 2px 4px);background-size:6px 6px;mix-blend-mode:multiply}
.hero-layout{position:relative;z-index:2;width:100%}
.hero-with-side .hero-layout--with-side{display:flex;align-items:center;justify-content:space-between;gap:var(--s-6);flex-wrap:wrap}
@media(max-width:900px){.hero-with-side .hero-layout--with-side{flex-direction:column!important}}
.hero-layout--media-center{display:flex;flex-direction:column;align-items:center;gap:var(--s-5)}
.hero-side--center{flex:0 1 auto;width:100%;max-width:min(720px,94vw)}
.hero-side--center .hero-side-img{max-height:min(42vh,480px);width:auto;max-width:100%;margin-inline:auto;object-fit:contain}
.hero-content--centered{text-align:center;margin-inline:auto;max-width:880px}
.hero-content--centered .hero-eyebrow{padding-left:0}
.hero-content--centered .hero-eyebrow::before{display:none}
.hero-content--centered .hero-cta{justify-content:center}
.hero-content{position:relative;width:100%;min-width:0}
.hero-side{flex:0 1 min(42vw,480px);max-width:100%;min-width:0}
.hero-side-img{display:block;width:100%;height:auto;border:1px solid var(--line);box-shadow:0 24px 70px rgba(0,0,0,.5)}
.hero-eyebrow{font-family:var(--f-body);letter-spacing:.5em;font-size:.75rem;color:var(--accent);text-transform:uppercase;margin-bottom:var(--s-3);display:inline-block;padding-left:60px;position:relative}
.hero-eyebrow::before{content:"";position:absolute;left:0;top:50%;width:48px;height:1px;background:var(--accent)}
.hero h1{font-family:var(--f-display);font-weight:900;font-size:clamp(2.8rem,8vw,7rem);line-height:.95;letter-spacing:.02em;text-transform:uppercase;color:#fff;margin-bottom:var(--s-4)}
.hero h1 .accent{color:var(--accent);display:block}
.hero p.lede{max-width:520px;color:var(--muted);font-size:1.05rem;margin-bottom:var(--s-5)}
.hero-cta{display:flex;gap:var(--s-2);flex-wrap:wrap}
.scroll-ind{position:absolute;bottom:var(--s-4);left:50%;transform:translateX(-50%);z-index:3;color:var(--muted);font-size:.7rem;letter-spacing:.4em;text-transform:uppercase;display:flex;flex-direction:column;align-items:center;gap:.8rem}
.scroll-ind .line{width:1px;height:60px;background:linear-gradient(180deg,var(--accent),transparent);animation:scrollPulse 2s var(--ease) infinite;transform-origin:top}
@keyframes scrollPulse{0%,100%{transform:scaleY(.3);opacity:.4}50%{transform:scaleY(1);opacity:1}}

section{padding:var(--s-7) 0;position:relative}
.section-head{margin-bottom:var(--s-6);max-width:780px}
.section-tag{font-family:var(--f-body);font-weight:600;letter-spacing:.4em;text-transform:uppercase;font-size:.72rem;color:var(--accent);margin-bottom:var(--s-2)}
.section-title{font-family:var(--f-display);font-weight:800;font-size:clamp(2rem,4.5vw,3.6rem);line-height:1;text-transform:uppercase;letter-spacing:.02em}
.section-title em{color:var(--accent);font-style:normal}
.section-sub{color:var(--muted);margin-top:var(--s-2);font-size:1.05rem;max-width:600px}

.bundle-load-toast{position:fixed;top:100px;right:16px;z-index:400;background:rgba(20,20,22,.95);border:1px solid var(--line);padding:.6rem 1rem;font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;animation:fadeIn .3s ease}
#voices{background:linear-gradient(180deg,#08080A,#0A0A0A)}
.voices-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--s-4)}
.voice-card{margin:0;background:var(--surface);border:1px solid var(--line);padding:var(--s-4);border-left:3px solid var(--accent)}
.voice-quote{font-size:1rem;color:var(--text);line-height:1.55;margin-bottom:var(--s-3)}
.voice-foot{display:flex;gap:var(--s-2);align-items:center}
.voice-avatar{width:48px;height:48px;border-radius:50%;object-fit:cover;border:1px solid var(--line)}
.voice-avatar-fallback{display:flex;align-items:center;justify-content:center;font-family:var(--f-display);font-weight:700;color:var(--accent)}
.voice-author{font-weight:600}
.voice-role{font-size:.8rem;color:var(--muted)}
.voice-rating{color:var(--gold);font-size:.85rem;letter-spacing:.1em;margin-top:.2rem}
#faq{background:#0A0A0A}
.legal-page{padding:var(--s-6) 0;background:#0A0A0A;border-top:1px solid var(--line)}
.legal-page__title{margin-bottom:var(--s-2)}
.legal-page__meta{margin-top:0}
.legal-page__intro{color:var(--muted);margin:var(--s-3) 0 var(--s-4);max-width:52rem}
.legal-article{margin-bottom:var(--s-5);max-width:52rem}
.legal-article__heading{font-size:1.1rem;margin:0 0 var(--s-2)}
.legal-article__body{color:var(--muted);margin:0}
.cta-strip{padding:var(--s-6) 0;border-top:1px solid var(--line);background:linear-gradient(180deg,rgba(229,0,15,.12),transparent)}
.cta-strip__inner{text-align:center;max-width:52rem;margin:0 auto}
.cta-strip__sub{margin-bottom:var(--s-4)}
.cta-strip__actions{display:flex;flex-wrap:wrap;gap:var(--s-2);justify-content:center;margin-top:var(--s-3)}
.faq-list{max-width:800px;display:grid;gap:.5rem}
.faq-item{border:1px solid var(--line);background:rgba(20,20,22,.5)}
.faq-item summary{cursor:pointer;padding:var(--s-3);font-weight:600;list-style:none}
.faq-item summary::-webkit-details-marker{display:none}
.faq-item[open] summary{color:var(--accent)}
.faq-item p{padding:0 var(--s-3) var(--s-3);color:var(--muted)}
.cookie-bar{position:fixed;bottom:0;left:0;right:0;z-index:300;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--s-3);padding:var(--s-3) var(--s-4);border-top:1px solid var(--line)}
.cookie-msg{flex:1;min-width:12rem;font-size:.9rem}
.cookie-actions{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center}
.cookie-link{text-decoration:underline;font-size:.8rem}
.cookie-accept,.cookie-reject{padding:.55rem 1rem;font-size:.7rem}
.float-actions{position:fixed;right:16px;bottom:100px;z-index:280;display:flex;flex-direction:column;gap:.5rem}
.float-btn{padding:.65rem 1rem;border-radius:999px;font-size:.65rem;letter-spacing:.15em;text-transform:uppercase;font-weight:700;border:1px solid rgba(255,255,255,.12);box-shadow:0 8px 24px rgba(0,0,0,.35)}
.lead-popup-backdrop{position:fixed;inset:0;z-index:420;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;padding:var(--s-4);animation:fadeIn .25s ease}
.lead-popup{max-width:480px;width:100%;background:var(--surface);border:1px solid var(--line);padding:var(--s-4)}
.lead-popup-img{width:100%;max-height:200px;object-fit:cover;margin-bottom:var(--s-3);border:1px solid var(--line)}
.lead-popup h3{font-family:var(--f-display);margin-bottom:var(--s-2)}
.lead-popup-body{color:var(--muted);font-size:.95rem;line-height:1.5;margin-bottom:var(--s-3)}
.lead-popup-actions{display:flex;flex-wrap:wrap;gap:var(--s-2)}

#models{background:linear-gradient(180deg,#0A0A0A,#08080A)}
.models-filter{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin:var(--s-4) 0 var(--s-3)}
.models-filter button{padding:.45rem .95rem;border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--muted);font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:border-color .25s,color .25s,background .25s}
.models-filter button:hover{border-color:var(--accent);color:#fff}
.models-filter button.is-active{border-color:var(--accent);color:#fff;background:rgba(229,0,15,.12)}
.models-empty{grid-column:1/-1;text-align:center;color:var(--muted);padding:var(--s-5) var(--s-3);font-size:.95rem}
.models-grid--list .models-empty{width:100%}
.models-grid{display:grid;grid-template-columns:repeat(var(--models-cols,3),1fr);gap:var(--s-3)}
.models-grid--masonry{display:block;column-count:var(--models-cols,3);column-gap:var(--s-3)}
.models-grid--masonry .car-card{break-inside:avoid;margin-bottom:var(--s-3)}
.models-grid--list{display:flex;flex-direction:column;gap:var(--s-3)}
.models-grid--list .car-card{display:flex;flex-direction:row;align-items:stretch;overflow:hidden}
.models-grid--list .car-img{width:min(42%,280px);min-height:200px;aspect-ratio:auto;flex-shrink:0}
.models-grid--list .car-body{flex:1;display:flex;flex-direction:column;justify-content:center}
.models-grid--list .car-specs{max-height:none;opacity:1;padding-top:1rem}
.car-card--featured{border-color:color-mix(in srgb,var(--accent) 55%,var(--line));box-shadow:0 0 0 1px color-mix(in srgb,var(--accent) 35%,transparent)}
.car-featured-pill{position:absolute;top:var(--s-3);left:var(--s-3);z-index:2;padding:.25rem .55rem;font-size:.58rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;background:rgba(229,0,15,.92);color:#fff;border:1px solid rgba(255,255,255,.2)}
.car-card{background:var(--surface);border:1px solid var(--line);overflow:hidden;position:relative;transition:transform .5s var(--ease),box-shadow .5s var(--ease),border-color .5s}
.car-card:hover{transform:translateY(-10px);border-color:var(--accent);box-shadow:0 30px 60px -20px var(--accent-glow)}
.car-img{aspect-ratio:16/10;background-size:cover;background-position:center;transition:transform 1s var(--ease)}
.car-card:hover .car-img{transform:scale(1.08)}
.car-body{padding:var(--s-3);position:relative}
.car-cat{font-size:.7rem;letter-spacing:.3em;color:var(--accent);text-transform:uppercase}
.car-name{font-family:var(--f-display);font-weight:700;font-size:1.4rem;margin:.4rem 0 1rem;letter-spacing:.04em}
.car-specs{display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem;padding-top:1rem;border-top:1px solid var(--line);max-height:0;opacity:0;overflow:hidden;transition:max-height .5s var(--ease),opacity .4s,padding .4s}
.car-card:hover .car-specs{max-height:200px;opacity:1;padding-top:1rem}
.spec b{display:block;font-family:var(--f-display);color:#fff;font-size:1rem}
.spec span{font-size:.7rem;color:var(--muted);letter-spacing:.15em;text-transform:uppercase}
.car-price{position:absolute;top:var(--s-3);right:var(--s-3);background:rgba(0,0,0,.6);backdrop-filter:blur(8px);padding:.4rem .8rem;font-family:var(--f-display);font-size:.85rem;border:1px solid var(--line)}

#performance{background-size:cover;background-position:right center}
.perf-grid{display:grid;grid-template-columns:1.1fr 1fr;gap:var(--s-6);align-items:center}
.stats{display:grid;grid-template-columns:repeat(var(--perf-cols, 2),1fr);gap:var(--s-3);margin-top:var(--s-5)}
.stats--compact{gap:var(--s-2);margin-top:var(--s-3)}
.stats--compact .stat{padding:var(--s-2)}
.stats--compact .stat .num{font-size:2.25rem}
.stats--compact .stat .lbl{margin-top:.35rem;font-size:.65rem;letter-spacing:.22em}
.stats--compact .stat .stat-desc{margin-top:.25rem;font-size:.72rem}
.stat{padding:var(--s-3);background:rgba(20,20,22,.6);border:1px solid var(--line);border-left:3px solid var(--accent);backdrop-filter:blur(8px)}
.stat .num{font-family:var(--f-display);font-weight:900;font-size:3rem;line-height:1;color:#fff}
.stat .unit{color:var(--accent);font-family:var(--f-display);font-size:1rem;margin-left:.3rem}
.stat .lbl{margin-top:.5rem;font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;color:var(--muted)}
.stat-desc{margin:.35rem 0 0;font-size:.82rem;line-height:1.35;color:var(--muted);font-family:var(--f-body);letter-spacing:.02em;text-transform:none;font-weight:400}
.perf-img{aspect-ratio:4/3;background-size:cover;background-position:center;border:1px solid var(--line);position:relative}
.perf-img::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent,rgba(10,10,10,.6))}

.gallery{
  column-count:4;
  column-gap:var(--s-3);
}
.gallery .g-item{
  display:block;
  width:100%;
  margin-bottom:var(--s-3);
  break-inside:avoid;
  border-radius:12px;
  overflow:hidden;
  cursor:pointer;
  position:relative;
  background:#111;
  height:260px;
}
.gallery .g-item--tall{height:420px}
.gallery .g-item-media{
  width:100%;
  height:100%;
  object-fit:cover;
  display:block;
  transition:transform .8s var(--ease),filter .5s var(--ease);
  filter:grayscale(.2);
}
.gallery .g-item:hover .g-item-media{transform:scale(1.08);filter:none}
.gallery .g-item::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,rgba(10,10,10,.7));opacity:0;transition:opacity .4s;pointer-events:none}
.gallery .g-item:hover::after{opacity:1}

@media (max-width:1280px){
  .gallery{column-count:3}
}

.lightbox{position:fixed;inset:0;background:rgba(0,0,0,.95);z-index:100;display:none;align-items:center;justify-content:center;padding:var(--s-4)}
.lightbox.open{display:flex;animation:fadeIn .3s ease}
.lightbox-inner{max-width:min(96vw,1200px);max-height:92vh;display:flex;align-items:center;justify-content:center}
.lightbox-media{max-width:90vw;max-height:90vh;border:1px solid var(--line);object-fit:contain}
.lightbox-media--video{background:#000;width:min(96vw,1100px)}
.lightbox-close{
  position:absolute;top:var(--s-4);right:var(--s-4);
  font-size:2rem;color:#fff;cursor:pointer;
  background:none;border:0;line-height:1;padding:.25rem .4rem;font-family:inherit
}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}

#about{background:#08080A}
.about-founder{margin-top:var(--s-4);padding-top:var(--s-4);border-top:1px solid var(--line)}
.about-founder-name{font-family:var(--f-display);font-weight:700;font-size:1.25rem}
.about-founder-role{margin-top:.35rem;font-size:.72rem;color:var(--accent);letter-spacing:.2em;text-transform:uppercase}
.team-block{margin-top:var(--s-6);padding-top:var(--s-6);border-top:1px solid var(--line)}
.team-block__head{margin-bottom:var(--s-4)}
.team-grid{display:grid;grid-template-columns:repeat(var(--team-cols,3),1fr);gap:var(--s-3)}
.team-card{border:1px solid var(--line);background:rgba(255,255,255,.02);padding:var(--s-3);text-align:center}
.team-photo{width:100%;aspect-ratio:1;object-fit:cover;border:1px solid var(--line);margin-bottom:var(--s-2)}
.team-photo--placeholder{background:linear-gradient(135deg,#1a1a1e,#121214)}
.team-name{font-family:var(--f-display);font-weight:700;font-size:1.05rem}
.team-role{font-size:.68rem;color:var(--accent);letter-spacing:.18em;text-transform:uppercase;margin-top:.25rem}
.team-bio{font-size:.82rem;color:var(--muted);margin-top:var(--s-2);line-height:1.45;text-align:left}
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-6);align-items:center;margin-bottom:var(--s-6)}
.about-text p{color:var(--muted);margin-top:var(--s-3);font-size:1.05rem}
.about-img{aspect-ratio:4/5;background:url('https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=80') center/cover;border:1px solid var(--line);position:relative}
.about-img::before{content:"";position:absolute;inset:-12px -12px 12px 12px;border:1px solid var(--accent);z-index:-1}

.timeline{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--s-3);margin:var(--s-6) 0;position:relative}
.timeline::before{content:"";position:absolute;top:18px;left:5%;right:5%;height:1px;background:var(--line)}
.tl-item{text-align:center;position:relative}
.tl-dot{width:14px;height:14px;border-radius:50%;background:var(--accent);margin:0 auto var(--s-2);box-shadow:0 0 0 4px rgba(229,0,15,.15);position:relative;z-index:2}
.tl-year{font-family:var(--f-display);font-weight:800;font-size:1.4rem;color:#fff}
.tl-label{font-size:.85rem;color:var(--muted);margin-top:.3rem}

.values{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--s-3);margin-top:var(--s-5)}
.value{padding:var(--s-4);border:1px solid var(--line);background:var(--surface);text-align:center;transition:.4s var(--ease)}
.value:hover{border-color:var(--accent);transform:translateY(-6px)}
.value-icon{width:54px;height:54px;border:1px solid var(--accent);display:flex;align-items:center;justify-content:center;margin:0 auto var(--s-2);color:var(--accent);font-family:var(--f-display);font-weight:700;transform:rotate(45deg)}
.value-icon span{transform:rotate(-45deg)}
.value h4{font-family:var(--f-display);letter-spacing:.1em;text-transform:uppercase;font-size:1rem;margin-bottom:.4rem}
.value p{color:var(--muted);font-size:.9rem}

#contact{background:linear-gradient(180deg,#0A0A0A,#050505)}
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-6);align-items:center}
.form{display:grid;gap:var(--s-3)}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-3)}
.field label{display:block;font-size:.7rem;letter-spacing:.3em;text-transform:uppercase;color:var(--muted);margin-bottom:.5rem}
.field input,.field select{width:100%;padding:1rem;background:transparent;border:1px solid var(--line);color:#fff;font-family:var(--f-body);font-size:1rem;transition:border-color .3s}
.field input:focus,.field select:focus{outline:none;border-color:var(--accent)}
.field select option{background:#111}
.contact-img{aspect-ratio:4/5;background:linear-gradient(180deg,transparent,rgba(10,10,10,.6)),url('https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=80') center/cover;border:1px solid var(--line)}
.form-msg{color:var(--accent);font-family:var(--f-display);letter-spacing:.2em;text-transform:uppercase;font-size:.9rem;opacity:0;transition:.4s}
.form-msg.show{opacity:1}

footer{background:#050505;border-top:1px solid var(--line);padding:var(--s-6) 0 var(--s-3)}
.foot-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.4fr;gap:var(--s-4);margin-bottom:var(--s-5)}
.foot h5{font-family:var(--f-display);font-size:.9rem;letter-spacing:.2em;text-transform:uppercase;margin-bottom:var(--s-3);color:#fff}
.foot ul{list-style:none;display:grid;gap:.7rem}
.foot a{color:var(--muted);font-size:.9rem;transition:color .3s}
.foot a:hover{color:var(--accent)}
.foot p{color:var(--muted);font-size:.9rem;margin-top:var(--s-2)}
.news{display:flex;border:1px solid var(--line);margin-top:var(--s-2)}
.news input{flex:1;padding:.8rem 1rem;background:transparent;border:0;color:#fff;font-family:inherit}
.news input:focus{outline:none}
.news button{padding:0 1.2rem;background:var(--accent);color:#fff;letter-spacing:.2em;font-size:.7rem;text-transform:uppercase;font-weight:700;cursor:pointer}
.socials{display:flex;gap:.6rem;margin-top:var(--s-2)}
.socials a{width:38px;height:38px;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:.8rem;transition:.3s}
.socials a:hover{border-color:var(--accent);color:var(--accent)}
.legal{border-top:1px solid var(--line);padding-top:var(--s-3);display:flex;justify-content:space-between;font-size:.78rem;color:var(--muted);flex-wrap:wrap;gap:var(--s-2)}
.legal a{margin-left:var(--s-3)}

.reveal{opacity:0;transform:translateY(40px);transition:opacity .9s var(--ease),transform .9s var(--ease)}
.reveal.in{opacity:1;transform:none}

@media (max-width:980px){
  .nav-links{position:fixed;top:0;right:-100%;width:75%;max-width:340px;height:100vh;background:rgba(10,10,10,.97);backdrop-filter:blur(16px);flex-direction:column;justify-content:center;align-items:flex-start;padding:var(--s-6);gap:var(--s-3);transition:right .4s var(--ease);border-left:1px solid var(--line)}
  .nav-links.open{right:0}
  .nav-links a{font-size:1rem}
  .burger{display:flex;z-index:60}
  .models-grid.models-grid--grid{grid-template-columns:repeat(var(--models-cols-md,2),1fr)}
  .models-grid--masonry{column-count:var(--models-cols-md,2)}
  .team-grid{grid-template-columns:repeat(var(--team-cols-md,2),1fr)}
  .perf-grid,.about-grid,.contact-grid{grid-template-columns:1fr;gap:var(--s-5)}
  .stats{grid-template-columns:repeat(var(--perf-cols-md, 2),1fr)}
  .gallery{column-count:2}
  .timeline{grid-template-columns:repeat(2,1fr);gap:var(--s-4)}
  .timeline::before{display:none}
  .values{grid-template-columns:repeat(2,1fr)}
  .foot-grid{grid-template-columns:1fr 1fr}
  .voices-grid{grid-template-columns:1fr}
  section{padding:var(--s-6) 0}
}
@media (max-width:560px){
  .models-grid.models-grid--grid{grid-template-columns:1fr}
  .models-grid--masonry{column-count:1}
  .gallery{column-count:1}
  .models-grid--list .car-card{flex-direction:column}
  .models-grid--list .car-img{width:100%;min-height:200px}
  .team-grid{grid-template-columns:1fr}
  .stats{grid-template-columns:1fr}
  .stat .num{font-size:2.4rem}
  .legal{flex-direction:column;align-items:flex-start}
  .legal a{margin-left:0;margin-right:var(--s-2)}
}
`;
