const reduced = matchMedia("(prefers-reduced-motion: reduce)");

// Clips play while their card is hovered or has keyboard focus.
document.querySelectorAll<HTMLElement>("[data-card]").forEach((card) => {
  const video = card.querySelector<HTMLVideoElement>("[data-preview] video");
  if (!video) return;
  const start = () => {
    if (reduced.matches) return;
    video.play().then(() => video.toggleAttribute("data-on", !video.paused), () => undefined);
  };
  const stop = () => {
    video.pause();
    video.removeAttribute("data-on");
  };
  card.addEventListener("pointerenter", (event) => event.pointerType === "mouse" && start());
  card.addEventListener("pointerleave", stop);
  card.addEventListener("focusin", (event) => (event.target as Element).matches(":focus-visible") && start());
  card.addEventListener("focusout", stop);
});

document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((button) => {
  const label = button.textContent;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy!);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Copy failed";
    }
    setTimeout(() => (button.textContent = label), 1800);
  });
});
