import { random } from "remotion";
import { EX } from "./rig";

export type Expression = keyof typeof EX;
export type View = "front" | "threeQuarter" | "side" | "back";
export type Action = "idle" | "wave" | "walk" | "talk" | "jump";

export type Pose = {
  turn: number;
  back: boolean;
  expr: Expression;
  blink: number;
  bob: number;
  tilt: number;
  armL?: number;
  armR?: number;
  foreL?: number;
  foreR?: number;
  legL?: number;
  legR?: number;
  mouth?: number;
};

export const viewToTurn = (v: View) =>
  v === "front" ? 0 : v === "threeQuarter" ? 0.5 : v === "side" ? 1 : 0;

/** Deterministic blink: same frame always gives the same result (needed for rendering). */
export const blinkAt = (s: number, seed = "explorer") => {
  // blink windows every 2.2-4.5s, each 0.16s long
  let t = 1.2;
  let i = 0;
  while (t < s + 0.2) {
    const d = s - t;
    if (d >= 0 && d < 0.16) return Math.abs(d - 0.08) / 0.08;
    t += 2.2 + random(`${seed}-${i++}`) * 2.3;
  }
  return 1;
};

/** Build a full pose for an action at time s (seconds). Same maths as the approved preview page. */
export const poseFor = (
  action: Action,
  s: number,
  view: View,
  expr: Expression,
): Pose => {
  const S = Math.sin;
  const p: Pose = {
    turn: viewToTurn(view),
    back: view === "back",
    expr,
    blink: blinkAt(s),
    bob: S(s * 2) * 1.2,
    tilt: S(s * 0.8) * 1.5,
    armL: 8 + S(s * 2) * 1.5,
    armR: -8 - S(s * 2) * 1.5,
  };
  if (action === "wave") {
    p.armR = -150 + S(s * 3) * 4;
    p.foreR = -20 + S(s * 9) * 22;
    p.tilt = -4;
  }
  if (action === "walk") {
    const w = S(s * 6);
    Object.assign(p, {
      legL: w * 24, legR: -w * 24, armL: -w * 22, armR: w * 22,
      foreL: -14, foreR: -14, bob: Math.abs(Math.cos(s * 6)) * 5, tilt: 2,
    });
  }
  if (action === "talk") {
    p.mouth = Math.max(0, S(s * 14) * 0.5 + S(s * 5.3) * 0.4);
    p.foreR = -40 + S(s * 2.6) * 15;
    p.armR = -14;
    p.tilt = S(s * 1.7) * 4;
  }
  if (action === "jump") {
    const j = (s * 1.2) % 1;
    const h = j < 0.15 ? -j * 30 : j < 0.75 ? S(((j - 0.15) / 0.6) * Math.PI) * 60 : 0;
    const up = h > 4;
    Object.assign(p, {
      bob: h, armL: up ? 60 : 12, armR: up ? -60 : -12, foreL: up ? -30 : 0,
      foreR: up ? 30 : 0, legL: up ? 10 : 2, legR: up ? -10 : -2,
    });
    if (up && expr === "happy") p.expr = "excited";
  }
  return p;
};

/** Walking speed in character units per second, so feet don't slide. */
export const WALK_SPEED = 170;
