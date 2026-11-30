const $ = (id) => document.getElementById(id);
const basket = $("basket");
const cards = $("cards");
const query = $("query");
const categories = ["Все", "Президиум", "Гостевые столы", "Мебель и текстиль", "Арки и конструкции"];
const pageSize = 9;
const amount = new Intl.NumberFormat("ru-RU");
const productById = new Map(catalog.map((item) => [item.id, item]));
const storageKey = "wedfactory-demo-selection-v1";
const selection = new Set();
let selectedCategory = "Все";
let limit = pageSize;
const track = window.trackWedfactory;
const quote = $("quote");
const submit = $("quote-submit");
const method = $("contact-method");
const contact = $("contact-value");
const contactOptions = {
  phone: { label: "Номер телефона", type: "tel", autocomplete: "tel" },
  telegram: { label: "Имя пользователя в Telegram", type: "text", autocomplete: "off", placeholder: "@username" },
  email: { label: "Электронная почта", type: "email", autocomplete: "email" }
};
let leadEndpoint;
let sending = false;
let started = false;
let lastAttempt;
let finishedFingerprint;
let searchTimer;
try {
  const endpoint = new URL(window.wedfactoryConfig.leadEndpoint);
  if (endpoint.protocol === "https:") leadEndpoint = endpoint.href;
} catch { /* The unconfigured demo prepares a shareable request. */ }

if (leadEndpoint) {
  submit.textContent = "Отправить запрос";
  $("quote-note").textContent = "Укажите дату и контакт. Менеджер сможет ответить выбранным способом.";
  $("open-telegram").hidden = true;
}

function updateContactField() {
  const { label, type, autocomplete, placeholder = "" } = contactOptions[method.value];
  $("contact-label").textContent = label;
  contact.type = type;
  contact.autocomplete = autocomplete;
  contact.placeholder = placeholder;
  contact.value = "";
  contact.setCustomValidity("");
}

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(saved)) {
    saved.filter((id) => productById.has(id)).forEach((id) => selection.add(id));
  }
} catch {
  // The current session still works when storage is unavailable.
}

function priceText(price) {
  return price === null ? "Условия уточняются" : amount.format(price) + " ₽";
}

function updateCardButton(button, item) {
  const active = selection.has(item.id);
  button.textContent = active ? "В списке" : "В список";
  button.setAttribute("aria-pressed", String(active));
  button.setAttribute("aria-label", button.textContent + " — " + item.name);
}

function setPhoto(img, source, size) {
  img.addEventListener("error", () => {
    img.src = source;
  }, { once: true });
  img.src = source.replace(/\/([^/]+)$/, "/-/resize/" + size + "x/-/format/webp/$1");
}

function filteredProducts() {
  const normalize = (value) => value.toLowerCase().replaceAll("ё", "е");
  const words = normalize(query.value.trim()).split(/\s+/);
  return catalog.filter((item) => {
    const matchesCategory = selectedCategory === "Все" || item.category === selectedCategory;
    const terms = normalize(item.name + " " + item.description + " " + item.category);
    return matchesCategory && words.every((word) => terms.includes(word));
  });
}

function renderCatalog(appendFrom = 0) {
  const matches = filteredProducts();
  const fragment = document.createDocumentFragment();
  matches.slice(appendFrom, limit).forEach((item) => {
    const card = $("card-template").content.cloneNode(true);
    setPhoto(card.querySelector("img"), item.image, 720);
    card.querySelector(".card-category").textContent = item.category;
    card.querySelector("h3").textContent = item.name;
    card.querySelector(".description").textContent = item.description;
    card.querySelector(".price").textContent = priceText(item.price);
    const button = card.querySelector(".add");
    button.dataset.product = item.id;
    updateCardButton(button, item);
    fragment.append(card);
  });
  if (!appendFrom) cards.replaceChildren();
  cards.append(fragment);
  $("more").hidden = matches.length <= limit;
  $("result").textContent = matches.length
    ? "Показано " + Math.min(matches.length, limit) + " из " + matches.length
    : "Ничего не найдено. Попробуйте другой запрос или выберите «Все».";
}

function renderBasket() {
  const fragment = document.createDocumentFragment();
  const products = [...selection].map((id) => productById.get(id));
  products.forEach((item) => {
    const row = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = item.name + " · " + priceText(item.price);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "button outline";
    remove.textContent = "Убрать";
    remove.setAttribute("aria-label", "Убрать — " + item.name);
    remove.addEventListener("click", () => {
      const index = [...$("items").querySelectorAll("button")].indexOf(remove);
      changeSelection(item.id);
      const remaining = $("items").querySelectorAll("button");
      (remaining[index] || remaining[index - 1] || $("close")).focus();
    });
    row.append(text, remove);
    fragment.append(row);
  });
  if (!products.length) {
    const empty = document.createElement("li");
    empty.textContent = "Список пока пуст. Можно подготовить общий запрос на вашу дату.";
    fragment.append(empty);
  }
  $("items").replaceChildren(fragment);
  const total = products.reduce((sum, item) => sum + (item.price ?? 0), 0);
  $("total").textContent = total ? "По указанным ценам · " + priceText(total) : "";
  $("count").textContent = selection.size;
}

function invalidateDraft() {
  $("draft").hidden = true;
  $("message").value = "";
  $("panel-status").textContent = "";
  if (!sending) submit.disabled = false;
}

function changeSelection(id) {
  if (selection.has(id)) selection.delete(id);
  else selection.add(id);
  track(selection.has(id) ? "item_add" : "item_remove");
  try {
    localStorage.setItem(storageKey, JSON.stringify([...selection]));
  } catch {
    // Selection is still retained until the page closes.
  }
  const item = productById.get(id);
  const button = cards.querySelector('[data-product="' + id + '"]');
  if (button) updateCardButton(button, item);
  renderBasket();
  invalidateDraft();
  $("announcer").textContent = item.name + (selection.has(id) ? " добавлено в список." : " удалено из списка.");
}

categories.forEach((category) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "button outline";
  button.textContent = category;
  button.setAttribute("aria-pressed", String(category === selectedCategory));
  button.addEventListener("click", () => {
    $("filters").querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    selectedCategory = category;
    track("category_filter");
    limit = pageSize;
    renderCatalog();
  });
  $("filters").append(button);
});

query.addEventListener("input", () => {
  clearTimeout(searchTimer);
  if (query.value.trim()) searchTimer = setTimeout(() => track("catalog_search"), 550);
  limit = pageSize;
  renderCatalog();
});
$("more").addEventListener("click", () => {
  track("catalog_more");
  const previousLimit = limit;
  limit += pageSize;
  renderCatalog(previousLimit);
  cards.querySelectorAll(".add")[previousLimit]?.focus();
});
cards.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product]");
  if (button) changeSelection(Number(button.dataset.product));
});
document.querySelectorAll("[data-open]").forEach((button) => button.addEventListener("click", (event) => {
  basket.toggleAttribute("data-motion", event.detail > 0);
  basket.showModal();
  track("quote_open");
}));
$("close").addEventListener("click", () => basket.close());
method.addEventListener("change", updateContactField);
quote.addEventListener("input", () => {
  contact.setCustomValidity("");
  invalidateDraft();
  if (!started) {
    started = true;
    track("quote_start");
  }
});
quote.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (sending) return;
  const value = contact.value.trim();
  const contactLabel = contactOptions[method.value].label;
  const digits = value.replace(/[^0-9]/g, "");
  if (!value || (method.value === "phone" && (digits.length < 7 || digits.length > 15))) {
    contact.setCustomValidity(method.value === "phone" ? "Проверьте номер телефона." : "Укажите контакт для ответа.");
    contact.reportValidity();
    return;
  }
  const products = [...selection].map((id) => productById.get(id));
  const payload = {
    source: "wedfactory-decor",
    event_date: $("date").value,
    venue: $("venue").value.trim(),
    contact_method: method.value,
    contact: value,
    items: products.map(({ id, name, price }) => ({ id, name, price }))
  };
  const fingerprint = JSON.stringify(payload);
  if (leadEndpoint && fingerprint === finishedFingerprint) {
    $("panel-status").textContent = "Этот запрос уже принят.";
    return;
  }
  if (fingerprint !== lastAttempt?.fingerprint) {
    lastAttempt = { fingerprint, id: crypto.randomUUID() };
    track("quote_ready");
  }
  const date = payload.event_date.split("-").reverse().join(".");
  const message = [
    "Здравствуйте! Хочу уточнить условия аренды декора на " + date + ".",
    payload.venue ? "Площадка или город — " + payload.venue + "." : "",
    ...products.map((item) => "• " + item.name + " — " + priceText(item.price)),
    contactLabel + " для ответа — " + value + ".",
    "Подскажите наличие на эту дату, итоговую стоимость и условия доставки."
  ].filter(Boolean).join("\n");
  if (!leadEndpoint) {
    $("message").value = message;
    $("draft").hidden = false;
    $("message").focus();
    return;
  }

  sending = true;
  const controls = [...quote.elements];
  controls.forEach((control) => { control.disabled = true; });
  quote.setAttribute("aria-busy", "true");
  $("panel-status").textContent = "Отправляем запрос…";
  try {
    const response = await fetch(leadEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...payload, request_id: lastAttempt.id, message }),
      signal: AbortSignal.timeout(12000)
    });
    if (!response.ok) throw new Error("Lead request was rejected");
    finishedFingerprint = fingerprint;
    track("lead_sent");
    $("panel-status").textContent = "Запрос принят. Ожидайте ответа по указанному контакту.";
  } catch {
    track("lead_error");
    $("panel-status").textContent = "Не удалось подтвердить отправку. Повторите попытку.";
  } finally {
    sending = false;
    controls.forEach((control) => { control.disabled = false; });
    quote.removeAttribute("aria-busy");
  }
});
$("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("message").value);
    track("quote_copy");
    $("panel-status").textContent = "Текст скопирован. Вставьте его в чат компании и отправьте.";
  } catch {
    $("message").focus();
    $("message").select();
    $("panel-status").textContent = "Текст выделен. Скопируйте его вручную.";
  }
});

setPhoto($("hero-image"), coverImage, 1400);
setPhoto($("rent-image"), productById.get(5).image, 900);
renderCatalog();
renderBasket();
