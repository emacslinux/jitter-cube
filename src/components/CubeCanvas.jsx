import React, { useEffect, useRef, useState } from 'react'
import { createOrientation } from '../cube/orientation.js'
import { createShapeAnimator } from '../cube/shape.js'
import { createCubeRenderer } from '../gl/renderer.js'
import { FIELD_OF_VIEW, MAX_PIXEL_RATIO } from '../config.js'

// globals the loop reads
var YAW = 0, PITCH = 0, WEIGHT = 0.001, PAUSED = false, MODE = 'drift', KEY = 0
var cb = {} // functions from App

function fixSize(c) {
  var r = window.devicePixelRatio || 1
  if (r > MAX_PIXEL_RATIO) r = MAX_PIXEL_RATIO // 3x is too much
  var w = Math.round(c.clientWidth * r), h = Math.round(c.clientHeight * r)
  if (w < 1) w = 1
  if (h < 1) h = 1
  if (c.width == w && c.height == h) {
    return false
  }
  c.width = w
  c.height = h
  return true
}

function getFov(c) {
  var v = parseFloat(getComputedStyle(c).getPropertyValue('--cube-fov'))
  return isFinite(v) ? v : FIELD_OF_VIEW
}

export default function CubeCanvas(props) {
  const canvasRef = useRef(null)
  const [problem, setProblem] = useState(null)

  // update globals
  YAW = props.yaw; PITCH = props.pitch; WEIGHT = props.weight
  PAUSED = props.paused
  MODE = props.mode; KEY = props.shapeKey
  cb.steer = props.onSteer; cb.faster = props.onFaster; cb.slower = props.onSlower; cb.pause = props.onTogglePause


  useEffect(() => {
    var canvas = document.getElementsByClassName('cube-canvas')[0]
    var gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true })
    if (!gl) {
      setProblem('WebGL is turned off or not supported in this browser. Turn on hardware acceleration, or open the page in a current browser, to see the cube.')
      return
    }

    var renderer
    try {
      renderer = createCubeRenderer(gl)
    } catch (err) {
      console.error(err)
      setProblem('The cube’s shaders failed to load. The browser console has the details.')
      return
    }

    var shape = createShapeAnimator()
    var spin = createOrientation()
    var lastKey = KEY
    var fov = FIELD_OF_VIEW
    var needsDraw = true
    var last = performance.now()
    var frameId = requestAnimationFrame(loop)
    function loop(now) {
      frameId = requestAnimationFrame(loop)
      var dt = now - last
      dt = dt < 0 ? 0 : (dt > 100 ? 100 : dt)
      last = now

      var y = YAW, p = PITCH, w = WEIGHT, paused = PAUSED, m = MODE
      if (KEY !== lastKey) {
        lastKey = KEY
        shape.reshape()
      }

      if (shape.step(dt, m, paused)) needsDraw = true
      if (!paused && spin.step(dt, y, p, w)) needsDraw = true
      if (fixSize(canvas)) {
        fov = getFov(canvas)
        needsDraw = true
      }

      if (needsDraw == true && renderer) {
        renderer.draw(shape.positions, spin.model, fov)
        needsDraw = false
      }
    }

    function lost(e) {
      e.preventDefault()
      renderer = null
    }
    function back() {
      try {
        renderer = createCubeRenderer(gl)
        needsDraw = true
      } catch (err) {
        console.error(err)
      }
    }
    canvas.addEventListener('webglcontextlost', lost)
    canvas.addEventListener('webglcontextrestored', back)

    return () => {
      cancelAnimationFrame(frameId)
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', back)
      if (renderer && !gl.isContextLost()) renderer.dispose()
    }
  }, [])

  useEffect(() => {
    var canvas = canvasRef.current

    function steerFrom(e) {
      var rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      var yaw = ((e.clientX - rect.left) / rect.width - 0.5) * 2 * 90
      var pitch = ((e.clientY - rect.top) / rect.height - 0.5) * 2 * 90
      yaw = yaw > 90 ? 90 : yaw < -90 ? -90 : yaw
      pitch = pitch > 90 ? 90 : (pitch < -90 ? -90 : pitch)
      cb.steer(yaw, pitch)
    }

    function move(e) {
      if (e.pointerType != 'touch') steerFrom(e)
    }
    function touchMove(e) {
      if (e.pointerType == 'touch') steerFrom(e)
    }

    function click(e) {
      if (e.pointerType != 'mouse') {
        steerFrom(e)
        return
      }
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur()

      switch (true) {
        case e.button == 2 || (e.button == 0 && e.ctrlKey):
          cb.slower()
          break
        case e.button == 0:
          cb.faster()
          break
        case e.button == 1:
          cb.pause()
          break
      }
    }

    function noMenu(e) { e.preventDefault() }
    function noScroll(e) {
      if (e.button == 1) e.preventDefault()
    }

    window.addEventListener('pointermove', move)
    canvas.addEventListener('pointermove', touchMove)
    canvas.addEventListener('pointerdown', click)
    canvas.addEventListener('contextmenu', noMenu)
    canvas.addEventListener('mousedown', noScroll)
    return () => {
      window.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointermove', touchMove)
      canvas.removeEventListener('pointerdown', click)
      canvas.removeEventListener('contextmenu', noMenu)
      canvas.removeEventListener('mousedown', noScroll)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="cube-canvas"
        role="img"
        aria-label="A red and black cube with uneven corners. It spins toward wherever you point."
      />
      {problem && (
        <p className="cube-problem" role="alert">
          {problem}
        </p>
      )}
    </>
  )
}
