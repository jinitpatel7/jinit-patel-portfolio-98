import { streamVelocity, type Cylinder } from "./physics";
import { fitCanvas, Governor, motionOn, onSettingsChange, readPalette, speedColor, Trails } from "./streaks";

const WIND = 62; // px per second
const STEP = 1 / 60;

const canvas = document.querySelector<HTMLCanvasElement>("#flow");
const ctx = canvas?.getContext("2d");

if (canvas && ctx) {
  const portrait = document.querySelector<HTMLElement>("[data-obstacle]");
  const cursor: Cylinder = { x: -9999, y: -9999, radius: 0, vx: 0, vy: 0 };
  const target = { x: -9999, y: -9999, active: false };
  const body: Cylinder = { x: 0, y: 0, radius: 0, vx: 0, vy: 0 };
  const cylinders = portrait ? [body, cursor] : [cursor];
  const velocity = { u: 0, v: 0 };

  let palette = readPalette();
  let width = 0;
  let height = 0;
  let px = new Float32Array(0);
  let py = new Float32Array(0);
  let trails = new Trails(0);
  const governor = new Governor(70);
  let frame = 0;
  let last = 0;
  let carry = 0;
  let time = 0;

  // Text sits directly on the sky, so the flow thins out behind it.
  const calm = [...document.querySelectorAll<HTMLElement>("[data-calm]")];
  const eraser = document.createElement("canvas");
  eraser.width = eraser.height = 96;
  const soft = eraser.getContext("2d");
  if (soft) {
    soft.filter = "blur(10px)";
    soft.fillRect(20, 20, 56, 56);
  }
  const quietText = () => {
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = 0.86;
    for (const element of calm) {
      const box = element.getBoundingClientRect();
      if (box.bottom < 0 || box.top > height) continue;
      const left = box.left - 26;
      const top = box.top - 22;
      const right = box.right + 26;
      const bottom = box.bottom + 22;
      // Nine-slice the soft square so its edges keep the same blur at any size.
      const xs = [left, left + 40, right - 40, right];
      const ys = [top, top + 40, bottom - 40, bottom];
      const cuts = [0, 40, 56, 96];
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          const w = xs[i + 1]! - xs[i]!;
          const h = ys[j + 1]! - ys[j]!;
          if (w <= 0 || h <= 0) continue;
          ctx.drawImage(eraser, cuts[i]!, cuts[j]!, cuts[i + 1]! - cuts[i]!, cuts[j + 1]! - cuts[j]!, xs[i]!, ys[j]!, w, h);
        }
      }
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
  };

  const placePortrait = () => {
    if (!portrait) return;
    const box = portrait.getBoundingClientRect();
    body.x = box.left + box.width / 2;
    body.y = box.top + box.height / 2;
    // The air parts slightly outside the glass rim.
    body.radius = box.width / 2 + 10;
  };

  const sample = (x: number, y: number) => {
    // A slow, gentle gust keeps the free stream from looking ruled.
    const gust = Math.sin(y * 0.006 + time * 0.25) * 0.09 + Math.sin(x * 0.004 - time * 0.18 + y * 0.002) * 0.07;
    streamVelocity(x, y, WIND, WIND * gust, cylinders, velocity);
  };

  const step = () => {
    time += STEP;
    trails.advance();
    for (let i = 0; i < trails.active; i++) {
      let x = px[i]!;
      let y = py[i]!;
      sample(x, y);
      const speed = Math.hypot(velocity.u, velocity.v);
      const limit = speed > WIND * 6 ? (WIND * 6) / speed : 1;
      x += velocity.u * limit * STEP;
      y += velocity.v * limit * STEP;
      for (const c of cylinders) {
        const dx = x - c.x;
        const dy = y - c.y;
        const r = Math.hypot(dx, dy);
        if (r < c.radius && r > 0) {
          x = c.x + (dx / r) * c.radius;
          y = c.y + (dy / r) * c.radius;
          // A big shove means the page scrolled under the particle, so its old trail is wrong.
          if (c.radius - r > 8) trails.reset(i, x, y);
        }
      }
      if (x > width + 30 || y < -40 || y > height + 40 || x < -60) {
        x = -20 - Math.random() * 20;
        y = Math.random() * height;
        trails.reset(i, x, y);
      }
      px[i] = x;
      py[i] = y;
      trails.push(i, x, y);
      trails.color[i] = speedColor(speed / WIND);
    }
  };

  const seed = () => {
    ({ width, height } = fitCanvas(canvas, ctx));
    const count = Math.round(Math.min(460, Math.max(110, (width * height) / 3000)));
    px = new Float32Array(count);
    py = new Float32Array(count);
    trails = new Trails(count);
    placePortrait();
    for (let i = 0; i < count; i++) {
      px[i] = Math.random() * width;
      py[i] = Math.random() * height;
      trails.reset(i, px[i]!, py[i]!);
    }
    // Warm up so the first visible frame already has trails.
    for (let i = 0; i < 90; i++) step();
  };

  /** Still image used when motion is off: evenly spaced streamlines. */
  const drawStill = () => {
    placePortrait();
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.3;
    for (let start = 12; start < height; start += 26) {
      let x = -10;
      let y = start;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let n = 0; n < 500 && x < width + 10; n++) {
        streamVelocity(x, y, WIND, 0, portrait ? [body] : [], velocity);
        const speed = Math.hypot(velocity.u, velocity.v) || 1;
        x += (velocity.u / speed) * 6;
        y += (velocity.v / speed) * 6;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = palette[1]!;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    quietText();
  };

  const tick = (now: number) => {
    governor.frame(now - last, trails);
    const elapsed = Math.min((now - last) / 1000, 0.05);
    last = now;
    carry += elapsed;

    // The cursor's cylinder eases toward the pointer and grows in and out.
    if (target.active && cursor.radius < 1) {
      cursor.x = target.x;
      cursor.y = target.y;
    }
    const ease = 1 - Math.exp(-elapsed * 12);
    const nextX = cursor.x + (target.x - cursor.x) * ease;
    const nextY = cursor.y + (target.y - cursor.y) * ease;
    const limit = WIND * 5;
    if (elapsed > 0) {
      cursor.vx = Math.max(-limit, Math.min(limit, (nextX - cursor.x) / elapsed));
      cursor.vy = Math.max(-limit, Math.min(limit, (nextY - cursor.y) / elapsed));
    }
    cursor.x = nextX;
    cursor.y = nextY;
    cursor.radius += ((target.active ? 46 : 0) - cursor.radius) * (1 - Math.exp(-elapsed * 5));

    placePortrait();
    while (carry >= STEP) {
      step();
      carry -= STEP;
    }
    ctx.clearRect(0, 0, width, height);
    trails.draw(ctx, palette, 1);
    quietText();
    frame = requestAnimationFrame(tick);
  };

  const run = () => {
    cancelAnimationFrame(frame);
    if (!motionOn()) {
      drawStill();
    } else if (!document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const track = (event: PointerEvent) => {
    target.x = event.clientX;
    target.y = event.clientY;
    target.active = true;
  };
  const release = () => {
    target.active = false;
  };

  window.addEventListener("pointermove", track, { passive: true });
  window.addEventListener("pointerdown", track, { passive: true });
  window.addEventListener("pointerup", (event) => event.pointerType !== "mouse" && release(), { passive: true });
  window.addEventListener("pointercancel", release, { passive: true });
  document.documentElement.addEventListener("pointerleave", release);
  document.addEventListener("visibilitychange", run);

  let stillQueued = false;
  window.addEventListener(
    "scroll",
    () => {
      if (motionOn() || stillQueued) return;
      stillQueued = true;
      requestAnimationFrame(() => {
        stillQueued = false;
        drawStill();
      });
    },
    { passive: true },
  );

  // Mobile browsers resize the viewport while scrolling, so only reseed on real changes.
  window.addEventListener("resize", () => {
    if (canvas.clientWidth === width && Math.abs(canvas.clientHeight - height) < 140) return;
    seed();
    run();
  });
  onSettingsChange(() => {
    palette = readPalette();
    run();
  });

  seed();
  run();
}
