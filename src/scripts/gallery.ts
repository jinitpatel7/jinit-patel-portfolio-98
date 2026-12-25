const sheet = document.querySelector<HTMLElement>("[data-sheet]");
const dialog = document.querySelector<HTMLDialogElement>("#viewer");

if (sheet && dialog) {
  const image = dialog.querySelector("img")!;
  const stage = dialog.querySelector<HTMLElement>("[data-stage]")!;
  const caption = dialog.querySelector<HTMLElement>("[data-caption]")!;
  const count = dialog.querySelector<HTMLElement>("[data-count]")!;
  const project = dialog.querySelector<HTMLAnchorElement>("[data-project]")!;
  const total = document.querySelector<HTMLElement>("[data-total]")!;
  const items = [...sheet.querySelectorAll<HTMLElement>("[data-filter]")];
  const buttons = [...document.querySelectorAll<HTMLButtonElement>("[data-show]")];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const visible = () => items.filter((item) => !item.hidden);
  const link = (item: HTMLElement) => item.querySelector<HTMLAnchorElement>("a[data-photo]")!;
  let index = 0;

  const setUrl = (hash = "") => {
    const filter = buttons.find((button) => button.getAttribute("aria-pressed") === "true")?.dataset.show;
    history.replaceState(null, "", location.pathname + (filter && filter !== "all" ? `?show=${filter}` : "") + hash);
  };

  const filterBy = (name: string) => {
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.show === name)));
    items.forEach((item) => (item.hidden = name !== "all" && item.dataset.filter !== name));
    total.textContent = `${visible().length} photos`;
  };

  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      const apply = () => {
        filterBy(button.dataset.show!);
        setUrl();
      };
      if (document.startViewTransition && !reduced.matches) document.startViewTransition(apply);
      else apply();
    }),
  );

  const show = (next: number) => {
    const all = visible();
    index = (next + all.length) % all.length;
    const item = all[index]!;
    const anchor = link(item);
    const thumb = item.querySelector("img")!;
    // Show the loaded thumbnail at once, then swap in the full photo.
    image.src = thumb.currentSrc || thumb.src;
    image.width = Number(anchor.dataset.width);
    image.height = Number(anchor.dataset.height);
    image.alt = thumb.alt;
    caption.textContent = anchor.dataset.photo!;
    count.textContent = `${index + 1} of ${all.length}`;
    project.hidden = !anchor.dataset.project;
    if (anchor.dataset.project) {
      project.href = `/projects/${anchor.dataset.project}`;
      project.querySelector("span")!.textContent = anchor.dataset.projectTitle!;
    }
    const full = new Image();
    full.src = anchor.href;
    full.decode().then(
      () => {
        if (visible()[index] === item) image.src = full.src;
      },
      () => undefined,
    );
    for (const neighbour of [index + 1, index - 1]) new Image().src = link(all[(neighbour + all.length) % all.length]!).href;
    setUrl(`#${item.id}`);
  };

  const open = (item: HTMLElement) => {
    show(visible().indexOf(item));
    if (!dialog.open) dialog.showModal();
  };

  sheet.addEventListener("click", (event) => {
    const anchor = (event.target as Element).closest<HTMLAnchorElement>("a[data-photo]");
    if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    open(anchor.closest<HTMLElement>("[data-filter]")!);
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
    setUrl();
    const item = visible()[index];
    if (!item) return;
    link(item).focus({ preventScroll: true });
    item.scrollIntoView({ block: "nearest" });
  });

  let startX = 0;
  let startY = 0;
  let fingers = 0;
  stage.addEventListener("touchstart", (event) => {
    fingers = Math.max(fingers, event.touches.length);
    startX = event.changedTouches[0]!.clientX;
    startY = event.changedTouches[0]!.clientY;
  }, { passive: true });
  stage.addEventListener("touchend", (event) => {
    if (event.touches.length) return;
    const pinched = fingers > 1;
    fingers = 0;
    if (pinched) return;
    const dx = event.changedTouches[0]!.clientX - startX;
    const dy = event.changedTouches[0]!.clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
  });

  const fromUrl = () => {
    const wanted = new URLSearchParams(location.search).get("show") ?? "all";
    filterBy(buttons.some((button) => button.dataset.show === wanted) ? wanted : "all");
    const item = items.find((candidate) => candidate.id === location.hash.slice(1));
    if (!item) return;
    if (item.hidden) filterBy("all");
    open(item);
  };
  window.addEventListener("hashchange", fromUrl);
  fromUrl();
}
