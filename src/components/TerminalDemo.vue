<template>
  <figure ref="root" class="term" aria-label="Concept preview: NexPerf tracing a curl command">
    <div class="term-bar">
      <i></i><i></i><i></i>
      <span>nexperf — execution lab</span>
      <b class="live"><em></em>concept preview</b>
    </div>
    <div class="term-body" aria-hidden="true">
      <p class="cmd"><span class="ps">$</span> {{ typed }}<span class="caret" :class="{ on: phase === 0 }"></span></p>
      <ol class="rows">
        <li v-for="(r, i) in rows.slice(0, shown)" :key="i" :class="`ln-${r.lane}`">
          <span class="t">+{{ r.t }}</span>
          <span class="lane">{{ r.lane }}</span>
          <span class="ev">{{ r.ev }}</span>
          <span class="bar"><i :style="{ width: r.w + '%', marginLeft: r.x + '%' }"></i></span>
        </li>
      </ol>
      <div class="explain" :class="{ on: phase === 2 }">
        <p><span class="tag obs">observed</span>{{ rows.length }} events · 1 process · exit 0</p>
        <p><span class="tag inf">inferred</span>outbound HTTPS request</p>
        <p><span class="tag gap">gap</span>kernel scheduling not captured · shown, never assumed</p>
      </div>
    </div>
    <figcaption>Concept</figcaption>
  </figure>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const CMD = 'nexperf trace -- curl https://example.com'
const rows = [
  { t: '0.000ms', lane: 'user', ev: 'shell → fork / execve', x: 0, w: 6 },
  { t: '0.412ms', lane: 'kernel', ev: 'mmap libssl.so · libc.so', x: 5, w: 9 },
  { t: '1.090ms', lane: 'kernel', ev: 'openat · fd 3', x: 13, w: 4 },
  { t: '1.870ms', lane: 'net', ev: 'dns A example.com', x: 17, w: 14 },
  { t: '5.940ms', lane: 'net', ev: 'socket · connect tcp/443', x: 30, w: 16 },
  { t: '12.31ms', lane: 'net', ev: 'tls handshake', x: 45, w: 22 },
  { t: '31.02ms', lane: 'user', ev: 'GET / → 200', x: 66, w: 18 },
  { t: '44.77ms', lane: 'kernel', ev: 'exit_group(0)', x: 86, w: 6 },
]
const typed = ref(''), shown = ref(0), phase = ref(0), root = ref(null)
let timers = [], io, started = false
const later = (fn, ms) => timers.push(setTimeout(fn, ms))

const run = () => {
  typed.value = ''; shown.value = 0; phase.value = 0
  let i = 0
  const type = () => {
    typed.value = CMD.slice(0, ++i)
    if (i < CMD.length) later(type, 28 + Math.random() * 40)
    else { phase.value = 1; later(step, 350) }
  }
  const step = () => {
    shown.value++
    if (shown.value < rows.length) later(step, 260)
    else { later(() => (phase.value = 2), 300); later(run, 6500) }
  }
  later(type, 500)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typed.value = CMD; shown.value = rows.length; phase.value = 2; return
  }
  const vis = () => {
    const r = root.value?.getBoundingClientRect()
    if (r && !started && r.top < innerHeight * 0.85 && r.bottom > 0) { started = true; run(); removeEventListener('scroll', vis) }
  }
  addEventListener('scroll', vis, { passive: true }); vis()
  io = { disconnect: () => removeEventListener('scroll', vis) }
})
onUnmounted(() => { timers.forEach(clearTimeout); io?.disconnect() })
</script>

<style scoped>
.term { margin: 0; border-radius: 20px; background: #07070a; border: 1px solid rgba(255,255,255,.1); box-shadow: 0 50px 120px -30px rgba(0,0,0,.9), 0 0 0 1px rgba(212,255,63,.05), 0 0 80px -20px rgba(212,255,63,.15); overflow: hidden; }
.term-bar { display: flex; align-items: center; gap: .45rem; padding: .85rem 1.1rem; border-bottom: 1px solid rgba(255,255,255,.07); font-family: var(--mono); font-size: .76rem; color: var(--text-3); }
.term-bar i { width: .62rem; height: .62rem; border-radius: 50%; background: #26262e; }
.term-bar span { margin-left: .6rem; }
.live { margin-left: auto; display: inline-flex; align-items: center; gap: .45rem; font-weight: 500; color: var(--lime); text-transform: uppercase; letter-spacing: .1em; font-size: .68rem; }
.live em { width: .45rem; height: .45rem; border-radius: 50%; background: var(--lime); box-shadow: 0 0 10px var(--lime); animation: blink 1.4s infinite; }
@keyframes blink { 50% { opacity: .25; } }
.term-body { padding: clamp(.9rem, 2.2vh, 1.3rem) 1.4rem clamp(.9rem, 2.2vh, 1.4rem); font-family: var(--mono); font-size: clamp(.74rem, 1.55vh, .82rem); min-height: 0; }
.cmd { color: var(--text); margin-bottom: 1.1rem; }
.ps { color: var(--lime); margin-right: .4rem; }
.caret { display: inline-block; width: .55em; height: 1.1em; vertical-align: -.2em; background: var(--lime); margin-left: 2px; opacity: 0; }
.caret.on { animation: blink 1s steps(1) infinite; opacity: 1; }
.rows li { display: grid; grid-template-columns: 4.6rem 3.8rem 1fr 30%; gap: .7rem; align-items: center; padding: clamp(.18rem, .5vh, .32rem) 0; border-bottom: 1px dashed rgba(255,255,255,.06); animation: in .45s var(--ease) both; color: var(--text); }
@keyframes in { from { opacity: 0; transform: translateX(-10px); } }
.t { color: var(--text-2); }
.lane { font-size: .68rem; text-transform: uppercase; letter-spacing: .08em; }
.ln-user .lane { color: var(--violet-2); } .ln-kernel .lane { color: var(--orange); } .ln-net .lane { color: var(--lime); }
.bar { height: .45rem; background: rgba(255,255,255,.04); border-radius: 3px; display: flex; }
.bar i { display: block; height: 100%; border-radius: 3px; animation: grow .7s var(--ease) both; transform-origin: left; }
.ln-user .bar i { background: var(--violet); box-shadow: 0 0 8px var(--violet); } .ln-kernel .bar i { background: var(--orange); box-shadow: 0 0 8px var(--orange); } .ln-net .bar i { background: var(--lime); box-shadow: 0 0 8px var(--lime); }
@keyframes grow { from { transform: scaleX(0); } }
.explain { margin-top: 1.2rem; padding: .9rem 1rem; border-radius: 12px; border: 1px solid rgba(139,92,246,.35); background: rgba(139,92,246,.07); display: grid; gap: .35rem; opacity: 0; transform: translateY(8px); transition: opacity .6s, transform .6s var(--ease); }
.explain.on { opacity: 1; transform: none; }
.explain p { margin: 0; color: var(--text); display: grid; grid-template-columns: 6.2rem 1fr; gap: .8rem; line-height: 1.5; }
.tag { font-size: .68rem; text-transform: uppercase; letter-spacing: .1em; padding-top: .12rem; }
.obs { color: var(--lime); } .inf { color: var(--violet-2); } .gap { color: var(--orange); }
figcaption { padding: 0 1.4rem 1rem; margin: 0; }
@media (max-width: 720px) { .rows li { grid-template-columns: 3.8rem 1fr; } .rows .t, .rows .bar { display: none; } .term-body { min-height: 0; font-size: .76rem; } }
</style>
