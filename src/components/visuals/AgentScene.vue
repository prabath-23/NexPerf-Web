<template>
  <div class="scene">
          <div class="meters">
            <div v-for="m in meters" :key="m.k" class="meter">
              <span>{{ m.k }}</span>
              <svg viewBox="0 0 120 24" preserveAspectRatio="none" class="spark"><path :d="sparkD(m.h)" class="spark-a" /><path :d="sparkD(m.h, true)" class="spark-l" /></svg>
              <em>{{ m.h[m.h.length - 1].toFixed(m.k === 'network' ? 1 : 0) }}{{ m.u }}</em>
            </div>
          </div>
          <transition-group tag="ol" name="ev" class="feed">
            <li v-for="e in events" :key="e.id"><time>{{ e.t }}</time><span :class="['k', e.c]">{{ e.k }}</span><span class="ev-msg">{{ e.m }}</span></li>
          </transition-group>
          <p class="foot">mode · <b>security-focused monitoring</b></p>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useTicker } from './useTicker.js'
const wobble = (b, a, n = 24) => Array.from({ length: n }, (_, i) => b + Math.sin(i * 0.7) * a * 0.6 + Math.random() * a * 0.4)
const meters = reactive([
  { k: 'cpu', u: '%', b: 0.6, a: 0.5, h: wobble(0.6, 0.5) },
  { k: 'memory', u: 'mb', b: 38, a: 3, h: wobble(38, 3) },
  { k: 'disk i/o', u: 'kb/s', b: 120, a: 90, h: wobble(120, 90) },
  { k: 'network', u: 'mb/s', b: 1.4, a: 1.2, h: wobble(1.4, 1.2) },
])
const sparkD = (h, line) => {
  const mx = Math.max(...h) * 1.15, mn = Math.min(...h) * 0.85
  const pts = h.map((v, i) => `${(i / (h.length - 1)) * 120},${24 - ((v - mn) / (mx - mn || 1)) * 22}`)
  return line ? 'M' + pts.join(' L') : 'M0,24 L' + pts.join(' L') + ' L120,24 Z'
}
const pool = [['ok', 'proc', 'exec /usr/bin/python3 -m http.server'], ['net', 'dns', 'query api.internal → 10.0.4.12'], ['sec', 'auth', 'sudo session opened · uid 1000'], ['k0', 'file', 'write /etc/hosts · fim'], ['net', 'tcp', 'connect 10.0.4.12:443'], ['ok', 'proc', 'fork sshd → bash'], ['sec', 'auth', 'ssh login · key ed25519'], ['k0', 'file', 'chmod +x /tmp/run.sh · fim'], ['net', 'tls', 'sni api.internal · tls1.3']]
let seq = 0, pi = 0
const stamp = () => { const d = new Date(); return d.toTimeString().slice(0, 8) + '.' + String(d.getMilliseconds()).padStart(3, '0') }
const next = () => { const [c, k, m] = pool[pi++ % pool.length]; return { id: seq++, t: stamp(), c, k, m } }
const events = ref([next(), next(), next(), next()].reverse())
useTicker(() => {
    for (const m of meters) { m.h.push(Math.max(0.05, m.b + (Math.random() - 0.4) * m.a)); m.h.shift() }
    if (Math.random() < 0.55) { events.value.unshift(next()); events.value.length = 4 }
}, 650)
</script>

<style scoped>
.scene { display: flex; flex-direction: column; gap: 1.1rem; flex: 1; }
/* agent */
.meters { display: grid; gap: .7rem; }
.meter { display: grid; grid-template-columns: 5.5rem 1fr 4.6rem; gap: .8rem; align-items: center; }
.meter em { font-style: normal; text-align: right; color: var(--text); font-variant-numeric: tabular-nums; font-size: .74rem; }
.spark { width: 100%; height: 1.5rem; }
.spark-a { fill: rgba(212,255,63,.1); } .spark-l { fill: none; stroke: #d4ff3f; stroke-width: 1.4; vector-effect: non-scaling-stroke; }
.meter:nth-child(2) .spark-l { stroke: #8b5cf6; } .meter:nth-child(2) .spark-a { fill: rgba(139,92,246,.12); }
.meter:nth-child(3) .spark-l { stroke: #ff8a4c; } .meter:nth-child(3) .spark-a { fill: rgba(255,138,76,.1); }
.meter:nth-child(4) .spark-l { stroke: #22d3ee; } .meter:nth-child(4) .spark-a { fill: rgba(34,211,238,.1); }
.feed { list-style: none; margin: 0; padding: 0; position: relative; height: 8.4rem; overflow: hidden; contain: strict; }
.feed li { display: grid; grid-template-columns: max-content 4.4rem minmax(0, 1fr); gap: .7rem; align-items: center; height: 2.1rem; box-sizing: border-box; padding: 0; border-bottom: 1px dashed rgba(255,255,255,.06); color: var(--text-2); }
.feed li:first-child { color: var(--text); }
.feed .k { min-width: 0; box-sizing: border-box; width: 100%; }
.feed time { color: var(--text-3); font-size: .7rem; font-variant-numeric: tabular-nums; }
.feed .ev-msg { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ev-enter-active { transition: opacity .45s, transform .45s var(--ease); }
.ev-enter-from { opacity: 0; transform: translateY(-100%); }
.ev-leave-active { display: none; }
.ev-move { transition: transform .45s var(--ease); }
.k { min-width: 3.6rem; text-align: center; padding: .08rem .4rem; border-radius: 6px; font-size: .66rem; text-transform: uppercase; letter-spacing: .06em; background: rgba(255,255,255,.06); }
.k.ok { color: var(--violet-2); background: rgba(139,92,246,.15); } .k.net { color: var(--lime); background: rgba(212,255,63,.1); } .k.sec { color: var(--orange); background: rgba(255,138,76,.12); } .k.k0 { color: var(--cyan); background: rgba(34,211,238,.1); }
</style>
