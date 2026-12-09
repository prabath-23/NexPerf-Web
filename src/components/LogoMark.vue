<template>
  <svg class="logo-mark" :class="{ animated }" viewBox="0 0 100 100" role="img" aria-label="NexPerf">
    <defs>
      <linearGradient :id="gid" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e6ff7a" /><stop offset="1" stop-color="#a8e600" />
      </linearGradient>
    </defs>
    <g class="blades">
      <path v-for="(d, i) in blades" :key="i" :d="d" :fill="`url(#${gid})`" :style="{ opacity: 1 - (i % 3) * 0.14 }"
            stroke="#050507" stroke-width="2.4" stroke-linejoin="round" />
    </g>
    <circle cx="50" cy="50" r="7.5" fill="#050507" />
    <circle class="core" cx="50" cy="50" r="4" fill="#8b5cf6" />
  </svg>
</template>

<script setup>
defineProps({ animated: { type: Boolean, default: false } })
const gid = `lg-${Math.random().toString(36).slice(2, 8)}`
const blades = [
  'M50.00 8.00L86.37 29.00L64.99 49.48L57.04 36.76Z',
  'M86.37 29.00L86.37 71.00L57.95 62.72L64.99 49.48Z',
  'M86.37 71.00L50.00 92.00L42.96 63.24L57.95 62.72Z',
  'M50.00 92.00L13.63 71.00L35.01 50.52L42.96 63.24Z',
  'M13.63 71.00L13.63 29.00L42.05 37.28L35.01 50.52Z',
  'M13.63 29.00L50.00 8.00L57.04 36.76L42.05 37.28Z',
]
</script>

<style scoped>
.logo-mark { overflow: visible; }
.animated .blades { transform-origin: 50px 50px; animation: spin 24s linear infinite; }
.animated .core { transform-origin: 50px 50px; animation: core 2.6s ease-in-out infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes core { 50% { transform: scale(1.5); fill: #b79cff; } }
@media (prefers-reduced-motion: reduce) { .animated .blades, .animated .core { animation: none; } }
</style>
