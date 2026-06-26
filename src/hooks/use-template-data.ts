/**
 * useTemplateData — single source of truth for all sb-template-service data.
 *
 * Listens for postMessages from the startbusinessltd-ui admin panel:
 *   SET_TOKEN          → stores JWT, re-fetches
 *   SET_WEBSITE_ID     → stores websiteId, fetches all API groups
 *   SET_USER_WEBSITE_ID → stores userWebsiteId, fetches all API groups
 *   SET_CAN_EDIT       → toggles edit mode flag
 *   PREVIEW_MODE       → clears everything, resets to static defaults
 *   APPLY_PREVIEW_SNAPSHOT → merges g1…g12 snapshot over API data (live admin typing)
 *   REFRESH_DATA / REFRESH_TEMPLATE_DATA → clears snapshot, re-fetches with current websiteId
 *   SET_API_BASE       → parent gateway URL (Website Admin); stored + re-fetch
 *
 * On mount it also posts REQUEST_TOKEN, REQUEST_WEBSITE_ID and REQUEST_CAN_EDIT
 * so the parent can hand over state without waiting for a user action.
 *
 * The hook returns `data` (all 12 API sections) plus helper flags.
 * Every field falls back to `null` so the template can render its static
 * defaults when no API data is available yet.
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { setTemplateServiceApiBaseFromParent, templateApi } from '@/lib/api';
import type { AdminPreviewSnapshot } from '@/lib/admin-preview-snapshot';

export interface TemplateData {
  websiteId: number | null;
  canEdit: boolean;
  isLoading: boolean;
  /** Live Website Admin form overlay (postMessage `APPLY_PREVIEW_SNAPSHOT`); merged over API bundles in the preview. */
  previewSnapshot: AdminPreviewSnapshot | null;

  // 1 — top-header-navigation
  topHeaderNav: any | null;
  // 2 — hero-carousel
  heroCarousel: any | null;
  // 3 — trusted-brand-logos
  trustedBrandLogos: any | null;
  // 4 — stats-and-partners
  statsPartners: any | null;
  // 5 — about-team-milestones
  aboutTeamMilestones: any | null;
  // 6 — reviews-portfolio-gallery
  reviewsPortfolioGallery: any | null;
  // 7 — services-features-pricing
  servicesFeaturesPricing: any | null;
  // 8 — content-faq-legal
  contentFaqLegal: any | null;
  // 9 — contact-cta-newsletter
  contactCtaNewsletter: any | null;
  // 10 — footer
  footer: any | null;
  // 11 — site-overlays
  siteOverlays: any | null;
  // 12 — branding-seo-pages
  brandingSeoPages: any | null;
}

const INITIAL: TemplateData = {
  websiteId: null,
  canEdit: false,
  isLoading: false,
  previewSnapshot: null,
  topHeaderNav: null,
  heroCarousel: null,
  trustedBrandLogos: null,
  statsPartners: null,
  aboutTeamMilestones: null,
  reviewsPortfolioGallery: null,
  servicesFeaturesPricing: null,
  contentFaqLegal: null,
  contactCtaNewsletter: null,
  footer: null,
  siteOverlays: null,
  brandingSeoPages: null,
};

export function useTemplateData(): TemplateData {
  const [data, setData] = useState<TemplateData>(INITIAL);
  const fetchedIdRef = useRef<number | null>(null);

  // ---------------------------------------------------------------------------
  // fetch all 12 API groups in parallel for a given websiteId
  // ---------------------------------------------------------------------------
  const fetchAll = useCallback(async (id: number) => {
    fetchedIdRef.current = id;

    setData((prev) => ({ ...prev, isLoading: true, websiteId: id }));

    try {
      const [
        topHeaderNav,
        heroCarousel,
        trustedBrandLogos,
        statsPartners,
        aboutTeamMilestones,
        reviewsPortfolioGallery,
        servicesFeaturesPricing,
        contentFaqLegal,
        contactCtaNewsletter,
        footer,
        siteOverlays,
        brandingSeoPages,
      ] = await Promise.all([
        templateApi.topHeaderNav(id),
        templateApi.heroCarousel(id),
        templateApi.trustedBrandLogos(id),
        templateApi.statsPartners(id),
        templateApi.aboutTeamMilestones(id),
        templateApi.reviewsPortfolioGallery(id),
        templateApi.servicesFeaturesPricing(id),
        templateApi.contentFaqLegal(id),
        templateApi.contactCtaNewsletter(id),
        templateApi.footer(id),
        templateApi.siteOverlays(id),
        templateApi.brandingSeoPages(id),
      ]);

      setData((prev) => ({
        ...prev,
        isLoading: false,
        topHeaderNav,
        heroCarousel,
        trustedBrandLogos,
        statsPartners,
        aboutTeamMilestones,
        reviewsPortfolioGallery,
        servicesFeaturesPricing,
        contentFaqLegal,
        contactCtaNewsletter,
        footer,
        siteOverlays,
        brandingSeoPages,
      }));
    } catch {
      setData((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  // ---------------------------------------------------------------------------
  // postMessage listener
  // ---------------------------------------------------------------------------
  useEffect(() => {
    // Signal to parent that we are ready
    if (window.parent !== window) {
      window.parent.postMessage({ action: 'REQUEST_TOKEN' }, '*');
      window.parent.postMessage({ action: 'REQUEST_WEBSITE_ID' }, '*');
      window.parent.postMessage({ action: 'REQUEST_USER_WEBSITE_ID' }, '*');
      window.parent.postMessage({ action: 'REQUEST_CAN_EDIT' }, '*');
    }

    const handler = (event: MessageEvent) => {
      const { action } = event.data ?? {};
      if (!action) return;

      if (action === 'PREVIEW_MODE' && event.data.isPreview === true) {
        // Reset to static defaults
        fetchedIdRef.current = null;
        localStorage.removeItem('website_id');
        localStorage.removeItem('user_website_id');
        localStorage.setItem('can_edit', 'false');
        setData({ ...INITIAL });
        return;
      }

      if (action === 'APPLY_PREVIEW_SNAPSHOT' && event.data.snapshot && typeof event.data.snapshot === 'object') {
        setData((prev) => ({
          ...prev,
          previewSnapshot: event.data.snapshot as AdminPreviewSnapshot,
        }));
        return;
      }

      if (action === 'REFRESH_DATA' || action === 'REFRESH_TEMPLATE_DATA') {
        setData((prev) => ({ ...prev, previewSnapshot: null }));
        const storedId = localStorage.getItem('website_id') || localStorage.getItem('user_website_id');
        if (storedId) {
          fetchedIdRef.current = null; // force re-fetch
          fetchAll(Number(storedId));
        }
        return;
      }

      if (action === 'SET_API_BASE' && typeof event.data.apiBase === 'string') {
        setTemplateServiceApiBaseFromParent(event.data.apiBase);
        const storedId = localStorage.getItem('website_id') || localStorage.getItem('user_website_id');
        if (storedId) {
          fetchedIdRef.current = null;
          fetchAll(Number(storedId));
        }
        return;
      }

      if (action === 'SET_TOKEN' && event.data.token) {
        localStorage.setItem('access_token', event.data.token);
        if (event.data.userData) {
          localStorage.setItem('user_data', typeof event.data.userData === 'string'
            ? event.data.userData
            : JSON.stringify(event.data.userData));
        }
        // Re-fetch if we already have a websiteId
        const storedId = localStorage.getItem('website_id') || localStorage.getItem('user_website_id');
        if (storedId) {
          fetchedIdRef.current = null;
          fetchAll(Number(storedId));
        }
        return;
      }

      if (action === 'SET_WEBSITE_ID' && event.data.websiteId) {
        const id = Number(event.data.websiteId);
        localStorage.setItem('website_id', String(id));
        fetchedIdRef.current = null;
        fetchAll(id);
        return;
      }

      if (action === 'SET_USER_WEBSITE_ID' && event.data.userWebsiteId) {
        const id = Number(event.data.userWebsiteId);
        localStorage.setItem('user_website_id', String(id));
        // Use this id if no website_id is set
        const existingId = localStorage.getItem('website_id');
        fetchedIdRef.current = null;
        fetchAll(existingId ? Number(existingId) : id);
        return;
      }

      if (action === 'SET_CAN_EDIT') {
        const canEdit = Boolean(event.data.canEdit);
        localStorage.setItem('can_edit', canEdit ? 'true' : 'false');
        setData((prev) => ({ ...prev, canEdit }));
        return;
      }
    };

    window.addEventListener('message', handler);

    const params = new URLSearchParams(window.location.search);
    const waPreview = params.get('wa_preview') === '1';
    const qWebsiteId = params.get('websiteId');
    const restoredId = localStorage.getItem('website_id') || localStorage.getItem('user_website_id');
    const restoredCanEdit = localStorage.getItem('can_edit') === 'true';

    let idToFetch: number | null = null;
    if (waPreview && qWebsiteId) {
      const n = Number(qWebsiteId);
      if (Number.isFinite(n) && n > 0) {
        localStorage.setItem('website_id', String(n));
        idToFetch = n;
      }
    }
    if (idToFetch == null && restoredId) {
      idToFetch = Number(restoredId);
    }

    setData((prev) => ({ ...prev, canEdit: restoredCanEdit }));
    if (idToFetch != null && Number.isFinite(idToFetch) && idToFetch > 0) {
      fetchAll(idToFetch);
    }

    return () => window.removeEventListener('message', handler);
  }, [fetchAll]);

  return data;
}
