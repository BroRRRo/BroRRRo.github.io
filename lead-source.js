(() => {
  if (window.colizeumLeadSource) return;

  const storageKey = 'colizeumLeadSource';
  const sessionTimeout = 30 * 60 * 1000;
  const googleCampaigns = {
    '24462840850': 'CUMPLEANOS',
    '24622251004': 'SEARCH_LEADS',
    '23691781130': 'LOCAL_MAX3',
  };
  const sourceCodes = new Set([
    'GOOGLE_ADS', 'GOOGLE_MAPS', 'GOOGLE_ORGANICO', 'OTRO_ORGANICO', 'SOCIAL_ADS',
    'OTRA_PUBLICIDAD', 'REDES_SOCIALES', 'OTRA_CAMPANA', 'REFERENCIA_WEB',
    'DIRECTO_SIN_REFERENCIA', 'ORIGEN_DESCONOCIDO',
  ]);
  const normalize = value => String(value || '').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '_');

  function campaignCode(params) {
    const id = params.get('gad_campaignid') || params.get('utm_id');
    if (Object.hasOwn(googleCampaigns, id)) return googleCampaigns[id];
    const name = normalize(params.get('utm_campaign'));
    if (/^cumpleanos(?:_|$)/.test(name)) return 'CUMPLEANOS';
    if (/^search_leads(?:_|$)/.test(name)) return 'SEARCH_LEADS';
    if (/^local_(?:store_visits|performance_max|max3)/.test(name)) return 'LOCAL_MAX3';
    return '';
  }

  function sourceFromVisit() {
    const params = new URL(location.href).searchParams;
    const source = normalize(params.get('utm_source'));
    const medium = normalize(params.get('utm_medium'));
    const campaign = campaignCode(params);
    const paid = /^(cpc|ppc|paid(?:_|$)|cpm|display|retargeting|remarketing|sem)/.test(medium);
    const google = /^(google(?:_|$)|adwords|googleads)/.test(source);
    const maps = /^(google_maps|google_business_profile|google_my_business|gbp|gmb|maps)$/.test(source) ||
      /^(google_maps|google_business_profile|gbp|gmb|maps)$/.test(normalize(params.get('utm_campaign')));
    const social = /^(facebook|instagram|meta|fb|ig|tiktok)(?:_|$)/.test(source);

    if (['gclid', 'gbraid', 'wbraid', 'dclid', 'gad_campaignid', 'gad_source'].some(key => params.get(key)) ||
        (paid && google)) return {source: 'GOOGLE_ADS', campaign};
    if (paid || params.get('msclkid')) {
      return {source: social ? 'SOCIAL_ADS' : 'OTRA_PUBLICIDAD'};
    }
    if (maps) return {source: 'GOOGLE_MAPS'};
    if (source && medium === 'organic') return {source: google ? 'GOOGLE_ORGANICO' : 'OTRO_ORGANICO'};
    if (social) return {source: 'REDES_SOCIALES'};
    if (source || medium) return {source: 'OTRA_CAMPANA'};

    if (!document.referrer) return null;
    const referrer = new URL(document.referrer);
    const host = referrer.hostname.toLowerCase();
    if (host.replace(/^www\./, '') === location.hostname.replace(/^www\./, '')) return null;
    if (/^maps\.google\./.test(host) || host === 'maps.app.goo.gl') return {source: 'GOOGLE_MAPS'};
    if (/(^|\.)google\.(?:[a-z]{2,3}\.)?[a-z]{2,3}$/.test(host)) {
      return {source: /^\/maps(?:\/|$)/.test(referrer.pathname) ? 'GOOGLE_MAPS' : 'GOOGLE_ORGANICO'};
    }
    if (/(^|\.)(bing\.com|duckduckgo\.com|search\.yahoo\.com|yandex\.(?:com|ru))$/.test(host)) {
      return {source: 'OTRO_ORGANICO'};
    }
    if (/(^|\.)(facebook\.com|instagram\.com|tiktok\.com|t\.co|x\.com|linkedin\.com)$/.test(host)) {
      return {source: 'REDES_SOCIALES'};
    }
    return {source: 'REFERENCIA_WEB'};
  }

  const visit = sourceFromVisit();
  const fallback = {source: document.referrer ? 'ORIGEN_DESCONOCIDO' : 'DIRECTO_SIN_REFERENCIA'};
  let current = visit || fallback;

  function updateConsent(analyticsGranted) {
    current = visit || fallback;
    try {
      if (!analyticsGranted) {
        sessionStorage.removeItem(storageKey);
        return;
      }
      if (!visit) {
        const saved = JSON.parse(sessionStorage.getItem(storageKey));
        const age = Date.now() - saved?.updatedAt;
        if (sourceCodes.has(saved?.source) && age >= 0 && age < sessionTimeout) {
          current = {source: saved.source, campaign: Object.values(googleCampaigns).includes(saved.campaign) ? saved.campaign : ''};
        }
      }
      sessionStorage.setItem(storageKey, JSON.stringify({...current, updatedAt: Date.now()}));
    } catch {
      // The current page's source is available even when browser storage is blocked.
    }
  }

  function birthdayMessage(language, placement) {
    return ['Origen: BDAY', current.source, current.campaign, language.toUpperCase(), placement.toUpperCase()]
      .filter(Boolean).join(' | ');
  }

  window.colizeumLeadSource = {updateConsent, birthdayMessage};
  updateConsent(window.colizeumGoogleAds?.hasAnalyticsConsent() === true);
})();
