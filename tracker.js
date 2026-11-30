(() => {
  const key = "wedfactory-metrics-v1";
  const preferenceKey = "wedfactory-analytics-consent-v1";
  const labels = {
    site_view: "Просмотры страницы",
    catalog_open: "Переходы в каталог",
    category_filter: "Выбор категории",
    catalog_search: "Поиск по каталогу",
    catalog_more: "Показ дополнительных позиций",
    item_add: "Добавления в список",
    item_remove: "Удаления из списка",
    quote_open: "Открытия запроса",
    quote_start: "Начало заполнения запроса",
    quote_ready: "Сформированные запросы",
    quote_copy: "Копирования запроса",
    lead_sent: "Заявки, принятые сервером",
    lead_error: "Ошибки отправки заявки",
    contacts_open: "Переходы к контактам",
    contact_phone: "Клики по номеру телефона",
    contact_telegram: "Переходы в Telegram",
    contact_max: "Переходы в MAX",
    contact_instagram: "Переходы в Instagram",
    contact_pinterest: "Переходы в Pinterest"
  };
  const metrics = new Map(Object.keys(labels).map((event) => [event, 0]));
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
  const dialog = document.getElementById("metrics");
  document.getElementById("metrics-open").addEventListener("click", () => {
    refresh();
    const rows = [...metrics].map(([event, count]) => {
      const row = document.createElement("div");
      const label = document.createElement("dt");
      const value = document.createElement("dd");
      label.textContent = labels[event];
      value.textContent = count;
      row.append(label, value);
      return row;
    });
    document.getElementById("metrics-rows").replaceChildren(...rows);
    dialog.showModal();
  });
  document.getElementById("metrics-close").addEventListener("click", () => dialog.close());
  document.getElementById("metrics-export").addEventListener("click", () => {
    refresh();
    const rows = [...metrics].map(([event, count]) => [event, labels[event], count].join(";"));
    const csv = new Blob(["\ufeff", "event;Действие;Количество\r\n", rows.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(csv);
    link.download = "wedfactory-metrics.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });

  window.trackWedfactory = track;
  track("site_view");
})();
