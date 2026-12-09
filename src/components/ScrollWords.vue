<template>
  <p ref="el" class="sw"><template v-for="(w, i) in words" :key="i"><span :class="{ lit: i < lit }">{{ w }}</span>{{ i < words.length - 1 ? ' ' : '' }}</template></p>
</template>
<script setup>
// Words light up one by one as the paragraph scrolls through the viewport.
import { onMounted, onUnmounted, ref } from 'vue'
const props = defineProps({ text: { type: String, required: true } })
const words = props.text.split(' ')
const el = ref(null), lit = ref(0)
let raf = 0
const update = () => {
  raf = 0
  const r = el.value.getBoundingClientRect(), vh = window.innerHeight
  const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)))
  lit.value = Math.round(p * words.length)
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { lit.value = words.length; return }
  update(); window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>
<style scoped>
.sw { font-family: var(--display); font-size: clamp(1.8rem, min(4.3vw, 7vh), 3.7rem); line-height: 1.12; letter-spacing: -.035em; font-weight: 600; margin: 0; }
span { color: rgba(244,243,238,.14); transition: color .35s; }
span.lit { color: var(--text); }
</style>
