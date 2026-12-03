import { identity, rotateX, rotateY } from '../gl/mat4.js';
import { TICK_MS } from '../config.js';

export function createOrientation() {
  var mov_matrix = identity();

  rotateY(mov_matrix, -0.62);
  rotateX(mov_matrix, 0.46);

  var obj = {}
  obj.model = mov_matrix

  obj.step = function (dtMs, yaw, pitch, weight) {
    var ticks = dtMs / TICK_MS
    var y = yaw * weight * ticks, p = pitch * weight * ticks
    if (y == 0 && p == 0) {
      return false
    } else {
      rotateY(mov_matrix, y)
      rotateX(mov_matrix, p)
      return true
    }
  }

  return obj;
}
