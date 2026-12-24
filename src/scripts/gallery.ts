const wall = document.querySelector<HTMLElement>("[data-wall]");
const dialog = document.querySelector<HTMLDialogElement>("#lightbox");

if (wall && dialog) {
  const image = dialog.querySelector("img")!;
  const caption = dialog.querySelector<HTMLElement>("[data-caption]")!;
  const count = dialog.querySelector<HTMLElement>("[data-count]")!;
  const stage = dialog.querySelector<HTMLElement>("[data-stage]")!;
  const tiles = () => [...wall.querySelectorAll<HTMLAnchorElement>("a[data-photo]")];
  let index = 0;

  const show = (next: number) => {
    const all = tiles();
    index = (next + all.length) % all.length;
    const tile = all[index]!;
    const thumb = tile.querySelector("img")!;
    // Show the loaded thumbnail at once, then swap in the full photo.
    image.src = thumb.currentSrc || thumb.src;
    image.width = Number(tile.dataset.width);
    image.height = Number(tile.dataset.height);
    image.alt = thumb.alt;
    caption.textContent = tile.dataset.photo!;
    count.textContent = `${index + 1} of ${all.length}`;
    const full = new Image();
    full.src = tile.href;
    full.decode().then(
      () => {
        if (tiles()[index] === tile) image.src = full.src;
      },
      () => undefined,
    );
    for (const neighbour of [index + 1, index - 1]) {
      new Image().src = all[(neighbour + all.length) % all.length]!.href;
    }
  };

  wall.addEventListener("click", (event) => {
    const tile = (event.target as Element).closest<HTMLAnchorElement>("a[data-photo]");
    if (!tile || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(tiles().indexOf(tile));
    dialog.showModal();
  });

  dialog.querySelector("[data-prev]")!.addEventListener("click", () => show(index - 1));
  dialog.querySelector("[data-next]")!.addEventListener("click", () => show(index + 1));
  dialog.querySelector("[data-close]")!.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target === stage) dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });
  dialog.addEventListener("close", () => {
    const tile = tiles()[index];
    tile?.focus({ preventScroll: true });
    tile?.scrollIntoView({ block: "nearest" });
  });

  let startX = 0;
  let startY = 0;
  stage.addEventListener("touchstart", (event) => {
    startX = event.changedTouches[0]!.clientX;
    startY = event.changedTouches[0]!.clientY;
  }, { passive: true });
  stage.addEventListener("touchend", (event) => {
    const dx = event.changedTouches[0]!.clientX - startX;
    const dy = event.changedTouches[0]!.clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
  });

  document.querySelector("[data-shuffle]")?.addEventListener("click", () => {
    const items = [...wall.children];
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j]!, items[i]!];
    }
    const apply = () => wall.append(...items);
    if (document.startViewTransition && document.documentElement.dataset.motion !== "off") {
      document.startViewTransition(apply);
    } else apply();
  });
}
