(() => {
  if (window.colizeumAnalytics || window.colizeumLanguageRedirecting) return;

  const measurementId = 'G-L344GSYSEL';
  const disableKey = 'ga-disable-' + measurementId;
  const attributionKeys = [
    'utm_id', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
    'utm_source_platform', 'gclid', 'dclid', 'gbraid', 'wbraid',
  ];
  const isBirthday = document.body?.dataset.page === 'birthday';
  const languages = new Set(['es', 'ca', 'ru', 'zh', 'en']);
  let configuredPersonalization;
  let personalizationGranted = false;
  let pageViewSent = false;

  function pageContext() {
    const current = new URL(location.href);
    const pageLocation = new URL(current.pathname, current.origin);
    for (const key of attributionKeys) {
      const value = current.searchParams.get(key);
      if (value && !/[@\r\n]/.test(value)) pageLocation.searchParams.set(key, value);
    }
    const language = document.documentElement.lang.split('-')[0];
    const pageType = document.body?.dataset.page ||
      ({'/contacto/': 'contact', '/sobre-colizeum/': 'about'}[current.pathname] || 'home');
    // Keep only attribution parameters. Never include a raw referrer query or URL fragment.
    return {page_location: pageLocation.href, page_referrer: safeReferrer(),
      page_type: pageType, site_language: languages.has(language) ? language : 'es'};
  }

  function safeReferrer() {
    if (!document.referrer) return '';
    const referrer = new URL(document.referrer);
    return referrer.origin === location.origin ? referrer.origin + referrer.pathname : referrer.origin;
  }

  function track(name, parameters = {}) {
    if (window[disableKey]) return false;
    const context = pageContext();
    if (configuredPersonalization !== personalizationGranted) {
      configuredPersonalization = personalizationGranted;
      window.gtag('config', measurementId, {
        page_location: context.page_location,
        page_referrer: context.page_referrer,
        send_page_view: false,
        allow_google_signals: personalizationGranted,
        allow_ad_personalization_signals: personalizationGranted,
      });
    }
    if (!pageViewSent) {
      pageViewSent = true;
      window.gtag('event', 'page_view', {...context, send_to: measurementId});
    }
    if (name) window.gtag('event', name, {...parameters, ...context, send_to: measurementId});
    return true;
  }

  const sectionViews = new Map([
    ['#precios h2', 'prices_view'],
    ['#paquetes h2', 'birthday_packages_view'],
    ['#formatos h2', 'corporate_formats_view'],
    ['#reserva h2', 'booking_section_view'],
    ['#propuesta h2', 'booking_section_view'],
  ]);
  const measuredSections = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio < 0.5 || measuredSections.has(entry.target)) continue;
      const event = sectionViews.get(entry.target.dataset.analyticsView);
      if (event && track(event)) {
        measuredSections.add(entry.target);
        observer.unobserve(entry.target);
      }
    }
  }, {threshold: 0.5});

  function startMeasurement() {
    if (!track()) return;
    for (const selector of sectionViews.keys()) {
      const heading = document.querySelector(selector);
      if (!heading || measuredSections.has(heading)) continue;
      heading.dataset.analyticsView = selector;
      observer.observe(heading);
    }
  }

  window[disableKey] = true;
  window.colizeumAnalytics = {track, contactPlacement};
  const consent = window.colizeumGoogleAds;
  consent.onAnalyticsConsent = (granted, personalized) => {
    window[disableKey] = !granted;
    personalizationGranted = personalized === true;
    if (window[disableKey]) observer.disconnect();
    else if (document.readyState !== 'loading') startMeasurement();
  };
  consent.onAnalyticsConsent(consent.hasAnalyticsConsent(), consent.hasPersonalizationConsent?.());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startMeasurement, {once: true});

  const bookingForms = '[data-birthday-form], [data-corporate-form]';
  const bookingLinks = '[data-birthday-request], [data-corporate-send]';
  const startedForms = new WeakSet();
  function onBookingEdit(event) {
    const form = event.target.closest?.(bookingForms);
    if (!form || startedForms.has(form) || event.target.id === 'terms-consent') return;
    if (isBirthday && !['players', 'package', 'date'].some(key => form.elements[key] === event.target)) return;
    if (!track('booking_form_start')) return;
    startedForms.add(form);
    if (isBirthday) track('birthday_form_start', {placement: 'form'});
  }
  document.addEventListener('input', onBookingEdit);
  document.addEventListener('change', onBookingEdit);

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

  function contactPlacement(link) {
    const recorded = link.dataset.analyticsPlacement;
    if (['form', 'hero', 'reserva', 'footer', 'header', 'contact', 'body'].includes(recorded)) return recorded;
    if (link.matches(bookingLinks)) return 'form';
    if (['hero', 'reserva', 'footer'].includes(link.dataset.adsPlacement)) return link.dataset.adsPlacement;
    if (link.closest('footer')) return 'footer';
    if (link.closest('header')) return 'header';
    if (link.closest('.contact-cards, .contact-links, .contact-list, #contacto, #ruta')) return 'contact';
    return 'body';
  }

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
      const placement = contactPlacement(link);
      track('whatsapp_click', {placement});
      track('contact_intent', {placement, contact_method: 'whatsapp'});
      if (placement === 'form') track('booking_whatsapp_click', {placement});
      // These GA4 events overlap. Only google-ads.js sends a conversion to Ads.
      if (isBirthday) {
        track('birthday_whatsapp_click', {placement});
        if (placement === 'form') track('birthday_form_whatsapp', {placement});
      }
    } else if (url.protocol === 'tel:') {
      const placement = contactPlacement(link);
      track('phone_click', {placement});
      track('contact_intent', {placement, contact_method: 'phone'});
      if (isBirthday) track('birthday_phone_click', {placement});
    } else if (url.protocol === 'mailto:') {
      track('email_click');
    } else if (url.protocol === 'https:' &&
      (url.hostname === 'maps.app.goo.gl' || url.hostname === 'maps.google.com' ||
        (url.hostname === 'www.google.com' && /^\/maps(?:\/|$)/.test(url.pathname)))) {
      track('directions_click', {placement: contactPlacement(link)});
    } else if (url.protocol === 'https:' && ['apps.apple.com', 'play.google.com'].includes(url.hostname)) {
      track('app_store_click', {store: url.hostname === 'apps.apple.com' ? 'ios' : 'android'});
    } else if (url.origin === location.origin && Object.hasOwn(sectionEvents, url.hash)) {
      track(sectionEvents[url.hash]);
    }
  });
})();
