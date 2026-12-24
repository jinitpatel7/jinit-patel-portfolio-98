/** Draws particle trails, grouped by speed so each color needs only a few strokes. */

export const TRAIL = 44;
export const COLORS = 6;

export function readPalette(): string[] {
  const style = getComputedStyle(document.documentElement);
  return Array.from({ length: COLORS }, (_, i) => style.getPropertyValue(`--flow-${i}`).trim());
}

/** Maps speed relative to the free stream onto a palette index. */
export const speedColor = (ratio: number): number =>
  Math.max(0, Math.min(COLORS - 1, Math.floor(((ratio - 0.35) / 1.5) * COLORS)));

export class Trails {
  readonly x: Float32Array;
  readonly y: Float32Array;
  readonly color: Uint8Array;
  /** How many particles are live. Slow devices lower this. */
  active: number;
  private head = 0;
  private odd = false;

  constructor(readonly count: number) {
    this.x = new Float32Array(count * TRAIL);
    this.y = new Float32Array(count * TRAIL);
    this.color = new Uint8Array(count);
    this.active = count;
  }

  /** Collapses a trail to a point, for particles that just re-entered. */
  reset(i: number, x: number, y: number): void {
    this.x.fill(x, i * TRAIL, (i + 1) * TRAIL);
    this.y.fill(y, i * TRAIL, (i + 1) * TRAIL);
  }

  /** Trails keep every other step, which doubles their length for the same cost. */
  advance(): void {
    this.odd = !this.odd;
    if (this.odd) this.head = (this.head + 1) % TRAIL;
  }

  push(i: number, x: number, y: number): void {
    this.x[i * TRAIL + this.head] = x;
    this.y[i * TRAIL + this.head] = y;
  }

  draw(ctx: CanvasRenderingContext2D, palette: readonly string[], opacity: number): void {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    // Three passes: long and faint, then short and bright, then the glowing head.
    const passes = [
      { length: TRAIL - 1, width: 0.9, alpha: 0.24 },
      { length: 18, width: 1.2, alpha: 0.34 },
      { length: 5, width: 1.6, alpha: 0.7 },
    ];
    for (let bucket = 0; bucket < passes.length * 2; bucket++) {
      const pass = passes[bucket >> 1]!;
      // One particle in four is nearer: thicker and brighter.
      const near = bucket % 2 === 1;
      ctx.lineWidth = pass.width * (near ? 1.9 : 1);
      ctx.globalAlpha = Math.min(1, pass.alpha * (near ? 1.35 : 0.85)) * opacity;
      for (let c = 0; c < COLORS; c++) {
        ctx.beginPath();
        for (let i = 0; i < this.active; i++) {
          if (this.color[i] !== c || (i % 4 === 0) !== near) continue;
          const base = i * TRAIL;
          for (let k = pass.length; k >= 0; k--) {
            const j = base + ((this.head - k + TRAIL) % TRAIL);
            if (k === pass.length) ctx.moveTo(this.x[j]!, this.y[j]!);
            else ctx.lineTo(this.x[j]!, this.y[j]!);
          }
        }
        ctx.strokeStyle = palette[c]!;
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }
}

/** Sheds particles when frames run long, so scrolling stays smooth on slow devices. */
export class Governor {
  private total = 0;
  private frames = 0;

  constructor(private readonly minimum: number) {}

  frame(milliseconds: number, trails: Trails): void {
    // Long gaps are tab switches, not slow drawing.
    if (milliseconds > 250) return;
    this.total += milliseconds;
    if (++this.frames < 30) return;
    if (this.total / this.frames > 20) trails.active = Math.max(this.minimum, Math.round(trails.active * 0.7));
    this.total = 0;
    this.frames = 0;
  }
}

/** Sizes a canvas to its box at up to 2x density. */
export function fitCanvas(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): { width: number; height: number } {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { width, height };
}

export const motionOn = (): boolean => document.documentElement.dataset.motion !== "off";

/** Calls back when the theme or motion setting changes. */
export function onSettingsChange(callback: () => void): void {
  new MutationObserver(callback).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-motion"],
  });
}
