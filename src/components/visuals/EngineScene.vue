<template>
  <div class="scene">
    <code class="q"><template v-for="(t, i) in typed" :key="i"><span :class="t.c">{{ t.s }}</span></template><i class="caret" v-if="phase === 'type'"></i></code>
    <div class="parts">
      <span v-for="(p, i) in parts" :key="i" :class="p.st">
        {{ p.h }}<small>{{ label[p.st] }}</small>
      </span>
    </div>
    <div class="meta">
      <span>partitions <b>{{ parts.filter((p) => p.st === 'scan' || p.st === 'done').length }}/{{ parts.length }} read</b></span>
      <span>bloom skips <b>{{ parts.filter((p) => p.st === 'bloom').length }}</b></span>
      <span>rows scanned <b>{{ rows.toLocaleString() }}</b></span>
    </div>
    <table class="res" :class="{ on: phase === 'result' }">
      <tr><th>process</th><th>connects</th></tr>
      <tr v-for="(r, i) in result" :key="r[0]" :style="{ transitionDelay: i * 0.12 + 's' }"><td>{{ r[0] }}</td><td>{{ r[1] }}</td></tr>
    </table>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTicker } from './useTicker.js'

const tokens = [['k', 'SELECT '], ['', 'process, count(*) '], ['k', 'FROM '], ['', 'events '], ['k', 'WHERE '], ['', "event = 'connect' "], ['k', 'AND '], ['', 'ts > now() - 2h']]
const full = tokens.map(([c, s]) => [...s].map((ch) => ({ c, s: ch }))).flat()
const label = { idle: '·', pruned: 'pruned', bloom: 'bloom skip', scan: 'scanning', done: 'read' }
const hours = ['08', '09', '10', '11', '12', '13', '14', '15']
const fresh = () => hours.map((h) => ({ h: h + ':00', st: 'idle' }))
const parts = ref(fresh())
const typed = ref([])
const phase = ref('type')
const rows = ref(0)
const result = [['curl', 184], ['python3', 61], ['git', 22], ['sshd', 4]]
let k = 0, wait = 0

useTicker(() => {
  if (phase.value === 'type') {
    typed.value = full.slice(0, (k += 2))
    if (k >= full.length) { phase.value = 'plan'; k = 0 }
  } else if (phase.value === 'plan') {
    // time filter prunes everything older than 2h without opening it
    if (k < parts.value.length - 2) parts.value[k].st = 'pruned'
    if (++k >= parts.value.length - 2) { phase.value = 'scan'; k = parts.value.length - 2 }
  } else if (phase.value === 'scan') {
    const p = parts.value[k]
    if (p.st === 'idle') p.st = 'scan'
    rows.value += 3100 + Math.floor(Math.random() * 900)
    if (++wait > 6) { p.st = 'done'; wait = 0; k++ }
    if (k >= parts.value.length) { phase.value = 'result'; wait = 0 }
  } else if (++wait > 40) {
    parts.value = fresh(); typed.value = []; rows.value = 0; k = 0; wait = 0; phase.value = 'type'
  }
}, 110)
</script>

<style scoped>
.scene { display: flex; flex-direction: column; gap: .8rem; flex: 1; }
.q { display: block; min-height: 3.2em; padding: .7rem .85rem; border-radius: 12px; background: #000; border: 1px solid rgba(255,255,255,.08); font-size: .72rem; color: var(--text); line-height: 1.6; }
.q .k { color: var(--violet-2); }
.caret { display: inline-block; width: .45rem; height: .9em; margin-left: 1px; vertical-align: -2px; background: var(--lime); animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
.parts { display: grid; grid-template-columns: repeat(8, 1fr); gap: .3rem; }
.parts span { padding: .6rem .1rem; border-radius: 8px; text-align: center; font-size: .66rem; background: #0f0f15; border: 1px solid rgba(255,255,255,.08); color: var(--text-2); transition: all .3s; }
.parts small { display: block; font-size: .66rem; color: var(--text-3); margin-top: .15rem; }
.parts .pruned { opacity: .35; text-decoration: line-through; }
.parts .scan { background: rgba(212,255,63,.16); border-color: var(--lime); color: var(--lime); box-shadow: 0 0 16px rgba(212,255,63,.3); }
.parts .done { background: rgba(212,255,63,.07); border-color: rgba(212,255,63,.35); color: var(--lime); }
.meta { display: flex; justify-content: space-between; font-size: .66rem; color: var(--text-3); }
.meta b { color: var(--text); font-weight: 500; font-variant-numeric: tabular-nums; }
.res { width: 100%; min-width: 0; border-collapse: collapse; font-size: .68rem; }
.res th { text-align: left; font-weight: 400; color: var(--text-3); text-transform: uppercase; font-size: .66rem; letter-spacing: .08em; padding-bottom: .2rem; }
.res th:last-child, .res td:last-child { text-align: right; }
.res td { padding: .22rem 0; border-top: 1px dashed rgba(255,255,255,.07); color: var(--text); opacity: 0; transform: translateY(4px); transition: opacity .3s, transform .3s; }
.res.on td { opacity: 1; transform: none; }
.res td:last-child { color: var(--lime); font-variant-numeric: tabular-nums; }
@media (max-width: 720px) { .parts { grid-template-columns: repeat(4, 1fr); } .meta { flex-wrap: wrap; gap: .3rem .9rem; } }
</style>
