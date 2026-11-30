document.querySelectorAll("[data-venue]").forEach((trigger) => {
  const dialog = document.getElementById(trigger.dataset.venue);
  const picture = dialog.querySelector("[data-venue-image]");
  const counter = dialog.querySelector("[data-venue-count]");
  const thumbs = [...dialog.querySelectorAll("[data-venue-src]")];
  const title = dialog.querySelector("h2").textContent;
  let current = 0;
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  let photoAnimation;

  picture.addEventListener("load", () => {
    if (!dialog.open || !motion.matches) return;
    photoAnimation?.cancel();
    photoAnimation = picture.animate(
      [{ opacity: 0.7 }, { opacity: 1 }],
      { duration: 200, easing: getComputedStyle(dialog).getPropertyValue("--ease-out").trim() }
    );
  });

  function selectPhoto(index) {
    current = (index + thumbs.length) % thumbs.length;
    picture.src = thumbs[current].dataset.venueSrc;
    picture.alt = title + ", фото " + (current + 1);
    counter.textContent = (current + 1) + " из " + thumbs.length;
    thumbs.forEach((thumb, position) => thumb.setAttribute("aria-pressed", String(position === current)));
  }

  trigger.addEventListener("click", () => {
    thumbs.forEach((thumb) => {
      const image = thumb.querySelector("img");
      if (image.hasAttribute("src")) return;
      const original = thumb.dataset.venueSrc;
      image.addEventListener("error", () => { image.src = original; }, { once: true });
      image.src = original.replace("static.tildacdn.", "thb.tildacdn.").replace(/\/([^/]+)$/, "/-/resize/120x/$1");
    });
    selectPhoto(0);
    dialog.showModal();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
      return;
    }
    const thumb = event.target.closest("[data-venue-src]");
    const step = event.target.closest("[data-step]");
    if (thumb) selectPhoto(thumbs.indexOf(thumb));
    if (step) selectPhoto(current + Number(step.dataset.step));
  });

  dialog.addEventListener("close", () => trigger.focus());
});

