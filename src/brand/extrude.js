import { MARK_FACES, FACE_NAMES } from './mark';

/*
 * The Simplex mark as a solid object — the exact logo artwork, extruded.
 *
 * Drawn with plain Canvas 2D: ~35 wall quads and one vector path per frame.
 * No WebGL context, no 3D library. The front face IS the logo's traced
 * outline (fill-rule evenodd, cut-outs included), so from every angle the
 * silhouette you read is the real mark. Unrotated and at zero depth it is
 * pixel-identical to the SVG, which is what lets the preloader hand over to
 * it invisibly.
 */

const BOX_W = 100;
const BOX_H = 87.15;
const CX = BOX_W / 2;
const CY = BOX_H / 2;
export const MARK_DEPTH = 12; // extrusion depth, in logo units (12% of the mark's width)

const TIFFANY = [129, 216, 208];
const SHEEN = [214, 246, 242];
const WALL_DARK = [17, 42, 40];
const WALL_LIGHT = [104, 190, 183];
const LIGHT = normalize([-0.45, 0.6, 0.66]);

const toLocal = ([x, y]) => [x - CX, CY - y]; // centred on the artwork box, y up

function normalize(v) {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
}

function signedArea(ring) {
  let s = 0;
  for (let i = 0; i < ring.length; i += 1) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[(i + 1) % ring.length];
    s += x1 * y2 - x2 * y1;
  }
  return s / 2;
}

function buildGeometry() {
  const rings = [];
  const walls = [];
  FACE_NAMES.forEach((name) => {
    const face = MARK_FACES[name];
    [face.outer, ...face.holes].forEach((raw, ringIndex) => {
      const ring = raw.map(toLocal);
      const area = signedArea(ring);
      // Each wall's normal points away from the material: outward on outer
      // contours, into the opening on cut-outs. Winding decides the side.
      const sign = ringIndex === 0 ? (area < 0 ? 1 : -1) : area > 0 ? 1 : -1;
      rings.push(ring);
      for (let i = 0; i < ring.length; i += 1) {
        const a = ring[i];
        const b = ring[(i + 1) % ring.length];
        const dx = b[0] - a[0];
        const dy = b[1] - a[1];
        const len = Math.hypot(dx, dy) || 1;
        walls.push({ a, b, nx: (-dy / len) * sign, ny: (dx / len) * sign });
      }
    });
  });
  return { rings, walls };
}

const mix = (a, b, t) => `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)})`;
const clamp01 = (v) => Math.min(1, Math.max(0, v));

export class MarkRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.geo = buildGeometry();
    /** depth 0–1 (fraction of MARK_DEPTH), yaw/pitch in radians, sheen 0–1 */
    this.state = { depth: 0, yaw: 0, pitch: 0, sheen: 0 };
    this.camera = 520; // camera distance in logo units — a gentle, product-shot perspective
    this.scale = 1;
    this.dpr = 1;
    this.width = 0;
    this.height = 0;
  }

  /** @param {number} markWidth on-screen width of the flat logo, CSS px */
  resize(width, height, markWidth, dpr) {
    this.width = width;
    this.height = height;
    this.dpr = dpr;
    this.canvas.width = Math.max(1, Math.round(width * dpr));
    this.canvas.height = Math.max(1, Math.round(height * dpr));
    this.scale = markWidth / BOX_W;
  }

  /** Viewport rectangle the flat, unrotated logo occupies (preloader handoff). */
  flatRect() {
    const r = this.canvas.getBoundingClientRect();
    return new DOMRect(
      r.left + this.width / 2 - CX * this.scale,
      r.top + this.height / 2 - CY * this.scale,
      BOX_W * this.scale,
      BOX_H * this.scale
    );
  }

  render() {
    const { ctx, state, geo } = this;
    const depth = state.depth * MARK_DEPTH;
    const cyaw = Math.cos(state.yaw);
    const syaw = Math.sin(state.yaw);
    const cpit = Math.cos(state.pitch);
    const spit = Math.sin(state.pitch);
    const pivot = -depth / 2; // turn about the solid's centre, not its face
    const k0 = this.scale * this.camera;
    const cam = this.camera;
    const ox = this.width / 2;
    const oy = this.height / 2;

    const xf = (x, y, z) => {
      const zz = z - pivot;
      const x1 = x * cyaw + zz * syaw;
      const z1 = -x * syaw + zz * cyaw;
      return [x1, y * cpit - z1 * spit, y * spit + z1 * cpit + pivot];
    };
    const project = (p) => {
      const k = k0 / (cam - p[2]);
      return [ox + p[0] * k, oy - p[1] * k];
    };

    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);

    // Side walls: back-face culled, lit, painted far to near.
    if (depth > 0.05) {
      const quads = [];
      for (const w of geo.walls) {
        const af = xf(w.a[0], w.a[1], 0);
        const bf = xf(w.b[0], w.b[1], 0);
        const bb = xf(w.b[0], w.b[1], -depth);
        const ab = xf(w.a[0], w.a[1], -depth);
        const nx = w.nx * cyaw;
        const nz0 = -w.nx * syaw;
        const ny = w.ny * cpit - nz0 * spit;
        const nz = w.ny * spit + nz0 * cpit;
        const mx = (af[0] + bf[0] + bb[0] + ab[0]) / 4;
        const my = (af[1] + bf[1] + bb[1] + ab[1]) / 4;
        const mz = (af[2] + bf[2] + bb[2] + ab[2]) / 4;
        if (-nx * mx - ny * my + nz * (cam - mz) <= 0) continue;
        const light = Math.max(0, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]);
        quads.push({ z: mz, p: [project(af), project(bf), project(bb), project(ab)], shade: 0.18 + 0.82 * light });
      }
      quads.sort((a, b) => a.z - b.z);
      ctx.lineJoin = 'round';
      ctx.lineWidth = 0.8; // same-colour stroke closes anti-aliasing seams between quads
      for (const q of quads) {
        const colour = mix(WALL_DARK, WALL_LIGHT, q.shade);
        ctx.fillStyle = colour;
        ctx.strokeStyle = colour;
        ctx.beginPath();
        ctx.moveTo(q.p[0][0], q.p[0][1]);
        ctx.lineTo(q.p[1][0], q.p[1][1]);
        ctx.lineTo(q.p[2][0], q.p[2][1]);
        ctx.lineTo(q.p[3][0], q.p[3][1]);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // Front face: the artwork itself, with cut-outs.
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    ctx.beginPath();
    for (const ring of geo.rings) {
      for (let i = 0; i < ring.length; i += 1) {
        const [px, py] = project(xf(ring[i][0], ring[i][1], 0));
        if (px < minX) minX = px;
        if (px > maxX) maxX = px;
        if (py < minY) minY = py;
        if (py > maxY) maxY = py;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    if (state.sheen > 0.001) {
      // A band of light that travels across the face as it turns.
      const t = 0.5 - state.yaw * 1.1 + state.pitch * 0.6;
      const g = ctx.createLinearGradient(minX, minY, maxX, maxY);
      const peak = mix(TIFFANY, SHEEN, state.sheen * 0.85);
      const base = mix(TIFFANY, TIFFANY, 0);
      g.addColorStop(0, base);
      g.addColorStop(clamp01(t - 0.28), base);
      g.addColorStop(clamp01(t), peak);
      g.addColorStop(clamp01(t + 0.28), base);
      g.addColorStop(1, base);
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = mix(TIFFANY, TIFFANY, 0);
    }
    ctx.fill('evenodd');

    if (depth > 0.05) {
      // Hairline catch-light where the face meets the walls.
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(255,255,255,${0.3 * state.depth})`;
      ctx.stroke();
    }
  }
}
