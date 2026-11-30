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
}

function changeSelection(id) {
  if (selection.has(id)) selection.delete(id);
  else selection.add(id);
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
    limit = pageSize;
    renderCatalog();
  });
  $("filters").append(button);
});

query.addEventListener("input", () => {
  limit = pageSize;
  renderCatalog();
});
$("more").addEventListener("click", () => {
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
}));
$("close").addEventListener("click", () => basket.close());
$("quote").addEventListener("input", invalidateDraft);
$("quote").addEventListener("submit", (event) => {
  event.preventDefault();
  const date = $("date").value.split("-").reverse().join(".");
  const venue = $("venue").value.trim();
  const products = [...selection].map((id) => {
    const item = productById.get(id);
    return "• " + item.name + " — " + priceText(item.price);
  });
  $("message").value = [
    "Здравствуйте! Хочу уточнить условия аренды декора на " + date + ".",
    venue ? "Площадка или город — " + venue + "." : "",
    ...products,
    "Подскажите, пожалуйста, что доступно на эту дату, какова итоговая стоимость и возможна ли доставка?"
  ].filter(Boolean).join("\n");
  $("draft").hidden = false;
  $("panel-status").textContent = "";
  $("message").focus();
});
$("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("message").value);
    $("panel-status").textContent = "Текст скопирован.";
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
