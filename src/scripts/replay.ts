const HOLD = 2200;
const WIPE = 650;

document.querySelectorAll<HTMLElement>("[data-replay]").forEach((root) => {
  const stage = root.querySelector<HTMLElement>(".replay-stage")!;
  const slider = root.querySelector<HTMLInputElement>("input[type=range]")!;
  const play = root.querySelector<HTMLButtonElement>("[data-replay-play]")!;
  const frames = [...root.querySelectorAll<HTMLElement>("[data-frame]")];
  const readouts = [...root.querySelectorAll<HTMLElement>("[data-readout]")];
  const ticks = [...root.querySelectorAll<HTMLButtonElement>("[data-tick]")];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const last = frames.length - 1;
  let animation = 0;
  let timer = 0;
  let playing = false;
  let shown = -1;

  /** Frames wipe in from the left, so dragging reads like moving a cursor across a plot. */
  const render = (position: number) => {
    slider.value = String(position);
    slider.style.setProperty("--fill", String(position / last));
    frames.forEach((frame, index) => {
      const amount = Math.max(0, Math.min(1, position - index + 1));
      frame.style.clipPath = amount === 1 ? "none" : `inset(0 ${(1 - amount) * 100}% 0 0)`;
      frame.style.visibility = amount === 0 || position >= index + 1 ? "hidden" : "visible";
    });
    stage.style.setProperty("--wipe", String(position % 1));
    const step = Math.round(position);
    if (step === shown) return;
    shown = step;
    readouts.forEach((readout, index) => (readout.hidden = index !== step));
    ticks.forEach((tick, index) => tick.toggleAttribute("data-current", index === step));
    slider.setAttribute("aria-valuetext", `Step ${step + 1} of ${frames.length}: ${ticks[step]!.textContent}`);
  };

  const glide = (target: number, done?: () => void) => {
    cancelAnimationFrame(animation);
    const from = Number(slider.value);
    if (reduced.matches || from === target) {
      render(target);
      done?.();
      return;
    }
    const start = performance.now();
    const frame = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / WIPE));
      render(t === 1 ? target : from + (target - from) * (1 - (1 - t) ** 3));
      if (t < 1) animation = requestAnimationFrame(frame);
      else done?.();
    };
    animation = requestAnimationFrame(frame);
  };

  const setPlaying = (value: boolean) => {
    playing = value;
    clearTimeout(timer);
    play.toggleAttribute("data-playing", value);
    play.setAttribute("aria-label", value ? "Pause the replay" : "Play the replay");
  };
  const advance = () => {
    const step = Math.round(Number(slider.value));
    if (step >= last) return setPlaying(false);
    glide(step + 1, () => {
      if (playing) timer = window.setTimeout(advance, HOLD);
    });
  };
  const go = (step: number) => {
    setPlaying(false);
    glide(Math.max(0, Math.min(last, step)));
  };

  play.addEventListener("click", () => {
    if (playing) return go(Math.round(Number(slider.value)));
    setPlaying(true);
    if (Number(slider.value) >= last) {
      cancelAnimationFrame(animation);
      render(0);
      timer = window.setTimeout(advance, HOLD / 2);
    } else advance();
  });
  slider.addEventListener("input", () => {
    setPlaying(false);
    cancelAnimationFrame(animation);
    render(Number(slider.value));
  });
  slider.addEventListener("change", () => glide(Math.round(Number(slider.value))));
  slider.addEventListener("keydown", (event) => {
    const step = Math.round(Number(slider.value));
    const next = { ArrowRight: step + 1, ArrowUp: step + 1, PageUp: step + 1, ArrowLeft: step - 1, ArrowDown: step - 1, PageDown: step - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    go(next);
  });
  ticks.forEach((tick, index) => tick.addEventListener("click", () => go(index)));
  render(0);
});
