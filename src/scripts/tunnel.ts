import { airfoilVelocity, liftCoefficient, makeAirfoil, toPhysical } from "./physics";
import { fitCanvas, Governor, motionOn, onSettingsChange, readPalette, speedColor, Trails } from "./streaks";

const canvas = document.querySelector<HTMLCanvasElement>("#tunnel");
const ctx = canvas?.getContext("2d");
const alphaInput = document.querySelector<HTMLInputElement>("#alpha");
const camberInput = document.querySelector<HTMLInputElement>("#camber");

if (canvas && ctx && alphaInput && camberInput) {
  const lift = document.querySelector<HTMLOutputElement>("#lift")!;
  const peak = document.querySelector<HTMLOutputElement>("#peak")!;
  const alphaValue = document.querySelector<HTMLOutputElement>("#alpha-value")!;
  const camberValue = document.querySelector<HTMLOutputElement>("#camber-value")!;
  const note = document.querySelector<HTMLElement>("#tunnel-note")!;

  const SPEED = 1.5; // chord-plane units per second
  const STEP = 1 / 60;
  const COUNT = 300;
  const SURFACE = 180;

  let foil = makeAirfoil(alphaInput.valueAsNumber, camberInput.valueAsNumber);
  let palette = readPalette();
  let width = 0;
  let height = 0;
  let scale = 1;
  let reachX = 1;
  let reachY = 1;
  let frame = 0;
  let last = 0;
  let carry = 0;
  let visible = false;

  // Positions live in the zeta plane, turned to line up with the wind.
  const px = new Float32Array(COUNT);
  const py = new Float32Array(COUNT);
  const trails = new Trails(COUNT);
  const governor = new Governor(90);
  const motion = { dx: 0, dy: 0, speed: 0 };
  const point = { x: 0, y: 0 };

  const toFoil = (x: number, y: number) => {
    const cos = Math.cos(foil.alpha);
    const sin = Math.sin(foil.alpha);
    return { x: x * cos - y * sin, y: x * sin + y * cos };
  };
  const toWind = (x: number, y: number) => {
    const cos = Math.cos(foil.alpha);
    const sin = Math.sin(foil.alpha);
    return { x: x * cos + y * sin, y: y * cos - x * sin };
  };
  const screenX = (x: number) => width / 2 + x * scale;
  const screenY = (y: number) => height / 2 - y * scale;

  /** Moves one point along the flow. Returns its local speed. */
  const advect = (wind: { x: number; y: number }, dt: number) => {
    const z = toFoil(wind.x, wind.y);
    airfoilVelocity(foil, z.x, z.y, motion);
    const move = Math.hypot(motion.dx, motion.dy) * dt;
    const limit = move > 0.12 ? 0.12 / move : 1;
    z.x += motion.dx * dt * limit;
    z.y += motion.dy * dt * limit;
    const qx = z.x - foil.centerX;
    const qy = z.y - foil.centerY;
    const q = Math.hypot(qx, qy);
    const edge = foil.radius * 1.004;
    if (q < edge) {
      z.x = foil.centerX + (qx / q) * edge;
      z.y = foil.centerY + (qy / q) * edge;
    }
    toPhysical(foil, z.x, z.y, point);
    const next = toWind(z.x, z.y);
    wind.x = next.x;
    wind.y = next.y;
    return motion.speed;
  };

  const step = () => {
    trails.advance();
    for (let i = 0; i < trails.active; i++) {
      const wind = { x: px[i]!, y: py[i]! };
      const speed = advect(wind, SPEED * STEP);
      if (wind.x > reachX || Math.abs(wind.y) > reachY + 1) {
        wind.x = -reachX - Math.random() * 0.3;
        wind.y = (Math.random() * 2 - 1) * reachY;
        trails.reset(i, screenX(wind.x), screenY(wind.y));
        point.x = wind.x;
        point.y = wind.y;
      }
      px[i] = wind.x;
      py[i] = wind.y;
      trails.push(i, screenX(point.x), screenY(point.y));
      trails.color[i] = speedColor(speed);
    }
  };

  const drawFoil = () => {
    const outline: { x: number; y: number; speed: number }[] = [];
    for (let i = 0; i <= SURFACE; i++) {
      const t = (i / SURFACE) * Math.PI * 2;
      const zx = foil.centerX + foil.radius * Math.cos(t);
      const zy = foil.centerY + foil.radius * Math.sin(t);
      airfoilVelocity(foil, zx, zy, motion);
      toPhysical(foil, zx, zy, point);
      outline.push({ x: screenX(point.x), y: screenY(point.y), speed: motion.speed });
    }
    const style = getComputedStyle(canvas);
    ctx.beginPath();
    outline.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.closePath();
    ctx.fillStyle = style.getPropertyValue("--foil");
    ctx.fill();
    // The skin is colored by the air speed along it.
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    for (let i = 1; i < outline.length; i++) {
      const a = outline[i - 1]!;
      const b = outline[i]!;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = palette[speedColor(b.speed)]!;
      ctx.stroke();
    }
  };

  const drawStill = () => {
    if (!width) return;
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1.2;
    ctx.globalAlpha = 0.7;
    for (let start = -reachY; start <= reachY; start += 0.22) {
      const wind = { x: -reachX, y: start };
      let previousX = screenX(wind.x);
      let previousY = screenY(wind.y);
      for (let n = 0; n < 600 && wind.x < reachX; n++) {
        const speed = advect(wind, 0.03);
        const x = screenX(point.x);
        const y = screenY(point.y);
        ctx.beginPath();
        ctx.moveTo(previousX, previousY);
        ctx.lineTo(x, y);
        ctx.strokeStyle = palette[speedColor(speed)]!;
        ctx.stroke();
        previousX = x;
        previousY = y;
      }
    }
    ctx.globalAlpha = 1;
    drawFoil();
  };

  const tick = (now: number) => {
    governor.frame(now - last, trails);
    carry += Math.min((now - last) / 1000, 0.05);
    last = now;
    while (carry >= STEP) {
      step();
      carry -= STEP;
    }
    ctx.clearRect(0, 0, width, height);
    trails.draw(ctx, palette, 1);
    drawFoil();
    frame = requestAnimationFrame(tick);
  };

  const run = () => {
    cancelAnimationFrame(frame);
    if (!motionOn()) drawStill();
    else if (visible && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const seed = () => {
    ({ width, height } = fitCanvas(canvas, ctx));
    scale = Math.min(width / 6.4, height / 2.6);
    reachX = width / 2 / scale + 0.3;
    reachY = height / 2 / scale + 0.3;
    for (let i = 0; i < COUNT; i++) {
      px[i] = (Math.random() * 2 - 1) * reachX;
      py[i] = (Math.random() * 2 - 1) * reachY;
      toPhysical(foil, px[i]!, py[i]!, point);
      trails.reset(i, screenX(px[i]!), screenY(py[i]!));
    }
    for (let i = 0; i < 100; i++) step();
  };

  const update = () => {
    const alpha = alphaInput.valueAsNumber;
    const camber = camberInput.valueAsNumber;
    foil = makeAirfoil(alpha, camber);
    let fastest = 0;
    for (let i = 0; i < SURFACE; i++) {
      const t = (i / SURFACE) * Math.PI * 2;
      airfoilVelocity(foil, foil.centerX + foil.radius * Math.cos(t), foil.centerY + foil.radius * Math.sin(t), motion);
      fastest = Math.max(fastest, motion.speed);
    }
    lift.value = liftCoefficient(foil).toFixed(2);
    peak.value = `${fastest.toFixed(1)}×`;
    alphaValue.value = `${alpha}°`;
    camberValue.value = camber === 0 ? "None" : camber < 0.08 ? "Slight" : camber < 0.15 ? "Medium" : "Deep";
    alphaInput.setAttribute("aria-valuetext", `${alpha} degrees`);
    camberInput.setAttribute("aria-valuetext", camberValue.value);
    note.textContent =
      alpha >= 14
        ? "A real wing would be stalling about now. Ideal flow has no viscosity, so this one never does."
        : "Orange air is moving fastest. Faster air means lower pressure, and that difference is lift.";
    if (!motionOn()) drawStill();
  };

  alphaInput.addEventListener("input", update);
  camberInput.addEventListener("input", update);
  // Nothing is simulated until the section is about to scroll into view.
  new IntersectionObserver(
    ([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible && !width) seed();
      run();
    },
    { rootMargin: "200px" },
  ).observe(canvas);
  new ResizeObserver(() => {
    if (!width || canvas.clientWidth === width && canvas.clientHeight === height) return;
    seed();
    run();
  }).observe(canvas);
  document.addEventListener("visibilitychange", run);
  onSettingsChange(() => {
    palette = readPalette();
    run();
  });
  update();
}
