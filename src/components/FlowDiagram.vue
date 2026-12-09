<template>
  <figure class="flow" aria-label="Animated NexPerf data flow from the operating system to AI Intelligence">
    <svg :viewBox="`0 0 ${W} ${H}`" class="flow-svg">
      <defs>
        <linearGradient id="fd-line" x1="0" x2="1"><stop offset="0" stop-color="#ff8a4c" /><stop offset=".5" stop-color="#d4ff3f" /><stop offset="1" stop-color="#8b5cf6" /></linearGradient>
        <filter id="fd-glow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <path id="fd-path" :d="path" fill="none" stroke="url(#fd-line)" stroke-width="2" stroke-opacity=".5" />
      <path :d="path" fill="none" stroke="url(#fd-line)" stroke-width="2" class="dash" />
      <circle v-for="k in 7" :key="k" r="4.5" :fill="['#d4ff3f', '#8b5cf6', '#ff8a4c', '#22d3ee'][k % 4]" filter="url(#fd-glow)">
        <animateMotion :dur="'9s'" :begin="`-${k * 1.3}s`" repeatCount="indefinite" rotate="auto"><mpath href="#fd-path" /></animateMotion>
      </circle>
      <g v-for="(n, i) in nodes" :key="n.label" class="fnode" :style="{ animationDelay: i * 0.12 + 's' }">
        <rect :x="n.x - 74" :y="n.y - 22" width="148" height="44" rx="12" :class="{ first: i === 0, last: i === nodes.length - 1 }" />
        <text :x="n.x" :y="n.y + 5">{{ n.label }}</text>
        <text :x="n.x - 64" :y="n.y - 28" class="idx">{{ String(i + 1).padStart(2, '0') }}</text>
      </g>
    </svg>
  </figure>
</template>

<script setup>
import { architecture } from '../data/nexperf.js'
// Snake layout: rows of 4-5 nodes, alternating direction.
const W = 1000, perRow = 5, rowH = 100, colW = W / perRow
const nodes = architecture.flow.map((label, i) => {
  const row = Math.floor(i / perRow), col = i % perRow
  const x = colW / 2 + (row % 2 ? perRow - 1 - col : col) * colW
  return { label, x, y: 60 + row * rowH }
})
const H = 60 + (Math.ceil(nodes.length / perRow) - 1) * rowH + 60
const path = nodes.map((n, i) => {
  if (i === 0) return `M${n.x} ${n.y}`
  const p = nodes[i - 1]
  if (p.y === n.y) return `L${n.x} ${n.y}`
  const dir = p.x > W / 2 ? 1 : -1
  const ex = p.x + dir * 80
  return `C${ex} ${p.y} ${ex} ${n.y} ${n.x} ${n.y}`
}).join(' ')
</script>

<style scoped>
.flow { margin: 0; padding: clamp(.8rem, 2vh, 1.4rem); border-radius: 22px; background: var(--surface); border: 1px solid var(--line); overflow-x: auto; }
.flow-svg { min-width: 760px; width: 100%; height: clamp(190px, 33vh, 330px); }
.dash { stroke-dasharray: 6 10; animation: dash 1.6s linear infinite; }
@keyframes dash { to { stroke-dashoffset: -32; } }
.fnode rect { fill: #0c0c11; stroke: rgba(255,255,255,.14); stroke-width: 1; }
.fnode rect.first { stroke: #ff8a4c; } .fnode rect.last { fill: #d4ff3f; stroke: #d4ff3f; }
.fnode text { fill: #f4f3ee; font: 600 14px var(--display); text-anchor: middle; letter-spacing: -.01em; }
.fnode rect.last + text { fill: #0a0a0a; }
.fnode .idx { fill: #70707c; font: 500 10px var(--mono); text-anchor: start; }
.fnode { animation: pop .6s var(--ease) both; }
@keyframes pop { from { opacity: 0; transform: translateY(8px); } }
</style>
