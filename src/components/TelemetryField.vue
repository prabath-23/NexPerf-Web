<template>
  <canvas ref="cv" class="tfield" aria-hidden="true"></canvas>
</template>

<script setup>
// Hero background: streams of telemetry events converging on the core.
import { onMounted, onUnmounted, ref } from 'vue'

const cv = ref(null)
let raf = 0, ctx, w = 0, h = 0, dpr = 1, parts = [], running = true, io
const COLORS = ['212,255,63', '139,92,246', '255,138,76', '34,211,238', '244,243,238']

const spawn = (init = false) => {
  const a = Math.random() * Math.PI * 2
  const R = Math.hypot(w, h) * (0.45 + Math.random() * 0.25)
  return {
    a, r: init ? Math.random() * R : R, R,
    v: 1 + Math.random() * 2.2,
    spin: (Math.random() - 0.5) * 0.0025,
    c: COLORS[Math.random() < 0.55 ? 0 : 1 + Math.floor(Math.random() * 4)],
    s: Math.random() < 0.15 ? 2.4 : 1.4,
  }
}
const resize = () => {
  const el = cv.value; if (!el) return
  dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  w = el.clientWidth; h = el.clientHeight
  el.width = w * dpr; el.height = h * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  const n = Math.round(Math.min(220, (w * h) / 5200))
  parts = Array.from({ length: n }, () => spawn(true))
}
const frame = () => {
  if (!running) return
  const cx = w / 2, cy = h * 0.46
  ctx.fillStyle = 'rgba(5,5,7,0.1)'
  ctx.fillRect(0, 0, w, h)
  for (const p of parts) {
    const ox = cx + Math.cos(p.a) * p.r, oy = cy + Math.sin(p.a) * p.r * 0.62
    p.r -= p.v * (0.4 + p.r / p.R)
    p.a += p.spin
    const x = cx + Math.cos(p.a) * p.r, y = cy + Math.sin(p.a) * p.r * 0.62
    const alpha = Math.min(1, p.r / 120) * Math.min(1, (p.R - p.r) / 80 + 0.1)
    ctx.strokeStyle = `rgba(${p.c},${alpha * 0.9})`
    ctx.lineWidth = p.s
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(x, y); ctx.stroke()
    if (p.r < 40) Object.assign(p, spawn())
  }
  raf = requestAnimationFrame(frame)
}

onMounted(() => {
  ctx = cv.value.getContext('2d')
  resize()
  window.addEventListener('resize', resize)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let i = 0; i < 60; i++) { running = true; frame(); cancelAnimationFrame(raf) }
    running = false
    return
  }
  io = new IntersectionObserver(([e]) => {
    const vis = e.isIntersecting
    if (vis && !running) { running = true; frame() } else if (!vis) { running = false; cancelAnimationFrame(raf) }
  })
  io.observe(cv.value)
  frame()
})
onUnmounted(() => { running = false; cancelAnimationFrame(raf); io?.disconnect(); window.removeEventListener('resize', resize) })
</script>

<style scoped>
.tfield { position: absolute; inset: 0; width: 100%; height: 100%; }
</style>
