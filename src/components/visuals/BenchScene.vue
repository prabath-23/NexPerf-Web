<template>
  <div class="scene">
    <ol class="steps">
      <li v-for="(s, i) in steps" :key="s.n" :class="i < cur ? 'done' : i === cur ? 'run' : 'wait'">
        <span class="ic">{{ i < cur ? '✓' : i === cur ? '' : '' }}</span>
        <span class="n">{{ s.n }}</span>
        <span class="d">{{ i < cur ? s.done : i === cur ? s.run(prog) : 'queued' }}</span>
        <i v-if="i === cur && s.bar" class="pb"><s :style="{ width: prog + '%' }"></s></i>
      </li>
    </ol>
    <dl class="res">
      <template v-for="r in ['p50', 'p95', 'p99', 'event loss', 'recovery']" :key="r">
        <dt>{{ r }}</dt><dd>not yet measured</dd>
      </template>
    </dl>
    <p class="foot">results publish only with hardware, dataset and method · <b>reproducible or not claimed</b></p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTicker } from './useTicker.js'

const steps = [
  { n: 'capture hardware profile', done: '8 vCPU · 16 GB · nvme', run: () => 'probing…' },
  { n: 'pin dataset', done: 'sha256 9f2c…e41a', run: () => 'hashing…' },
  { n: 'warm up', done: 'caches primed', run: (p) => `${p.toFixed(0)}%`, bar: true },
  { n: 'replay workload', done: 'replay complete', run: (p) => `${Math.round(p * 1240).toLocaleString()} events replayed`, bar: true },
  { n: 'verify loss accounting', done: 'counters reconciled', run: () => 'reconciling…' },
  { n: 'publish report', done: 'awaiting review', run: () => 'awaiting review' },
]
const cur = ref(0), prog = ref(0)
let hold = 0

useTicker(() => {
  if (cur.value >= steps.length - 1) { if (++hold > 50) { cur.value = 0; prog.value = 0; hold = 0 } return }
  prog.value += steps[cur.value].bar ? 2.2 : 9
  if (prog.value >= 100) { cur.value++; prog.value = 0 }
}, 90)
</script>

<style scoped>
.scene { display: flex; flex-direction: column; gap: .9rem; flex: 1; }
.steps { list-style: none; margin: 0; padding: 0; display: grid; gap: .3rem; }
.steps li { position: relative; display: grid; grid-template-columns: 1.1rem 1fr auto; gap: .55rem; align-items: center; padding: .4rem .55rem; border-radius: 8px; font-size: .7rem; overflow: hidden; transition: background .3s; }
.ic { display: grid; place-items: center; width: 1rem; height: 1rem; border-radius: 50%; font-size: .66rem; border: 1px solid rgba(255,255,255,.2); }
.done .ic { background: var(--lime); border-color: var(--lime); color: #050507; }
.run { background: rgba(212,255,63,.06); }
.run .ic { border-color: var(--lime); border-top-color: transparent; animation: spin .7s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.n { color: var(--text); } .wait .n { color: var(--text-3); }
.d { color: var(--text-3); font-variant-numeric: tabular-nums; } .done .d { color: var(--lime); } .run .d { color: var(--text-2); }
.pb { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; }
.pb s { display: block; height: 100%; background: var(--lime); box-shadow: 0 0 8px var(--lime); transition: width .09s linear; }
.res { display: grid; grid-template-columns: repeat(5, 1fr); gap: .3rem; margin: 0; }
.res dt { grid-row: 1; font-size: .66rem; text-transform: uppercase; letter-spacing: .08em; color: var(--text-3); text-align: center; }
.res dd { grid-row: 2; margin: 0; padding: .45rem .2rem; border-radius: 8px; border: 1px dashed rgba(255,138,76,.4); color: var(--orange); font-size: .66rem; text-align: center; }
</style>
