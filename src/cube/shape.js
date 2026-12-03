//   still  - cube stays still
//   drift  - cube faces wobble
//   jitter - cube faces jitter

import { CORNERS, COORDINATE_COUNT } from './geometry.js';
import { BUZZ, DRIFT_FAST_HZ, DRIFT_SLOW_HZ, MORPH_MS, TICK_MS } from '../config.js';

var TAU = Math.PI * 2
const SETTLED = 1e-4; // close enough

// same as r() from before
function r() { return (Math.random()-0.5)*0.75 }

function randomOffsets() {
  var arr = new Float32Array(COORDINATE_COUNT)
  for (var i = 0; i < arr.length; i++) {
    arr[i] = r()
  }
  return arr
}

// [slow hz, slow phase, fast hz, fast phase]
function randomWaves() {
  var waves = []
  for (var i = 0; i < COORDINATE_COUNT; i++) {
    var w = []
    w.push(DRIFT_SLOW_HZ[0] + Math.random() * (DRIFT_SLOW_HZ[1] - DRIFT_SLOW_HZ[0]))
    w.push(Math.random() * TAU)
    w.push(DRIFT_FAST_HZ[0] + Math.random() * (DRIFT_FAST_HZ[1] - DRIFT_FAST_HZ[0]))
    w.push(Math.random() * TAU)
    waves.push(w)
  }
  return waves
}

// wobble math, dont touch
function driftAt(w, t) {
  return 0.375 * (0.65 * Math.sin(TAU * w[0] * t + w[1]) + 0.35 * Math.sin(TAU * w[2] * t + w[3]))
}

function Shape() {
  this.still = randomOffsets()
  this.waves = randomWaves()
  this.smoothed = this.still.slice()
  this.buzz = new Float32Array(24)
  this.positions = new Float32Array(24)
  this.hasBuzz = false
  this.clock = 0
  this.sinceTick = 0
  this.write()
}

Shape.prototype.write = function () {
  for (var c = 0; c < 8; c++) {
    for (var ax = 0; ax < 3; ax++) {
      var idx = (c << 1) + c + ax
      this.positions[idx] = CORNERS[idx] + this.smoothed[idx] + this.buzz[idx]
    }
  }
}

Shape.prototype.reshape = function () {
  this.still = randomOffsets()
  this.waves = randomWaves()
}

// returns true if it moved
Shape.prototype.step = function (dtMs, mode, paused) {
  var self = this
  if (paused != true) {
    self.clock += dtMs / 1000
    self.sinceTick += dtMs
  }

  var k = 1 - Math.exp(-dtMs / MORPH_MS)
  var changed = false
  for (var i = 0; i < 24; i++) {
    var target = mode == 'drift' ? driftAt(self.waves[i], self.clock) : self.still[i]
    var gap = target - self.smoothed[i]
    if (gap == 0) continue
    self.smoothed[i] = Math.abs(gap) < SETTLED ? target : self.smoothed[i] + gap * k
    changed = true
  }

  if (mode == 'jitter') {
    if (!paused && self.sinceTick >= TICK_MS) {
      self.sinceTick %= TICK_MS
      for (var j = 0; j < 24; j++) self.buzz[j] = (Math.random() - 0.5) * 2 * BUZZ
      self.hasBuzz = true
      changed = true
    }
  } else if (self.hasBuzz) {
    self.buzz.fill(0)
    self.hasBuzz = false
    changed = true
  }

  if (changed) self.write()
  return changed
}

export function createShapeAnimator() {
  return new Shape()
}
