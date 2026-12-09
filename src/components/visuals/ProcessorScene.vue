<template>
  <div class="scene">
    <svg viewBox="0 0 460 200" class="flow">
      <circle v-for="t in tokens" :key="t.id" :cx="pos(t)[0]" :cy="pos(t)[1]" r="3.6" :class="['tok', { bad: t.rej }]" />
      <g v-for="(s, i) in sources" :key="s">
        <rect x="4" :y="srcY(i) - 16" width="74" height="32" rx="8" class="box" />
        <text x="41" :y="srcY(i) + 4" class="tx">{{ s }}</text>
      </g>
      <path v-for="i in 3" :key="'w' + i" :d="`M78 ${srcY(i - 1)} C110 ${srcY(i - 1)} 110 100 140 100`" class="wire" />
      <g v-for="(st, i) in stages" :key="st">
        <rect :x="140 + i * 58" y="80" width="52" height="40" rx="8" class="box stage" :class="{ lit: litStage[i] }" />
        <text :x="166 + i * 58" y="104" class="tx sm">{{ st }}</text>
      </g>
      <path v-for="i in 3" :key="'p' + i" :d="`M372 100 C392 100 388 ${outY(i - 1)} 402 ${outY(i - 1)}`" class="wire" />
      <g v-for="(o, i) in outs" :key="o">
        <rect x="402" :y="outY(i) - 15" width="54" height="30" rx="8" class="box" :class="{ rej: i === 2 }" />
        <text x="429" :y="outY(i) + 4" class="tx sm">{{ o }}</text>
      </g>
    </svg>

    <div class="stats">
      <div><span>received</span><b>{{ c.recv.toLocaleString() }}</b></div>
      <div><span>routed</span><b>{{ c.routed.toLocaleString() }}</b></div>
      <div><span>rejected</span><b class="r">{{ c.rej }}</b></div>
      <div class="buf"><span>buffer <em :class="{ on: buffer > 70 }">{{ buffer > 70 ? 'backpressure' : 'ok' }}</em></span><i><s :style="{ width: buffer + '%' }"></s></i></div>
    </div>
    <p class="foot">last rejection · <b>{{ lastRej }}</b></p>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useTicker, pick } from './useTicker.js'

const sources = ['files', 'syslog', 'stdin']
const stages = ['parse', 'norm', 'enrich', 'route']
const outs = ['engine', 'archive', 'reject']
const srcY = (i) => 40 + i * 60
const outY = (i) => 40 + i * 60
const reasons = ['malformed timestamp', 'unknown field "uidd"', 'line exceeds 64 KiB', 'invalid utf-8']

const tokens = ref([])
const c = reactive({ recv: 18240, routed: 18197, rej: 43 })
const buffer = ref(12)
const lastRej = ref(reasons[0])
let id = 0, tick = 0

const lerp = (a, b, t) => a + (b - a) * t
// t: 0..1 along source → stages → output. Rejected tokens leave at the parse stage.
const pos = (t) => {
  const p = t.p
  if (p < 0.2) { const k = p / 0.2; return [lerp(78, 140, k), lerp(srcY(t.src), 100, k * k)] }
  if (t.rej && p > 0.4) { const k = (p - 0.4) / 0.6; return [lerp(190, 429, k), lerp(100, outY(2), k)] }
  if (p < 0.8) return [lerp(140, 372, (p - 0.2) / 0.6), 100]
  const k = (p - 0.8) / 0.2
  return [lerp(372, 410, k), lerp(100, outY(t.out), Math.sqrt(k))]
}
const litStage = computed(() => stages.map((_, i) => tokens.value.some((t) => { const [x, y] = pos(t); return y === 100 && x >= 140 + i * 58 && x <= 192 + i * 58 })))

useTicker(() => {
  tick++
  const burst = Math.sin(tick / 45) > 0.55
  const spawnP = burst ? 0.9 : 0.4
  if (Math.random() < spawnP) {
    const rej = Math.random() < 0.08
    tokens.value.push({ id: id++, p: 0, src: Math.floor(Math.random() * 3), out: Math.random() < 0.7 ? 0 : 1, rej })
    c.recv += Math.floor(Math.random() * 40 + 10)
  }
  const speed = buffer.value > 70 ? 0.014 : 0.022
  for (const t of tokens.value) t.p += speed
  const done = tokens.value.filter((t) => t.p >= 1)
  for (const t of done) {
    if (t.rej) { c.rej++; lastRej.value = pick(reasons) } else c.routed += Math.floor(Math.random() * 40 + 10)
  }
  tokens.value = tokens.value.filter((t) => t.p < 1)
  buffer.value = Math.max(6, Math.min(96, buffer.value + (burst ? 2.2 : -1.6)))
}, 60)
</script>

<style scoped>
.scene { display: flex; flex-direction: column; gap: .9rem; flex: 1; }
.flow { width: 100%; height: auto; }
.box { fill: #0f0f15; stroke: rgba(255,255,255,.14); }
.box.stage { fill: #11130b; stroke: rgba(212,255,63,.35); transition: fill .2s, stroke .2s; }
.box.stage.lit { fill: #2b3410; stroke: #d4ff3f; }
.box.rej { stroke: rgba(255,92,138,.6); }
.tx { fill: #f4f3ee; font: 500 11px var(--mono); text-anchor: middle; }
.tx.sm { font-size: 10px; }
.wire { fill: none; stroke: rgba(255,255,255,.12); }
.tok { fill: #d4ff3f; filter: drop-shadow(0 0 4px #d4ff3f); }
.tok.bad { fill: #ff5c8a; filter: drop-shadow(0 0 4px #ff5c8a); }
.stats { display: grid; grid-template-columns: repeat(3, auto) 1fr; gap: 1.2rem; align-items: end; }
.stats span { display: block; font-size: .66rem; text-transform: uppercase; letter-spacing: .08em; color: var(--text-3); }
.stats b { font-weight: 500; color: var(--text); font-variant-numeric: tabular-nums; } .stats b.r { color: var(--rose); }
.buf i { display: block; height: .45rem; margin-top: .35rem; border-radius: 9px; background: #15151d; overflow: hidden; }
.buf s { display: block; height: 100%; background: linear-gradient(90deg, #d4ff3f, #ff8a4c); transition: width .2s; }
.buf em { font-style: normal; color: var(--lime); } .buf em.on { color: var(--orange); }
</style>
