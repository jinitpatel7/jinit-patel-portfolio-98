import { describe, expect, it } from "vitest";
import { airfoilVelocity, liftCoefficient, makeAirfoil, streamVelocity, type Cylinder } from "@/scripts/physics";

const cylinder: Cylinder = { x: 0, y: 0, radius: 10, vx: 0, vy: 0 };
const at = (x: number, y: number, c = cylinder) => {
  const out = { u: 0, v: 0 };
  streamVelocity(x, y, 1, 0, [c], out);
  return out;
};

describe("flow around a cylinder", () => {
  it("stagnates at the nose and doubles in speed over the top", () => {
    expect(at(-10, 0).u).toBeCloseTo(0);
    expect(at(0, 10).u).toBeCloseTo(2);
  });

  it("never passes through the surface", () => {
    for (let t = 0; t < Math.PI * 2; t += 0.3) {
      const { u, v } = at(10 * Math.cos(t), 10 * Math.sin(t));
      expect(u * Math.cos(t) + v * Math.sin(t)).toBeCloseTo(0);
    }
  });

  it("moves air out of the way of a moving cylinder", () => {
    const moving = { ...cylinder, vx: 3, vy: -2 };
    for (let t = 0; t < Math.PI * 2; t += 0.3) {
      const { u, v } = at(10 * Math.cos(t), 10 * Math.sin(t), moving);
      expect(u * Math.cos(t) + v * Math.sin(t)).toBeCloseTo(3 * Math.cos(t) - 2 * Math.sin(t));
    }
  });
});

describe("Joukowski airfoil", () => {
  it("makes no lift when symmetric and level", () => {
    expect(liftCoefficient(makeAirfoil(0, 0))).toBeCloseTo(0);
  });

  it("matches thin-airfoil theory for a thin symmetric section", () => {
    const alpha = 4;
    expect(liftCoefficient(makeAirfoil(alpha, 0, 0.001))).toBeCloseTo(2 * Math.PI * Math.sin((alpha * Math.PI) / 180), 2);
  });

  it("lifts more with angle of attack and with camber", () => {
    expect(liftCoefficient(makeAirfoil(8, 0))).toBeGreaterThan(liftCoefficient(makeAirfoil(4, 0)));
    expect(liftCoefficient(makeAirfoil(4, 0.1))).toBeGreaterThan(liftCoefficient(makeAirfoil(4, 0)));
  });

  it("runs faster over the top than underneath, and matches the wind far away", () => {
    const foil = makeAirfoil(6, 0.07);
    const out = { dx: 0, dy: 0, speed: 0 };
    airfoilVelocity(foil, foil.centerX, foil.centerY + foil.radius, out);
    const top = out.speed;
    airfoilVelocity(foil, foil.centerX, foil.centerY - foil.radius, out);
    expect(top).toBeGreaterThan(out.speed);
    airfoilVelocity(foil, -4000, 0, out);
    expect(out.speed).toBeCloseTo(1, 2);
  });
});
