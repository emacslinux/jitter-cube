import { useEffect, useRef } from 'react'

export default function useKeyboardShortcuts(actions) {
  const ref = useRef(actions)
  ref.current = actions

  useEffect(() => {
    function handle(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return

      var t = e.target instanceof Element ? e.target : null
      var isBtn = t ? t.closest('button, input, select, textarea, a[href], [contenteditable="true"]') : null
      if (isBtn && (e.key == ' ' || e.key == 'Enter')) return

      var a = ref.current
      var key = String(e.key).toLowerCase()
      var once = e.repeat == false
      var handled = true

      if (key == 'arrowleft') a.nudge(-10, 0)
      else if (key == 'arrowright') a.nudge(10, 0)
      else if (key == 'arrowup') a.nudge(0, -10)
      else if (key == 'arrowdown') a.nudge(0, 10)
      else if (key == ' ') { if (once) a.togglePause() }
      else if (key == '+' || key == '=') { if (once) a.faster() }
      else if (key == '-' || key == '_') { if (once) a.slower() }
      else if (key == 'r') { if (once) a.reshape() }
      else if (key == '1' || key == '2' || key == '3') a.setMode(['still', 'drift', 'jitter'][parseInt(key) - 1])
      else handled = false

      if (handled) e.preventDefault()
    }

    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [])
}
