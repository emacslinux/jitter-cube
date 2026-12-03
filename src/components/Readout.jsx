import React from 'react'

function num(v) {
  var n = Math.round(v)
  if (n == 0) n = 0
  return (
    <span className="signed">
      <span className="signed-sign">{n > 0 ? '+' : n < 0 ? '−' : ''}</span>
      {Math.abs(n)}
    </span>
  )
}

export default function Readout(props) {
  var xy = (function (a, b) { return [50 + (a / 90) * 40, 50 + (b / 90) * 40] })(props.yaw, props.pitch)

  return (
    <section className="readout" aria-label="Steering">
      <svg className="pad" viewBox="0 0 100 100" aria-hidden="true">
        <rect className="pad-frame" x="1" y="1" width="98" height="98" rx="3" />
        <path className="pad-cross" d="M50 8V92M8 50H92" />
        <line className="pad-vector" x1="50" y1="50" x2={xy[0]} y2={xy[1]} />
        <circle className="pad-dot" cx={xy[0]} cy={xy[1]} r="5" />
      </svg>
      <div>
        <dl className="readout-values">
          <div className="readout-row">
            <dt>Yaw</dt>
            <dd>{num(props.yaw)}</dd>
          </div>
          <div className="readout-row">
            <dt>Pitch</dt>
            <dd>{num(props.pitch)}</dd>
          </div>
        </dl>
        <p className="readout-status" aria-live="polite">
          {props.paused == true ? <React.Fragment><span className="lamp" data-on="true" aria-hidden="true" />Paused</React.Fragment> : null}
        </p>
      </div>
    </section>
  )
}
