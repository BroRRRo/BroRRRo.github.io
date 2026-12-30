(() => {
  if (window.colizeumGoogleAds) return;

  const storageKey = 'colizeumCookieConsent';
  const version = 2;
  const maxAge = 180 * 24 * 60 * 60 * 1000;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500,
  });

  const readConsent = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      const age = Date.now() - Date.parse(saved?.decidedAt);
      if (saved?.version !== version || !Number.isFinite(age) || age < 0 || age > maxAge) return null;
      return {
        version,
        necessary: true,
        preferences: saved.preferences === true,
        analytics: saved.analytics === true,
        marketing: saved.marketing === true,
        personalization: saved.personalization === true,
        thirdParty: saved.thirdParty === true,
        decidedAt: saved.decidedAt,
      };
    } catch {
      return null;
    }
  };

  let analyticsGranted = false;
  let personalizationGranted = false;
  const updateConsent = (choice = {}) => {
    analyticsGranted = choice.analytics === true;
    const advertising = choice.marketing === true ? 'granted' : 'denied';
    personalizationGranted = analyticsGranted && choice.marketing === true && choice.personalization === true;
    window.gtag('consent', 'update', {
      ad_storage: advertising,
      ad_user_data: advertising,
      ad_personalization: personalizationGranted ? 'granted' : 'denied',
      analytics_storage: analyticsGranted ? 'granted' : 'denied',
    });
    window.colizeumGoogleAds.onAnalyticsConsent?.(analyticsGranted, personalizationGranted);
  };

  window.colizeumGoogleAds = {
    version,
    readConsent,
    updateConsent,
    hasAnalyticsConsent: () => analyticsGranted,
    hasPersonalizationConsent: () => personalizationGranted,
  };
  const saved = readConsent();
  if (saved) updateConsent(saved);
  // Disable automatic views before the shared tag starts. google-analytics.js
  // sends one sanitized GA4 page_view after analytics consent.
  window.gtag('set', 'send_page_view', false);
  window.gtag('js', new Date());
  window.gtag('config', 'AW-17714465396');
})();
