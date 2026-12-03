import React from 'react'
import { SPEED_MIN_EXP } from '../config.js'

export default function Controls(props) {
  var speedTxt = '×' + (props.speedExp >= 0 ? Math.pow(2, props.speedExp) : '1/' + Math.pow(2, -props.speedExp))

  // [mode, label, tooltip]
  var btns = [['still', 'Still', 'Hold one random shape'], ['drift', 'Drift', 'Let the corners wander'], ['jitter', 'Jitter', 'Re-roll the corners every 20 ms']]

  return (
    <section className="controls" aria-label="Controls">
      <span className="control-label" id="shape-label">
        Shape
      </span>
      <div className="segmented" role="group" aria-labelledby="shape-label">
        {btns.map((b, i) => (
          <button key={b[0]} type="button" className="push" aria-pressed={props.mode == b[0]} aria-keyshortcuts={'' + (i + 1)} title={b[2] + ' (' + (i + 1) + ')'} onClick={() => props.onModeChange(b[0])}>
            <span className="lamp" aria-hidden="true" />
            {b[1]}
          </button>
        ))}
      </div>

      <span className="control-label" id="speed-label">
        Speed
      </span>
      <div className="stepper" role="group" aria-labelledby="speed-label">
        <button type="button" className="push push-icon" aria-label="Slower" aria-keyshortcuts="-" title="Slower (right click or −)" disabled={props.speedExp <= SPEED_MIN_EXP} onClick={props.onSlower}>
          −
        </button>
        <output className="speed" aria-live="polite">
          {speedTxt}
        </output>
        <button type="button" className="push push-icon" aria-label="Faster" aria-keyshortcuts="+" title="Faster (left click or +)" disabled={props.speedExp >= 3} onClick={props.onFaster}>
          +
        </button>
      </div>

      <div className="actions">
        <button type="button" className="push" aria-pressed={props.paused} aria-keyshortcuts="Space" title="Pause (middle click or Space)" onClick={props.onTogglePause}>
          <span className="lamp" aria-hidden="true" />
          Pause
        </button>
        <button type="button" className="push" aria-keyshortcuts="R" title="New shape (R)" onClick={props.onReshape}>
          New shape
        </button>
      </div>
    </section>
  )
}
