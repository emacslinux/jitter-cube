/** Corner positions */
export const CORNERS = [
 -1,-1,-1, -1,-1, 1, -1, 1, 1, -1, 1,-1,
  1,-1,-1,  1,-1, 1,  1, 1, 1,  1, 1,-1];

/** Indices positions */
export const INDICES = [
  0, 1, 2, 0, 2, 3, // left   (x = -1)
  1, 2, 6, 1, 5, 6, // front  (z = +1)
  2, 3, 7, 2, 6, 7, // top    (y = +1)
  3, 0, 4, 4, 7, 3, // back   (z = -1)
  4, 6, 7, 4, 5, 6, // right  (x = +1)
  1, 5, 4, 4, 1, 0, // bottom (y = -1)
];

/** Corner gradients */
export var COLORS = [
 1,0,0, 0,0,0, 1,0,0, 0,0,0,
 1,0,0, 0,0,0, 1,0,0, 0,0,0,
];

export const COORDINATE_COUNT = CORNERS.length; // 24
