import { documentPublicUrl } from "@/lib/api";
import type { CarbonTemplateInput } from "@/lib/admin-preview-snapshot";

/** API / snapshot may send a single object or null instead of an array — avoid `.filter` throws. */
function asRecordArray(v: unknown): Record<string, unknown>[] {
  return Array.isArray(v) ? (v as Record<string, unknown>[]) : [];
}

const FALLBACK_HERO_BG =
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=80";

export type CarbonNavLink = { label: string; href: string; highlighted: boolean };

/** Header chrome from Website Admin (g1.header): colours, sticky, transparent. */
export type CarbonNavChrome = {
  isSticky: boolean;
  isTransparent: boolean;
  bgColor: string;
  textColor: string;
  stickyBgColor: string;
};

export type CarbonModelCard = {
  cat: string;
  name: string;
  hp: string;
  s: string;
  price: string;
  img: string;
  /** Website Admin portfolio item “Featured”. */
  isFeatured: boolean;
};

export type CarbonStat = {
  target: number;
  decimals: number;
  unit: string;
  label: string;
  /** Website Admin “Short note” under the caption. */
  description: string;
};

export type CarbonTopBarStrip = {
  visible: boolean;
  announcement: string;
  announcementUrl: string;
  email: string;
  phone: string;
  showEmail: boolean;
  showPhone: boolean;
  showSocial: boolean;
  bgColor: string;
  textColor: string;
};

export type CarbonTrustedStrip = {
  visible: boolean;
  title: string;
  subtitle: string;
  /** Website Admin “Scrolling strip” (isMarquee). */
  isMarquee: boolean;
  /** Seconds for one full marquee loop (from marqueeSpeed, clamped). */
  marqueeDurationSec: number;
  /** Website Admin “Soft grey look” (isGrayscale). */
  isGrayscale: boolean;
  items: { src: string | null; label: string; href: string; showCaption: boolean }[];
};

export type CarbonTestimonialItem = {
  quote: string;
  author: string;
  role: string;
  avatarUrl: string | null;
  rating: number;
};

export type CarbonTestimonialsBlock = {
  visible: boolean;
  tag: string;
  titleHtml: string;
  sub: string;
  items: CarbonTestimonialItem[];
};

export type CarbonFaqItem = { question: string; answer: string };

export type CarbonFaqBlock = {
  visible: boolean;
  tag: string;
  titleHtml: string;
  items: CarbonFaqItem[];
};

/** In-page legal content (privacy / terms / refund); `sectionId` matches `navHref(slug)` hash target. */
export type CarbonLegalPageBlock = {
  sectionId: string;
  href: string;
  visible: boolean;
  pageTitle: string;
  intro: string;
  lastUpdated: string;
  sections: { heading: string; body: string }[];
};

export type CarbonCookieBar = {
  visible: boolean;
  message: string;
  acceptLabel: string;
  rejectLabel: string;
  policyLabel: string;
  policyHref: string;
  bgColor: string;
  textColor: string;
};

export type CarbonFloatingAction = {
  label: string;
  href: string;
  bgColor: string;
  iconColor: string;
};

export type CarbonLeadPopup = {
  visible: boolean;
  title: string;
  bodyHtml: string;
  btnLabel: string;
  btnHref: string;
  triggerDelayMs: number;
  imageUrl: string | null;
};

export type CarbonPageMeta = {
  documentTitle: string;
  metaDescription: string;
  ogImageUrl: string | null;
};

export type CarbonSocialLink = {
  label: string;
  href: string;
  ariaLabel: string;
};

export type CarbonLandingView = {
  revision: string;
  isLoading: boolean;
  websiteId: number | null;
  topBarStrip: CarbonTopBarStrip;
  trustedStrip: CarbonTrustedStrip;
  brandWord: string;
  brandAccent: string;
  /** Public URL for primary header logo (Website Admin upload / document). */
  navLogoPrimaryUrl: string | null;
  /** Optional logo for dark surfaces (e.g. sticky nav); when set with primary, nav swaps on scroll. */
  navLogoDarkUrl: string | null;
  navLogoAlt: string;
  navChrome: CarbonNavChrome;
  navLinks: CarbonNavLink[];
  /** Website Admin header row CTA (Show CTA button). */
  headerCta: { visible: boolean; label: string; href: string; openNewTab: boolean };
  pageMeta: CarbonPageMeta;
  heroEyebrow: string;
  heroTitleLines: [string, string];
  heroLede: string;
  heroBgKind: HeroBgKind;
  heroBackgroundColor: string;
  heroBackgroundImage: string;
  heroBackgroundSize: string;
  heroBackgroundPosition: string;
  /** Parallax only applies when the hero uses a photo layer. */
  heroUsesImageParallax: boolean;
  /** When side media is centred, centre the headline block to match. */
  heroCopyCentered: boolean;
  heroCtaPrimary: { label: string; href: string };
  heroCtaSecondary: { label: string; href: string };
  /** Optional hero side media (Website Admin hero feature image). */
  heroMediaUrl: string | null;
  heroMediaPosition: "left" | "right" | "center";
  /** Homepage hero carousel: each slide’s copy + background (empty = use flat hero fields only). */
  heroSlides: CarbonHeroSlideVisual[];
  heroCarouselAutoplay: boolean;
  heroCarouselIntervalMs: number;
  heroCarouselShowDots: boolean;
  heroCarouselShowArrows: boolean;
  heroCarouselLoop: boolean;
  modelsTag: string;
  modelsTitleHtml: string;
  modelsSub: string;
  /** Website Admin portfolio block “Section visible”. */
  modelsSectionVisible: boolean;
  /** Website Admin portfolio layout: grid | masonry | list. */
  modelsLayout: "grid" | "masonry" | "list";
  /** Website Admin portfolio columns (1–6). */
  modelsCols: number;
  /** Website Admin “Category filter”. */
  modelsShowCategoryFilter: boolean;
  /** Distinct categories from visible portfolio items (for filter chips). */
  modelsCategories: string[];
  modelCards: CarbonModelCard[];
  perfTag: string;
  perfTitleHtml: string;
  perfSub: string;
  /** Website Admin Key numbers → Columns on large screens (1–6). */
  perfStatsCols: number;
  /** Website Admin layout: Standard vs Compact. */
  perfStatsLayout: "default" | "compact";
  perfStats: CarbonStat[];
  aboutPortraitUrl: string;
  perfPanelUrl: string;
  /** Full-bleed background for the performance section (partner art or default). */
  perfSectionBgUrl: string;
  galleryTag: string;
  galleryTitleHtml: string;
  galleryImages: { src: string; alt: string; isVideo?: boolean }[];
  aboutTag: string;
  aboutTitleHtml: string;
  aboutParas: string[];
  /** Website Admin About → Founder name. */
  aboutFounderName: string;
  /** Website Admin About → Founder role. */
  aboutFounderRole: string;
  milestones: { year: string; label: string }[];
  /** Website Admin Team section + members. */
  teamBlock: {
    visible: boolean;
    titleHtml: string;
    tag: string;
    intro: string;
    cols: number;
    members: { name: string; role: string; bio: string; photoUrl: string | null }[];
  };
  values: { icon: string; title: string; body: string }[];
  contactTag: string;
  contactTitleHtml: string;
  contactSub: string;
  /** When false, hide the booking form (contact section copy still shows). */
  contactShowForm: boolean;
  /** Shown after demo form submit; from Website Admin contact success message. */
  contactSuccessMessage: string;
  /** Website Admin contact form field builder (empty → Carbon uses its default fields). */
  contactFormFields: {
    label: string;
    fieldName: string;
    fieldType: string;
    placeholder: string;
    required: boolean;
    options: string;
  }[];
  /** Website Admin Contact & CTA → CTA strip (mid-page). */
  ctaStrip: {
    visible: boolean;
    navLabel: string;
    tag: string;
    titleHtml: string;
    sub: string;
    bgColor: string;
    textColor: string;
    buttons: { label: string; href: string; openNewTab: boolean; variant: "primary" | "ghost" }[];
  };
  /** Website Admin footer block “Section visible”. */
  footerMainVisible: boolean;
  /** Website Admin footer bottom strip “Section visible”. */
  footerBottomVisible: boolean;
  footerBgColor: string;
  footerTextColor: string;
  footerLinkColor: string;
  footerShowSocial: boolean;
  footerShowNewsletter: boolean;
  footerBlurb: string;
  footerCopyright: string;
  footerExplore: { heading: string; links: { label: string; href: string }[] };
  footerOwners: { heading: string; links: { label: string; href: string }[] };
  newsletterTitle: string;
  newsletterSub: string;
  legalPrivacy: string;
  legalTerms: string;
  legalCookies: string;
  legalPrivacyHref: string;
  legalTermsHref: string;
  legalRefundHref: string;
  legalRefundLabel: string;
  showLegalRefund: boolean;
  testimonials: CarbonTestimonialsBlock;
  faq: CarbonFaqBlock;
  legalPrivacyPage: CarbonLegalPageBlock;
  legalTermsPage: CarbonLegalPageBlock;
  legalRefundPage: CarbonLegalPageBlock;
  cookieBar: CarbonCookieBar;
  floatingActions: CarbonFloatingAction[];
  leadPopup: CarbonLeadPopup;
  footerSocials: CarbonSocialLink[];
};

function docUrl(id: unknown): string | null {
  const n = Number(id);
  return documentPublicUrl(Number.isFinite(n) && n > 0 ? n : null);
}

function galleryItemDocId(it: Record<string, unknown>): unknown {
  for (const k of ["mediaDocId", "media_doc_id", "imageDocId", "image_doc_id"]) {
    const v = it[k];
    const n = Number(v);
    if (Number.isFinite(n) && n > 0) {
      return v;
    }
  }
  return null;
}

function galleryItemMediaSrc(it: Record<string, unknown>): string | null {
  const preview = String(it["_previewImageUrl"] ?? it["_preview_image_url"] ?? "").trim();
  if (preview.length > 0) {
    return preview;
  }
  return docUrl(galleryItemDocId(it));
}

function overlayIsActiveOn(raw: unknown, whenMissing: boolean): boolean {
  if (raw === undefined || raw === null || raw === "") {
    return whenMissing;
  }
  if (raw === 1 || raw === true) {
    return true;
  }
  if (typeof raw === "string") {
    const t = raw.trim().toLowerCase();
    if (t === "1" || t === "true" || t === "yes" || t === "on") {
      return true;
    }
  }
  const n = Number(raw);
  return Number.isFinite(n) && n === 1;
}

function platformShortLabel(platform: string): string {
  const p = (platform || "").toLowerCase();
  if (p.includes("instagram")) return "Instagram";
  if (p.includes("twitter") || p === "x") return "X";
  if (p.includes("youtube")) return "YouTube";
  if (p.includes("linkedin")) return "LinkedIn";
  if (p.includes("facebook")) return "Facebook";
  if (p.includes("tiktok")) return "TikTok";
  const t = (platform || "").trim();
  return t.length > 0 ? t.slice(0, 14) : "Social";
}

function externalHref(url: string): string {
  const u = (url || "").trim();
  if (!u) return "#";
  if (u.startsWith("http://") || u.startsWith("https://")) return u;
  if (u.startsWith("/")) return u;
  return `https://${u}`;
}

function navHref(url: string | undefined | null): string {
  const u = (url || "").trim();
  if (!u) return "#home";
  if (u.startsWith("#")) return u;
  if (u === "/" || u === "/home") return "#home";
  const m = u.match(/^\/([^#?]+)/);
  if (m) return `#${m[1].split("/").pop() || "home"}`;
  return u;
}

function mapLegalPageBlock(
  meta: Record<string, unknown>,
  sectionsRaw: unknown,
  fallbackSlug: string,
  fallbackTitle: string
): CarbonLegalPageBlock {
  const slug = String(meta["slug"] || fallbackSlug).trim() || fallbackSlug;
  const path = slug.startsWith("/") ? slug : `/${slug}`;
  const href = navHref(path);
  const sectionId = href.startsWith("#") ? href.slice(1) : "privacy";
  const sections = asRecordArray(sectionsRaw)
    .filter((s) => Number(s["isActive"]) !== 0)
    .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
    .map((s) => ({
      heading: String(s["heading"] || "").trim(),
      body: String(s["content"] || "").trim(),
    }))
    .filter((s) => s.heading.length > 0 || s.body.length > 0);
  const lastUp = String(meta["lastUpdated"] ?? meta["last_updated"] ?? "").trim();
  const eff = String(meta["effectiveDate"] ?? meta["effective_date"] ?? "").trim();
  const lastUpdated = [lastUp, eff].filter(Boolean).join(lastUp && eff ? " · " : "");
  return {
    sectionId,
    href,
    visible: Number(meta["isActive"] ?? meta["is_active"] ?? 1) !== 0,
    pageTitle: String(meta["pageTitle"] ?? meta["page_title"] ?? fallbackTitle).trim() || fallbackTitle,
    intro: String(meta["intro"] || "").trim(),
    lastUpdated,
    sections,
  };
}

/** Header CTA link: keep absolute URLs; map site paths to in-page hashes. */
function headerCtaHref(raw: string, fallbackHash: string): string {
  const t = raw.trim();
  if (!t) return fallbackHash;
  if (t.startsWith("http://") || t.startsWith("https://")) return t;
  return navHref(t);
}

/** 0/1 / boolean / string → boolean; empty → `defaultVal`. */
function parseHeaderBool01(raw: unknown, defaultVal: boolean): boolean {
  if (raw === undefined || raw === null || raw === "") return defaultVal;
  if (typeof raw === "boolean") return raw;
  const n = Number(raw);
  if (Number.isFinite(n)) return n !== 0;
  const s = String(raw).toLowerCase();
  if (s === "true" || s === "yes" || s === "on") return true;
  if (s === "false" || s === "no" || s === "off") return false;
  return defaultVal;
}

export type HeroBgKind = "image" | "color" | "gradient";

function clamp01(n: number): number {
  if (!Number.isFinite(n)) return 0.45;
  return Math.min(1, Math.max(0, n));
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace("#", "").trim();
  if (h.length === 3) {
    return {
      r: parseInt(h[0] + h[0], 16),
      g: parseInt(h[1] + h[1], 16),
      b: parseInt(h[2] + h[2], 16),
    };
  }
  if (h.length === 6) {
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) {
      return { r, g, b };
    }
  }
  return { r: 15, g: 23, b: 42 };
}

function hexToRgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r},${g},${b},${clamp01(alpha)})`;
}

function normalizeHeroBgKind(raw: unknown): HeroBgKind {
  const t = String(raw || "image").toLowerCase();
  if (t === "color" || t === "solid") return "color";
  if (t === "gradient") return "gradient";
  return "image";
}

/** Photo URL for hero when bgType is `image` (ignores image docs when admin chose solid colour / blend). */
function pickHeroImageLayerUrl(hero: Record<string, unknown> | null, slides: unknown[] | null): string {
  const h = hero || {};
  const previewHero = String(h["_previewBgUrl"] || "").trim();
  if (previewHero) return previewHero;
  const fromHero = docUrl(h["bgImageDocId"]);
  if (fromHero) return fromHero;
  const slide0 = (slides && slides[0]) as Record<string, unknown> | undefined;
  if (slide0) {
    const pv = String(slide0["_previewBgUrl"] || "").trim();
    if (pv) return pv;
    const u = docUrl(slide0["bgImageDocId"]) || docUrl(slide0["mediaDocId"]);
    if (u) return u;
  }
  return FALLBACK_HERO_BG;
}

function slideHasOwnImage(slide: Record<string, unknown>): boolean {
  if (String(slide["_previewBgUrl"] || "").trim()) return true;
  return Boolean(docUrl(slide["bgImageDocId"]) || docUrl(slide["mediaDocId"]));
}

function pickSlideImageUrl(slide: Record<string, unknown>): string {
  const pv = String(slide["_previewBgUrl"] || "").trim();
  if (pv) return pv;
  return docUrl(slide["bgImageDocId"]) || docUrl(slide["mediaDocId"]) || FALLBACK_HERO_BG;
}

/** Background layers for one hero / slide frame. */
export type CarbonHeroLayerPack = {
  heroBackgroundColor: string;
  heroBackgroundImage: string;
  heroBackgroundSize: string;
  heroBackgroundPosition: string;
  heroUsesImageParallax: boolean;
};

function packHeroLayersFromImage(imgUrl: string, overlayColor: string, overlayOpacity: number): CarbonHeroLayerPack {
  return {
    heroBackgroundColor: "#0A0A0A",
    heroBackgroundImage: `linear-gradient(180deg, ${hexToRgba(overlayColor, overlayOpacity * 0.4)} 0%, ${hexToRgba(overlayColor, overlayOpacity * 0.88)} 70%, #0A0A0A 100%), url(${imgUrl})`,
    heroBackgroundSize: "cover, cover",
    heroBackgroundPosition: "center center, center center",
    heroUsesImageParallax: true,
  };
}

function packHeroLayersFromHero(hero: Record<string, unknown>, slidesFallback: unknown[] | null): CarbonHeroLayerPack {
  const heroBgKind = normalizeHeroBgKind(hero["bgType"] ?? hero["bg_type"]);
  const heroBgColor = String(hero["bgColor"] || "#0f172a").trim() || "#0f172a";
  const heroOverlayColor = String(hero["overlayColor"] || "#020617").trim() || "#020617";
  const heroOverlayOpacity = clamp01(Number(hero["overlayOpacity"] ?? 0.45));
  if (heroBgKind === "image") {
    const imgUrl = pickHeroImageLayerUrl(hero, slidesFallback);
    return packHeroLayersFromImage(imgUrl, heroOverlayColor, heroOverlayOpacity);
  }
  if (heroBgKind === "color") {
    return {
      heroBackgroundColor: heroBgColor,
      heroBackgroundImage: `linear-gradient(180deg, ${hexToRgba(heroOverlayColor, heroOverlayOpacity * 0.72)} 0%, ${hexToRgba(heroOverlayColor, heroOverlayOpacity * 0.22)} 55%, transparent 92%)`,
      heroBackgroundSize: "100% 100%",
      heroBackgroundPosition: "center center",
      heroUsesImageParallax: false,
    };
  }
  return {
    heroBackgroundColor: heroBgColor,
    heroBackgroundImage: `linear-gradient(135deg, ${heroBgColor} 0%, ${heroOverlayColor} 100%)`,
    heroBackgroundSize: "100% 100%",
    heroBackgroundPosition: "center center",
    heroUsesImageParallax: false,
  };
}

function packHeroLayersFromSlide(
  slide: Record<string, unknown>,
  hero: Record<string, unknown>,
  heroFallbackLayers: CarbonHeroLayerPack
): CarbonHeroLayerPack {
  const slideBg = String(slide["bgColor"] || "").trim();
  const overlayColor = String(slide["overlayColor"] || hero["overlayColor"] || "#020617").trim();
  const overlayOpacity = clamp01(Number(slide["overlayOpacity"] ?? hero["overlayOpacity"] ?? 0.45));
  if (slideHasOwnImage(slide)) {
    return packHeroLayersFromImage(pickSlideImageUrl(slide), overlayColor, overlayOpacity);
  }
  if (slideBg) {
    return {
      heroBackgroundColor: slideBg,
      heroBackgroundImage: `linear-gradient(180deg, ${hexToRgba(overlayColor, overlayOpacity * 0.72)} 0%, ${hexToRgba(overlayColor, overlayOpacity * 0.22)} 55%, transparent 92%)`,
      heroBackgroundSize: "100% 100%",
      heroBackgroundPosition: "center center",
      heroUsesImageParallax: false,
    };
  }
  return { ...heroFallbackLayers };
}

/** One carousel slide (or single-hero) visual + copy for Carbon hero. */
export type CarbonHeroSlideVisual = CarbonHeroLayerPack & {
  heroEyebrow: string;
  heroTitleLines: [string, string];
  heroLede: string;
  heroCtaPrimary: { label: string; href: string };
  heroCtaSecondary: { label: string; href: string };
};

function defaultModelCards(): CarbonModelCard[] {
  return [
    {
      cat: "Sports",
      name: "GT-R Sport",
      hp: "710 HP",
      s: "2.8s",
      price: "$298,000",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      isFeatured: false,
    },
    {
      cat: "Sedan",
      name: "Aurora",
      hp: "520 HP",
      s: "3.6s",
      price: "$184,000",
      img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
      isFeatured: false,
    },
    {
      cat: "SUV",
      name: "Apex",
      hp: "620 HP",
      s: "3.4s",
      price: "$229,000",
      img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80",
      isFeatured: false,
    },
    {
      cat: "Coupe",
      name: "Stratos",
      hp: "680 HP",
      s: "3.0s",
      price: "$256,000",
      img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
      isFeatured: false,
    },
    {
      cat: "Electric",
      name: "Volt",
      hp: "940 HP",
      s: "2.1s",
      price: "$312,000",
      img: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
      isFeatured: false,
    },
    {
      cat: "Concept",
      name: "Concept-X",
      hp: "1200 HP",
      s: "1.9s",
      price: "POA",
      img: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80",
      isFeatured: false,
    },
  ];
}

function parseStatNumber(raw: string | undefined | null): { target: number; decimals: number } {
  const s = (raw || "0").replace(/,/g, "").trim();
  const dec = s.includes(".") ? (s.split(".")[1]?.length ?? 0) : 0;
  const n = parseFloat(s);
  return { target: Number.isFinite(n) ? n : 0, decimals: dec };
}

export function buildCarbonLandingView(data: CarbonTemplateInput): CarbonLandingView {
  const g1 = (data.topHeaderNav || {}) as Record<string, unknown>;
  const header = (g1["header"] || {}) as Record<string, unknown>;
  const menus = asRecordArray(g1["navMenus"]);
  const firstMenuRaw = menus[0];
  const firstMenu =
    firstMenuRaw && typeof firstMenuRaw === "object" && !Array.isArray(firstMenuRaw)
      ? (firstMenuRaw as Record<string, unknown>)
      : {};
  const items = asRecordArray(firstMenu["items"]);
  const navLinksBase: CarbonNavLink[] =
    items.length > 0
      ? items
          .filter((it) => Number(it["isActive"]) !== 0)
          .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
          .map((it) => ({
            label: String(it["label"] || "Link"),
            href: navHref(String(it["url"] || "#")),
            highlighted: Number(it["isHighlighted"]) === 1,
          }))
      : [
          { label: "Home", href: "#home", highlighted: true },
          { label: "Models", href: "#models", highlighted: false },
          { label: "Performance", href: "#performance", highlighted: false },
          { label: "Gallery", href: "#gallery", highlighted: false },
          { label: "About", href: "#about", highlighted: false },
          { label: "Test Drive", href: "#contact", highlighted: false },
        ];

  const logoAlt = String(header["logoAlt"] || "VEYRION");
  const brandParts = logoAlt.includes(" ") ? logoAlt.split(/\s+/) : [logoAlt.slice(0, 3), logoAlt.slice(3)];
  const brandWord = (brandParts[0] || "VEY").toUpperCase();
  const brandAccent = (brandParts[1] || "RION").toUpperCase();
  const logoPv = String(header["_previewLogoUrl"] || "").trim();
  const logoDarkPv = String(header["_previewLogoDarkUrl"] || "").trim();
  const navLogoPrimaryUrl =
    (logoPv || docUrl(header["logoDocId"] ?? header["logo_doc_id"]) || "").trim() || null;
  const navLogoDarkUrlRaw = (
    logoDarkPv ||
    docUrl(header["logoDarkDocId"] ?? header["logo_dark_doc_id"]) ||
    ""
  ).trim();
  const navLogoDarkUrl = navLogoDarkUrlRaw.length > 0 ? navLogoDarkUrlRaw : null;
  const navLogoAlt = logoAlt.trim() || "Site";

  const navChrome: CarbonNavChrome = {
    isSticky: parseHeaderBool01(header["isSticky"] ?? header["is_sticky"], true),
    isTransparent: parseHeaderBool01(header["isTransparent"] ?? header["is_transparent"], true),
    bgColor: String(header["bgColor"] ?? header["bg_color"] ?? "#0A0A0A").trim() || "#0A0A0A",
    textColor: String(header["textColor"] ?? header["text_color"] ?? "#ECECEC").trim() || "#ECECEC",
    stickyBgColor:
      String(header["stickyBgColor"] ?? header["sticky_bg_color"] ?? "").trim() || "rgba(10,10,10,0.85)",
  };

  const headerCta = {
    visible: parseHeaderBool01(header["showCtaButton"] ?? header["show_cta_button"], true),
    label: String(header["ctaLabel"] ?? header["cta_label"] ?? "Book Test Drive").trim() || "Book Test Drive",
    href: headerCtaHref(String(header["ctaUrl"] ?? header["cta_url"] ?? "").trim(), "#contact"),
    openNewTab: parseHeaderBool01(header["ctaOpenNewTab"] ?? header["cta_open_new_tab"], false),
  };

  const topBar = (g1["topBar"] || {}) as Record<string, unknown>;
  const topBarActive = Number(topBar["isActive"] ?? 1) !== 0;
  const topBarEnabled = Number(topBar["isEnabled"] ?? 0) === 1;
  const announcement = String(topBar["announcement"] ?? "").trim();
  const announcementUrl = String(topBar["announcementUrl"] ?? "").trim();
  const tbEmail = String(topBar["email"] ?? "").trim();
  const tbPhone = String(topBar["phone"] ?? "").trim();
  const showEmail = Number(topBar["showEmail"] ?? 0) === 1 && tbEmail.length > 0;
  const showPhone = Number(topBar["showPhone"] ?? 0) === 1 && tbPhone.length > 0;
  const showSocial = Number(topBar["showSocial"] ?? 0) === 1;
  const tbBg = String(topBar["bgColor"] || "#0A0A0A");
  const tbFg = String(topBar["textColor"] || "#ECECEC");
  const topBarHasContent =
    announcement.length > 0 || showEmail || showPhone || showSocial;
  const topBarStrip: CarbonTopBarStrip = {
    visible: topBarActive && topBarEnabled && topBarHasContent,
    announcement,
    announcementUrl,
    email: tbEmail,
    phone: tbPhone,
    showEmail,
    showPhone,
    showSocial,
    bgColor: tbBg,
    textColor: tbFg,
  };

  const g3api = (data.trustedBrandLogos || {}) as Record<string, unknown>;
  const clientLogosMeta = (g3api["clientLogos"] || {}) as Record<string, unknown>;
  const clientLogoRows = asRecordArray(g3api["clientLogoItems"]);
  const trustedItems =
    clientLogoRows.length > 0
      ? clientLogoRows
          .filter((it) => Number(it["isActive"]) !== 0)
          .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
          .map((it) => {
            const preview = String(it["_previewLogoUrl"] || "").trim();
            const src = preview || docUrl(it["logoDocId"]);
            const nameRaw = String(
              it["name"] ?? it["company_name"] ?? it["partner_name"] ?? it["title"] ?? ""
            ).trim();
            const websiteUrl = String(it["websiteUrl"] ?? it["website_url"] ?? "").trim();
            return {
              src,
              label: nameRaw || "Partner",
              showCaption: nameRaw.length > 0,
              href:
                websiteUrl && (websiteUrl.startsWith("http") || websiteUrl.startsWith("/"))
                  ? websiteUrl
                  : "#models",
            };
          })
      : [];
  const marqueeSpeedRaw = Number(clientLogosMeta["marqueeSpeed"] ?? clientLogosMeta["marquee_speed"] ?? 30);
  const marqueeDurationSec = Math.min(120, Math.max(12, Number.isFinite(marqueeSpeedRaw) ? marqueeSpeedRaw : 30));
  const trustedStrip: CarbonTrustedStrip = {
    visible:
      Number(clientLogosMeta["isActive"] ?? 1) !== 0 &&
      trustedItems.length > 0 &&
      trustedItems.some((t) => (t.src && t.src.length > 0) || t.label.length > 0),
    title: String(clientLogosMeta["title"] || "Press & partners"),
    subtitle: String(clientLogosMeta["subtitle"] || "Featured worldwide"),
    isMarquee: Number(clientLogosMeta["isMarquee"] ?? clientLogosMeta["is_marquee"] ?? 0) === 1,
    marqueeDurationSec,
    isGrayscale: Number(clientLogosMeta["isGrayscale"] ?? clientLogosMeta["is_grayscale"] ?? 1) === 1,
    items: trustedItems,
  };

  const g2 = (data.heroCarousel || {}) as Record<string, unknown>;
  const hero = (g2["hero"] || {}) as Record<string, unknown>;
  const slides = asRecordArray(g2["carouselSlides"]);
  const carouselMeta = (g2["carousel"] || {}) as Record<string, unknown>;

  const titleRawDefault = String(hero["title"] || "Engineered\nFor Legends");
  const titlePartsDefault = titleRawDefault.split(/\n/);
  const heroTitleLinesDefault: [string, string] = [
    titlePartsDefault[0] || "Engineered",
    titlePartsDefault.slice(1).join(" ") || "For Legends",
  ];
  const heroEyebrowDefault = String(hero["subtitle"] || "Veyrion · Since 1965");
  const heroLedeDefault = String(
    hero["description"] ||
      "A new breed of performance machine. Hand-built. Wind-shaped. Forged from a singular obsession with speed and silence.",
  );
  const heroBgKind = normalizeHeroBgKind(hero["bgType"] ?? hero["bg_type"]);

  const defaultHeroPrimary = {
    label: String(hero["primaryBtnLabel"] || "Explore Models"),
    href: navHref(String(hero["primaryBtnUrl"] || "#models")),
  };
  const heroCtaSecondary = {
    label: String(hero["secondaryBtnLabel"] || "Book a Test Drive"),
    href: navHref(String(hero["secondaryBtnUrl"] || "#contact")),
  };

  const heroFallbackLayers = packHeroLayersFromHero(hero, slides);
  const carouselActive = Number(carouselMeta["isActive"] ?? 1) !== 0;
  const activeCarouselSlides = slides
    .filter((s) => Number(s["isActive"]) !== 0)
    .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]));

  const heroSlides: CarbonHeroSlideVisual[] =
    carouselActive && activeCarouselSlides.length > 0
      ? activeCarouselSlides.map((slide) => {
          const layers = packHeroLayersFromSlide(slide, hero, heroFallbackLayers);
          const slideTitle = String(slide["title"] || "").trim();
          const titleRaw = slideTitle || titleRawDefault;
          const titleParts = titleRaw.split(/\n/);
          const heroTitleLines: [string, string] = [
            titleParts[0] || heroTitleLinesDefault[0],
            titleParts.slice(1).join(" ") || heroTitleLinesDefault[1],
          ];
          const heroEyebrow = String(slide["subtitle"] || "").trim() || heroEyebrowDefault;
          const heroLede = String(slide["description"] || "").trim() || heroLedeDefault;
          const btnLbl = String(slide["btnLabel"] || "").trim();
          const btnUrlRaw = String(slide["btnUrl"] || "").trim();
          const heroCtaPrimarySlide = {
            label: btnLbl || defaultHeroPrimary.label,
            href: navHref(btnUrlRaw || String(hero["primaryBtnUrl"] || "#models")),
          };
          return {
            ...layers,
            heroEyebrow,
            heroTitleLines,
            heroLede,
            heroCtaPrimary: heroCtaPrimarySlide,
            heroCtaSecondary: { ...heroCtaSecondary },
          };
        })
      : [];

  const firstSlide = heroSlides[0];
  const heroTitleLines = firstSlide?.heroTitleLines ?? heroTitleLinesDefault;
  const heroEyebrow = firstSlide?.heroEyebrow ?? heroEyebrowDefault;
  const heroLede = firstSlide?.heroLede ?? heroLedeDefault;
  const heroBackgroundColor = firstSlide?.heroBackgroundColor ?? heroFallbackLayers.heroBackgroundColor;
  const heroBackgroundImage = firstSlide?.heroBackgroundImage ?? heroFallbackLayers.heroBackgroundImage;
  const heroBackgroundSize = firstSlide?.heroBackgroundSize ?? heroFallbackLayers.heroBackgroundSize;
  const heroBackgroundPosition = firstSlide?.heroBackgroundPosition ?? heroFallbackLayers.heroBackgroundPosition;
  const heroUsesImageParallax = firstSlide?.heroUsesImageParallax ?? heroFallbackLayers.heroUsesImageParallax;
  const heroCtaPrimary = firstSlide?.heroCtaPrimary ?? defaultHeroPrimary;

  const speedRaw = Number(carouselMeta["autoplaySpeed"]);
  const secRaw = Number(carouselMeta["autoplaySeconds"]);
  const heroCarouselIntervalMs =
    Number.isFinite(speedRaw) && speedRaw >= 500
      ? Math.min(60_000, Math.max(1500, Math.round(speedRaw)))
      : Math.min(60_000, Math.max(1500, Math.round((Number.isFinite(secRaw) ? secRaw : 5) * 1000)));
  const heroCarouselAutoplay =
    carouselActive && heroSlides.length > 1 && Number(carouselMeta["autoplay"] ?? 1) !== 0;
  const heroCarouselShowDots =
    carouselActive && heroSlides.length > 1 && Number(carouselMeta["showDots"] ?? 1) !== 0;
  const heroCarouselShowArrows =
    carouselActive && heroSlides.length > 1 && Number(carouselMeta["showArrows"] ?? 1) !== 0;
  const heroCarouselLoop = Number(carouselMeta["loop"] ?? 1) !== 0;

  const mediaPreview = String(hero["_previewMediaUrl"] || "").trim();
  const heroMediaUrl = mediaPreview || docUrl(hero["mediaDocId"]) || null;
  const mediaPosRaw = String(hero["mediaPosition"] || "right").toLowerCase();
  const heroMediaPosition: "left" | "right" | "center" =
    mediaPosRaw === "left" ? "left" : mediaPosRaw === "center" || mediaPosRaw === "centre" ? "center" : "right";
  const heroCopyCentered = Boolean(heroMediaUrl && heroMediaPosition === "center");

  const g6 = (data.reviewsPortfolioGallery || {}) as Record<string, unknown>;
  const portfolioSection = (g6["portfolioSection"] || {}) as Record<string, unknown>;
  const portfolioItems = asRecordArray(g6["portfolioItems"]);
  const portfolioSectionActive =
    Number(portfolioSection["isActive"] ?? portfolioSection["is_active"] ?? 1) !== 0;
  const portfolioLayoutRaw = String(portfolioSection["layout"] || "grid").toLowerCase();
  const modelsLayout: "grid" | "masonry" | "list" =
    portfolioLayoutRaw === "masonry" ? "masonry" : portfolioLayoutRaw === "list" ? "list" : "grid";
  const portfolioColsRaw = Number(portfolioSection["cols"]);
  const modelsCols = Math.min(
    6,
    Math.max(1, Number.isFinite(portfolioColsRaw) && portfolioColsRaw > 0 ? Math.floor(portfolioColsRaw) : 3)
  );
  const modelsShowCategoryFilter =
    Number(portfolioSection["showFilter"] ?? portfolioSection["show_filter"] ?? 0) === 1;

  const activePortfolioItems =
    portfolioItems.length > 0
      ? portfolioItems
          .filter((it) => Number(it["isActive"]) !== 0)
          .sort((a, b) => {
            const fa = Number(a["isFeatured"] ?? a["is_featured"] ?? 0) === 1 ? 1 : 0;
            const fb = Number(b["isFeatured"] ?? b["is_featured"] ?? 0) === 1 ? 1 : 0;
            if (fa !== fb) return fb - fa;
            return Number(a["displayOrder"]) - Number(b["displayOrder"]);
          })
      : [];

  let modelCards: CarbonModelCard[];
  if (activePortfolioItems.length > 0) {
    modelCards = activePortfolioItems.map((it) => {
      const thumb =
        String(it["_previewImageUrl"] || "").trim() || docUrl(it["thumbnailDocId"]);
      const desc = String(it["description"] || "");
      const hp = (desc.match(/(\d+\s*HP)/i) || [])[1] || "—";
      const s = (desc.match(/([\d.]+s)/i) || [])[1] || "—";
      const price = (desc.match(/\$[\d,]+|POA/i) || [])[0] || "—";
      return {
        cat: (String(it["category"] || "").trim() || "Project").trim(),
        name: (String(it["title"] || "").trim() || "Project").trim(),
        hp,
        s,
        price,
        img:
          thumb ||
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
        isFeatured: Number(it["isFeatured"] ?? it["is_featured"] ?? 0) === 1,
      };
    });
  } else if (portfolioItems.length === 0) {
    modelCards = defaultModelCards();
  } else {
    modelCards = [];
  }

  const modelsCategories = Array.from(
    new Set(modelCards.map((m) => String(m.cat ?? "").trim()).filter((c) => c.length > 0))
  ).sort((a, b) => a.localeCompare(b));

  const modelsSectionVisible = portfolioSectionActive && modelCards.length > 0;

  const g4 = (data.statsPartners || {}) as Record<string, unknown>;
  const statSection = (g4["statsSection"] || {}) as Record<string, unknown>;
  const partnerItems = asRecordArray(g4["partners"]);
  const firstPartnerBg =
    partnerItems.length > 0
      ? (() => {
          const sorted = [...partnerItems]
            .filter((it) => Number(it["isActive"]) !== 0)
            .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]));
          const p0 = sorted[0];
          if (!p0) return null;
          const pv = String(p0["_previewLogoUrl"] || "").trim();
          return pv || docUrl(p0["logoDocId"]);
        })()
      : null;
  const perfSectionBgUrl =
    firstPartnerBg ||
    "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1920&q=80";
  const statItems = asRecordArray(g4["statItems"]);
  const statColsRaw = Number(statSection["cols"]);
  const perfStatsCols = Math.min(
    6,
    Math.max(1, Number.isFinite(statColsRaw) && statColsRaw > 0 ? Math.floor(statColsRaw) : 4)
  );
  const statLayoutRaw = String(statSection["layout"] || "default").toLowerCase();
  const perfStatsLayout: "default" | "compact" = statLayoutRaw === "compact" ? "compact" : "default";
  const perfStats: CarbonStat[] =
    statItems.length > 0
      ? statItems
          .filter((it) => Number(it["isActive"]) !== 0)
          .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
          .slice(0, 8)
          .map((it) => {
            const rawFig = it["number"] ?? it["statNumber"];
            const numStr = String(rawFig ?? "0").trim();
            const { target, decimals } = parseStatNumber(numStr);
            return {
              target,
              decimals,
              unit: String(it["suffix"] || "").trim(),
              label: String(it["label"] || ""),
              description: String(it["description"] ?? "").trim(),
            };
          })
      : [
          { target: 812, decimals: 0, unit: "HP", label: "Horsepower", description: "" },
          { target: 664, decimals: 0, unit: "Nm", label: "Torque", description: "" },
          { target: 349, decimals: 0, unit: "KM/H", label: "Top Speed", description: "" },
          { target: 2.4, decimals: 1, unit: "SEC", label: "0–100 KM/H", description: "" },
        ];

  const gallerySection = (g6["gallerySection"] || {}) as Record<string, unknown>;
  const galleryItems = asRecordArray(g6["galleryItems"]);
  const galleryMapped =
    galleryItems.length > 0
      ? galleryItems
          .filter((it) => Number(it["isActive"] ?? it["is_active"] ?? 1) !== 0)
          .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
          .map((it) => {
            const src = galleryItemMediaSrc(it);
            if (!src) {
              return null;
            }
            const isVideo =
              String(it["mediaType"] ?? it["media_type"] ?? "")
                .toLowerCase()
                .trim() === "video";
            return {
              src,
              alt: String(it["altText"] || it["caption"] || "Gallery"),
              isVideo,
            };
          })
          .filter((x): x is { src: string; alt: string; isVideo?: boolean } => x != null)
      : [];
  const galleryImages =
    galleryMapped.length > 0
      ? galleryMapped
      : [
          {
            src: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=80",
            alt: "Gallery 1",
          },
          {
            src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=80",
            alt: "Gallery 2",
          },
          {
            src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
            alt: "Gallery 3",
          },
          {
            src: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=80",
            alt: "Gallery 4",
          },
        ];

  const testimonialSection = (g6["testimonialSection"] || {}) as Record<string, unknown>;
  const testimonialsRaw = asRecordArray(g6["testimonials"]);
  const testimonialRows: CarbonTestimonialItem[] = testimonialsRaw
    .filter((t) => Number(t["isActive"]) !== 0)
    .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
    .map((t) => {
      const designation = String(t["designation"] || "").trim();
      const company = String(t["company"] || "").trim();
      const role = [designation, company].filter(Boolean).join(" · ");
      const preview = String(t["_previewPhotoUrl"] || "").trim();
      const avatarUrl = preview || docUrl(t["photoDocId"]);
      return {
        quote: String(t["review"] || "").trim(),
        author: String(t["authorName"] || "Owner").trim(),
        role,
        avatarUrl: avatarUrl || null,
        rating: Math.min(5, Math.max(0, Number(t["rating"]) || 0)),
      };
    });
  const testimonials: CarbonTestimonialsBlock = {
    visible:
      Number(testimonialSection["isActive"] ?? 1) !== 0 &&
      testimonialRows.length > 0 &&
      testimonialRows.some((r) => r.quote.length > 0),
    tag: String(testimonialSection["subtitle"] || "Voices"),
    titleHtml: String(testimonialSection["title"] || "What drivers <em>say.</em>").replace(/\n/g, "<br />"),
    sub: "From collectors, racers, and the road.",
    items: testimonialRows.filter((r) => r.quote.length > 0),
  };

  const g5 = (data.aboutTeamMilestones || {}) as Record<string, unknown>;
  const about = (g5["about"] || {}) as Record<string, unknown>;
  const aboutTitle = String(about["title"] || "Since 1965, we've built\nmachines that defy limits.");
  const aboutTitleParts = aboutTitle.split(/\n/);
  const aboutTitleHtml = `${aboutTitleParts[0] || ""}<br />${aboutTitleParts.slice(1).join(" ") || ""}`;
  const aboutParas = [about["description"], about["mission"], about["vision"]]
    .map((x) => String(x || "").trim())
    .filter(Boolean);
  const defaultAbout = [
    "Founded in a small workshop in Modena by engineer Enzo Veyrion, our marque was born from a single belief: that an automobile should be a feeling before it is a function.",
    "Six decades and twelve world titles later, that belief still drives every weld, every stitch, every line.",
  ];
  const milestonesRaw = asRecordArray(g5["milestones"]);
  const milestones =
    milestonesRaw.length > 0
      ? milestonesRaw
          .filter((m) => Number(m["isActive"]) !== 0)
          .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
          .map((m) => ({
            year: String(m["year"] || ""),
            label: String(m["title"] || ""),
          }))
      : [
          { year: "1965", label: "The Workshop Opens" },
          { year: "1972", label: "First GT Released" },
          { year: "1998", label: "Le Mans Victory" },
          { year: "2025", label: "Hybrid Era Begins" },
        ];

  const founderName = String(about["founderName"] ?? about["founder_name"] ?? "").trim();
  const founderTitle = String(about["founderTitle"] ?? about["founder_title"] ?? "").trim();

  const teamSection = (g5["teamSection"] || {}) as Record<string, unknown>;
  const teamMembersRaw = asRecordArray(g5["teamMembers"]);
  const teamColsRaw = Number(teamSection["cols"]);
  const teamMemberCols = Math.min(
    4,
    Math.max(1, Number.isFinite(teamColsRaw) && teamColsRaw > 0 ? Math.floor(teamColsRaw) : 3)
  );
  const teamMemberRows = teamMembersRaw
    .filter((m) => Number(m["isActive"]) !== 0)
    .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
    .map((m) => {
      const prev = String(m["_previewPhotoUrl"] || "").trim();
      const src = (prev || docUrl(m["photoDocId"]) || "").trim();
      const nm = String(m["name"] || "").trim();
      const designation = String(m["designation"] ?? "").trim();
      const dept = String(m["department"] ?? "").trim();
      const role = [designation, dept].filter(Boolean).join(" · ");
      return {
        name: nm || "Team member",
        role: role || "Member",
        bio: String(m["bio"] || "").trim(),
        photoUrl: src.length > 0 ? src : null,
      };
    });
  const teamSectionActive = Number(teamSection["isActive"] ?? teamSection["is_active"] ?? 1) !== 0;
  const teamTitleText = String(teamSection["title"] || "Meet the team");
  const teamTitleParts = teamTitleText.split(/\n/);
  const teamTitleHtml = `${teamTitleParts[0] || ""}<br />${teamTitleParts.slice(1).join(" ") || ""}`;
  const teamIntro = String(teamSection["description"] || "").trim();
  const teamTag = String(teamSection["subtitle"] || "").trim() || "People";
  const teamBlock = {
    visible: teamSectionActive,
    titleHtml: teamTitleHtml,
    tag: teamTag,
    intro: teamIntro,
    cols: teamMemberCols,
    members: teamMemberRows,
  };

  const featureItems = asRecordArray(
    ((data.servicesFeaturesPricing || {}) as Record<string, unknown>)["featureItems"]
  );
  const values =
    featureItems.length > 0
      ? featureItems
          .filter((it) => Number(it["isActive"]) !== 0)
          .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
          .slice(0, 4)
          .map((it) => ({
            icon: String(it["title"] || "?").slice(0, 1).toUpperCase(),
            title: String(it["title"] || ""),
            body: String(it["description"] || ""),
          }))
      : [
          { icon: "I", title: "Innovation", body: "Always one revolution ahead of the industry." },
          { icon: "P", title: "Power", body: "Engineered to thrill, refined to last." },
          { icon: "·", title: "Precision", body: "Every tolerance measured in microns." },
          { icon: "L", title: "Legacy", body: "Sixty years of motorsport heritage." },
        ];

  const g9 = (data.contactCtaNewsletter || {}) as Record<string, unknown>;
  const contact = (g9["contactSection"] || {}) as Record<string, unknown>;
  const g10 = (data.footer || {}) as Record<string, unknown>;
  const footer = (g10["footer"] || {}) as Record<string, unknown>;
  const footerBottom = (g10["footerBottom"] || {}) as Record<string, unknown>;
  const footerMainVisible = Number(footer["isActive"] ?? 1) !== 0;
  const footerBottomVisible = Number(footerBottom["isActive"] ?? 1) !== 0;
  const footerBgColor = String(footer["bgColor"] || "").trim();
  const footerTextColor = String(footer["textColor"] || "").trim();
  const footerLinkColor = String(footer["linkColor"] || "").trim();
  const footerShowSocial = Number(footer["showSocial"] ?? 1) !== 0;
  const footerShowNewsletter = Number(footer["showNewsletter"] ?? 0) === 1;
  const footerCols = asRecordArray(footer["columns"]);
  const exploreCol = footerCols[0] || {};
  const ownersCol = footerCols[1] || {};
  const exploreLinks = asRecordArray(exploreCol["links"]).map((l) => ({
    label: String(l["label"] || ""),
    href: navHref(String(l["url"] || "#")),
  }));
  const ownersLinks = asRecordArray(ownersCol["links"]).map((l) => ({
    label: String(l["label"] || ""),
    href: navHref(String(l["url"] || "#")),
  }));

  const newsletter = (g9["newsletterSection"] || {}) as Record<string, unknown>;

  const contactFieldsRaw = asRecordArray(g9["contactFormFields"]);
  const contactFormFields = contactFieldsRaw
    .filter((f) => Number(f["isActive"]) !== 0)
    .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
    .map((f, idx) => {
      const fieldTypeRaw = String(f["fieldType"] ?? f["field_type"] ?? "text").toLowerCase();
      return {
        label: String(f["label"] || "").trim(),
        fieldName: String(f["fieldName"] ?? f["field_name"] ?? `field_${idx}`).trim() || `field_${idx}`,
        fieldType: fieldTypeRaw,
        placeholder: String(f["placeholder"] || "").trim(),
        required: Number(f["isRequired"] ?? f["is_required"] ?? 0) === 1,
        options: String(f["options"] || "").trim(),
      };
    })
    .filter((f) => f.label.length > 0);

  const contactShowForm = Number(contact["showForm"] ?? contact["show_form"] ?? 1) !== 0;
  const contactSuccessMessage =
    String(contact["successMessage"] ?? contact["success_message"] ?? "").trim() ||
    "✓ Reservation received — our atelier will contact you shortly.";

  const ctaSection = (g9["ctaSection"] || {}) as Record<string, unknown>;
  const ctaButtonsRaw = asRecordArray(g9["ctaButtons"]);
  const ctaNavLabel = (String(ctaSection["subtitle"] || "").trim().slice(0, 22) || "Offers").trim();
  const ctaButtonsMapped = ctaButtonsRaw
    .filter((b) => Number(b["isActive"]) !== 0)
    .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
    .map((b) => {
      const rawUrl = String(b["url"] || "").trim();
      const href =
        rawUrl.startsWith("http://") || rawUrl.startsWith("https://") ? rawUrl : navHref(rawUrl || "#contact");
      const target = String(b["target"] || "").toLowerCase();
      const openNewTab = target === "_blank" || target === "blank";
      const styleRaw = String(b["style"] || "primary").toLowerCase();
      return {
        label: String(b["label"] || "").trim() || "Learn more",
        href,
        openNewTab,
        variant: (styleRaw === "ghost" || styleRaw === "secondary" ? "ghost" : "primary") as "primary" | "ghost",
      };
    });
  const ctaTitlePlain = String(ctaSection["title"] || "").trim();
  const ctaDescPlain = String(ctaSection["description"] || "").trim();
  const ctaStrip = {
    visible:
      Number(ctaSection["isActive"] ?? 1) !== 0 &&
      (ctaButtonsMapped.length > 0 || ctaTitlePlain.length > 0 || ctaDescPlain.length > 0),
    navLabel: ctaNavLabel,
    tag: String(ctaSection["subtitle"] || "").trim(),
    titleHtml: (ctaTitlePlain || "Take the next step.").replace(/\n/g, "<br />"),
    sub: ctaDescPlain,
    bgColor: String((ctaSection["bgColor"] ?? ctaSection["bg_color"]) || "").trim(),
    textColor: String((ctaSection["textColor"] ?? ctaSection["text_color"]) || "").trim(),
    buttons: ctaButtonsMapped,
  };

  const g8 = (data.contentFaqLegal || {}) as Record<string, unknown>;
  const faqSection = (g8["faqSection"] || {}) as Record<string, unknown>;
  const faqItemsRaw = asRecordArray(g8["faqItems"]);
  const faqRows: CarbonFaqItem[] = faqItemsRaw
    .filter((q) => Number(q["isActive"]) !== 0)
    .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
    .map((q) => ({
      question: String(q["question"] || "").trim(),
      answer: String(q["answer"] || "").trim(),
    }))
    .filter((q) => q.question.length > 0);
  const faq: CarbonFaqBlock = {
    visible: Number(faqSection["isActive"] ?? 1) !== 0 && faqRows.length > 0,
    tag: String(faqSection["subtitle"] || "FAQ"),
    titleHtml: String(faqSection["title"] || "Questions.<br /><em>Answered.</em>").replace(/\n/g, "<br />"),
    items: faqRows,
  };

  const legalPrivacyMeta = (g8["legalPrivacy"] || {}) as Record<string, unknown>;
  const legalTermsMeta = (g8["legalTerms"] || {}) as Record<string, unknown>;
  const legalRefundMeta = (g8["legalRefund"] || {}) as Record<string, unknown>;
  const legalPrivacyPage = mapLegalPageBlock(
    legalPrivacyMeta,
    g8["legalPrivacySections"],
    "/privacy",
    "Privacy Policy"
  );
  const legalTermsPage = mapLegalPageBlock(
    legalTermsMeta,
    g8["legalTermsSections"],
    "/terms",
    "Terms of Service"
  );
  const legalRefundPage = mapLegalPageBlock(
    legalRefundMeta,
    g8["legalRefundSections"],
    "/refund",
    "Refunds"
  );

  const g11 = (data.siteOverlays || {}) as Record<string, unknown>;
  const cookieConsent = (g11["cookieConsent"] || {}) as Record<string, unknown>;
  const cookieBar: CarbonCookieBar = {
    visible:
      overlayIsActiveOn(cookieConsent["isActive"], false) &&
      String(cookieConsent["message"] || "").trim().length > 0,
    message: String(cookieConsent["message"] || ""),
    acceptLabel: String(cookieConsent["acceptLabel"] || "Accept").trim() || "Accept",
    rejectLabel: String(cookieConsent["rejectLabel"] || "").trim() || "Decline",
    policyLabel: String(cookieConsent["policyLabel"] || "Privacy policy").trim() || "Privacy policy",
    policyHref: (() => {
      const pu = String(cookieConsent["policyUrl"] || "").trim();
      if (!pu) return legalPrivacyPage.href;
      if (pu.startsWith("http://") || pu.startsWith("https://")) return pu;
      return navHref(pu);
    })(),
    bgColor: String(cookieConsent["bgColor"] || "#0A0A0A"),
    textColor: String(cookieConsent["textColor"] || "#ECECEC"),
  };

  const floatingWrap = (g11["floatingButtons"] || {}) as Record<string, unknown>;
  const floatingCfgActive = overlayIsActiveOn(floatingWrap["isActive"], true);
  const floatingItems = asRecordArray(floatingWrap["items"]);
  const floatingActions: CarbonFloatingAction[] = floatingCfgActive
    ? floatingItems
        .filter((it) => overlayIsActiveOn(it["isActive"], true))
        .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
        .map((it) => ({
          label: String(it["label"] || "Action").trim() || "Action",
          href: navHref(String(it["url"] || "#contact")),
          bgColor: String(it["bgColor"] || "#E5000F"),
          iconColor: String(it["iconColor"] || "#ffffff"),
        }))
    : [];

  const popupRaw = (g11["popup"] || {}) as Record<string, unknown>;
  const popupImg = docUrl(popupRaw["imageDocId"]);
  const leadPopup: CarbonLeadPopup = {
    visible:
      overlayIsActiveOn(popupRaw["isActive"], false) &&
      (String(popupRaw["title"] || "").trim().length > 0 ||
        String(popupRaw["content"] || "").trim().length > 0),
    title: String(popupRaw["title"] || "").trim(),
    bodyHtml: String(popupRaw["content"] || "")
      .trim()
      .replace(/\n/g, "<br />"),
    btnLabel: String(popupRaw["btnLabel"] || "OK").trim() || "OK",
    btnHref: navHref(String(popupRaw["btnUrl"] || "#")),
    triggerDelayMs: Math.min(60000, Math.max(500, (Number(popupRaw["triggerDelay"]) || 2) * 1000)),
    imageUrl: popupImg,
  };

  const g12 = (data.brandingSeoPages || {}) as Record<string, unknown>;
  const branding = (g12["branding"] || {}) as Record<string, unknown>;
  const seoSettings = asRecordArray(g12["seoSettings"]);
  const homeSeo =
    seoSettings.find((s) => {
      const ref = String(s["pageRef"] || "")
        .toLowerCase()
        .trim();
      return ref === "home" || ref === "/" || ref === "index" || ref === "homepage";
    }) ||
    seoSettings.find((s) => Number(s["isActive"]) !== 0) ||
    seoSettings[0] ||
    ({} as Record<string, unknown>);
  const siteName = String(branding["siteName"] || "").trim() || "VEYRION";
  const taglineBr = String(branding["tagline"] || "").trim();
  const metaT = String(homeSeo["metaTitle"] || "").trim();
  const metaD = String(homeSeo["metaDesc"] || "").trim();
  const documentTitle =
    metaT || (taglineBr ? `${siteName} — ${taglineBr}` : `${siteName} — Engineered for Legends`);
  const metaDescription =
    metaD ||
    taglineBr ||
    "Luxury performance automobiles. Explore the lineup, performance figures, and book a private test drive.";
  const ogImageUrl = docUrl(homeSeo["ogImageDocId"]) || docUrl(branding["ogImageDocId"]);

  const pageMeta: CarbonPageMeta = {
    documentTitle,
    metaDescription,
    ogImageUrl,
  };

  const socialRows = asRecordArray(g12["socialLinks"]);
  const mappedSocials: CarbonSocialLink[] = socialRows
    .filter((s) => Number(s["isActive"]) !== 0 && Number(s["showFooter"]) === 1)
    .sort((a, b) => Number(a["displayOrder"]) - Number(b["displayOrder"]))
    .map((s) => {
      const pl = String(s["platform"] || "link").trim();
      const label = platformShortLabel(pl);
      return {
        label: label.slice(0, 18),
        href: externalHref(String(s["url"] || "#")),
        ariaLabel: label,
      };
    });
  const footerSocials: CarbonSocialLink[] =
    mappedSocials.length > 0
      ? mappedSocials
      : [
          { label: "IG", href: "#", ariaLabel: "Instagram" },
          { label: "X", href: "#", ariaLabel: "X" },
          { label: "YT", href: "#", ariaLabel: "YouTube" },
          { label: "IN", href: "#", ariaLabel: "LinkedIn" },
        ];

  const navLinks: CarbonNavLink[] = [...navLinksBase];
  const pushNav = (href: string, label: string) => {
    if (!navLinks.some((n) => n.href === href)) {
      navLinks.push({ label, href, highlighted: false });
    }
  };
  if (testimonials.visible) pushNav("#voices", "Voices");
  if (faq.visible) pushNav("#faq", "FAQ");
  if (ctaStrip.visible) pushNav("#cta", ctaStrip.navLabel);

  const legalPrivacyHref = (() => {
    const u = String(footerBottom["privacyUrl"] || "").trim();
    if (u) return u.startsWith("http") ? u : navHref(u);
    return legalPrivacyPage.visible ? legalPrivacyPage.href : "#";
  })();
  const legalTermsHref = (() => {
    const u = String(footerBottom["termsUrl"] || "").trim();
    if (u) return u.startsWith("http") ? u : navHref(u);
    return legalTermsPage.visible ? legalTermsPage.href : "#";
  })();
  const legalRefundLabel = String(footerBottom["refundLabel"] || "").trim() || "Refunds";
  const showLegalRefund = Number(footerBottom["showRefund"] ?? 0) === 1;
  const legalRefundHref = (() => {
    const u = String(footerBottom["refundUrl"] || "").trim();
    if (u) return u.startsWith("http") ? u : navHref(u);
    return legalRefundPage.visible ? legalRefundPage.href : "#";
  })();

  const aboutPortraitUrl =
    String(about["_previewImageUrl"] || "").trim() ||
    docUrl(about["imageDocId"]) ||
    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=80";
  const perfPanelUrl =
    firstPartnerBg ||
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80";

  let revision: string;
  try {
    revision = JSON.stringify({
      w: data.websiteId,
      l: data.isLoading,
      g1: data.topHeaderNav,
      g2: data.heroCarousel,
      g3: data.trustedBrandLogos,
      g4: data.statsPartners,
      g5: data.aboutTeamMilestones,
      g6: data.reviewsPortfolioGallery,
      g7: data.servicesFeaturesPricing,
      g8: data.contentFaqLegal,
      g9: data.contactCtaNewsletter,
      g10: data.footer,
      g11: data.siteOverlays,
      g12: data.brandingSeoPages,
    });
  } catch {
    revision = `err:${String(data.websiteId)}:${data.isLoading ? 1 : 0}:${Date.now()}`;
  }

  return {
    revision,
    isLoading: data.isLoading,
    websiteId: data.websiteId,
    topBarStrip,
    trustedStrip,
    brandWord,
    brandAccent,
    navLogoPrimaryUrl,
    navLogoDarkUrl,
    navLogoAlt,
    navChrome,
    navLinks,
    headerCta,
    pageMeta,
    heroEyebrow,
    heroTitleLines,
    heroLede,
    heroBgKind,
    heroBackgroundColor,
    heroBackgroundImage,
    heroBackgroundSize,
    heroBackgroundPosition,
    heroUsesImageParallax,
    heroCopyCentered,
    heroCtaPrimary,
    heroCtaSecondary,
    heroMediaUrl,
    heroMediaPosition,
    heroSlides,
    heroCarouselAutoplay,
    heroCarouselIntervalMs,
    heroCarouselShowDots,
    heroCarouselShowArrows,
    heroCarouselLoop,
    modelsTag: String(portfolioSection["subtitle"] || "The Lineup"),
    modelsTitleHtml: String(portfolioSection["title"] || "Six machines.<br /><em>One philosophy.</em>").replace(
      /\n/g,
      "<br />"
    ),
    modelsSub: String(
      portfolioSection["description"] ||
        "Every Veyrion is engineered without compromise — track-bred, road-refined, and unmistakably ours."
    ),
    modelsSectionVisible,
    modelsLayout,
    modelsCols,
    modelsShowCategoryFilter,
    modelsCategories,
    modelCards,
    perfTag: String(statSection["subtitle"] || "Performance"),
    perfTitleHtml: String(statSection["title"] || "Numbers that <em>defy</em> physics.").replace(/\n/g, "<br />"),
    perfSub: String(
      statSection["description"] ||
        "A 6.5L twin-turbo V12 paired with our proprietary KERS-X hybrid system. The fastest production Veyrion ever built."
    ),
    perfStatsCols,
    perfStatsLayout,
    perfStats,
    aboutPortraitUrl,
    perfPanelUrl,
    perfSectionBgUrl,
    galleryTag: String(gallerySection["subtitle"] || "Gallery"),
    galleryTitleHtml: String(gallerySection["title"] || "Form. <em>Function.</em> Fury.").replace(/\n/g, "<br />"),
    galleryImages,
    aboutTag: String(about["subtitle"] || "Our Story"),
    aboutTitleHtml,
    aboutParas: aboutParas.length ? aboutParas : defaultAbout,
    aboutFounderName: founderName,
    aboutFounderRole: founderTitle,
    milestones,
    teamBlock,
    values,
    contactTag: String(contact["subtitle"] || "Test Drive"),
    contactTitleHtml: String(contact["title"] || "Feel the <em>thunder.</em>").replace(/\n/g, "<br />"),
    contactSub: String(
      contact["description"] ||
        "Book a private session at your nearest Veyrion atelier. Our specialists will be in touch within 24 hours."
    ),
    contactShowForm,
    contactSuccessMessage,
    contactFormFields,
    ctaStrip,
    footerMainVisible,
    footerBottomVisible,
    footerBgColor,
    footerTextColor,
    footerLinkColor,
    footerShowSocial,
    footerShowNewsletter,
    footerBlurb: String(footer["description"] || "Hand-built performance automobiles, crafted in Modena since 1965."),
    footerCopyright: String(footerBottom["copyrightText"] || "© 2025 Veyrion Automobili S.p.A. — All rights reserved."),
    footerExplore: {
      heading: String(exploreCol["heading"] || "Explore"),
      links:
        exploreLinks.length > 0
          ? exploreLinks
          : [
              { label: "Models", href: "#models" },
              { label: "Performance", href: "#performance" },
              { label: "Gallery", href: "#gallery" },
              { label: "Heritage", href: "#about" },
            ],
    },
    footerOwners: {
      heading: String(ownersCol["heading"] || "Owners"),
      links:
        ownersLinks.length > 0
          ? ownersLinks
          : [
              { label: "Service", href: "#" },
              { label: "Warranty", href: "#" },
              { label: "Track Days", href: "#" },
              { label: "Concierge", href: "#" },
            ],
    },
    newsletterTitle: String(newsletter["title"] || "Newsletter"),
    newsletterSub: String(
      newsletter["subtitle"] || "Be first to hear about new models and private launches."
    ),
    legalPrivacy: String(footerBottom["privacyLabel"] || "Privacy"),
    legalTerms: String(footerBottom["termsLabel"] || "Terms"),
    legalCookies: "Cookies",
    legalPrivacyHref,
    legalTermsHref,
    legalRefundHref,
    legalRefundLabel,
    showLegalRefund,
    testimonials,
    faq,
    legalPrivacyPage,
    legalTermsPage,
    legalRefundPage,
    cookieBar,
    floatingActions,
    leadPopup,
    footerSocials,
  };
}
