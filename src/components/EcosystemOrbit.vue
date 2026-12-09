<template>
  <div class="orbit-wrap">
    <div class="orbit" @mouseleave="paused = false">
      <div class="ring r-outer"></div>
      <div class="ring r-mid"></div>
      <svg class="links" viewBox="0 0 100 100" aria-hidden="true">
        <line v-for="(s, i) in sats" :key="i" x1="50" y1="50" :x2="s.x" :y2="s.y" :class="{ on: i === activeIdx }" />
      </svg>
      <div class="core">
        <div class="core-logo"><LogoMark animated /></div>
        <transition name="fade" mode="out-in">
          <div :key="activeIdx" class="core-copy" aria-live="polite">
            <b>{{ active.name }}</b>
            <small>{{ active.role }}</small>
          </div>
        </transition>
      </div>
      <a v-for="(p, i) in products" :key="p.slug" class="sat" :href="`/products/${p.slug}`"
         :style="{ left: sats[i].x + '%', top: sats[i].y + '%' }" :class="{ on: i === activeIdx }"
         @mouseenter="hover(i)" @focus="hover(i)" @blur="paused = false">
        <span class="sat-icon"><component :is="productIcons[p.slug]" :size="20" aria-hidden="true" /></span>
        <span class="sat-label">{{ p.name.replace('NexPerf ', '') }}</span>
      </a>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import LogoMark from './LogoMark.vue'
import { productIcons } from '../icons.js'
import { products } from '../data/nexperf.js'

const activeIdx = ref(0)
const paused = ref(false)
const angle = ref(-Math.PI / 2)
const active = computed(() => products[activeIdx.value])
const R = 42
const sats = computed(() => products.map((_, i) => {
  const a = angle.value + (i / products.length) * Math.PI * 2
  return { x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a) }
}))
const hover = (i) => { activeIdx.value = i; paused.value = true }

let raf = 0, last = 0, cycle
const tick = (t) => {
  if (last && !paused.value) angle.value += Math.min(t - last, 50) * 0.00005
  last = t
  raf = requestAnimationFrame(tick)
}
onMounted(() => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!still) raf = requestAnimationFrame(tick)
  cycle = setInterval(() => { if (!paused.value) activeIdx.value = (activeIdx.value + 1) % products.length }, 2800)
})
onUnmounted(() => { cancelAnimationFrame(raf); clearInterval(cycle) })
</script>

<style scoped>
.orbit-wrap { --size: min(560px, 68vh, 86vw); display: grid; place-items: center; }
.orbit { position: relative; width: var(--size); aspect-ratio: 1; }
.ring { position: absolute; border-radius: 50%; left: 50%; top: 50%; translate: -50% -50%; pointer-events: none; }
.r-outer { width: 84%; height: 84%; border: 1px dashed rgba(255,255,255,.1); }
.r-mid { width: 50%; height: 50%; border: 1px solid rgba(212,255,63,.22); background: radial-gradient(circle, rgba(212,255,63,.08), transparent 70%); box-shadow: 0 0 80px rgba(212,255,63,.08); }
.links { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.links line { stroke: rgba(255,255,255,.05); stroke-width: .25; }
.links line.on { stroke: rgba(212,255,63,.55); stroke-width: .35; stroke-dasharray: 1 1; animation: flow 1s linear infinite; }
@keyframes flow { to { stroke-dashoffset: -2; } }
.core { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: 46%; aspect-ratio: 1; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: .6rem; padding: 0 6%; background: radial-gradient(circle, #0c0c11 55%, rgba(12,12,17,0)); }
.core-logo { width: 26%; filter: drop-shadow(0 0 24px rgba(212,255,63,.5)); }
.core-logo :deep(svg) { width: 100%; height: auto; }
.core-copy { min-height: 4.6em; }
.core-copy b { display: block; font-family: var(--display); font-size: clamp(.95rem, 2.2vh, 1.15rem); font-weight: 600; letter-spacing: -.02em; }
.core-copy small { display: block; margin-top: .3rem; color: var(--text-2); font-size: clamp(.74rem, 1.6vh, .84rem); line-height: 1.4; }
.sat { position: absolute; translate: -50% -50%; display: flex; flex-direction: column; align-items: center; gap: .4rem; text-decoration: none; z-index: 1; }
.sat-icon { display: grid; place-items: center; width: clamp(2.5rem, 6vh, 3rem); aspect-ratio: 1; border-radius: 14px; color: var(--text-2); background: #0c0c11; border: 1px solid rgba(255,255,255,.12); transition: color .3s, background .3s, border-color .3s, box-shadow .3s, transform .3s var(--ease); }
.sat-label { position: absolute; top: 100%; margin-top: .4rem; font-family: var(--mono); font-size: .7rem; color: var(--text-3); white-space: nowrap; transition: color .3s; }
.sat.on .sat-icon, .sat:hover .sat-icon, .sat:focus-visible .sat-icon { color: #0a0a0a; background: var(--lime); border-color: var(--lime); box-shadow: 0 0 36px rgba(212,255,63,.55); transform: scale(1.08); }
.sat.on .sat-label, .sat:hover .sat-label { color: var(--lime); }
.fade-enter-active, .fade-leave-active { transition: opacity .3s, transform .3s; }
.fade-enter-from { opacity: 0; transform: translateY(5px); } .fade-leave-to { opacity: 0; transform: translateY(-5px); }
@media (max-width: 720px) { .sat-label { display: none; } .core-copy small { display: none; } }
</style>
