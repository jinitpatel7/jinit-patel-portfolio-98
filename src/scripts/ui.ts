import "./background";

const root = document.documentElement;
const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked. The setting then lasts for this page only.
  }
};

const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
const themeButtons = document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]");
const motionButton = document.querySelector<HTMLButtonElement>("[data-motion-toggle]");

const syncControls = () => {
  const light = root.dataset.theme === "light";
  themeColor?.setAttribute("content", light ? "#b9d6ee" : "#08101f");
  themeButtons.forEach((button) => {
    const label = light ? "Switch to dusk theme" : "Switch to daylight theme";
    button.setAttribute("aria-label", label);
    button.title = label;
  });
  if (motionButton) motionButton.textContent = root.dataset.motion === "off" ? "Turn motion on" : "Turn motion off";
};

themeButtons.forEach((button) =>
  button.addEventListener("click", () => {
    const apply = () => {
      root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
      save("portfolio-theme", root.dataset.theme);
      syncControls();
    };
    if (document.startViewTransition && root.dataset.motion !== "off") document.startViewTransition(apply);
    else apply();
  }),
);

motionButton?.addEventListener("click", () => {
  root.dataset.motion = root.dataset.motion === "off" ? "on" : "off";
  save("portfolio-motion", root.dataset.motion);
  if (root.dataset.motion === "off") document.querySelectorAll("video").forEach((video) => video.pause());
  syncControls();
});
syncControls();

// Glass edges light up under the cursor.
let glowFrame = 0;
window.addEventListener(
  "pointermove",
  (event) => {
    if (event.pointerType !== "mouse" || glowFrame) return;
    glowFrame = requestAnimationFrame(() => {
      glowFrame = 0;
      const card = (event.target as Element | null)?.closest?.<HTMLElement>("[data-glow]");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - box.left}px`);
      card.style.setProperty("--my", `${event.clientY - box.top}px`);
    });
  },
  { passive: true },
);

// The highlight in the nav pill slides to whichever link is hovered or focused.
const pill = document.querySelector<HTMLElement>("[data-nav-pill]");
if (pill) {
  const marker = pill.querySelector<HTMLElement>("[data-nav-marker]")!;
  const current = pill.querySelector<HTMLElement>("[aria-current]");
  const moveTo = (link: HTMLElement | null) => {
    marker.style.opacity = link ? "1" : "0";
    if (!link) return;
    marker.style.width = `${link.offsetWidth}px`;
    marker.style.translate = `${link.offsetLeft}px`;
  };
  pill.querySelectorAll("a").forEach((link) => {
    link.addEventListener("pointerenter", () => moveTo(link));
    link.addEventListener("focus", () => moveTo(link));
  });
  pill.addEventListener("pointerleave", () => moveTo(current));
  pill.addEventListener("focusout", () => moveTo(current));
  document.fonts.ready.then(() => moveTo(current));
  window.addEventListener("resize", () => moveTo(current));
}

// Project clips play on hover or focus, and from a button on touch screens.
document.querySelectorAll<HTMLElement>("[data-video-card]").forEach((card) => {
  const video = card.querySelector("video");
  const button = card.querySelector<HTMLButtonElement>("[data-play]");
  if (!video || !button) return;
  let pinned = false;
  const play = () => void video.play().catch(() => undefined);
  const stop = () => {
    video.pause();
    video.currentTime = 0;
  };
  const sync = () => {
    button.dataset.playing = String(!video.paused);
    button.setAttribute("aria-label", `${video.paused ? "Play" : "Pause"} ${button.dataset.name} clip`);
  };
  video.addEventListener("play", sync);
  video.addEventListener("pause", sync);
  card.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && root.dataset.motion !== "off") play();
  });
  card.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse" && !pinned) stop();
  });
  button.addEventListener("click", () => {
    // On hover the clip is already playing, so the first click keeps it running or stops it.
    pinned = video.paused;
    if (video.paused) play();
    else video.pause();
  });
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
