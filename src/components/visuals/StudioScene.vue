<template>
  <div class="scene">
    <div class="split">
      <transition-group tag="ul" name="row" class="tree">
        <li v-for="n in procs" :key="n.name" :style="{ paddingLeft: n.d * 0.95 + 0.55 + 'rem' }" :class="{ hot: n.name === focus }">
          <i v-if="n.d" class="elbow">└</i>{{ n.name }}<small>{{ n.pid }}</small>
        </li>
      </transition-group>
      <svg viewBox="0 0 200 150" class="graph">
        <line v-for="e in edges" :key="e.id" :x1="host[0]" :y1="host[1]" :x2="e.x" :y2="e.y" class="edge" :class="{ hot: e.by === focus }" />
        <circle :cx="host[0]" :cy="host[1]" r="12" class="me" />
        <text :x="host[0]" :y="host[1] + 26" class="t">host</text>
        <g v-for="e in edges" :key="'n' + e.id" class="peer">
          <circle :cx="e.x" :cy="e.y" r="6" :class="e.kind" />
          <text :x="e.x" :y="e.y - 10" class="t">{{ e.label }}</text>
        </g>
      </svg>
    </div>
    <div class="timeline">
      <span v-for="ev in script" :key="ev.at" class="tick" :class="[ev.kind, { past: ev.at <= head }]" :style="{ left: ev.at + '%' }"></span>
      <span class="head" :style="{ left: head + '%' }"><em>{{ clockAt }}</em></span>
    </div>
    <p class="foot">now · <b>{{ last }}</b></p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useTicker } from './useTicker.js'

const host = [60, 75]
const script = [
  { at: 4, kind: 'p', p: { name: 'sshd', pid: 812, d: 0 }, m: 'sshd accepted connection' },
  { at: 12, kind: 'p', p: { name: 'bash', pid: 4188, d: 1 }, m: 'bash spawned by sshd' },
  { at: 22, kind: 'p', p: { name: 'curl', pid: 4211, d: 2 }, m: 'curl exec by bash' },
  { at: 30, kind: 'n', e: { x: 160, y: 30, label: 'dns', kind: 'dns', by: 'curl' }, m: 'curl → dns query' },
  { at: 40, kind: 'n', e: { x: 172, y: 82, label: ':443', kind: 'tcp', by: 'curl' }, m: 'curl → tcp connect :443' },
  { at: 52, kind: 'p', p: { name: 'tar', pid: 4230, d: 2 }, m: 'tar exec by bash' },
  { at: 62, kind: 'f', m: 'tar wrote /tmp/out.tgz' },
  { at: 72, kind: 'p', p: { name: 'git', pid: 4251, d: 2 }, m: 'git exec by bash' },
  { at: 82, kind: 'n', e: { x: 130, y: 132, label: 'git :22', kind: 'tcp', by: 'git' }, m: 'git → tcp connect :22' },
]
const head = ref(0)
const procs = computed(() => script.filter((s) => s.p && s.at <= head.value).map((s) => s.p))
const edges = computed(() => script.filter((s) => s.e && s.at <= head.value).map((s, i) => ({ id: i, ...s.e })))
const lastEv = computed(() => [...script].reverse().find((s) => s.at <= head.value))
const last = computed(() => lastEv.value?.m || 'waiting for events')
const focus = computed(() => lastEv.value?.p?.name || lastEv.value?.e?.by || (lastEv.value?.kind === 'f' ? 'tar' : ''))
const clockAt = computed(() => { const s = Math.round(head.value * 0.9); return `12:04:${String(s).padStart(2, '0')}` })

let hold = 0
useTicker(() => {
  if (head.value >= 100) { if (++hold > 25) { head.value = 0; hold = 0 } return }
  head.value = Math.min(100, head.value + 0.6)
}, 60)
</script>

<style scoped>
.scene { display: flex; flex-direction: column; gap: .9rem; flex: 1; }
.split { display: grid; grid-template-columns: 1fr 1.1fr; gap: .9rem; align-items: start; min-height: 168px; }
.tree { list-style: none; margin: 0; padding: 0; display: grid; gap: .3rem; }
.tree li { padding: .38rem .55rem; border-radius: 8px; background: #0f0f15; border: 1px solid rgba(255,255,255,.08); color: var(--text); font-size: .7rem; transition: all .3s; }
.tree li small { float: right; color: var(--text-3); font-size: .66rem; }
.tree li.hot { border-color: var(--lime); background: rgba(212,255,63,.08); color: var(--lime); }
.elbow { font-style: normal; color: var(--text-3); margin-right: .3rem; }
.row-enter-active { transition: all .4s var(--ease); } .row-enter-from { opacity: 0; transform: translateX(-8px); }
.graph { width: 100%; height: auto; overflow: visible; }
.edge { stroke: rgba(255,255,255,.18); stroke-width: 1.4; stroke-dasharray: 3 4; animation: dsh 1.2s linear infinite; }
.edge.hot { stroke: #d4ff3f; }
@keyframes dsh { to { stroke-dashoffset: -14; } }
.me { fill: #d4ff3f; }
.dns { fill: #22d3ee; } .tcp { fill: #8b5cf6; }
.peer { animation: popin .5s var(--ease) both; }
@keyframes popin { from { opacity: 0; } }
.t { fill: #a3a3ad; font: 500 9px var(--mono); text-anchor: middle; }
.timeline { position: relative; height: 22px; border-radius: 6px; background: #0f0f15; border: 1px solid rgba(255,255,255,.08); }
.tick { position: absolute; top: 5px; width: 3px; height: 10px; border-radius: 2px; background: #26262e; transition: background .3s; }
.tick.past.p { background: var(--lime); } .tick.past.n { background: var(--violet); } .tick.past.f { background: var(--orange); }
.head { position: absolute; top: -4px; bottom: -4px; width: 2px; background: #f4f3ee; box-shadow: 0 0 10px #fff; }
.head em { position: absolute; top: -1.3rem; left: 50%; translate: -50% 0; font-style: normal; font-size: .66rem; color: var(--text-2); white-space: nowrap; }
</style>
