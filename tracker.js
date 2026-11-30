(() => {
  const key = "wedfactory-metrics-v1";
  const preferenceKey = "wedfactory-analytics-consent-v1";
  const events = [
    "site_view",
    "catalog_open",
    "category_filter",
    "catalog_search",
    "catalog_more",
    "item_add",
    "item_remove",
    "quote_open",
    "quote_start",
    "quote_ready",
    "quote_copy",
    "lead_sent",
    "lead_error",
    "contacts_open",
    "contact_phone",
    "contact_telegram",
    "contact_max",
    "contact_instagram",
    "contact_pinterest"
  ];
  const metrics = new Map(events.map((event) => [event, 0]));
  const counterId = Number(window.wedfactoryConfig.metricaId);
  const hasCounter = Number.isSafeInteger(counterId) && counterId > 0;
  let externalEnabled = false;
  let initialized = false;

  function readLocal(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function writeLocal(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Memory remains available. */ }
  }

  function refresh() {
    try {
      const saved = JSON.parse(readLocal(key)) || {};
      for (const event of metrics.keys()) {
        if (Number.isSafeInteger(saved[event]) && saved[event] >= 0) {
          metrics.set(event, Math.max(metrics.get(event), saved[event]));
        }
      }
    } catch { /* Start from the counts retained in this tab. */ }
  }

  function track(event) {
    if (!metrics.has(event)) return;
    refresh();
    metrics.set(event, metrics.get(event) + 1);
    writeLocal(key, JSON.stringify(Object.fromEntries(metrics)));
    if (externalEnabled && event !== "site_view") window.ym(counterId, "reachGoal", event);
  }

  const toggle = document.getElementById("analytics-opt-in");
  toggle.closest("label").hidden = !hasCounter;

  function applyPreference() {
    externalEnabled = toggle.checked;
    if (!externalEnabled) {
      if (initialized) window.location.reload();
      return;
    }
    if (initialized) return;
    initialized = true;
    window.ym = window.ym || function() {
      (window.ym.a = window.ym.a || []).push(arguments);
    };
    window.ym.l = Date.now();
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://mc.yandex.ru/metrika/tag.js";
    document.head.append(script);
    window.ym(counterId, "init", {
      clickmap: false, trackLinks: false, webvisor: false, accurateTrackBounce: false
    });
  }

  if (hasCounter) {
    toggle.checked = readLocal(preferenceKey) === "yes";
    if (toggle.checked) applyPreference();
    toggle.addEventListener("change", () => {
      writeLocal(preferenceKey, toggle.checked ? "yes" : "no");
      applyPreference();
    });
  }

  document.addEventListener("click", (event) => {
    const control = event.target.closest("[data-track]");
    if (control) track(control.dataset.track);
  });
  window.trackWedfactory = track;
  track("site_view");
})();
