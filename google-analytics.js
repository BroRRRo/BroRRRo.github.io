(() => {
  if (window.colizeumAnalytics || window.colizeumLanguageRedirecting) return;

  const measurementId = 'G-L344GSYSEL';
  const disableKey = 'ga-disable-' + measurementId;
  const attributionKeys = [
    'utm_id', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
    'utm_source_platform', 'gclid', 'dclid', 'gbraid', 'wbraid',
  ];
  const publicQueryKeys = new Set([
    ...attributionKeys, 'lang', '_gl', 'gad_source', 'gad_campaignid',
    'fbclid', 'msclkid', 'ttclid', 'gtm_debug',
  ]);
  const hasPublicQuery = url => [...url.searchParams.keys()].every(key => publicQueryKeys.has(key));
  const pageCanBeMeasured = hasPublicQuery(new URL(location.href)) &&
    (!document.referrer || hasPublicQuery(new URL(document.referrer)));
  const languages = new Set(['es', 'ca', 'ru', 'zh', 'en']);
  let configured = false;

  function pageContext() {
    const current = new URL(location.href);
    const pageLocation = new URL(current.pathname, current.origin);
    for (const key of attributionKeys) {
      const value = current.searchParams.get(key);
      if (value) pageLocation.searchParams.set(key, value);
    }
    const language = document.documentElement.lang.split('-')[0];
    const pageType = document.body?.dataset.page ||
      ({'/contacto/': 'contact', '/sobre-colizeum/': 'about'}[current.pathname] || 'home');
    return {page_location: pageLocation.href, page_type: pageType, site_language: languages.has(language) ? language : 'es'};
  }

  function safeReferrer() {
    if (!document.referrer) return '';
    const referrer = new URL(document.referrer);
    return referrer.origin === location.origin ? referrer.origin + referrer.pathname : referrer.origin;
  }

  function track(name, parameters = {}) {
    if (window[disableKey]) return false;
    const context = pageContext();
    if (!configured) {
      configured = true;
      window.gtag('config', measurementId, {
        page_location: context.page_location,
        page_referrer: safeReferrer(),
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
    }
    if (name) window.gtag('event', name, {...context, ...parameters, send_to: measurementId});
    return true;
  }

  window[disableKey] = true;
  window.colizeumAnalytics = {track};
  window.colizeumGoogleAds.onAnalyticsConsent = granted => {
    window[disableKey] = !granted || !pageCanBeMeasured;
    if (!window[disableKey] && document.readyState !== 'loading') track();
  };
  window.colizeumGoogleAds.onAnalyticsConsent(window.colizeumGoogleAds.hasAnalyticsConsent());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => track(), {once: true});

  const bookingForms = '[data-birthday-form], [data-corporate-form]';
  const bookingLinks = '[data-birthday-request], [data-corporate-send]';
  const startedForms = new WeakSet();
  document.addEventListener('input', event => {
    const form = event.target.closest?.(bookingForms);
    if (form && !startedForms.has(form) && track('booking_form_start')) startedForms.add(form);
  });

  document.addEventListener('toggle', event => {
    const item = event.target;
    if (!item.open || !item.matches('.birthday-faq details, .corporate-faq details')) return;
    const items = [...item.closest('section').querySelectorAll('details')];
    track('faq_open', {question_number: items.indexOf(item) + 1});
  }, true);

  const controlledClicks = [
    ['[data-package-pick]', 'birthday_package_select', 'package_name', 'packagePick', ['standard', 'premium', 'vip']],
    ['[data-corporate-pick]', 'corporate_format_select', 'format_name', 'corporatePick', ['casual', 'tournament', 'custom', 'benefit']],
    ['.language-switch [data-lang]', 'language_select', 'selected_language', 'lang', [...languages]],
  ];
  const sectionEvents = {
    '#precios': 'prices_click',
    '#paquetes': 'birthday_packages_click',
    '#formatos': 'corporate_formats_click',
    '#reserva': 'booking_section_click',
    '#propuesta': 'booking_section_click',
    '#galeria': 'gallery_section_click',
  };

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || !(event.target instanceof Element)) return;
    for (const [selector, name, key, attribute, allowed] of controlledClicks) {
      const value = event.target.closest(selector)?.dataset[attribute];
      if (allowed.includes(value)) {
        track(name, {[key]: value});
        return;
      }
    }

    const link = event.target.closest('a[href]');
    if (!link || link.getAttribute('aria-disabled') === 'true' || link.hasAttribute('download')) return;
    const url = new URL(link.href, location.href);
    if (url.protocol === 'whatsapp:' ||
      (url.protocol === 'https:' && ['wa.me', 'api.whatsapp.com'].includes(url.hostname))) {
      const fromForm = link.matches(bookingLinks) || link.dataset.analyticsPlacement === 'form';
      const placement = fromForm ? 'form' :
        (['hero', 'reserva', 'footer'].includes(link.dataset.adsPlacement) ? link.dataset.adsPlacement :
          (link.closest('footer') ? 'footer' : link.closest('header') ? 'header' :
            link.closest('.contact-cards, .contact-links, .contact-list, #contacto') ? 'contact' : 'body'));
      track('whatsapp_click', {placement});
      if (fromForm) track('booking_whatsapp_click');
    } else if (url.protocol === 'tel:') {
      track('phone_click');
    } else if (url.protocol === 'mailto:') {
      track('email_click');
    } else if (url.protocol === 'https:' &&
      (url.hostname === 'maps.app.goo.gl' || url.hostname === 'maps.google.com' ||
        (url.hostname === 'www.google.com' && /^\/maps(?:\/|$)/.test(url.pathname)))) {
      track('directions_click');
    } else if (url.protocol === 'https:' && ['apps.apple.com', 'play.google.com'].includes(url.hostname)) {
      track('app_store_click', {store: url.hostname === 'apps.apple.com' ? 'ios' : 'android'});
    } else if (url.origin === location.origin && Object.hasOwn(sectionEvents, url.hash)) {
      track(sectionEvents[url.hash]);
    }
  });
})();
