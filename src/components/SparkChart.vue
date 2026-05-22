<template>
  <div class="spark-chart" :class="{ smooth }" aria-hidden="true">
    <svg viewBox="0 0 420 120" preserveAspectRatio="none">
      <path class="spark-area" :d="smooth ? smoothArea : jaggedArea" />
      <path class="spark-line" :d="smooth ? smoothLine : jaggedLine" />
      <path class="spark-threshold" d="M0 47 H420" />
    </svg>
  </div>
</template>

<script setup>
defineProps({
  smooth: { type: Boolean, default: false },
})

const jaggedLine = 'M0 68 L8 78 L17 106 L25 86 L34 112 L43 78 L52 110 L61 84 L70 103 L79 81 L88 107 L98 67 L108 56 L118 72 L128 53 L138 61 L148 92 L158 48 L168 52 L178 42 L188 61 L198 58 L208 76 L218 41 L228 36 L238 60 L248 50 L258 39 L268 44 L278 56 L288 35 L298 60 L308 82 L318 38 L328 34 L338 80 L348 42 L358 56 L368 38 L378 34 L388 72 L398 56 L410 48 L420 51'
const jaggedArea = `${jaggedLine} L420 120 L0 120 Z`
const smoothLine = 'M0 64 C38 66 38 61 76 63 C112 66 118 54 154 58 C190 62 202 60 236 61 C270 62 284 66 316 63 C350 59 380 61 420 57'
const smoothArea = `${smoothLine} L420 120 L0 120 Z`
</script>
