// Simplex Capital mark, traced from the master artwork (logo2.jpg) into
// exact polygons. The mark is a regular tetrahedron seen from directly above
// its apex: three faces meeting at the centroid. Coordinates: x 0→100,
// y 0→87.15, y pointing down (SVG space).

export const MARK_VIEWBOX = '0 0 100 87.15';
export const MARK_ASPECT = 100 / 87.15;

export const MARK_FACES = {
  left: {
    outer: [[48.02, 0.19], [48.2, 57.66], [43.29, 57.47], [0, 85.07]],
    holes: [[[43.1, 16.64], [37.43, 30.25], [11.34, 74.48], [41.02, 48.39]]],
  },
  right: {
    outer: [[51.04, 0], [76.94, 44.42], [76.75, 44.99], [57.84, 47.26], [59.55, 56.9], [79.77, 49.34], [100, 85.44], [95.46, 83.93], [51.04, 58.98]],
    holes: [[[55.77, 13.8], [57.47, 41.97], [68.05, 40.64], [68.62, 40.08], [58.6, 20.98]], [[76.75, 56.14], [65.22, 60.3], [91.68, 78.64], [84.31, 68.05], [77.88, 56.71]]],
  },
  bottom: {
    outer: [[48.02, 60.49], [95.27, 87.15], [3.4, 87.15]],
    holes: [[[48.58, 64.65], [17.2, 82.61], [47.83, 74.67], [49.72, 74.67], [80.53, 82.61]]],
  },
};

// Ideal tetrahedron footprint fitted to the artwork: outer vertices A (top),
// B (bottom-right), C (bottom-left) and centroid M where the faces meet.
export const MARK_TRIANGLE = {
  A: [49.57, -2.56],
  B: [100.98, 87.15],
  C: [-1.18, 87.15],
  M: [49.79, 57.25],
};

// Which outer vertices each face spans (together with the apex at M).
export const FACE_VERTICES = { left: ['C', 'A'], right: ['A', 'B'], bottom: ['B', 'C'] };

const ring = (poly) => `M${poly.map(([x, y]) => `${x} ${y}`).join(' L')} Z`;

/** SVG path for one face: outer contour plus its cut-outs (use fill-rule evenodd). */
export const facePath = (name) => {
  const f = MARK_FACES[name];
  return [ring(f.outer), ...f.holes.map(ring)].join(' ');
};

export const FACE_NAMES = ['left', 'right', 'bottom'];
