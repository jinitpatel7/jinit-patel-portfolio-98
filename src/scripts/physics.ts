/** Potential-flow math shared by the site background and the airfoil tunnel. */

export interface Cylinder {
  x: number;
  y: number;
  radius: number;
  /** Velocity of the cylinder itself, so a moving cursor pushes air aside. */
  vx: number;
  vy: number;
}

/**
 * Velocity at (x, y) in a uniform stream (windX, windY) disturbed by cylinders.
 * Each cylinder adds a doublet aligned with the wind it feels.
 */
export function streamVelocity(
  x: number,
  y: number,
  windX: number,
  windY: number,
  cylinders: readonly Cylinder[],
  out: { u: number; v: number },
): void {
  let u = windX;
  let v = windY;
  for (const c of cylinders) {
    const dx = x - c.x;
    const dy = y - c.y;
    const a2 = c.radius * c.radius;
    // Clamping at the surface keeps particles that slip inside from flying off.
    const r2 = Math.max(dx * dx + dy * dy, a2);
    const relX = windX - c.vx;
    const relY = windY - c.vy;
    const k = a2 / (r2 * r2);
    const cos2 = dx * dx - dy * dy;
    const sin2 = 2 * dx * dy;
    u -= k * (relX * cos2 + relY * sin2);
    v -= k * (relX * sin2 - relY * cos2);
  }
  out.u = u;
  out.v = v;
}

/** Joukowski airfoil: a circle in the zeta plane mapped by z = zeta + 1/zeta. */
export interface Airfoil {
  centerX: number;
  centerY: number;
  radius: number;
  /** Angle of attack in radians. */
  alpha: number;
  /** Clockwise circulation that satisfies the Kutta condition, for unit wind speed. */
  circulation: number;
}

export function makeAirfoil(alphaDegrees: number, camber: number, thickness = 0.1): Airfoil {
  const centerX = -thickness;
  const centerY = camber;
  const radius = Math.hypot(1 - centerX, centerY);
  const alpha = (alphaDegrees * Math.PI) / 180;
  const beta = Math.asin(centerY / radius);
  return { centerX, centerY, radius, alpha, circulation: 4 * Math.PI * radius * Math.sin(alpha + beta) };
}

/** Maps a zeta-plane point to the airfoil plane, turned so the wind stays horizontal. */
export function toPhysical(foil: Airfoil, zx: number, zy: number, out: { x: number; y: number }): void {
  const r2 = zx * zx + zy * zy;
  const px = zx + zx / r2;
  const py = zy - zy / r2;
  const cos = Math.cos(foil.alpha);
  const sin = Math.sin(foil.alpha);
  out.x = px * cos + py * sin;
  out.y = py * cos - px * sin;
}

/**
 * Speed of the air and the matching particle motion in the zeta plane.
 * Advecting there means the inverse map is never needed.
 */
export function airfoilVelocity(
  foil: Airfoil,
  zx: number,
  zy: number,
  out: { dx: number; dy: number; speed: number },
): void {
  const cos = Math.cos(foil.alpha);
  const sin = Math.sin(foil.alpha);
  const qx = zx - foil.centerX;
  const qy = zy - foil.centerY;
  const q2 = Math.max(qx * qx + qy * qy, foil.radius * foil.radius);
  // 1 / q and 1 / q^2 as complex numbers
  const ix = qx / q2;
  const iy = -qy / q2;
  const i2x = ix * ix - iy * iy;
  const i2y = 2 * ix * iy;
  const r2 = foil.radius * foil.radius;
  const g = foil.circulation / (2 * Math.PI);
  // W' = e^{-ia} - R^2 e^{ia} / q^2 + i G / (2 pi q)
  const wx = cos - r2 * (cos * i2x - sin * i2y) - g * iy;
  const wy = -sin - r2 * (cos * i2y + sin * i2x) + g * ix;
  // z' = 1 - 1 / zeta^2
  const z2 = zx * zx + zy * zy;
  const jx = 1 - (zx * zx - zy * zy) / (z2 * z2);
  const jy = (2 * zx * zy) / (z2 * z2);
  const j2 = Math.max(jx * jx + jy * jy, 0.04);
  out.dx = wx / j2;
  out.dy = -wy / j2;
  out.speed = Math.hypot(wx, wy) / Math.sqrt(j2);
}

export function chordLength(foil: Airfoil): number {
  const point = { x: 0, y: 0 };
  const flat = { ...foil, alpha: 0 };
  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < 360; i++) {
    const t = (i * Math.PI) / 180;
    toPhysical(flat, foil.centerX + foil.radius * Math.cos(t), foil.centerY + foil.radius * Math.sin(t), point);
    min = Math.min(min, point.x);
    max = Math.max(max, point.x);
  }
  return max - min;
}

/** Kutta-Joukowski: Cl = 2 * circulation / (speed * chord). */
export const liftCoefficient = (foil: Airfoil): number => (2 * foil.circulation) / chordLength(foil);
