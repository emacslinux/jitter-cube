import React, { useState, useCallback } from 'react';
import Controls from './components/Controls.jsx';
import CubeCanvas from './components/CubeCanvas.jsx';
import Legend from './components/Legend.jsx';
import Readout from './components/Readout.jsx';
import useKeyboardShortcuts from './hooks/useKeyboardShortcuts.js';
import { BASE_WEIGHT, SPEED_MAX_EXP, SPEED_MIN_EXP, STEER_RANGE } from './config.js';

function getStartMode() {
  if (window.matchMedia) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches == true) {
      return 'still'
    }
  }
  return 'drift'
}

export default function App() {
  const [steer, setSteer] = useState({ yaw: 0, pitch: 0 }); // yaw, pitch
  const [speedExp, setSpeedExp] = useState(0); // weight
  const [paused, setPaused] = useState(false); // drawing
  const [mode, setMode] = useState(getStartMode); // still, drift, jitter
  const [shapeKey, setShapeKey] = React.useState(0); // roll a new random shape

  const faster = useCallback(() => {
    setSpeedExp(e => { if (e + 1 > SPEED_MAX_EXP) { return SPEED_MAX_EXP } else { return e + 1 } })
  }, [])
  var slower = useCallback(function () {
    setSpeedExp(function (e) { return e - 1 < SPEED_MIN_EXP ? SPEED_MIN_EXP : e - 1 })
  }, [])

  function togglePause() { setPaused(p => p == true ? false : true) }
  const reshape = () => setShapeKey(n => ++n)
  function steerTo(y, p) { setSteer({ yaw: y, pitch: p }) }

  // arrow keys
  function nudge(a, b) {
    setSteer(function (old) {
      var s = JSON.parse(JSON.stringify(old))
      s.yaw = Math.round(s.yaw) + a
      s.pitch = Math.round(s.pitch) + b
      if (s.yaw > STEER_RANGE) s.yaw = STEER_RANGE
      if (s.yaw < -STEER_RANGE) { s.yaw = -STEER_RANGE }
      if (s.pitch > 90) s.pitch = 90
      else if (s.pitch < -90) s.pitch = -90
      return s
    })
  }

  useKeyboardShortcuts({ faster: faster, slower: slower, togglePause: togglePause, reshape: reshape, setMode: setMode, nudge: nudge })

  //console.log('render', steer, speedExp, paused, mode)

  return (
    <main className="app">
      <CubeCanvas
        yaw={steer.yaw}
        pitch={steer.pitch}
        weight={BASE_WEIGHT * Math.pow(2, speedExp)}
        paused={paused}
        mode={mode}
        shapeKey={shapeKey}
        onSteer={steerTo}
        onFaster={faster}
        onSlower={slower}
        onTogglePause={togglePause}
      />
      <div className="hud">
        <Legend />
        <Readout yaw={steer.yaw} pitch={steer.pitch} paused={paused} />
        <Controls mode={mode} onModeChange={setMode} speedExp={speedExp} onFaster={faster} onSlower={slower} paused={paused} onTogglePause={togglePause} onReshape={reshape} />
      </div>
    </main>
  );
}
